# Audit 1:1 — hist-sam-ai-ugc-test

Tanggal: 2026-12-15 (WIB). Vonis: **deviasi-tercatat** (artefak asli
diverifikasi ulang dan ditampilkan apa adanya; substitusi alat terhadap
kit Sam tercatat).

## Bukti sumber vs hasil

- Sumber artefak: `~/workspace/your_files/sam-ai-ugc-test/ai-ugc-test.mp4`
  di-ffprobe ulang 2026-12-15: H.264 **1080×1920@30fps**, AAC, durasi
  **9,967 dtk**, **6.201.720 byte**, SHA256 awalan `35e92dcd` — cocok
  persis dengan katalog/dossier [VERIFIED]. Kit PDF asli ada di
  `~/workspace/user/files/Sam-AI-UGC-Kit.pdf` (1.768.152 byte); isinya
  tidak disalin (milik Sam/@sammgrowth).
- Frame sumber t=1,5/3,5/5,8/6,8/8,8
  (`hist-sam-ai-ugc-test-sumber-frame.png`): Ask (caption pertanyaan) →
  Show (overlay tiga wajah sheet, caption "I start with this photo") →
  Return (wajah penuh, "and keep the face the same"). Cacat sumber terlihat
  apa adanya: overlay sheet punya **pita putih atas-bawah** dari crop.
- Hasil: `hist-sam-ai-ugc-test-hasil.png` + `hist-sam-ai-ugc-test-hasil-frame.png`
  (4 beat diklik berurutan), viewport 1280×800.

## Perbedaan yang ditemukan + perbaikan

1. Demo lama krem kertas datar, gambar 4:5 terpotong. Ditulis ulang jadi
   ruang edit gelap: bingkai ponsel 9:16 dengan label "PRESENTER AI ·
   FIKTIF", caption pill per beat mengikuti naskah, chip spesifikasi final
   (resolusi/durasi/ukuran/SHA/alat), dan **timeline Ask/Show/Return**
   4/3/3 dengan playhead berputar 9,967 dtk (durasi final persis).
2. Gambar asli Creator/Sheet/Start tetap tertanam apa adanya (tidak
   diganti stok/AI baru).
3. Uji headless: 4 beat berpindah + caption ponsel berganti, 0 error
   console, mobile 390px overflow-x 0.

## Deviasi + sebab

- Terhadap kit Sam: generator Muse + FFmpeg menggantikan Google Flow
  (Nano Banana/Omni Flash) + CapCut; overlay t=5,0–7,3 lebih pendek dari
  pola kit 4–7 dan memakai crop tiga wajah; berkas Turn tidak ada;
  koreksi warna −3/+2/−6 dan uji pace 1,15× tidak diterapkan; sheet baris
  atas terpotong lutut + garis panel (melanggar syarat kit).
- Kesamaan suara antar klip belum terverifikasi telinga (tool tidak terima
  referensi audio) — tetap dinyatakan, tidak ditutup-tutupi visual baru.
- Demo menampilkan still + timeline, bukan memutar MP4 final (video besar
  tidak disalin ke repo; path asli disebut).

## Vonis

**deviasi-tercatat.** Artefak dan parameter terverifikasi; deviasi alat
dan cacat sheet/overlay tercatat apa adanya.
