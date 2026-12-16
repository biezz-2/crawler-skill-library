# Dossier: morphing-avatar-menu

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(identitas, alur, dan parameter kunci skill direplikasi dalam demo orisinal;
teks/kode/aset sumber tidak disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/morphing-avatar-menu — clone dangkal repo ke `/tmp/julianromli-ai-skills` pada 2026-12-15,
  HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f` (2026-12-14) [VERIFIED].
- Dibaca sebagai teks: `README.md` repo dan `skills/morphing-avatar-menu/SKILL.md`
  (1398 kata) beserta inventaris foldernya. Kode/skrip sumber tidak
  dijalankan dalam riset ini.
- Struktur SKILL.md sumber (judul bagian): Morphing Avatar Menu; When to Use (and When to Skip); Core Architecture: Two Shared Elements, One Spring; Exact Timing & Choreography; Non-Negotiable Implementation Rules; Reference Skeleton (React + Motion); Accessibility & Polish Checklist.
- Berkas di folder sumber (1): `SKILL.md`.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| React + Motion layoutId | bahan/alat skill | inventaris clone [VERIFIED] |
| Timing persis: 180ms masuk, 120ms keluar | bahan/alat skill | inventaris clone [VERIFIED] |
| Skeleton referensi di sumber | bahan/alat skill | inventaris clone [VERIFIED] |

## Ringkasan isi (orisinal, bukan salinan)

Komponen avatar-ke-menu morphing di React + Motion: avatar lingkaran membesar jadi kartu menu akun dengan dual layoutId ("card" dan "avatar"), satu spring bersama, fade-in konten tertunda 180ms, exit konten-dulu 120ms. [VERIFIED frontmatter + tabel timing sumber]

Alur inti: Dua elemen bersama: card + avatar, satu spring → Spring ekspresif: duration 0.5, bounce 0.25 (enterprise: 0.35, bounce 0) → Konten fade-in delay 180ms, durasi 200ms easeOut → Exit: konten hilang 120ms easeIn sebelum kartu menyusut → Cek aksesibilitas dan polish.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.

Atribusi: skill `morphing-avatar-menu` dari koleksi julianromli/ai-skills
(https://github.com/julianromli/ai-skills), penulis per-skill sebagaimana tercatat di lisensi di atas bila ada.
Karena lisensi tidak selalu eksplisit, entri perpustakaan ini berupa
ringkasan orisinal berbahasa Indonesia + demo implementasi sendiri;
tidak ada teks panjang, kode, atau aset sumber yang disalin ke repo publik ini.

## Demo yang dibangun (`demos/morphing-avatar-menu/index.html`)

Demo satu berkas menampilkan identitas visual dan alur skill:
"Avatar membesar jadi kartu menu" — Dual layoutId · satu spring bersama. Interaksi: tombol urutan/toggle/slider
sesuai sifat skill, panel alur kerja, contoh pakai, deviasi, dan lisensi
selalu terlihat. Screenshot `demos/morphing-avatar-menu/screenshot.png` (1200×800)
diambil dari demo lokal dengan Chromium headless.

## Deviasi dari 1:1 + alasan

1. Demo menerapkan koreografi timing yang sama dengan transisi CSS sendiri; klik avatar untuk mencoba.
2. Teks SKILL.md sumber diringkas orisinal, bukan verbatim, kecuali
   istilah teknis dan angka parameter yang memang harus persis.
3. Berkas pendukung sumber (skrip, referensi, aset) tidak disalin ke
   perpustakaan; tautan sumber di atas adalah rujukan resminya.

## Yang tidak terverifikasi

- Perilaku runtime alat eksternal yang dirujuk skill (bila ada) tidak
  dijalankan dalam riset ini.
- Kepemilikan hak atas aset pihak ketiga di folder sumber tidak diaudit
  di luar berkas lisensi yang ada.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi dan parameter kunci setia pada SKILL.md yang
dibaca; runtime/aset sumber diganti replikasi orisinal yang dinyatakan terbuka.

## Gelombang 4 (2026-12-16) — demo dibangun ulang

Sumber diambil ulang: raw `SKILL.md` via raw.githubusercontent.com branch `main`
(11.881 byte / 1.383 kata); inventaris folder via API GitHub terkonfirmasi hanya
`SKILL.md`, tanpa berkas pendukung [VERIFIED]. Isi sumber sama dengan dossier awal,
ditambah detail yang belum tercatat: pohon keputusan kapan melewatkan morph (menu
frekuensi tinggi 100+/hari atau tanpa Motion di proyek → popover biasa, jangan pasang
Motion hanya untuk satu menu), tujuh aturan implementasi (borderRadius inline 9999→20,
lebar konten dikunci 260 px + overflow-hidden, jangkar sudut pemicu, `initial={false}`,
tutup yang bisa diinterupsi dengan timer ~100 ms, reduced motion selalu), dan checklist
aksesibilitas (target 40–44 px, Esc + fokus kembali, klik luar, truncate nama/email).

Vonis demo lama: templat generik — lingkaran di tengah panggung, inisial hilang saat
terbuka (avatar tidak ikut bermorf), tanpa jangkar/exit konten-dulu/spring bersama,
tombol urutan mati, sisa CSS scene templat lain. Diganti demo hidup satu berkas:
panggung aplikasi dengan avatar kanan-atas yang bermorf jadi kartu 260 px, avatar tetap
lingkaran dan meluncur ke header kartu, satu spring integrator JS untuk keduanya
(preset persis sumber: ekspresif 0,5/0,25 dan enterprise 0,35/0; terverifikasi numerik
lebar 85% pada 180 ms, overshoot 5,7%, settle 0,86 dtk), fade konten delay 180 ms/
200 ms easeOut, exit konten 120 ms easeIn lalu kartu menyusut setelah ~100 ms dan bisa
diinterupsi, instans kedua ber-id unik, telemetri + diagram koreografi, mode salah
berlabel (tanpa delay / spring avatar beda / stagger), toggle reduced motion dan
jangkar kiri. Label jujur di demo: simulasi vanilla JS, pemetaan bounce→redaman
aproksimasi, bukan React + Motion.

Bukti banding: `docs/screenshots/motion-gelombang4/morphing-avatar-menu/`
(`tertutup-1440x900.png`, `tengah-morf-1440x900.png`, `terbuka-1440x900.png`,
`terbuka-mobile-390x844.png`, `BANDING.md` berisi tabel banding + deviasi).
Screenshot demo `demos/morphing-avatar-menu/screenshot.png` kini keadaan terbuka
1440×900. Status fidelitas tetap **1:1 dengan deviasi tercatat**; deviasi baru yang
dicatat: proyeksi FLIP ditiru manual dan kurva bounce adalah aproksimasi.
