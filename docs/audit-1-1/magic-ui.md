# Audit 1:1 — magic-ui

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (parameter
komponen registry persis; demo HTML/CSS/JS, bukan React+Tailwind+Motion).

## Bukti
- Sumber sah dibuka: https://magicui.design/ dan
  https://magicui.design/docs/components/marquee (fetch teks resmi).
  Registry `magicui.design/r/*.json` dari dossier sebelumnya; pembukaan
  ulang registry pada audit ini kena 429 layanan fetch, jadi parameter
  registry tidak terverifikasi ulang hari ini. Tidak memakai Magic UI Pro
  berbayar, tidak daftar/beli/gated.
- Dossier/demo/skill dibaca: `research/magic-ui.md`,
  `demos/magic-ui/index.html`, `skills/magic-ui/SKILL.md`, entri katalog.
- Screenshot: [sumber](../screenshots/audit-1-1/magic-ui-sumber.png) ·
  [hasil](../screenshots/audit-1-1/magic-ui-hasil.png) (1280×900, hasil
  diambil dengan `?static=1` agar Number Ticker tampil final 150+/40s/6s).
  Screenshot situs live gagal (Chromium headless VM:
  `ERR_TUNNEL_CONNECTION_FAILED`); berkas sumber adalah kartu bukti
  berlabel jujur dari fetch resmi. Hasil juga disalin ke
  `demos/magic-ui/screenshot.png`.
- Persis sumber [VERIFIED]: H1 “UI library for Design Engineers”, klaim
  150+ React/TypeScript/Tailwind/Motion, “Perfect companion for shadcn/ui”,
  instalasi `pnpm dlx shadcn@latest add @magicui/marquee`, Marquee
  `repeat=4`, `reverse/pauseOnHover/vertical=false`.

## Perbedaan ditemukan
1. Badge homepage kini “🎉 Introducing Dither”; demo lama memakai contoh
   docs Animated Shiny Text “✨ Introducing Magic UI” sebagai badge hero.
2. Showcase homepage kini 21 entri diulang 4×; demo lama 8 nama, detail
   sebagian basi (aomni, cognosys, llm.report tanpa “won $120k”, dll).
3. Label Marquee demo menyiratkan `pauseOnHover` default; default komponen
   `false`. Animated Beam demo memakai stagger delay 420ms karangan
   (default delay/repeatDelay 0).
4. Magic Card demo kartu putih + spotlight `#262626` opacity .8: saat hover
   teks gelap di atas gelap, tidak terbaca.
5. Visual: badge shiny pudar di screenshot lama; ticker tertangkap di
   tengah animasi (26+/7s/1s, lalu 0) pada screenshot headless.
6. Katalog (tidak boleh diedit di tugas ini): `license` masih “Belum
   terverifikasi” dan deskripsi masih “judul/meta tidak terbaca”, padahal
   dossier/skill MIT dan homepage terbaca. **Perlu diperbaiki pemilik katalog.**

## Perbaikan (slug ini saja)
- Demo: badge “🎉 Introducing Dither” (shiny tetap, contoh docs dicatat di
  props), showcase 21 entri persis fetch homepage (chip teks, bukan logo
  SVG), label pauseOnHover jujur, delay Animated Beam 0, Magic Card jadi
  kartu gelap agar spotlight/border `#9E7AFF→#FE8BBB` terbaca, glow hero
  dua warna beam (#ffaa40/#9c40ff, identitas sumber), shiny/beam diberi
  delay negatif agar terlihat di frame pertama, integrasi spring ticker
  substep + mode `?static` untuk QA/screenshot.
- Skill: default Marquee `false` eksplisit. Dossier: catatan audit.
- `data/catalog.json` tidak diedit, tidak commit.

## Deviasi tersisa
- Bukan React/Tailwind/Motion: gerak direplikasi terukur (Marquee/Shiny
  keyframes registry, Border Beam offset-path 6s, spring ticker
  damping 60/stiffness 100, Magic Card radial 200px, Animated Beam SVG 5s).
- Shine Border padanan conic-gradient 14s (keyframes registry belum dibuka
  ulang, 429). Hanya 7 dari 150+ komponen; Bento Grid tidak dibangun.
  Logo showcase chip teks; teks antarmuka Bahasa Indonesia.
- Screenshot sumber live belum ada (tunnel headless gagal).

## Vonis
**1:1 dengan deviasi tercatat.** Visual layak pajang dan identitas
putih/hitam + gradien beam dipertahankan. Blocker naik kelas: screenshot
sumber live, registry shine-border, dan perbaikan lisensi/deskripsi katalog.
