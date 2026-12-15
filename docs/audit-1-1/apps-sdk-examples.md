# Audit 1:1 — apps-sdk-examples

Tanggal audit: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** untuk dua
widget Pizzaz (list + carousel); host ChatGPT/server MCP disimulasikan.

## Bukti yang diperiksa

- Dossier `research/apps-sdk-examples.md`, skill
  `skills/apps-sdk-examples/SKILL.md`, demo `demos/apps-sdk-examples/index.html`
  + aset `img/` (title 288x288, pizzaz-1..6 440x440 WebP — gambar contoh asli
  OpenAI, MIT, disalin lokal; panel sumber menampilkan aset aslinya).
- Sumber resmi: repo openai/openai-apps-sdk-examples (MIT). Pembukaan halaman
  repo sesi ini terhalang HTTP 429 dan tidak diulang; parameter dari clone
  terverifikasi dossier (commit `18cc38e`, React 19.1.1, Vite 7, Tailwind
  4.1.11, @openai/apps-sdk-ui 0.2.1, Embla 8).
- Screenshot: `apps-sdk-examples-hasil-awal.png`, `-hasil.png`,
  `-hasil-mobile.png` (390x844), `-sumber.png` (aset asli + parameter),
  `-banding.png` di `docs/screenshots/audit-1-1/`.
- Data demo terhitung: 10 tempat, list menampilkan 7 pertama persis dossier
  (Nova Slice Lab 4.8 North Beach s.d. Garden Ember Pies 4.4 Lower Haight);
  rating urut 4.8/4.6/4.5/4.5/4.6/4.4/4.4/4.6/4.5/4.3.

## Timing animasi terukur

- Gradien tepi carousel: transisi opacity 200 ms (CSS `.2s`), lebar 12 px,
  mask vertikal 0/30/70/100% — persis parameter dossier.
- Panah carousel scrollBy 236 px = kartu 220 + gap 16 (satu kartu persis);
  durasi smooth-scroll bawaan browser (Embla asli memakai fisika drag/snap
  sendiri — deviasi). Scroll-snap center + drag pointer meniru
  align:center/dragFree:false secara kasar.
- Tombol Save List reset label setelah 1400 ms — interaksi simulasi lokal,
  bukan perilaku contoh asli (tombol aslinya tanpa handler), sudah ditandai
  di demo sebagai peniru setWidgetState.

## Perbedaan ditemukan + perbaikan (hanya slug ini)

1. **Lebar kartu ponsel tidak pernah 65vw.** CSS lama
   `min-width:220px;max-width:220px;width:65vw` mengunci kartu selalu 220px,
   meniadakan parameter sumber "220px (65vw ponsel)". Diperbaiki:
   `flex:0 0 auto;width:65vw;max-width:220px`, >=640px tetap 220px.
2. Smooth-scroll panah mengabaikan prefers-reduced-motion; diperbaiki
   behavior `auto` bila reduced-motion aktif.

## Deviasi tersisa

- Dua widget dalam satu halaman berkredit; aslinya tiap widget dirender host
  ChatGPT sebagai hasil tool MCP terpisah. `window.openai`/`callTool`/
  `setWidgetState` simulasi lokal; React/Tailwind/Embla tidak dibundel,
  nilai px diterjemahkan ke CSS vanilla.
- Widget lain (peta Mapbox, pizzaz-shop, shopping-cart, solar-system,
  kitchen-sink-lite, cards-against-ai) tidak dibangun ulang.
- Harga per tempat di carousel demo bervariasi ($/$$/$$$ dari data demo);
  dossier mencatat meta `$$` — apakah PlaceCard asli meng-hardcode `$$` atau
  membaca field price markers.json belum terverifikasi ulang sesi ini (429),
  jadi tidak diubah berdasarkan tebakan.
- Tampilan persis tombol apps-sdk-ui ditiru konvensi pill hitam ChatGPT
  [LIKELY], belum dibaca dari paketnya.
- Screenshot repo sumber langsung belum ada (429); banding memakai aset
  gambar asli + panel parameter dossier.

## Verifikasi

- `node --check` lolos; screenshot desktop+mobile dirender ulang headless;
  validate.py OK 0 error (peringatan partial/403 lama untuk slug ini tetap,
  dari katalog, tidak diubah). catalog.json tidak diubah, tidak commit.
