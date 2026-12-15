# Audit 1:1 — thinkui

Tanggal: 2026-12-15 (WIB). Vonis: **deviasi-tercatat** (identitas visual
sumber kini terukur dan diikuti; bukan landing page salinan, mock orisinal,
tanpa akun/kunci MCP).

## Bukti sumber vs hasil

- Sumber dibuka ulang: `https://thinkui.xyz/` HTTP 200, 79.018 byte HTML.
  Karena browser headless subagen tidak bisa menembus proxy egress, halaman
  + 44 asetnya (CSS/font/gambar/JS) diunduh via curl ke mirror lokal `/tmp`
  lalu dirender headless — screenshot sumber adalah render aset asli,
  bukan tangkapan live. Tinggi halaman sumber 8.808px @1280.
- Token terukur dari CSS asli (`assets/css/site.css`): `--bg:#141414`,
  `--cream:#f0dcc8`, `--text:#f7f7f7`, font Instrument Sans, display
  `clamp(44px,7.2vw,92px)`. Computed style hero: h1 92px/500
  rgb(247,247,247), body rgb(20,20,20). Hero: kabut plum/magenta, nav pill
  kaca, CTA pill krem, slider perbandingan Without/With ThinkUI, baris
  statistik korpus, harga, galeri Motion.
- Screenshot viewport sama 1280×800:
  `docs/screenshots/audit-1-1/thinkui-sumber.png` vs `thinkui-hasil.png`,
  plus `thinkui-hasil-slider.png` (slider digeser ke 22%).

## Perbedaan yang ditemukan + perbaikan

1. **Demo lama salah identitas total**: kertas koran krem + serif Georgia +
   merah bata, padahal sumber gelap #141414 + krem + plum + Instrument Sans.
   Dossier lama jujur menyebut visual tidak terukur — kini terukur, demo
   ditulis ulang mengikuti token sumber.
2. Interaksi sumber yang hilang kini ada: slider perbandingan seret
   (Without/With) dengan mock generik ungu vs mock bukti, nav pill kaca,
   CTA pill krem, kabut plum prosedural beranimasi drift, statistik korpus
   resmi (1.565/277/3.802/1.698/1.114/119), fine-print trial mono uppercase.
3. Konten meja kerja lama dipertahankan (perutean 4 pertanyaan ke tool,
   batang corpus_stats, blok konfigurasi, tabel harga) dengan kulit gelap
   yang sama.
4. Uji headless: slider berfungsi (clip-path + handle), 0 error console,
   mobile 390px overflow-x 0 setelah perbaikan `min-width:0` pada grid
   konfigurasi/harga dan tabel yang bisa digeser.

## Deviasi + sebab

- Teks diterjemahkan/diolah Bahasa Indonesia; judul hero mengikuti janji
  sumber ("UI agenmu berhenti terlihat vibecoded").
- Font: stack `"Instrument Sans",system-ui` tanpa membundel berkas font —
  di mesin tanpa Instrument Sans jatuh ke system-ui (bentuk mirip, bukan
  identik). Kabut digambar gradien CSS, bukan aset fog sumber.
- Mock dashboard digambar sendiri; screenshot study-only sumber tidak
  disalin. Galeri Motion 36 animasi tidak direkreasi (Pro/berbayar).
- Kualitas hasil MCP nyata tetap belum teruji: tanpa akun/kunci (aturan:
  jangan daftar/beli).

## Vonis

**deviasi-tercatat.** Struktur, angka, harga, tool, dan kini identitas
visual mengikuti sumber terukur; sisanya deviasi di atas.
