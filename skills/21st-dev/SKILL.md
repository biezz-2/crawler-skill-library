---
name: 21st-dev
description: Katalog 12.000+ komponen React+Tailwind banyak kreator di 21st.dev — Copy prompt untuk agen AI atau install via shadcn CLI/21st CLI/MCP; Free 2 copy/hari, Builder $6/bln tahunan.
---

# 21st Dev

## Kapan dipakai

Saat butuh varian seksi/komponen jadi (hero, pricing, dock, testimonial,
shader, form) dari banyak kreator dan ingin membandingkan gaya — bukan satu
kit seragam. Kuat bila alurmu memakai agen AI (Claude Code/Cursor/Codex/
Lovable): tiap komponen menyediakan **Copy prompt** siap tempel.
[VERIFIED 21st.dev + /pricing, 2026-12-15]

## Prasyarat

- React + TypeScript + Tailwind (Next.js/Vite/Remix/Astro), sudah
  `npx shadcn@latest init` untuk jalur CLI.
- Akun 21st: Free = 2 copy/install per hari lintas web+MCP+CLI + 5 Design
  Bug Bot reviews; Builder $6/bln tahunan ($72; kuartalan $8/bln) =
  unlimited; Builder+AI $15/bln tahunan 500 kredit; Team $7.50/seat/bln
  tahunan. Harga per 2026-12-15.

## Workflow

1. Cari per kategori (hero, pricing, dock, testimonial, navbar, form,
   shader…), buka pratinjau hidup, catat kreator + installs sebagai
   sinyal, bukan jaminan kualitas.
2. Pilih jalur ambil:
   - **Copy prompt** → tempel ke agen AI; agen membangunnya dengan tema
     proyekmu. Periksa hasil baris demi baris; prompt bukan jaminan.
   - **shadcn CLI**: `npx shadcn@latest add "https://21st.dev/r/<author>/<component>"`
     [LIKELY format registry pihak ketiga — salin persis perintah dari
     halaman komponen, jangan menebak slug].
   - **21st CLI/MCP**: `npx @21st-dev/cli add …`; `npx @21st-dev/cli init`
     memasang MCP ke Cursor/Claude Code/Windsurf/VS Code.
3. Baca kode yang mendarat: dependensi baru, aset eksternal, lisensi
   kreator. Source menjadi milikmu.
4. Adaptasi token/props ke design system; buang konten contoh.
5. Bookmark kandidat ke list sebelum batas Free habis; catat sumber +
   kreator untuk atribusi/pemeliharaan.

## Parameter khas situs

- H1 "Just copy-paste real designs." — prompt + kode nyata, bukan gambar.
- Kartu: pratinjau hidup, nama, kreator, installs (contoh homepage:
  Number Ticker 12.4k, 454 bookmark).
- Selain komponen: template, tema, live shader/gradient/ASCII, 17.500+
  ikon dicari berdasarkan makna.
- Banyak kreator = banyak gaya; source bebas diubah agar tidak seragam.

## Output

Komponen React/Tailwind sebagai source, atau prompt yang dieksekusi agen
dan diverifikasi manual.

## QA/verifikasi

- Uji di proyek nyata: responsif, dark, keyboard, kosong/loading.
- Audit dependensi + lisensi per kreator sebelum komersial.
- Bandingkan hasil Copy prompt dengan pratinjau; perbaiki deviasi agen.

## Jebakan umum

- Lisensi **tidak seragam** antar kreator, belum terverifikasi menyeluruh.
- Batas 2 copy/hari Free cepat habis; bookmark dulu, copy yang dipilih.
- Komponen populer membuat situs mirip; ubah token/komposisi.
- Perintah install = kode pihak ketiga; baca sebelum tempel ke terminal.

## Sumber + lisensi

- https://21st.dev/ · https://21st.dev/pricing [VERIFIED 2026-12-15].
- Platform berlangganan; lisensi komponen per kreator.
- Dossier: `research/21st-dev.md`.

## Checklist rilis

- [ ] Kreator + lisensi tercatat; dependensi diaudit.
- [ ] Konten contoh diganti; hasil diverifikasi mobile + desktop.
- [ ] Atribusi sesuai ketentuan kreator bila diminta.
