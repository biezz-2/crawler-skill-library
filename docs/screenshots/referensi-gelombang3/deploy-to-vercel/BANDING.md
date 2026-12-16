# Banding referensi gelombang 3 — deploy-to-vercel

Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/deploy-to-vercel
Struktur folder dicek ulang 2026-12-16 (halaman GitHub ter-crawl): `resources/`,
`Archive.zip`, `SKILL.md` — sama dengan inventaris clone b5f7deb di dossier.
Tanpa lisensi eksplisit → ringkasan orisinal + atribusi, teks sumber tidak disalin.
Halaman sumber tidak terpotret lokal (Chromium headless: `ERR_TUNNEL_CONNECTION_FAILED`),
jadi bukti banding memakai kartu berlabel ini + tangkapan demo lama vs baru.

## Vonis demo lama (`00-sebelum-demo-lama.png`, `00-sebelum-screenshot-lama.png`): SLOP

Templat generik gelombang awal: 5 kartu bernomor yang di-highlight bergiliran tombol
"Putar urutan", panel alur statis, dan ±150 baris CSS mati (browser/sidebar/film/morph/
swatches/plus-lighter/gutter/dither/grain/iso) yang tidak dipakai adegan ini. Tidak ada
keadaan proyek yang bisa diubah, tidak ada keputusan yang dihitung, tidak ada deteksi
framework/env/preview-production/verifikasi. Mengganti judulnya dengan skill lain tidak
mengubah apa pun.

## Yang dibangun ulang (`demos/deploy-to-vercel/index.html`, satu berkas, Bahasa Indonesia)

Mesin keputusan alur skill yang dijalankan sungguhan di browser, mengikuti urutan sumber:
kumpulkan keadaan → pilih metode → deploy → verifikasi, plus troubleshooting.

- **Keadaan proyek (masukan nyata):** git remote, tautan `.vercel/` (project.json ATAU
  repo.json = linked, sesuai sumber), CLI terpasang/terauntentikasi, tim tujuan, target
  preview vs production, branch. 4 skenario preset: linked+remote, linked tanpa remote,
  belum linked, sandbox tanpa auth.
- **Deteksi framework:** 5 isi folder (Next.js/Vite/Astro/statis/tidak dikenal) →
  preset, penanda, install, build command, output directory, catatan jebakan.
- **Env:** tabel scope production/semua, wajib/opsional, kosong/isi bisa diubah, tambah
  env baru. Env wajib kosong di scope target benar-benar menggagalkan build simulasi.
- **Metode terpilih dihitung dari keadaan:** linked+remote → git push (preview/production
  menurut branch, dengan peringatan bila branch ≠ target); linked tanpa remote →
  `vercel deploy [--prod]`; belum linked → `vercel link --scope <tim>` dulu; CLI belum
  login → fallback sandbox tanpa auth (skrip sumber dirujuk, tidak dijalankan); CLI belum
  terpasang → pasang/login dulu. Urutan perintah persis ditampilkan.
- **Simulasi deploy:** terminal bertahap (cek keadaan → link/fallback bila perlu →
  deteksi framework → unggah → build → assign domain), progress bar, kegagalan nyata
  untuk env kosong dan egress sandbox terblokir, masing-masing dengan jalan keluar
  troubleshooting. Peringatan tim salah (jebakan klasik skill) muncul di checklist + terminal.
- **Verifikasi & keluaran:** URL deployment (production tetap, preview unik per branch),
  metode, tim, framework, cek HTTP simulasi, kelengkapan env, vonis selesai/gagal.

## Bukti terukur (Chromium headless lokal, CDP, 2026-12-16)

- Awal: metode "Deploy production lewat git push"; run → URL `https://toko-web.vercel.app`,
  vonis sukses terverifikasi (`baru-sukses-production.png`).
- Skenario sandbox → metode "Fallback tanpa auth (sandbox)".
- Kosongkan `DATABASE_URL` lalu run → build gagal, vonis "Tidak ada URL deployment"
  (`baru-gagal-env.png`).
- Egress terblokir → "Gagal: egress terblokir" + troubleshooting.
- Belum linked + preview → `vercel link --scope toko-web-team --yes` lalu `vercel deploy --yes`.
- Error konsol: **0**. Overflow mobile 390: **0** (sempat 86px dari min-content grid,
  diperbaiki `minmax(0,…)` lalu diukur ulang). Screenshot diperiksa visual desktop+mobile.
- `demos/deploy-to-vercel/screenshot.png` diperbarui 1200×800 dari demo baru.

## Deviasi

Tidak ada deploy/kredensial/jaringan sungguhan: terminal, URL `.vercel.app` proyek contoh,
dan cek HTTP adalah simulasi lokal deterministik, dinyatakan terbuka di demo. Deteksi
framework disederhanakan ke lima isi folder dengan konvensi preset umum Vercel. Skrip
fallback sumber (`resources/deploy.sh`, `deploy-codex.sh`) dirujuk namanya, tidak
dijalankan dan tidak disalin. Teks SKILL.md sumber tidak disalin (tanpa lisensi eksplisit).
