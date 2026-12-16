# Dossier: outclass

Tanggal riset: 2026-12-15 (WIB). Status fidelitas: **1:1 dengan deviasi tercatat**
(struktur/alur/angka dari teks resmi terverifikasi; visual situs dan editor
asli tidak terukur — tidak ada screenshot/CSS yang dibuka, jadi tampilan demo
adalah mock studio sendiri, bukan klaim meniru outclass.design).

## Sumber yang benar-benar dibuka

- https://outclass.design/ — dibuka 2026-12-15 [VERIFIED]: janji "dari ide
  ke nyata", trial/harga, stepper Describe→Generate→Refine→Export, contoh
  aplikasi bioskop 3 layar (Now playing, Film, Seats), 4 kemampuan
  (1 klik Figma, 5 format ekspor, 3 cara mulai, 4 platform), alur 4 langkah,
  galeri 3 contoh (Coffee club, Memory, Iced latte), rincian trial/kredit,
  FAQ 7 soal.
- https://outclass.design/legal/ai — dibuka 2026-12-15 [VERIFIED]: kebijakan
  AI + kepemilikan versi 1, efektif 26 Oktober 2026.
- Pencarian web 2026-12-15 [LIKELY untuk yang tidak dibuka penuh]: ketentuan
  layanan (berbasis India, Razorpay, hukum India), privasi (konektor MCP
  untuk ChatGPT/Claude/Cursor, preview 7 hari), halaman about. Cuplikan
  pencarian dari domain resmi; halaman penuhnya tidak dibuka kecuali legal/ai.

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Model Anthropic Claude menulis desain sebagai HTML | Prompt + gambar/frame unggahan + layar yang diedit + instruksi desain dikirim per permintaan; tanpa riwayat chat/proyek lain | legal/ai [VERIFIED] |
| Editor visual + chat | Klik pilih, klik ganda edit teks, seret pindah, inspector spacing/warna/tipografi; tiap perubahan versi yang bisa di-undo; sisanya (theming, ekspor, responsif, pencocokan foto stok/animasi) tanpa AI | Homepage + legal/ai [VERIFIED] |
| Copy to Figma 1 klik | Layer nyata yang bisa diedit: Auto Layout, teks asli, layer bernama, ikon vektor; bukan gambar datar | Homepage [VERIFIED] |
| 5 format ekspor: Figma, HTML+CSS, PNG, ZIP proyek, share link | Ekspor tidak memakai kredit | Homepage [VERIFIED] |
| 3 cara mulai: kalimat, screenshot (kembali bisa diedit), rekaman layar | Input awal | Homepage [VERIFIED] |
| 4 platform: mobile app, mobile website, web app, website; tablet/desktop juga, pratinjau bingkai perangkat | Target desain, mobile-first | Homepage [VERIFIED] |
| Kredit: trial 3 hari = 5 kredit (15+ layar) + ekspor Figma tak terbatas; Pro $9/bln = 100 kredit/bln (300+ layar), kedaluwarsa akhir bulan, tidak rollover | Hanya generasi AI memakai kredit (layar baru, rekreasi, edit AI); gagal/dihentikan → kredit kembali otomatis | Homepage [VERIFIED] |
| Pembayaran Razorpay, metode pembayaran wajib untuk trial, tagihan kecil sementara mungkin muncul dan refund otomatis | Batal sebelum trial habis = tidak ditagih; proyek tetap milik pengguna | Homepage [VERIFIED]; mata uang INR/USD [LIKELY cuplikan terms] |
| Foto stok Unsplash/Pexels, logo dari set ikon publik, font berlisensi sendiri | Material pihak ketiga di dalam desain | legal/ai [VERIFIED] |
| Kecepatan klaim: alur aplikasi lengkap "sekitar semenit" | Klaim homepage | [VERIFIED sebagai klaim] |

## Parameter terukur (dari teks resmi)

- Contoh resmi (pendek, berkredit Outclass): "Design a cinema app: what's
  playing tonight, a film's page and picking seats." → 3 layar siap refine:
  Now playing, film, seats [VERIFIED]. Demo memakai contoh bioskop ini
  sebagai salah satu ide, teksnya ditulis ulang bahasa Indonesia.
- Alur 4 langkah: Describe (kalimat/referensi) → Generate (alur lengkap
  ±1 menit) → Make it yours (editor visual/chat) → Take it to Figma
  (layer bisa diedit) [VERIFIED].
- Satu design system bersama untuk semua layar + konten realistis;
  rekreasi dari screenshot didukung [VERIFIED].
- Refund: langganan tidak refund parsial/kredit tak terpakai; EU/UK boleh
  batal 14 hari pertama dengan refund dikurangi kredit terpakai [VERIFIED].
- Warna hex/font/ukuran/easing situs/editor asli: **tidak terukur** dalam
  riset ini. Demo tidak mengklaimnya.

## Lisensi / kepemilikan

- Pengguna memiliki prompt, unggahan, dan desain hasil generate sejauh hukum
  mengizinkan; Outclass menyerahkan hak yang mereka punya; boleh komersial
  termasuk produk dijual dan kerja klien, tanpa kredit [VERIFIED legal/ai].
- Perangkat lunak, templat, pustaka desain, animasi, merek tetap milik
  Outclass; templat/animasi bawaan dilisensikan untuk dipakai di desain
  pengguna [VERIFIED].
- Batas jujur: karya AI murni mungkin tidak dilindungi hak cipta (India/AS/
  lain); desain bisa salah, tidak lengkap, tidak aksesibel, atau mirip punya
  orang lain; teks/angka hasil generate adalah konten contoh, bukan fakta;
  rekreasi screenshot aplikasi orang lain tidak memberi hak atasnya
  [VERIFIED legal/ai].
- Konten pengguna tidak dipakai melatih model; Anthropic memproses di bawah
  ketentuan komersial tanpa pelatihan, retensi terbatas untuk keamanan
  [VERIFIED legal/ai].

## Yang tidak terverifikasi

- Visual persis landing/editor, nama font, token warna, animasi.
- Kualitas layer Figma hasil tempel nyata (tidak ada akun/trial yang dipakai;
  trial butuh metode pembayaran — tidak dilakukan).
- Rincian konektor MCP Outclass (hanya cuplikan privasi pihak pencarian).
- Apakah 1 kredit selalu = 3 layar (homepage menulis 5 kredit = 15+ layar
  dan 100 kredit = 300+ layar; rasio persis per generasi tidak dinyatakan).

## Deviasi dari 1:1 + alasan

- Demo adalah studio mini yang mengikuti struktur aslinya: tulis/pilih ide →
  stepper Describe→Generate→Refine→Export → 3 layar ponsel dalam satu bahasa
  desain (bioskop/kopi/jurnal, meniru tiga contoh galeri resmi secara
  konsep, digambar ulang) → klik layar untuk inspector (judul + warna aksen
  bisa diubah, undo) → panel ekspor 5 format + daftar layer bernama ala
  hasil Copy to Figma. Tanpa AI sungguhan: generasi disimulasikan dari
  templat lokal dan dinyatakan terbuka di demo.
- Tidak ada foto stok/aset Outclass yang disalin; layar digambar CSS/SVG.

## Status fidelitas

**1:1 dengan deviasi tercatat** untuk struktur, alur, angka, dan kebijakan;
visual asli tidak terverifikasi dan tidak diklaim.

## Audit 1:1 2026-12-15 — sumber berubah
Homepage yang di-crawl ulang 2026-12-15 08:56 UTC sudah berbeda dari riset
pagi itu: posisi kini konektor MCP untuk Claude/ChatGPT/Cursor/Claude Code/
VS Code, TANPA trial (desain pertama editor gratis tanpa kartu), Pro $9/bln
Razorpay aktif seketika, desain dari asisten tanpa kredit, 100 kredit/bln
untuk AI editor, Copy to Figma tak terbatas + PNG/HTML, share link 7 hari,
setup ±2 menit. Angka trial 3 hari/5 kredit/5 format ekspor/ZIP di atas
SUPERSEDED. Demo + skill diperbarui; katalog belum (di luar cakupan audit).
Visual situs/editor tetap tidak terukur (screenshot sumber gagal: proxy
Chromium ERR_TUNNEL_CONNECTION_FAILED); bukti teks crawl di docs/audit-1-1/outclass.md.

## Gelombang 3 web-ui 2026-12-16 — bangun ulang demo

Sumber dibuka ulang 2026-12-16 02:06 UTC (crawl teks browser): posisi MCP
sama seperti audit 2026-12-15, tanpa perubahan angka. Struktur homepage
terverifikasi urut: hero ("Your AI can't design in Figma. So we gave it
superpowers." + desain pertama gratis/$9 + 5 gambar layar contoh + "See it
work") → "You ask. It designs. Figma gets real layers." (contoh chat SOLARO
landing page, kartu Outclass "SOLARO Studio · Landing page", Open in
Outclass, Copy to Figma) → How it works 3 langkah (coba gratis, tempel
https://outclass.design/mcp, minta desain; contoh habit tracker settings)
→ Four things (aplikasi utuh, serah ke Figma, ubah satu layar, simpan
proyek; desain asisten tanpa kredit, editor 100 kredit/bln) → One plan
(checklist 5 + kartu Pro $9 "No trial needed", Razorpay, Yearly/Team) →
FAQ 6 soal → penutup maskot + "Your AI already writes the screen. Now it
can hand it to you in Figma."

Screenshot sumber viewport sama GAGAL lagi tiga jalur: Chromium lokal
`ERR_TUNNEL_CONNECTION_FAILED` (proxy menolak outclass.design, juga
inspirationworld.ai/supabase), Craft `web_site_open` tier-2 butuh approval
manusia OmniGate (tidak diambil), 9Router `web_fetch` HTML timeout HTTP 524.
Warna/font/layout asli tetap TIDAK terukur; tidak diklaim 1:1 visual.

Demo dibangun ulang mengikuti urutan seksi + alur + angka di atas, teks
ditulis ulang bahasa Indonesia: hero + strip 5 layar contoh CSS, studio
chat (tab Claude/ChatGPT/Cursor, 3 permintaan contoh resmi: SOLARO,
habit settings, bioskop) → kartu Outclass → kanvas layar (frame web SOLARO
/ 3 ponsel) → Copy to Figma + daftar layer bernama → refine satu layar
(inspector judul/aksen/undo/edit chat) → setup 3 langkah + salin alamat
MCP → empat kemampuan → harga checklist+kartu Pro → FAQ 6 → penutup.
Bukti: docs/screenshots/web-ui-gelombang3/outclass-{demo-sebelum-1440x900,
hasil-1440x900,hasil-studio-1440x900,hasil-bioskop-1440x900,hasil-full,
hasil-mobile-390x844}.png (dilihat visual; overflow mobile 0). Tes
interaksi Playwright 12/12 lolos (kirim, copy, layer, inspector, undo,
edit satu layar, share link, salin MCP, Pro tanpa checkout, FAQ, console
0 error) setelah perbaikan bug undo (change ganda saat blur).

Deviasi jujur: visual/token/maskot/logo asli tidak ditiru (mark "O" dan
logo teks gambar sendiri); generasi simulasi templat lokal tanpa AI/akun/
kredit/tempel Figma nyata; checkout tidak dibuka; katalog tidak diedit
(material katalog masih menyebut trial 3 hari — perlu pemilik katalog).
Status tetap: **1:1 dengan deviasi tercatat** (struktur/alur/angka),
bukan 1:1 visual.
