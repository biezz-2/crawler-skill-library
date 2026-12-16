---
name: outclass
description: Perancang aplikasi AI berbasis web — satu kalimat jadi alur layar lengkap dalam satu design system, refine di editor visual/chat, salin ke Figma sebagai layer nyata yang bisa diedit.
---

# Outclass

## Kapan dipakai

Draf cepat alur layar utuh (bukan satu layar) yang lanjut dirapikan di Figma:
eksplorasi konsep, pitch, titik awal implementasi. Mobile-first, juga mobile
website, web app, website.

## Bahan (terverifikasi 2026-12-15 dari outclass.design + /legal/ai)

- Model Anthropic Claude menulis desain sebagai HTML; editor visual,
  theming, ekspor, responsif, pencocokan stok/animasi tanpa AI.
- 3 cara mulai: kalimat, screenshot (kembali bisa diedit), rekaman layar.
- Editor: klik pilih, klik ganda edit teks, seret, inspector
  spacing/warna/tipografi, edit chat; tiap perubahan versi bisa di-undo.
- Keluar: Copy to Figma tak terbatas (frame, teks asli, ikon vektor, auto
  layout, tanpa plugin), PNG, HTML, share link (tautan Copy to Figma 7 hari).
- Kredit/harga (homepage 2026-12-15 audit): TANPA trial. Pro $9/bln via
  Razorpay, konektor MCP aktif begitu pembayaran masuk, batal kapan saja;
  desain pertama di editor gratis tanpa kartu. 100 kredit/bln hanya untuk AI
  editor Outclass; desain dari asisten (Claude/ChatGPT/Cursor/Claude Code/
  VS Code via konektor MCP) tidak memakai kredit.
- Stok Unsplash/Pexels, logo set ikon publik, font berlisensi sendiri.
- Klaim: setup konektor sekitar dua menit (bayar, tempel satu alamat MCP,
  minta desain; tanpa API key). Cek ulang harga sebelum membayar.

## Workflow (4 langkah resmi)

1. **Describe** — satu kalimat menyebut alur, di asistenmu (Claude/ChatGPT/
   Cursor/Claude Code/VS Code via konektor MCP https://outclass.design/mcp)
   atau editor. Contoh resmi homepage: landing page SOLARO, layar
   pengaturan pelacak kebiasaan, aplikasi bioskop 3 layar.
2. **Generate** — alur lengkap satu design system, konten realistis; cek
   konsistensi antar-layar.
3. **Refine** — chat untuk besar, editor untuk detail; tambahkan state
   kosong/error/loading + aksesibilitas yang sering hilang.
4. **Export** — Copy to Figma tak terbatas/PNG/HTML/share link 7 hari; di Figma rapikan jadi komponen+token (layer bernama deskriptif, bukan "Frame 12").

## Output

Alur layar bisa diedit, bukan gambar datar; proyek tetap milik pengguna
walau batal langganan.

## QA/verifikasi

- Semua layar: navigasi konsisten, state kosong/error ada.
- Teks/angka generate diganti data nyata (konten contoh, bukan fakta).
- Lisensi stok/logo/font aman komersial; aksesibilitas ditinjau.
- Layer Figma jadi komponen; langganan dibatalkan bila tak lanjut (tanpa trial).

## Jebakan umum

- Hasil AI bisa mirip punya orang lain; karya AI murni mungkin tak terlindungi.
- Rekreasi screenshot orang lain tidak memberi hak atasnya.
- Membakar kredit untuk edit kecil yang gratis di editor visual.
- Kredit kedaluwarsa; layer mentah diserahkan tanpa komponen/token.

## Sumber + lisensi

- https://outclass.design/ · https://outclass.design/legal/ai (dibuka 2026-12-15)
- Dossier: `research/outclass.md`
- Pengguna memiliki prompt/unggahan/desain hasil generate sejauh hukum
  mengizinkan, boleh komersial tanpa kredit; software/templat/pustaka/
  animasi/merek milik Outclass, templat+animasi dilisensikan untuk desain
  pengguna. Konten tidak dipakai melatih model.
- Teks ditulis ulang; angka/alur persis sumber.

## Checklist rilis

- [ ] Alur + state ditinjau, konten contoh diganti.
- [ ] Lisensi stok/logo/font bersih, komponen Figma rapi.
- [ ] Status langganan/kredit jelas (tanpa trial).
