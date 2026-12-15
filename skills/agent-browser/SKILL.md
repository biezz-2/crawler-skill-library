---
name: agent-browser
description: Skill otomasi browser untuk agen: navigasi, isi formulir, klik, screenshot, dan ekstraksi data lewat CLI dengan snapshot aksesibilitas ber-ref (@e1, @e2) agar interaksi tidak bergantung selector rapuh.
---

# Agent Browser

Skill otomasi browser untuk agen: navigasi, isi formulir, klik, screenshot, dan ekstraksi data lewat CLI dengan snapshot aksesibilitas ber-ref (@e1, @e2) agar interaksi tidak bergantung selector rapuh.

Ringkasan orisinal berbahasa Indonesia dari skill `agent-browser` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/agent-browser.md`. Demo: `demos/agent-browser/index.html`.

## Alur kerja

1. Buka URL target dan tunggu halaman stabil
2. Ambil snapshot; catat ref elemen yang akan disentuh
3. Rangkai perintah (buka + tunggu + snapshot) dalam satu panggilan bila bisa
4. Untuk login: pakai state terautentikasi yang tersimpan, jangan ketik ulang kredensial
5. Verifikasi hasil dari teks/status halaman, bukan dari asumsi klik berhasil

## Masukan

- URL target dan tujuan tugas
- State autentikasi bila halaman butuh login
- Kriteria selesai yang bisa dicek di halaman

## Keluaran

- Snapshot elemen ber-ref
- Screenshot dan data terekstrak
- Laporan status tugas browser

## Contoh pakai

Agen membuka halaman checkout, mengisi formulir dari ref snapshot, lalu membaca nomor pesanan sebagai bukti selesai.

## Bahan / alat

- CLI agent-browser (npx)
- Snapshot aksesibilitas @ref
- Referensi: authentication, commands, profiling, proxy, session, snapshot-refs, video-recording

## Jebakan umum

- Mengklik ref lama setelah halaman berubah; snapshot ulang dulu
- Menulis kredensial ke perintah/log
- Menganggap klik berhasil tanpa membaca status akhir

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/agent-browser
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: CLI asli tidak dijalankan di demo (butuh browser + paket eksternal); demo memvisualkan snapshot @ref dan urutan interaksinya dengan markup sendiri.
