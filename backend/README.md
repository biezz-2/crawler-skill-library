# CSL Backend

Backend upload Crawler Skill Library: Rust axum satu binary, hemat resource.
Berjalan di Altare Sandbox (PM2 `csl-backend`, port 8317). Metadata/status
moderasi di Supabase self-hosted host biezz (schema `csl`) lewat tunnel
chisel/SSH, tanpa port DB publik. Berkas upload di Google Drive staging
`biezzbackup2@gmail.com` lewat worker internal di biezz
(`backend/worker/csl_drive_worker.py`, PM2 `csl-drive-worker`, 127.0.0.1:8318)
dan tunnel chisel reverse; token OAuth/rclone tidak pernah keluar biezz.

Alur tahap Drive `_biezz-staging/crawler-skill-library/`:
upload -> `00-inbox/<folder>/` -> `01-quarantine` (menunggu moderasi) ->
approve -> `02-approved` -> manifest `99-manifests` -> `03-published`;
reject -> `04-rejected` lalu berkas kontributor dibersihkan
(metadata.json + sha256.txt tertinggal sebagai jejak).

Pengaman rclone worker: konkurensi Drive tepat 1, tanpa scan rekursif mount,
hanya path submission dari DB, SHA-256 saat stream, tanpa thumbnail dari
mount, batas ukuran/timeout, pause antrean bila RSS rclone >512MiB,
tanpa restart rclone/CasaOS.

## Env backend Altare (chmod 600, jangan commit)
- `PORT` (8317), `STATIC_DIR`
- `DATABASE_URL` Postgres Supabase via tunnel 127.0.0.1:15432
- `WORKER_URL` http://127.0.0.1:18318, `WORKER_TOKEN`
- `ADMIN_PASSWORD`, `SESSION_SECRET`

## Env worker biezz (chmod 600)
- `CSL_WORKER_TOKEN` (sama dengan WORKER_TOKEN), `CSL_WORKER_PORT` 8318

## API
- `POST /api/upload` multipart anonim (rate limit, validasi zip/gambar)
- `GET /api/community`, `GET /api/community/:id`, `.../download`, `.../screenshot`
- `POST /api/admin/login`, `GET /api/admin/queue`, `POST /api/admin/:id/approve|reject`
- `GET /api/health`

Demo HTML kontributor tidak pernah dijalankan di domain utama.
