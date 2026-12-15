#!/usr/bin/env python3
"""Worker internal CSL di host biezz: satu-satunya jalur backend Altare ke
Google Drive staging (mount rclone CasaOS). Pengaman rclone wajib:
konkurensi Drive tepat 1 (lock global), tanpa scan rekursif mount, hanya
path submission eksplisit, SHA-256 saat stream, tanpa thumbnail dari mount,
batas ukuran/timeout, cek RSS rclone sebelum job (pause >512MiB),
tanpa restart rclone/CasaOS. Token OAuth/rclone tidak pernah keluar biezz.
"""
import hashlib, hmac, json, os, re, shutil, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs

ROOT = os.environ.get("CSL_DRIVE_ROOT",
    "/mnt/biezzbackup2_google_drive_1791485536/_biezz-staging/crawler-skill-library")
TOKEN = os.environ["CSL_WORKER_TOKEN"]
PORT = int(os.environ.get("CSL_WORKER_PORT", "8318"))
STAGES = {"00-inbox", "01-quarantine", "02-approved", "03-published", "04-rejected"}
MAX_FILE = 10 * 1024 * 1024
RSS_LIMIT_KB = 512 * 1024
LOCK = threading.Lock()  # konkurensi Drive tepat 1 job
FOLDER_RE = re.compile(r"^[0-9]{8}-[0-9]{6}_[0-9a-f-]{36}_[a-z0-9-]{1,60}$")
FILE_RE = re.compile(r"^[A-Za-z0-9._-]{1,120}$")

def rclone_rss_kb():
    try:
        for pid in os.listdir("/proc"):
            if not pid.isdigit():
                continue
            try:
                with open(f"/proc/{pid}/comm") as f:
                    if f.read().strip() != "rclone":
                        continue
                with open(f"/proc/{pid}/status") as f:
                    for line in f:
                        if line.startswith("VmRSS:"):
                            return int(line.split()[1])
            except OSError:
                continue
    except OSError:
        pass
    return None

def safe_folder(stage, folder):
    if stage not in STAGES or not FOLDER_RE.match(folder or ""):
        return None
    return os.path.join(ROOT, stage, folder)

class H(BaseHTTPRequestHandler):
    timeout = 120
    def log_message(self, fmt, *args):
        print("%s %s" % (self.command, self.path.split("?")[0]), flush=True)
    def reply(self, code, obj=None, raw=None, mime="application/json"):
        body = raw if raw is not None else json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def authed(self):
        return hmac.compare_digest(self.headers.get("X-CSL-Token", ""), TOKEN)
    def rss_guard(self):
        rss = rclone_rss_kb()
        if rss is not None and rss > RSS_LIMIT_KB:
            self.reply(503, {"error": "rclone RSS di atas 512MiB, antrean pause", "rss_kb": rss})
            return False
        return True

    def do_GET(self):
        if not self.authed():
            return self.reply(401, {"error": "token salah"})
        u = urlparse(self.path); q = parse_qs(u.query)
        if u.path == "/health":
            return self.reply(200, {"ok": True, "rclone_rss_kb": rclone_rss_kb()})
        if u.path == "/get":
            d = safe_folder(q.get("stage", [""])[0], q.get("folder", [""])[0])
            name = q.get("file", [""])[0]
            if not d or not FILE_RE.match(name) or name in (".", ".."):
                return self.reply(400, {"error": "path tidak valid"})
            with LOCK:
                if not self.rss_guard():
                    return
                p = os.path.join(d, name)
                try:
                    if os.path.getsize(p) > MAX_FILE:
                        return self.reply(413, {"error": "berkas terlalu besar"})
                    with open(p, "rb") as f:
                        data = f.read()
                except OSError:
                    return self.reply(404, {"error": "berkas tidak ada"})
            mime = ("application/zip" if name.endswith(".zip") else
                    "text/markdown" if name.endswith(".md") else
                    "image/png" if name.endswith(".png") else
                    "image/jpeg" if name.endswith((".jpg", ".jpeg")) else
                    "image/webp" if name.endswith(".webp") else "application/octet-stream")
            return self.reply(200, raw=data, mime=mime)
        return self.reply(404, {"error": "tidak ada"})

    def do_POST(self):
        if not self.authed():
            return self.reply(401, {"error": "token salah"})
        u = urlparse(self.path)
        length = int(self.headers.get("Content-Length") or 0)
        if u.path == "/put":
            stage = self.headers.get("X-CSL-Stage", "")
            folder = self.headers.get("X-CSL-Folder", "")
            name = self.headers.get("X-CSL-File", "")
            d = safe_folder(stage, folder)
            if not d or not FILE_RE.match(name) or name in (".", ".."):
                return self.reply(400, {"error": "path tidak valid"})
            if length <= 0 or length > MAX_FILE:
                return self.reply(413, {"error": "ukuran tidak valid"})
            # stream: hash sambil terima, simpan lokal dulu
            h = hashlib.sha256(); chunks = []; left = length
            while left > 0:
                chunk = self.rfile.read(min(65536, left))
                if not chunk:
                    return self.reply(400, {"error": "stream terpotong"})
                h.update(chunk); chunks.append(chunk); left -= len(chunk)
            data = b"".join(chunks)
            with LOCK:
                if not self.rss_guard():
                    return
                try:
                    os.makedirs(d, exist_ok=True)
                    dest = os.path.join(d, name)
                    if os.path.exists(dest):
                        return self.reply(409, {"error": "berkas asli tidak ditimpa"})
                    with open(dest, "wb") as f:
                        f.write(data)
                    if os.path.getsize(dest) != len(data):
                        return self.reply(502, {"error": "ukuran di Drive tidak cocok"})
                except OSError as e:
                    return self.reply(502, {"error": f"tulis Drive gagal: {e.errno}"})
            return self.reply(201, {"sha256": h.hexdigest(), "size": len(data),
                                    "rclone_rss_kb": rclone_rss_kb()})
        # endpoint JSON kecil
        if length > 65536:
            return self.reply(413, {"error": "body terlalu besar"})
        try:
            body = json.loads(self.rfile.read(length) or b"{}")
        except ValueError:
            return self.reply(400, {"error": "json tidak valid"})
        if u.path == "/move":
            src = safe_folder(body.get("from", ""), body.get("folder", ""))
            dst = safe_folder(body.get("to", ""), body.get("folder", ""))
            if not src or not dst:
                return self.reply(400, {"error": "path tidak valid"})
            with LOCK:
                if not self.rss_guard():
                    return
                try:
                    if os.path.exists(dst):
                        return self.reply(409, {"error": "tujuan sudah ada"})
                    os.rename(src, dst)
                except OSError as e:
                    return self.reply(502, {"error": f"pindah gagal: {e.errno}"})
            return self.reply(200, {"ok": True, "rclone_rss_kb": rclone_rss_kb()})
        if u.path == "/manifest":
            folder = body.get("folder", "")
            if not FOLDER_RE.match(folder):
                return self.reply(400, {"error": "folder tidak valid"})
            with LOCK:
                if not self.rss_guard():
                    return
                try:
                    p = os.path.join(ROOT, "99-manifests", folder + ".json")
                    if not os.path.exists(p):
                        with open(p, "w") as f:
                            json.dump(body.get("manifest", {}), f, indent=2)
                except OSError as e:
                    return self.reply(502, {"error": f"manifest gagal: {e.errno}"})
            return self.reply(200, {"ok": True})
        if u.path == "/purge-files":
            d = safe_folder(body.get("stage", ""), body.get("folder", ""))
            names = body.get("files", [])
            if not d or not all(FILE_RE.match(n or "") for n in names):
                return self.reply(400, {"error": "path tidak valid"})
            with LOCK:
                if not self.rss_guard():
                    return
                for n in names:
                    try:
                        os.remove(os.path.join(d, n))
                    except OSError:
                        pass
            return self.reply(200, {"ok": True})
        return self.reply(404, {"error": "tidak ada"})

if __name__ == "__main__":
    print(f"csl-drive-worker dengar 127.0.0.1:{PORT}, root staging siap", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
