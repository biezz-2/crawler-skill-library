---
name: impeccable
description: Memakai Impeccable (Paul Bakaus, Apache-2.0, v4.13.8) di dalam agen koding — 24 perintah bernama untuk mengarahkan, meninjau, dan menyelesaikan UI, plus detector 63 aturan deterministik anti-slop yang jalan sebagai hook, CLI/CI, dan ekstensi Chrome tanpa LLM/API key.
---

# Impeccable — kosakata desain + detector slop untuk agen koding

## Kapan dipakai

- UI hasil agen berfungsi tetapi terasa slop: Inter untuk segalanya, gradien ungu-biru,
  kartu bersarang, teks abu di latar berwarna, tile ikon membulat di atas tiap heading.
- Butuh kata yang tepat untuk satu gerakan desain ("make it pop" menyuruh agen menebak;
  `/impeccable bolder kartu harga` memuat playbook satu gerakan ke satu target).
- Butuh gerbang mutu otomatis: hook saat agen mengedit, atau `detect` di CI yang gagal
  saat temuan baru muncul.
- Paling kuat pada antarmuka yang sudah ada; bisa juga membangun halaman baru.

## Input

- Proyek dengan UI (atau folder kosong untuk halaman baru) + agen koding yang didukung:
  Claude Code, Grok Build, Codex CLI, GitHub Copilot, Devin, Replit Agent, Gemini CLI,
  OpenCode, Antigravity, Kiro, Trae, Rovo Dev, Qoder, Mistral Vibe, Pi, Hermes, DeepSeek
  Harness, Veto, Muse.
- Konteks produk: siapa penggunanya, tujuannya, batasannya (ditanyakan `init` bila tak
  bisa disimpulkan dari kode).
- Sistem desain yang sudah ada bila ada (token, komponen, aturan merek) — Impeccable
  menghormatinya, bukan menggantinya.

## Workflow

1. **Pasang** dari akar proyek: `npx impeccable install` (tanpa akun; Node hanya untuk
   npx, skill menjalankan engine biner mandiri). Pilih cakupan proyek/global; terima hook
   desain yang ditawarkan. Alternatif: GitHub Copilot app built-in (Settings →
   Experimental), plugin Claude Code (`/plugin marketplace add pbakaus/impeccable`),
   submodule git untuk pin satu versi tim. Update: `npx impeccable update`.
2. **Init konteks**: muat ulang alat koding, jalankan `/impeccable init` (Codex:
   `$impeccable init`). Hasilnya `PRODUCT.md`. Lalu `/impeccable document` untuk mencatat
   sistem visual ke `DESIGN.md` — detector sesudah itu menandai font/warna/ukuran/radius
   di luar sistemmu.
3. **Nyalakan cek otomatis**: `/impeccable hooks on`. Di Codex setujui hook `PostToolUse`
   dan `Stop` di `/hooks` (atau Settings → Hooks); di Hermes jalankan
   `hermes plugins enable impeccable-design-hook` sekali. Tanpa persetujuan itu hook
   tidak jalan.
4. **Arahkan dengan perintah + target sempit**, satu bagian sekali jalan:
   - Steer: `bolder quieter distill colorize typeset layout animate delight overdrive`
   - Review: `critique` (skor heuristik, prioritas perbaikan), `audit` (aksesibilitas,
     performa, tema, responsif; P0–P3)
   - Finish: `polish harden clarify adapt optimize onboard`
   - Live: `live` (pilih elemen di browser, putar varian, tulis ke sumber), `generate`
   - Plan: `shape init document extract` (`craft` alias deprecated)
   Contoh: `/impeccable polish halaman harga. Pertahankan sudut tajam dan palet sober
   kami. Hapus AI tells.` Pin yang sering dipakai: `/impeccable pin audit` → `/audit`.
5. **Tutup dengan detector bersih**: target 0 temuan sebelum serah terima. Di terminal/CI:
   `npx impeccable detect src/`, `npx impeccable detect http://localhost:5173` (aturan
   render seperti kontras rendah hanya jalan pada URL), `--json`, `--github`, `--sarif`.
   Exit 2 = ada temuan, exit 1 = target gagal dipindai.
6. **Waive dengan alasan, bukan diam-diam**: nilai merek yang sah di-waive tercatat
   (`npx impeccable ignores add-value overused-font Inter --reason "Brand font"` atau
   komentar `impeccable-disable` per file); jalankan `--report-unused-ignores` di CI agar
   waiver basi gagal.

## Output

- UI yang diarahkan/ditinjau/dipoles di dalam sistem desain proyek sendiri.
- `PRODUCT.md` + `DESIGN.md` sebagai konteks awet antar-agen dan antar-sesi.
- Laporan `critique`/`audit` berprioritas dan hasil detector yang bisa masuk CI
  (JSON/GitHub annotations/SARIF).
- Varian live yang diterima tertulis balik ke sumber (checkout lokal saja).

## QA/verifikasi

- Detector 0 temuan pada sumber **dan** URL dev server (dua kelas aturan berbeda).
- Screenshot sebelum/sesudah per target; diff tidak mengubah identitas merek di luar
  perintah yang diminta.
- Temuan adalah alasan melihat lebih dekat: pilihan disengaja boleh dipertahankan dengan
  waiver beralasan, bukan dihapus membabi buta.
- Uji hook benar-benar jalan (edit UI sengaja slop → temuan kembali ke agen), terutama
  sesudah update yang mengubah hook di Codex.

## Jebakan umum

- Live mode hanya untuk checkout lokal: jangan suntik ke situs ter-deploy atau lemahkan
  CSP produksi. Apply copy menjalankan script `impeccable:manual-edit-validate` proyek
  dengan izinmu — tinjau dulu di repo asing.
- Scan file JSX/TSX hanya aturan pola; tanpa scan URL, kontras/teks mungil lolos.
- Perintah tanpa target ("polish semuanya") hasilnya dangkal; target sempit menang.
- Ada tier Pro/Team berbayar di app.impeccable.style; skill+detector inti Apache-2.0.

## Sumber + lisensi

- Situs: https://impeccable.style/ · katalog slop: https://impeccable.style/slop ·
  docs: https://impeccable.style/docs
- Repo: https://github.com/pbakaus/impeccable (Paul Bakaus) @ `f62fb69`, versi 4.13.8,
  dicek 2026-12-15.
- Lisensi: **Apache-2.0** [VERIFIED]. Atribusi penulis saat memakai ulang token/aturan.
- Dossier deep dive: `research/impeccable.md`. Demo: `demos/impeccable/index.html`
  (sistem "Paper and Instruments" + fader typeset + 24 perintah).

## Checklist rilis

- [ ] `PRODUCT.md` dan `DESIGN.md` ada dan mutakhir.
- [ ] Hook aktif dan terbukti menangkap edit slop.
- [ ] `detect` sumber + URL bersih, atau waiver beralasan tercatat.
- [ ] Screenshot sebelum/sesudah disimpan.
