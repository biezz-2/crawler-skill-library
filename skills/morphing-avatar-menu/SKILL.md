---
name: morphing-avatar-menu
description: Komponen avatar-ke-menu morphing di React + Motion: avatar lingkaran membesar jadi kartu menu akun dengan dual layoutId ("card" dan "avatar"), satu spring bersama, fade-in konten tertunda 180ms, exit konten-dulu 120ms.
---

# Morphing Avatar Menu

Avatar lingkaran berubah jadi kartu menu akun sebagai satu objek fisik yang kontinu,
bukan popover lepas. Yang bermorf hanya permukaan luar dan foto avatar yang dibawa
bersamanya; teks dan baris menu tidak pernah ikut bermorf, hanya memudar.

Ringkasan orisinal berbahasa Indonesia dari skill `morphing-avatar-menu` di koleksi
julianromli/ai-skills (dibaca 2026-12-15, diverifikasi ulang 2026-12-16). Teks sumber
tidak disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/morphing-avatar-menu.md`. Demo: `demos/morphing-avatar-menu/index.html`.

## Kapan dipakai, kapan dilewati

- Menu akun/profil sesekali (diklik beberapa kali per sesi) dan proyek sudah memakai
  Motion → pakai resep dual `layoutId` ini.
- Menu frekuensi tinggi (command palette, power tool 100+ kali/hari, pemicu shortcut)
  → lewati morph; buka seketika atau popover scale(0,96) + opacity 150 ms.
- Proyek belum memakai Motion → jangan pasang Motion hanya untuk satu menu; pakai
  popover CSS clip-path + opacity.

## Arsitektur inti

1. Permukaan luar: tombol avatar tertutup dan kartu menu terbuka berbagi satu
   `layoutId` kartu; Motion memproyeksikannya sebagai satu kotak yang membesar dari
   lingkaran jadi kartu.
2. Foto avatar: `layoutId` sendiri di kedua keadaan; tetap lingkaran, tidak pernah
   meregang jadi persegi, meluncur ke tempat istirahatnya di header kartu (kanan-atas
   bila jangkar kanan).
3. Id unik per instans: awali kedua `layoutId` dengan `useId()` (atau `LayoutGroup`);
   id yang bertabrakan membuat avatar terbang melintasi layar.

## Koreografi persis

- Kartu + avatar (pemeran utama, berpasangan): spring identik. Ekspresif/konsumen:
  duration 0,5, bounce 0,25. Padat/B2B/sering: duration 0,35, bounce 0.
- Konten menu (teks header + baris): masuk opacity 0→1 delay 180 ms, durasi 200 ms
  easeOut — menunggu membuat kotak hampir selebar penuh dulu sehingga teks tidak
  terjepit. Keluar opacity 1→0 durasi 120 ms easeIn, membersihkan teks sebelum kotak
  menyusut (kartu mulai menyusut setelah ~100 ms).
- Baris menu individual: statis. Tanpa stagger, slide, atau blur; satu entrance per
  kontainer karena stagger memperlambat tiap buka ulang.

## Aturan implementasi

- `borderRadius` inline di kartu (9999 tertutup → 20 terbuka) dan 9999 di avatar,
  bukan hanya class: koreksi skala FLIP Motion hanya membaca nilai inline, tanpanya
  sudut melengkung oval di tengah morph.
- Kunci lebar konten dalam (mis. 260 px selebar kartu terbuka) + `overflow-hidden` di
  kartu, agar teks tidak reflow baris demi baris saat kotak berubah ukuran.
- Jangkar di sudut pemicu: kontainer relatif seukuran avatar tertutup, kartu terbuka
  absolut di sudut yang sama (kanan-atas untuk avatar header kanan), mengembang
  menjauhi tepi layar.
- Tanpa animasi muat pertama: `initial={false}` pada AnimatePresence.
- Tutup bisa diinterupsi: simpan timer penunda penyusutan di ref, bersihkan saat
  dibuka lagi/unmount; klik di tengah tutup langsung membalik tanpa kedip.
- Reduced motion selalu: transisi durasi 0 di kedua elemen bersama dan lewati delay
  konten, menu bertukar seketika.

## Aksesibilitas

- Target sentuh avatar minimal 40–44 px (padding tak terlihat bila lingkaran visual
  32–36 px), `aria-haspopup="menu"` + `aria-expanded`.
- Esc menutup dan mengembalikan fokus ke tombol avatar; klik di luar menutup tanpa
  menjebak fokus.
- Nama/email panjang ter-truncate rapi (`min-w-0` + truncate) tanpa melebarkan kartu.
- Uji klik buka → tutup → buka cepat di tengah animasi: tanpa keadaan macet, teks
  terjepit, atau sudut oval.

## Masukan

- React + Motion (`motion/react` atau `framer-motion`) yang sudah ada di proyek
- Data pengguna (nama, email, URL avatar) dan item menu akun

## Keluaran

- Menu morphing yang terasa satu objek: lingkaran membesar jadi kartu, avatar
  meluncur ke header, teks muncul setelah lebar hampir penuh

## Contoh pakai

Klik avatar di header: lingkaran membesar jadi kartu akun 260 px, avatar berhenti di
kanan-atas kartu, nama/email dan baris menu memudar masuk setelah 180 ms.

## Jebakan umum

- Spring kartu dan avatar tidak identik terasa lepas, bukan satu objek
- Teks muncul saat kotak masih sempit terlihat terjepit dan terpotong
- Bounce besar di UI enterprise yang padat
- `borderRadius` hanya dari class → sudut oval di tengah morph
- Lebar konten tidak dikunci → teks reflow selama kotak membesar
- `layoutId` tanpa awalan unik → avatar instans lain ikut terbang
- Stagger baris menu memperlambat setiap buka ulang

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/morphing-avatar-menu
  (pola diadaptasi sumber dari @Nil_phy_dreamer; aturan gerak/aksesibilitas Emil Kowalski)
- Lisensi: tidak ada lisensi eksplisit (tanpa LICENSE root/folder) — entri ini
  ringkasan orisinal + atribusi; teks/kode sumber tidak disalin.
- Deviasi demo perpustakaan: simulasi vanilla JS satu berkas, bukan React + Motion;
  proyeksi `layoutId` ditiru manual dari satu progress spring dan pemetaan
  bounce→redaman adalah aproksimasi. Parameter timing persis resep sumber.
