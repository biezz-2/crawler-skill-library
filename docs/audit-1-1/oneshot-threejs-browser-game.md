# Audit 1:1 — oneshot-threejs-browser-game

Tanggal audit: 2026-12-15. Slug saja; `catalog.json` tidak disentuh, tidak commit.

## Batasan eksekusi (berlaku untuk keempat slug audit ini)

Perintah `exec` pertama di repo memicu peringatan risiko eksekusi sistem:
konten repo tidak boleh dijalankan/dibuka di editor/git tanpa persetujuan
eksplisit pengguna. Karena itu audit ini **hanya baca teks** (dossier, skill,
demo `index.html`, screenshot lama `demos/<slug>/screenshot.png` dilihat
sebagai gambar) + buka sumber sah via fetch teks web. **Screenshot baru
sumber-vs-hasil di `docs/screenshots/audit-1-1/` dan perbaikan kode TIDAK
dilakukan** — keduanya butuh menjalankan demo/browser atas konten repo.
Subagent ini juga tidak punya live browser. Bagian "Perbaikan" di bawah
adalah usulan persis siap diterapkan setelah izin diberikan, bukan klaim
sudah diperbaiki. Tidak ada beli/daftar/gated/salin berbayar.

## Bukti yang benar-benar dibuka

- `research/oneshot-threejs-browser-game.md`, `skills/oneshot-threejs-browser-game/SKILL.md`,
  `demos/oneshot-threejs-browser-game/index.html` (teks penuh),
  `demos/oneshot-threejs-browser-game/screenshot.png` (dilihat).
- Sumber sah dibuka ulang 2026-12-15: https://gpt6-3-library.vercel.app/data.json
  (`meta.updated 2026-12-13`, `count 528`) [VERIFIED]. Klaster cocok dossier:
  @theo "Slopwater" 30,0 dtk views 804.182 tanpa prompt; @mindblown_ai balap
  formula Three.js 66,7 dtk views 501.827 tanpa prompt; @TokenGremlin RPG
  gotik 55,5 dtk views 643.138, kota perang 42,7 dtk klaim 50 menit/2% kuota,
  dunia sepeda 50,9 dtk views 1.758.395 **berprompt thread**; @norio scene
  Three.js 20,1 dtk views 1.379.118, catatan sign terbalik + Z-fighting;
  @skirano 75,0 dtk views 663.823 berprompt thread.
- Prompt sepeda di data.json lebih panjang dari kutipan demo: lanjutannya
  menyebut estetika Studio Ghibli, awan volumetrik, vegetasi dinamis,
  cinematic lighting, fisika sepeda mulus, jubah merah mengalir [VERIFIED
  dari data.json; diringkas di sini, tidak disalin penuh ke demo].
- Video/game penulis **tidak** ditonton/dimainkan (sama seperti dossier);
  frame sumber tidak dibandingkan. Frame hasil = screenshot lama + analisis
  timing kode.

## Perbedaan sumber vs hasil

1. **Stack**: sumber Three.js 3D third-person; demo canvas 2D 920×540 offline.
   Di screenshot lama: jalan tanah strip perspektif datar, bukit satu lapis,
   bunga matahari kecil jarang, kastel melayang flat di kanan atas, pesepeda
   stick-figure tampak belakang + jubah merah + topi jerami. Tidak ada
   volumetrik/cinematic lighting/vegetasi dinamis/fisika sepeda — awan hanya
   3 elips putih, tiang listrik tipis dengan kabel nyaris tak terlihat.
2. **Gameplay karangan pola**: HUD Skor/jarak/hati, kumpul bunga +25, batu
   −1 dari 3 hati, lajur −0,72/0/0,72, spawn 650–1.150 ms, kecepatan
   3,2 +0,45/250 m — tidak ada di prompt/metadata sumber. Jujur dilabeli
   pola di halaman, tapi bukan rekreasi game mana pun.
3. **Klaim skill vs kode demo tidak cocok**: SKILL.md langkah 4 menyebut
   "objek didaur ulang (object pool ±14 segmen)"; kode demo tidak punya pool
   — `items` di-push/filter, jalan 25 segmen dan 16 baris bunga digambar
   ulang tiap frame. Pembaca skill mengira demo membuktikan pool.
4. **Bug label jeda** (baca kode): `reset()` mengeset `paused=false` tapi
   tidak mengembalikan teks tombol `#pause` ke "Jeda"; jeda → Mulai/ulang
   meninggalkan label "Lanjut" padahal game jalan.
5. **Mode atraksi mengotori HUD**: sebelum mulai, `dist += dt*.012` sehingga
   jarak HUD naik sebelum permainan dimulai (screenshot lama tertangkap di
   0 m, tapi frame berikutnya tidak).
6. Prompt @skirano soal Blender/granturismo tidak terwakili visual sama
   sekali; hanya dikutip. Median 161 karakter dari dossier tidak
   diverifikasi ulang di audit ini.

## Perbaikan (usulan persis, belum diterapkan — menunggu izin eksekusi)

- `demos/.../index.html`: di `reset()` tambah `$('pause').textContent='Jeda'`.
- Pisahkan jarak atraksi dari `dist` HUD (variabel `attractDist` untuk
  `roadCenter`), atau bekukan HUD di 0 m sampai `run`.
- Samakan klaim pool: implementasikan pool item sederhana, atau ubah
  SKILL.md langkah 4 jadi "demo ini menggambar ulang; pool untuk versi
  Three.js" agar tidak overclaim.
- Setelah izin: screenshot frame game di t≈0/3/10 dtk + game-over ke
  `docs/screenshots/audit-1-1/oneshot-threejs-browser-game-*.png`, dan
  main ≥60 dtk untuk verifikasi tabrakan/skor/jeda/restart (QA skill sendiri).

## Deviasi yang sah dipertahankan

Canvas 2D offline satu file; satu game pola bukan rekreasi
Slopwater/balap/RPG/scene penulis; fisika lajur+lean; prompt dikutip pendek
berkredit; tanpa IP/merek balap. Semua sudah dinyatakan di dossier+demo.

## Vonis

**partial terhalang — tetap, bukan 1:1.** Metadata+prompt terverifikasi
ulang persis, tetapi tidak ada frame/game sumber yang bisa dibandingkan,
stack dan gameplay berbeda secara fundamental. Label dossier sudah jujur;
yang perlu dibetulkan hanya overclaim pool + dua bug kecil di atas.

## Perbaikan diterapkan 2026-12-15 (izin eksplisit Maringai)

- Bug label jeda diperbaiki: `reset()` mengembalikan teks tombol ke
  "Jeda". Terverifikasi headless: jeda → "Lanjut", Mulai/ulang → "Jeda".
- Mode atraksi dipisah: variabel `attract` untuk menggambar dunia,
  HUD `dist` tetap "0 m" sebelum mulai (terverifikasi).
- Klaim pool disamakan dengan implementasi: pool 14 objek item dibuat
  sekali dan dipakai ulang (bukan push/filter); SKILL.md langkah 4 +
  parameter acuan diperbarui menyebut pool 14 item demo ini.
- Visual ditingkatkan tetap identitas prompt sepeda: langit lebih
  jenuh + matahari berpendar, awan gumpalan bertumpuk berbayangan yang
  hanyut, bukit dua lapis (jauh berkabut), ladang bunga lebih rapat,
  kastel berdetail jendela menyala + bendera merah berkibar, jubah
  merah lebih lebar. `?play` = langsung main (untuk screenshot/QA).
- QA dimainkan headless nyata 25 detik: skor 25, jarak 600 m,
  kecepatan naik 3,2×→4,1×, tiga hati hilang, pesan game-over tampil.
- Screenshot: `demos/oneshot-threejs-browser-game/screenshot.png` +
  `docs/screenshots/audit-1-1/oneshot-threejs-browser-game-hasil.png`
  (frame bermain, bukan atraksi).
- Vonis tetap **partial terhalang**: stack/gameplay pola memang bukan
  rekreasi game sumber; yang berubah hanya bug + overclaim pool beres.
  `catalog.json` tidak diubah.
