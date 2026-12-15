use axum::{
    extract::{ConnectInfo, Multipart, Path, State},
    http::{header, HeaderMap, StatusCode},
    response::{IntoResponse, Json, Response},
    routing::{get, get_service, post},
    Router,
};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use sqlx::{postgres::PgPoolOptions, PgPool, Row};
use std::{
    collections::HashMap,
    io::{Cursor, Read},
    net::SocketAddr,
    sync::{Arc, Mutex},
    time::{Duration, Instant, SystemTime, UNIX_EPOCH},
};
use tower_http::{
    cors::{Any, CorsLayer},
    services::{ServeDir, ServeFile},
};
use uuid::Uuid;

const MAX_SKILL: usize = 10 * 1024 * 1024;
const MAX_SHOT: usize = 3 * 1024 * 1024;


#[derive(Clone)]
struct App {
    db: PgPool,
    http: reqwest::Client,
    worker: String,
    worker_token: String,
    admin_password: String,
    session_secret: String,
    limits: Arc<Mutex<HashMap<String, Vec<Instant>>>>,
    mcp: csl_backend::mcp::McpState,
}

#[derive(Serialize)]
struct Submission {
    id: Uuid,
    title: String,
    category: String,
    description: String,
    tags: String,
    prompt: String,
    contributor: String,
    status: String,
    skill_name: String,
    has_screenshot: bool,
    created_at: chrono::DateTime<chrono::Utc>,
}

fn err(code: StatusCode, msg: &str) -> Response {
    (code, Json(serde_json::json!({"error": msg}))).into_response()
}

fn env(k: &str) -> String {
    std::env::var(k).unwrap_or_else(|_| panic!("env {k} wajib ada"))
}

fn rate_ok(app: &App, key: &str, max: usize, window: Duration) -> bool {
    let mut map = app.limits.lock().unwrap();
    let now = Instant::now();
    if map.len() > 50000 {
        map.retain(|_, v| v.iter().any(|t| now.duration_since(*t) < Duration::from_secs(3600)));
    }
    let v = map.entry(key.to_string()).or_default();
    v.retain(|t| now.duration_since(*t) < window);
    if v.len() >= max {
        return false;
    }
    v.push(now);
    true
}

fn client_ip(headers: &HeaderMap, addr: SocketAddr) -> String {
    if !addr.ip().is_loopback() {
        return addr.ip().to_string();
    }
    headers
        .get("cf-connecting-ip")
        .or_else(|| headers.get("x-forwarded-for"))
        .and_then(|v| v.to_str().ok())
        .map(|s| s.split(',').next().unwrap_or("").trim().to_string())
        .filter(|s| !s.is_empty())
        .unwrap_or_else(|| addr.ip().to_string())
}

async fn worker_put(app: &App, stage: &str, folder: &str, file: &str, bytes: Vec<u8>) -> Result<String, String> {
    let r = app.http.post(format!("{}/put", app.worker))
        .header("X-CSL-Token", &app.worker_token)
        .header("X-CSL-Stage", stage).header("X-CSL-Folder", folder).header("X-CSL-File", file)
        .body(bytes).send().await.map_err(|e| e.to_string())?;
    if !r.status().is_success() { return Err(format!("worker put {}", r.status())); }
    let v: serde_json::Value = r.json().await.map_err(|e| e.to_string())?;
    Ok(v["sha256"].as_str().unwrap_or("").to_string())
}
async fn worker_get(app: &App, stage: &str, folder: &str, file: &str) -> Result<(Vec<u8>, String), String> {
    let r = app.http.get(format!("{}/get", app.worker))
        .query(&[("stage", stage), ("folder", folder), ("file", file)])
        .header("X-CSL-Token", &app.worker_token)
        .send().await.map_err(|e| e.to_string())?;
    if !r.status().is_success() { return Err(format!("worker get {}", r.status())); }
    let mime = r.headers().get("content-type").and_then(|v| v.to_str().ok())
        .unwrap_or("application/octet-stream").to_string();
    Ok((r.bytes().await.map_err(|e| e.to_string())?.to_vec(), mime))
}
async fn worker_json(app: &App, path: &str, body: serde_json::Value) -> Result<(), String> {
    let r = app.http.post(format!("{}{}", app.worker, path))
        .header("X-CSL-Token", &app.worker_token).json(&body)
        .send().await.map_err(|e| e.to_string())?;
    if r.status().is_success() { Ok(()) } else { Err(format!("worker {path} {}", r.status())) }
}
fn slugify(t: &str) -> String {
    let mut out = String::new();
    for c in t.to_lowercase().chars() {
        if c.is_ascii_alphanumeric() { out.push(c); }
        else if !out.ends_with('-') && !out.is_empty() { out.push('-'); }
        if out.len() >= 40 { break; }
    }
    let out = out.trim_matches('-').to_string();
    if out.is_empty() { "skill".into() } else { out }
}

fn validate_zip(bytes: &[u8]) -> Result<(), String> {
    let mut z = zip::ZipArchive::new(Cursor::new(bytes)).map_err(|_| "zip tidak valid".to_string())?;
    if z.len() > 500 {
        return Err("zip berisi terlalu banyak berkas (maks 500)".into());
    }
    let mut total: u64 = 0;
    let mut has_skill = false;
    for i in 0..z.len() {
        let mut f = z.by_index(i).map_err(|_| "zip rusak".to_string())?;
        let name = f.name().replace('\\', "/");
        if name.starts_with('/') || name.split('/').any(|p| p == "..") {
            return Err("zip mengandung path traversal".into());
        }
        let lower = name.to_lowercase();
        for ext in [".exe", ".dll", ".so", ".dylib", ".bat", ".cmd", ".com", ".msi", ".scr", ".ps1", ".vbs", ".jar", ".app", ".bin", ".elf"] {
            if lower.ends_with(ext) {
                return Err(format!("zip mengandung berkas eksekusi berbahaya: {name}"));
            }
        }
        if lower.ends_with("skill.md") {
            has_skill = true;
        }
        total += f.size();
        if total > 50 * 1024 * 1024 {
            return Err("isi zip terlalu besar saat dibuka (maks 50MB)".into());
        }
        // sentuh isi agar zip bomb/deflate rusak terdeteksi
        let mut buf = Vec::new();
        f.by_ref().take(1024 * 1024).read_to_end(&mut buf).map_err(|_| "zip rusak".to_string())?;
    }
    if !has_skill {
        return Err("zip wajib mengandung SKILL.md".into());
    }
    Ok(())
}

fn clean(s: &str, max: usize) -> String {
    s.trim().chars().take(max).collect()
}

async fn upload(
    State(app): State<App>,
    ConnectInfo(addr): ConnectInfo<SocketAddr>,
    headers: HeaderMap,
    mut mp: Multipart,
) -> Response {
    let ip = client_ip(&headers, addr);
    if !rate_ok(&app, &format!("up:{ip}"), 5, Duration::from_secs(3600)) {
        return err(StatusCode::TOO_MANY_REQUESTS, "Terlalu banyak upload dari alamat ini. Coba lagi nanti.");
    }
    let mut f: HashMap<String, String> = HashMap::new();
    let mut skill: Option<(String, Vec<u8>)> = None;
    let mut shot: Option<(String, Vec<u8>)> = None;
    while let Ok(Some(field)) = mp.next_field().await {
        let name = field.name().unwrap_or("").to_string();
        let fname = field.file_name().map(|s| s.to_string());
        let data = match field.bytes().await {
            Ok(d) => d.to_vec(),
            Err(_) => return err(StatusCode::BAD_REQUEST, "Upload terpotong atau terlalu besar."),
        };
        match (name.as_str(), fname) {
            ("skill", Some(fn_)) if !fn_.is_empty() => skill = Some((fn_, data)),
            ("screenshot", Some(fn_)) if !fn_.is_empty() => shot = Some((fn_, data)),
            _ => {
                f.insert(name, String::from_utf8_lossy(&data).to_string());
            }
        }
    }
    let title = clean(f.get("title").map(|s| s.as_str()).unwrap_or(""), 120);
    let category = clean(f.get("category").map(|s| s.as_str()).unwrap_or(""), 40);
    let description = clean(f.get("description").map(|s| s.as_str()).unwrap_or(""), 1200);
    let tags = clean(f.get("tags").map(|s| s.as_str()).unwrap_or(""), 200);
    let prompt = clean(f.get("prompt").map(|s| s.as_str()).unwrap_or(""), 4000);
    let contributor = clean(f.get("contributor").map(|s| s.as_str()).unwrap_or(""), 60);
    if title.len() < 3 || description.len() < 10 || contributor.is_empty() {
        return err(StatusCode::BAD_REQUEST, "Judul, deskripsi, dan nama kontributor wajib diisi dengan benar.");
    }
    if !["video", "motion-3d", "web-ui", "histori", "referensi", "lainnya"].contains(&category.as_str()) {
        return err(StatusCode::BAD_REQUEST, "Kategori tidak dikenal.");
    }
    let (skill_name, skill_bytes) = match skill {
        Some(s) => s,
        None => return err(StatusCode::BAD_REQUEST, "Berkas SKILL.md atau zip wajib ada."),
    };
    if skill_bytes.len() > MAX_SKILL || skill_bytes.is_empty() {
        return err(StatusCode::BAD_REQUEST, "Berkas skill maks 10MB.");
    }
    let lower = skill_name.to_lowercase();
    let (ext, _mime) = if lower.ends_with(".zip") {
        if let Err(e) = validate_zip(&skill_bytes) {
            return err(StatusCode::BAD_REQUEST, &e);
        }
        ("zip", "application/zip")
    } else if lower.ends_with(".md") {
        if std::str::from_utf8(&skill_bytes).is_err() {
            return err(StatusCode::BAD_REQUEST, "SKILL.md harus teks UTF-8.");
        }
        ("md", "text/markdown")
    } else {
        return err(StatusCode::BAD_REQUEST, "Berkas skill harus .md atau .zip.");
    };
    // validasi screenshot dulu sebelum menyentuh Drive/DB
    let mut shot_file: Option<(String, Vec<u8>)> = None;
    if let Some((sname, sbytes)) = shot {
        let sl = sname.to_lowercase();
        let sext = if sl.ends_with(".png") { "png" }
            else if sl.ends_with(".jpg") || sl.ends_with(".jpeg") { "jpg" }
            else if sl.ends_with(".webp") { "webp" }
            else { return err(StatusCode::BAD_REQUEST, "Screenshot harus PNG, JPG, atau WebP."); };
        let magic_ok = match sext {
            "png" => sbytes.starts_with(&[0x89, b'P', b'N', b'G']),
            "jpg" => sbytes.starts_with(&[0xFF, 0xD8]),
            _ => sbytes.len() > 12 && &sbytes[0..4] == b"RIFF" && &sbytes[8..12] == b"WEBP",
        };
        if sbytes.len() > MAX_SHOT || !magic_ok {
            return err(StatusCode::BAD_REQUEST, "Screenshot maks 3MB dan harus gambar asli.");
        }
        shot_file = Some((format!("screenshot.{sext}"), sbytes));
    }
    let id = Uuid::new_v4();
    let folder = format!("{}_{}_{}", chrono::Utc::now().format("%Y%m%d-%H%M%S"), id, slugify(&title));
    let skill_file = format!("skill.{ext}");
    let safe_name = clean(&skill_name.replace(['/', '\\'], "_"), 120);
    let shot_name = shot_file.as_ref().map(|(n, _)| n.clone());
    let res = sqlx::query(
        "INSERT INTO csl.submissions (id,title,category,description,tags,prompt,contributor,status,skill_path,skill_name,shot_path,drive_folder,drive_stage) VALUES ($1,$2,$3,$4,$5,$6,$7,'pending',$8,$9,$10,$11,'00-inbox')",
    )
    .bind(id).bind(&title).bind(&category).bind(&description).bind(&tags).bind(&prompt)
    .bind(&contributor).bind(&skill_file).bind(&safe_name).bind(&shot_name).bind(&folder)
    .execute(&app.db).await;
    if let Err(e) = res {
        eprintln!("upload db: {e}");
        return err(StatusCode::BAD_GATEWAY, "Database sedang bermasalah, coba lagi.");
    }
    // tulis ke Drive staging 00-inbox lewat worker biezz (konkurensi 1)
    let meta = serde_json::json!({"id": id, "title": title, "category": category,
        "description": description, "tags": tags, "prompt": prompt,
        "contributor": contributor, "skill_name": safe_name, "status": "pending"});
    let put = async {
        let sha = worker_put(&app, "00-inbox", &folder, &skill_file, skill_bytes).await?;
        let mut shot_sha = None;
        if let Some((n, b)) = shot_file {
            shot_sha = Some(worker_put(&app, "00-inbox", &folder, &n, b).await?);
        }
        worker_put(&app, "00-inbox", &folder, "metadata.json", meta.to_string().into_bytes()).await?;
        let sums = format!("{sha}  {skill_file}\n");
        worker_put(&app, "00-inbox", &folder, "sha256.txt", sums.into_bytes()).await?;
        worker_json(&app, "/move", serde_json::json!({"folder": folder, "from": "00-inbox", "to": "01-quarantine"})).await?;
        Ok::<_, String>((sha, shot_sha))
    }.await;
    match put {
        Ok((sha, shot_sha)) => {
            let _ = sqlx::query("UPDATE csl.submissions SET drive_stage='01-quarantine', skill_sha256=$2, shot_sha256=$3 WHERE id=$1")
                .bind(id).bind(&sha).bind(&shot_sha).execute(&app.db).await;
        }
        Err(e) => {
            eprintln!("upload worker: {e}");
            let _ = sqlx::query("DELETE FROM csl.submissions WHERE id=$1").bind(id).execute(&app.db).await;
            let _ = worker_json(&app, "/move", serde_json::json!({"folder": folder, "from": "00-inbox", "to": "04-rejected"})).await;
            return err(StatusCode::BAD_GATEWAY, "Penyimpanan sedang bermasalah, coba lagi.");
        }
    }
    (StatusCode::CREATED, Json(serde_json::json!({"id": id, "status": "pending",
        "message": "Terima kasih. Skill kamu masuk antrian moderasi dan tampil setelah disetujui."}))).into_response()
}

fn row_to_sub(r: &sqlx::postgres::PgRow) -> Submission {
    Submission {
        id: r.get("id"),
        title: r.get("title"),
        category: r.get("category"),
        description: r.get("description"),
        tags: r.get("tags"),
        prompt: r.get("prompt"),
        contributor: r.get("contributor"),
        status: r.get("status"),
        skill_name: r.get("skill_name"),
        has_screenshot: r.get::<Option<String>, _>("shot_path").is_some(),
        created_at: r.get("created_at"),
    }
}

const COLS: &str = "id,title,category,description,tags,prompt,contributor,status,skill_name,shot_path,created_at";

async fn list_community(State(app): State<App>) -> Response {
    match sqlx::query(&format!("SELECT {COLS} FROM csl.submissions WHERE status='approved' ORDER BY created_at DESC LIMIT 200"))
        .fetch_all(&app.db).await {
        Ok(rows) => Json(rows.iter().map(row_to_sub).collect::<Vec<_>>()).into_response(),
        Err(e) => { eprintln!("list: {e}"); err(StatusCode::BAD_GATEWAY, "Database bermasalah.") }
    }
}

async fn get_one(app: &App, id: Uuid, approved_only: bool) -> Option<sqlx::postgres::PgRow> {
    let q = if approved_only {
        format!("SELECT {COLS},skill_path,drive_folder,drive_stage FROM csl.submissions WHERE id=$1 AND status='approved'")
    } else {
        format!("SELECT {COLS},skill_path,drive_folder,drive_stage FROM csl.submissions WHERE id=$1")
    };
    sqlx::query(&q).bind(id).fetch_optional(&app.db).await.ok().flatten()
}

async fn detail(State(app): State<App>, Path(id): Path<Uuid>) -> Response {
    match get_one(&app, id, true).await {
        Some(r) => Json(row_to_sub(&r)).into_response(),
        None => err(StatusCode::NOT_FOUND, "Entri tidak ditemukan."),
    }
}

async fn download(State(app): State<App>, Path(id): Path<Uuid>) -> Response {
    let Some(r) = get_one(&app, id, true).await else {
        return err(StatusCode::NOT_FOUND, "Entri tidak ditemukan.");
    };
    let path: String = r.get("skill_path");
    let name: String = r.get("skill_name");
    let folder: String = r.get::<Option<String>, _>("drive_folder").unwrap_or_default();
    let stage: String = r.get("drive_stage");
    match worker_get(&app, &stage, &folder, &path).await {
        Ok((bytes, mime)) => (
            [(header::CONTENT_TYPE, mime),
             (header::CONTENT_DISPOSITION, format!("attachment; filename=\"{}\"", name.replace('"', "")))],
            bytes,
        ).into_response(),
        Err(_) => err(StatusCode::BAD_GATEWAY, "Berkas tidak bisa diambil."),
    }
}

async fn screenshot(State(app): State<App>, Path(id): Path<Uuid>) -> Response {
    serve_shot(&app, id, true).await
}

async fn serve_shot(app: &App, id: Uuid, approved_only: bool) -> Response {
    let Some(r) = get_one(app, id, approved_only).await else {
        return err(StatusCode::NOT_FOUND, "Tidak ditemukan.");
    };
    let Some(path) = r.get::<Option<String>, _>("shot_path") else {
        return err(StatusCode::NOT_FOUND, "Tanpa screenshot.");
    };
    let folder: String = r.get::<Option<String>, _>("drive_folder").unwrap_or_default();
    let stage: String = r.get("drive_stage");
    match worker_get(app, &stage, &folder, &path).await {
        Ok((bytes, mime)) => ([(header::CONTENT_TYPE, mime),
            (header::CACHE_CONTROL, "public, max-age=3600".to_string())], bytes).into_response(),
        Err(_) => err(StatusCode::BAD_GATEWAY, "Screenshot tidak bisa diambil."),
    }
}

// ---- admin ----
fn session_token(app: &App) -> String {
    let exp = SystemTime::now().duration_since(UNIX_EPOCH).unwrap().as_secs() + 12 * 3600;
    let mut h = Sha256::new();
    h.update(app.session_secret.as_bytes());
    h.update(exp.to_string().as_bytes());
    format!("{exp}.{}", hex::encode(h.finalize()))
}

fn is_admin(app: &App, headers: &HeaderMap) -> bool {
    let Some(cookie) = headers.get(header::COOKIE).and_then(|v| v.to_str().ok()) else { return false };
    for part in cookie.split(';') {
        let part = part.trim();
        if let Some(tok) = part.strip_prefix("csl_admin=") {
            if let Some((exp, sig)) = tok.split_once('.') {
                let exp_n: u64 = exp.parse().unwrap_or(0);
                let now = SystemTime::now().duration_since(UNIX_EPOCH).unwrap().as_secs();
                if exp_n < now { return false; }
                let mut h = Sha256::new();
                h.update(app.session_secret.as_bytes());
                h.update(exp.as_bytes());
                return hex::encode(h.finalize()) == sig;
            }
        }
    }
    false
}

#[derive(Deserialize)]
struct Login { password: String }

async fn login(State(app): State<App>, ConnectInfo(addr): ConnectInfo<SocketAddr>,
               headers: HeaderMap, Json(body): Json<Login>) -> Response {
    let ip = client_ip(&headers, addr);
    if !rate_ok(&app, &format!("login:{ip}"), 10, Duration::from_secs(900)) {
        return err(StatusCode::TOO_MANY_REQUESTS, "Terlalu banyak percobaan login.");
    }
    let mut a = Sha256::new(); a.update(body.password.as_bytes());
    let mut b = Sha256::new(); b.update(app.admin_password.as_bytes());
    if a.finalize() != b.finalize() {
        return err(StatusCode::UNAUTHORIZED, "Password salah.");
    }
    let cookie = format!("csl_admin={}; HttpOnly; Path=/; Max-Age=43200; SameSite=Strict; Secure", session_token(&app));
    ([(header::SET_COOKIE, cookie)], Json(serde_json::json!({"ok": true}))).into_response()
}

async fn queue(State(app): State<App>, headers: HeaderMap) -> Response {
    if !is_admin(&app, &headers) { return err(StatusCode::UNAUTHORIZED, "Login dulu."); }
    match sqlx::query(&format!("SELECT {COLS} FROM csl.submissions WHERE status='pending' ORDER BY created_at ASC LIMIT 200"))
        .fetch_all(&app.db).await {
        Ok(rows) => Json(rows.iter().map(row_to_sub).collect::<Vec<_>>()).into_response(),
        Err(_) => err(StatusCode::BAD_GATEWAY, "Database bermasalah."),
    }
}

async fn admin_shot(State(app): State<App>, headers: HeaderMap, Path(id): Path<Uuid>) -> Response {
    if !is_admin(&app, &headers) { return err(StatusCode::UNAUTHORIZED, "Login dulu."); }
    serve_shot(&app, id, false).await
}

async fn admin_download(State(app): State<App>, headers: HeaderMap, Path(id): Path<Uuid>) -> Response {
    if !is_admin(&app, &headers) { return err(StatusCode::UNAUTHORIZED, "Login dulu."); }
    let Some(r) = get_one(&app, id, false).await else {
        return err(StatusCode::NOT_FOUND, "Tidak ditemukan.");
    };
    let path: String = r.get("skill_path");
    let folder: String = r.get::<Option<String>, _>("drive_folder").unwrap_or_default();
    let stage: String = r.get("drive_stage");
    match worker_get(&app, &stage, &folder, &path).await {
        Ok((bytes, mime)) => ([(header::CONTENT_TYPE, mime)], bytes).into_response(),
        Err(_) => err(StatusCode::BAD_GATEWAY, "Berkas tidak bisa diambil."),
    }
}

async fn approve(State(app): State<App>, headers: HeaderMap, Path(id): Path<Uuid>) -> Response {
    if !is_admin(&app, &headers) { return err(StatusCode::UNAUTHORIZED, "Login dulu."); }
    let Some(r) = get_one(&app, id, false).await else {
        return err(StatusCode::NOT_FOUND, "Antrian tidak ditemukan.");
    };
    if r.get::<String, _>("status") != "pending" {
        return err(StatusCode::NOT_FOUND, "Antrian tidak ditemukan.");
    }
    let folder: String = r.get::<Option<String>, _>("drive_folder").unwrap_or_default();
    // 01-quarantine -> 02-approved -> manifest -> 03-published
    let flow = async {
        worker_json(&app, "/move", serde_json::json!({"folder": folder, "from": "01-quarantine", "to": "02-approved"})).await?;
        worker_json(&app, "/manifest", serde_json::json!({"folder": folder,
            "manifest": {"id": id, "folder": folder, "stage": "03-published"}})).await?;
        worker_json(&app, "/move", serde_json::json!({"folder": folder, "from": "02-approved", "to": "03-published"})).await
    }.await;
    if let Err(e) = flow {
        eprintln!("approve worker: {e}");
        return err(StatusCode::BAD_GATEWAY, "Worker Drive bermasalah, coba lagi.");
    }
    let _ = sqlx::query("UPDATE csl.submissions SET status='approved', drive_stage='03-published', reviewed_at=now() WHERE id=$1")
        .bind(id).execute(&app.db).await;
    Json(serde_json::json!({"ok": true})).into_response()
}

async fn reject(State(app): State<App>, headers: HeaderMap, Path(id): Path<Uuid>) -> Response {
    if !is_admin(&app, &headers) { return err(StatusCode::UNAUTHORIZED, "Login dulu."); }
    let Some(r) = get_one(&app, id, false).await else {
        return err(StatusCode::NOT_FOUND, "Tidak ditemukan.");
    };
    let folder: String = r.get::<Option<String>, _>("drive_folder").unwrap_or_default();
    let stage: String = r.get("drive_stage");
    let mut files = vec![r.get::<String, _>("skill_path")];
    if let Some(p) = r.get::<Option<String>, _>("shot_path") { files.push(p); }
    if stage != "04-rejected" {
        let _ = worker_json(&app, "/move", serde_json::json!({"folder": folder, "from": stage, "to": "04-rejected"})).await;
    }
    // berkas kontributor dibersihkan; metadata.json + sha256.txt tertinggal sebagai jejak
    let _ = worker_json(&app, "/purge-files", serde_json::json!({"stage": "04-rejected", "folder": folder, "files": files})).await;
    let _ = sqlx::query("UPDATE csl.submissions SET status='rejected', drive_stage='04-rejected', reviewed_at=now() WHERE id=$1")
        .bind(id).execute(&app.db).await;
    Json(serde_json::json!({"ok": true})).into_response()
}

async fn reload_catalog(State(app): State<App>, headers: HeaderMap) -> Response {
    if !is_admin(&app, &headers) { return err(StatusCode::UNAUTHORIZED, "Login dulu."); }
    match app.mcp.reload() {
        Ok(n) => Json(serde_json::json!({"ok": true, "entries": n})).into_response(),
        Err(e) => err(StatusCode::BAD_GATEWAY, &format!("Reload gagal, snapshot lama dipertahankan: {e}")),
    }
}

async fn health(State(app): State<App>) -> Response {
    let db_ok = tokio::time::timeout(Duration::from_secs(2), sqlx::query("SELECT 1").execute(&app.db)).await.map(|r| r.is_ok()).unwrap_or(false);
    Json(serde_json::json!({"ok": db_ok, "service": "csl-backend"})).into_response()
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let port: u16 = std::env::var("PORT").ok().and_then(|v| v.parse().ok()).unwrap_or(8317);
    let static_dir = std::env::var("STATIC_DIR").unwrap_or_else(|_| "site".into());
    // connect_lazy: MCP + statis tetap hidup walau tunnel DB putus saat start.
    let db = PgPoolOptions::new().max_connections(5)
        .connect_lazy(&env("DATABASE_URL"))?;
    {
        let db2 = db.clone();
        tokio::spawn(async move {
            for attempt in 1..=30 {
                let r = async {
                    sqlx::raw_sql(include_str!("../migrations/001_csl.sql")).execute(&db2).await?;
                    sqlx::raw_sql(include_str!("../migrations/002_drive.sql")).execute(&db2).await
                }.await;
                match r {
                    Ok(_) => { println!("migrasi DB selesai (percobaan {attempt})"); break; }
                    Err(e) => {
                        eprintln!("migrasi DB percobaan {attempt} gagal: {e}");
                        tokio::time::sleep(Duration::from_secs(10)).await;
                    }
                }
            }
        });
    }
    let mcp = csl_backend::mcp::McpState::load(std::path::Path::new(&static_dir))
        .map_err(|e| anyhow::anyhow!("snapshot MCP: {e}"))?;
    mcp.spawn_background();
    let app = App {
        db,
        http: reqwest::Client::builder().timeout(Duration::from_secs(30)).build()?,
        worker: env("WORKER_URL").trim_end_matches('/').to_string(),
        worker_token: env("WORKER_TOKEN"),
        admin_password: env("ADMIN_PASSWORD"),
        session_secret: env("SESSION_SECRET"),
        limits: Arc::new(Mutex::new(HashMap::new())),
        mcp: mcp.clone(),
    };
    // CORS baca publik hanya untuk health + komunitas, supaya halaman status
    // di mirror GitHub Pages bisa memeriksa API utama dari jauh.
    let public_cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods([axum::http::Method::GET]);
    let not_found = std::path::Path::new(&static_dir).join("404.html");
    let router = Router::new()
        .route("/api/health", get(health).layer(public_cors.clone()))
        .route("/api/upload", post(upload))
        .route("/api/community", get(list_community).layer(public_cors.clone()))
        .route("/api/community/{id}", get(detail))
        .route("/api/community/{id}/download", get(download))
        .route("/api/community/{id}/screenshot", get(screenshot))
        .route("/api/admin/login", post(login))
        .route("/api/admin/queue", get(queue))
        .route("/api/admin/{id}/screenshot", get(admin_shot))
        .route("/api/admin/{id}/download", get(admin_download))
        .route("/api/admin/{id}/approve", post(approve))
        .route("/api/admin/{id}/reject", post(reject))
        .layer(axum::extract::DefaultBodyLimit::max(MAX_SKILL + MAX_SHOT + 1024 * 1024))
        .fallback_service(
            get_service(
                ServeDir::new(&static_dir)
                    .append_index_html_on_directories(true)
                    .not_found_service(ServeFile::new(not_found)),
            )
            .layer(public_cors),
        )
        .with_state(app)
        .merge(csl_backend::mcp::router(mcp));
    let addr = SocketAddr::from(([0, 0, 0, 0], port));
    println!("csl-backend dengar di {addr}, static {static_dir}");
    let listener = tokio::net::TcpListener::bind(addr).await?;
    axum::serve(listener, router.into_make_service_with_connect_info::<SocketAddr>()).await?;
    Ok(())
}
