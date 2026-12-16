# Vendor + material demo gpt-tasteskill

- `gsap.min.js`, `ScrollTrigger.min.js` — GSAP 3.15.1 asli, disalin utuh dari
  vendor demo `demos/gsap/` (asal CDN resmi jsdelivr gsap@3.15.1). Lisensi:
  GSAP Standard "no charge" License, https://gsap.com/standard-license —
  pemakaian/reproduksi di website tanpa biaya termasuk komersial, larangan
  utama membangun tool animasi visual no-code pesaing Webflow dan menghapus
  notice kepemilikan (header lisensi di file dipertahankan). Copyright
  GreenSock / Webflow.
- `Outfit-var.woff2` — Outfit variable, SIL OFL 1.1 (`LICENSE-Outfit.txt`),
  dari Google Fonts. Salah satu dari empat stack yang diizinkan skill.
- `Geist-var.woff2` — Geist variable, SIL OFL 1.1 (`LICENSE-Geist.txt`),
  dari Google Fonts / vercel/geist-font. Stack lain yang diizinkan skill.
- Satoshi + Cabinet Grotesk TIDAK divendor: lisensi ITF Free Font License
  (Fontshare) melarang redistribusi file font, jadi dimuat dari API resmi
  Fontshare (`api.fontshare.com`) saat online; offline jatuh ke Geist/Outfit.
- `../img/*.jpg` — foto dari picsum.photos dengan seed kata kunci
  (architecture, atelier, facade, gallery, minimal, concrete, editorial,
  portrait-*), persis resep aset skill sumber, diunduh dan dikompres lokal
  agar demo tampil offline; filter grayscale/contrast/luminosity diterapkan
  di CSS seperti instruksi sumber. Picsum menyajikan foto Unsplash yang
  bebas dipakai.
