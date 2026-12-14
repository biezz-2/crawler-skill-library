# Dossier: gpt-astra-motion-studio-course

Penulis sumber: @slash1sol. Judul katalog: "GPT-6.3 Astra: How to Turn It Into a Motion Studio (Full Course)".
Sumber: https://x.com/slash1sol/status/2132187700958572639
Tanggal riset: 2026-12-15. Status fidelitas: **partial terhalang**.

## Sumber yang benar-benar dicoba/dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://x.com/slash1sol/status/2132187700958572639 (browser.open) | 2026-12-15 | GAGAL persis: `browser.open failed: Domain x.com is blocked by policy`. Artikel tidak terbaca; tidak diakali lewat mirror. |
| Pencarian "slash1sol Motion Studio Astra full course" + judul | 2026-12-15 | Tidak ada kutipan/arsip publik artikel slash1sol yang ditemukan [VERIFIED sebatas pencarian ini]. Hasil terdekat adalah pos orang lain (Movez @0xMovez, 20 repo) — BUKAN artikel ini, tidak boleh diatribusikan ke slash1sol. |
| https://news.sulat.com/2026/12/14/motion-studio-stack/ | 2026-12-15 | Terbuka [VERIFIED sebagai artikel Sulat tentang Movez]. Dipakai hanya sebagai konteks ekosistem, diberi label jelas bukan bahan slash1sol. |
| https://digcy.com/blog/gpt-6-3-astra-for-designers | 2026-12-15 | Terbuka; ringkasan sekunder pengumuman OpenAI [LIKELY]. |

## Bahan penulis yang terbukti

Hanya judul dari meta katalog [VERIFIED sebatas meta] dan topiknya: merangkai GPT-6.3 Astra menjadi motion studio, format "full course". Pembagian peran agen, tool, prompt, library, versi, dan aset yang disebut slash1sol: **tidak terbaca sama sekali**. Tidak ada prompt penulis yang bisa disalin.

## Bahan dasar terverifikasi (modelnya, bukan artikelnya)

- GPT-6.3 Astra dirilis OpenAI 11 Des 2026 [LIKELY — konsisten di beberapa sumber sekunder yang mengutip pengumuman resmi; halaman resmi OpenAI tidak dibuka langsung di riset ini]: ChatGPT Work + Codex (Plus/Pro/Business/Edu/Enterprise, bertahap), API id `gpt-6.3-astra`, harga API $8/$40 per 1M token input/output, output teks saja (image generation/Realtime tidak didukung di API).
- Kemampuan relevan motion [LIKELY]: persepsi audio+video langsung (bukan transkrip/still saja), bisa meninjau ulang potongan detik pada frame rate lebih tinggi; Persistent mode di Codex (kerja berjam-jam, s.d. ~24 jam/turn); klaim vendor "lebih baik membuat/mengedit video dan animasi" berarti menulis kode/file yang menghasilkan animasi, bukan model video generatif.
- Peringatan vendor yang dikutip sekunder: analisis video "can be incomplete or inaccurate" — timestamp/easing dari model adalah petunjuk cek, bukan vonis.

## Konteks ekosistem (bukan slash1sol — jangan dicampur)

Stack 20 repo Movez yang diperiksa Sulat (14 Des 2026) menunjukkan bentuk motion studio Astra yang beredar saat itu: Codex CLI (Apache-2.0, versi uji 0.177.4) sebagai harness, satu renderer (Remotion plugin 12 skill ATAU HyperFrames HTML+GSAP), LottieFiles motion-design skill (MIT) untuk timing/easing, $speech (butuh OPENAI_API_KEY), Whisper (MIT) untuk caption, FFmpeg (LGPL/GPL) untuk encode; urutan rantai "skill, scene, motion, sound, final cut". Uji Sulat: brief 15 detik 1920×1080 30fps selesai ±7 menit, Remotion merender 450 frame. Sora sample app di daftar itu mati (Videos API ditutup 24 Sep 2026 menurut Sulat) — contoh kenapa daftar repo hype wajib diverifikasi satu per satu. Semua ini [VERIFIED sebagai isi artikel Sulat], [GUESS] bila diklaim sebagai isi kursus slash1sol.

Lisensi renderer [LIKELY dari perbandingan publik Nov 2026]: HyperFrames Apache-2.0 tanpa fee render; Remotion lisensi sendiri — gratis individu/nonprofit/perusahaan ≤3 karyawan, di atasnya Company License (Creators $25/seat/bulan atau Automators $0.01/render min $100/bulan). Cek ulang sebelum produksi berbayar.

## Parameter desain/animasi terukur dari sumber

Tidak ada dari artikel slash1sol (tidak terbaca). Angka 15s/1080p/30fps/450 frame di atas adalah parameter uji Sulat, bukan kursus ini.

## Lisensi

Artikel X: tidak ada lisensi pakai ulang terbaca. Model: langganan/API OpenAI berbayar. Tool ekosistem: per repo seperti di atas.

## Tidak terverifikasi / deviasi

- Seluruh kurikulum, peran agen, prompt, dan contoh hasil slash1sol: belum terverifikasi.
- Demo lama dibiarkan (pipeline storyboard konsep orisinal berlabel sebagian terverifikasi). Tidak dibangun ulang 1:1 karena tidak ada sumber visual/teks yang bisa diukur.
- Yang dibutuhkan dari live browser Maringai: buka artikel login, salin daftar bab/peran/tool/prompt persis, screenshot contoh hasil + media, catat tanggal dan apakah ada tautan repo/kit (gratis/berbayar).

## Status fidelitas

**partial terhalang** — artikel tidak terbaca (x.com terblokir policy); yang terverifikasi hanya judul/meta dan bahan dasar model dari sumber sekunder.
