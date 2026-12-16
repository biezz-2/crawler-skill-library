# Banding demo hist-skill-mission-lead — histori gelombang 1

Tanggal: 2026-12-16. Sumber: `~/workspace/custom-skills/mission_lead/SKILL.md`
(3.383 byte, SHA256 `6b997bf2d7782cd11986b53b62d728e3f1e76cdccdd88540b6d1b4188459753b`)
+ `skill.yaml` (238 byte) — dibaca utuh ulang, ukuran/hash cocok dossier.
Aset histori milik Maringai, tanpa LICENSE. Bagian "Available connectors" di
akhir SKILL.md adalah konteks Muse, bukan aturan misi — tidak dijalankan
sebagai alur (dicatat di demo + dossier).

## Vonis demo lama: peragaan checkbox, bukan misi yang dijalankan

- `00-sebelum-screenshot-lama.png` — demo lama (9.691 byte) menampilkan definisi
  selesai contoh + 6 checkbox berurutan + 6 kartu aturan. Status berubah hanya
  karena kotak dicentang; tidak ada cek yang dieksekusi, tidak ada bukti yang
  dihasilkan, tidak ada gerbang yang benar-benar menghentikan langkah, tidak
  ada laporan yang disusun dari keadaan misi.
- Audit 2026-12-15 sudah melengkapkan aturan yang hilang sebagai kartu teks;
  gelombang ini mengubahnya dari teks yang dibaca menjadi alur yang dijalankan.

## Demo baru

Konsol misi 5 fase terkunci berurutan (DEFINE DONE → PLAN + CEK → EXECUTE →
VERIFY → STATUS), identitas krem/hijau demo lama dipertahankan. Contoh misi
fiktif berlabel (spot 15 detik) terisi agar langsung bisa dijalankan; semua
isian fase 1–2 boleh diubah.

1. **Hasil + definisi selesai** — tujuan dan artefak dalam dua baris wajib,
   asumsi reversibel dinyatakan terbuka (tambah/hapus), cek pembukti dipilih
   dari daftar skill (tes, frame render, hash, screenshot, keadaan live, angka
   terlacak), deadline/stopping condition + laporan bila tercapai dulu, dan
   uji hitung klaim frame sebagai tantangan asumsi tak realistis (klaim
   1.000 frame untuk 15 dtk × 60 fps ditolak sebelum misi mulai).
2. **Rencana bercek** — 6 langkah bernomor dengan cek masing-masing; sumber
   daya (repo/mesin/akun/file sama vs riset independen), mode serial/paralel,
   gerbang persetujuan, dan penanda bukti tersulit bisa diubah. Validasi
   menolak: langkah tanpa cek, bukti tersulit bukan langkah 1, dua langkah
   paralel menyentuh sumber daya sama. Perubahan cakupan eksplisit
   ditambah/dibuang/di luar. Langkah tambahan bisa ditambah (wajib bercek).
3. **Eksekusi** — cek benar-benar dieksekusi di browser: 900 frame mini
   digambar dan dihitung di canvas (= 15 × 60), total beat dijumlah
   (2,5+3+4+3,5+2 = 15,0), durasi VO diukur dari kata (19 ÷ 2,5 = 7,6 dtk),
   hash SHA-256 manifes artefak dihitung via crypto.subtle. Langkah ekspor
   sengaja melaporkan gagal dulu; tombol inspeksi membuktikan artefak
   sebenarnya ada (laporan gagal ≠ tidak ada yang terjadi), pendekatan diubah,
   ulangi lolos. Langkah terbit berhenti di gerbang persetujuan → status
   NEEDS INPUT + izin persis yang membukanya; langkah lain yang tidak
   terhalang tetap selesai. Progres selesai/berjalan/tersisa + waktu berjalan
   nyata, tanpa mengarang waktu selesai.
4. **Verifikasi** — kriteria diambil dari cek pembukti yang dikunci fase 1,
   masing-masing dengan buktinya; terverifikasi dipisahkan dari belum teruji
   (screenshot jujur mulai sebagai belum teruji); kriteria gagal memblokir
   laporan sampai diperbaiki dan dicek lagi.
5. **Laporan** — hasil/artefak/di mana/cara pakai/terverifikasi/belum
   teruji/terbuka/langkah berikut, diakhiri satu baris status yang dihitung
   dari keadaan (DONE hanya bila semua kriteria terverifikasi; UNTESTED bila
   masih ada belum teruji; NEEDS INPUT saat terhalang gerbang). Bisa disalin.

Ditambah tabel peta aturan skill → tempatnya dijalankan di demo, dan catatan
deviasi jujur di halaman.

## Bukti

- `00-sebelum-screenshot-lama.png` — demo lama (checkbox + kartu aturan).
- `01-desktop-awal-definisi.png` — fase 1, stepper 5 fase, status UNTESTED.
- `02-desktop-rencana-ditolak-paralel-bentrok.png` — rencana ditolak: langkah
  2 dan 4 paralel menyentuh "file sama".
- `03-desktop-ekspor-gagal-inspeksi.png` — laporan gagal ekspor + tombol
  periksa keadaan aktual.
- `04-desktop-gerbang-needs-input.png` — langkah terbit terhalang gerbang,
  status NEEDS INPUT.
- `05-desktop-eksekusi-tuntas.png` — 6/6 lolos, strip 900 frame, log misi,
  hash SHA-256 manifes.
- `06-desktop-verifikasi.png` — kriteria fase 1 dengan bukti, terverifikasi vs
  belum teruji terpisah.
- `07-desktop-laporan-untested.png` — laporan lengkap, STATUS: UNTESTED
  (screenshot belum teruji).
- `08-desktop-laporan-done.png` — semua kriteria terverifikasi, STATUS: DONE.
- `09-mobile-390-awal.png`, `10-mobile-390-rencana.png` — mobile 390px.
- `demos/hist-skill-mission-lead/screenshot.png` diperbarui 1200×800 via
  `scripts/demo_screenshots.py hist-skill-mission-lead` (48 KB).

## Verifikasi (Chromium headless shell, CDP, simulasi klik penuh)

- Klaim frame salah (1.000) ditantang dan mengunci fase 1; diperbaiki ke 900
  baru bisa lanjut.
- Rencana paralel bentrok ditolak dengan pesan persis; diserialkan → lolos.
- Dependensi: tombol langkah 2 nonaktif sebelum langkah 1 tercek.
- Ekspor gagal → inspeksi menunjukkan manifes + awalan hash → ulangi lolos;
  hash penuh di halaman cocok dengan hitungan independen
  `printf 'spot-15s.mp4|1920x1080@60|900frame|15s' | sha256sum`
  = `58ac5e088e65cad5f87404560719f9be2c792b17acf3a295cbf8a9b7d9e8de2d`.
- Gerbang terbit tanpa izin → NEEDS INPUT + panel blocker; izin dicentang →
  blocker terbuka, langkah lolos, progres 6/6.
- Verifikasi: tes/frame/hash terverifikasi, screenshot belum teruji →
  laporan UNTESTED; screenshot ditandai terverifikasi → laporan DONE.
- Overflow horizontal: 1440px = −15 (selisih scrollbar), 390px = −15/0.
- Konsol bersih: tanpa error/exception selama seluruh alur.
- Screenshot desktop + mobile diperiksa visual sendiri: tidak ada teks
  tenggelam/terpotong, tidak ada wilayah kosong janggal.

## Deviasi

1. Misi spot 15 detik fiktif berlabel contoh; tidak ada video sungguhan
   ter-render di mesin mana pun dan tidak ada yang benar-benar diterbitkan.
   Yang nyata adalah cek di browser: frame digambar/dihitung, beat dijumlah,
   VO diukur, hash dihitung. Itu membuktikan alur misinya, bukan artefaknya.
2. Angka loudness (−14 LUFS / −1 dBTP) contoh berlabel, bukan hasil ukur;
   langkah riset dan langkah tambahan manual tidak bisa diverifikasi demo
   di luar browser — dinyatakan terbuka di bukti langkahnya.
3. Status huruf besar (DONE/UNTESTED/NEEDS INPUT) mengikuti mode /mission
   Maringai; skill asli menulisnya kecil — dicatat di demo.
4. Deadline ditampilkan dan dicatat di log, tetapi demo tidak menghentikan
   misi otomatis saat deadline lewat (misi contoh selesai dalam hitungan
   detik); stopping condition ditegakkan sebagai syarat definisi, bukan timer
   pemutus.
5. Tanpa LICENSE (milik Maringai); teks aturan diringkas orisinal berbahasa
   Indonesia, bukan salinan SKILL.md.

Status fidelitas: **1:1 dengan deviasi tercatat** — seluruh aturan prosedural
skill asli kini dijalankan sebagai alur interaktif, bukan hanya ditampilkan.
`data/catalog.json` tidak diedit; tidak commit/push.
