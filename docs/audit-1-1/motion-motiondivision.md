# Audit 1:1 — motion-motiondivision

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat**
(solver Motion asli dari vendor lokal; demo vanilla JS, bukan
React `motion/react`).

## Bukti
- Sumber sah dibuka ulang: https://github.com/motiondivision/motion
  (HEAD `9d1c2fb`, MIT), https://motion.dev/ ("Physics springs
  that carry velocity", contoh `useSpring` 200/18/1), docs spring
  via pencarian resmi (default 100/10/1, velocity = kecepatan
  nilai saat ini, restSpeed 0.1, restDelta 0.01). Motion+/
  Motion Studio berbayar tidak dipakai/dibuka.
- Screenshot: [sumber](../screenshots/audit-1-1/motion-motiondivision-sumber.png)
  (kartu bukti; live gagal `ERR_TUNNEL_CONNECTION_FAILED`) ·
  [hasil](../screenshots/audit-1-1/motion-motiondivision-hasil.png)
  1280×900 via HTTP lokal, banner fallback **tidak** tampil —
  vendor ESM benar-benar termuat · [mobile](../screenshots/audit-1-1/motion-motiondivision-hasil-mobile.png).
  Hasil disalin ke `demos/motion-motiondivision/screenshot.png`.
- Uji: DOM headless tanpa fallback tampil; `node --check` OK.

## Perbedaan ditemukan
1. Screenshot lama menampilkan banner fallback: diambil lewat
   `file://` yang memblokir modul ES lokal. Demo mengklaim
   "vendor lokal offline" tanpa menyebut syarat HTTP.
2. Velocity lepas drag digabung `Math.hypot(vx,vy)`: arah lemparan
   hilang, spring pulang tidak setia perilaku docs.
3. `prefers-reduced-motion` hanya mematikan entrance tiket;
   animasi inView tetap jalan. Preset selain default tidak
   dibedakan sumbernya di panel.

## Perbaikan (slug ini saja)
- Preset baru berlabel sumber: contoh homepage motion.dev 200/18;
  preset lain dilabeli pola umum [LIKELY], bukan resmi.
- Velocity per sumbu x/y/rotate; reduced-motion mematikan inView;
  fallback menyebut penyebab `file://` dan jalan keluar HTTP;
  kurva spring berlabel target 100 dan jendela 0–2 dtk.
- Skill: contoh homepage + `npx motion-ai`/MCP gratis tanpa akun
  dari README. Dossier diberi catatan audit. Katalog tidak
  diedit, tidak commit.

## Deviasi tersisa
- Bukan React: drag pointer-events + `animate`, bukan gestur
  bawaan komponen; layout/AnimatePresence tidak didemokan.
- Versi demo npm 12.43.0 vs repo main 15.0.2 (tercatat).
- Screenshot sumber live belum ada (tunnel gagal); rasa spring
  belum diuji tangan manusia di perangkat nyata.

## Vonis
**1:1 dengan deviasi tercatat.** Pegasnya solver asli dengan
parameter persis docs dan contoh homepage; visual bersih di
desktop/mobile.
