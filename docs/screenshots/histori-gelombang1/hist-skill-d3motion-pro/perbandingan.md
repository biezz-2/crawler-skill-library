# Perbandingan demo lama vs baru — hist-skill-d3motion-pro

Tanggal: 2026-12-16. Sumber asli: `~/workspace/custom-skills/d3motion_pro/`
(core SHA256 `2b3c5d83f958f50b2bd5711aa88c19e7a7f27a2c881b8c5a1eba65bef12c6b4a`,
identik byte-per-byte dengan `d3motion-pro-skill.zip` unggahan Maringai).

## Vonis lama

Katalog + dossier: fidelity `1:1 dengan deviasi tercatat`, status selesai/verified.
Tetapi demo lama (`sebelum-demo-lama.png`, 7.895 byte) adalah templat generik
histori CSL (krem `#f5efe3`, hijau `#166534`, serif Georgia): hanya 1 spring
sekali jalan dipilih tombol, slider stiffness/damping bebas (bukan preset per
elemen), simulasi ditulis ulang sendiri sub-step 1/240 (skill: maks 1/120),
tanpa satu pun resep interactions.md, tanpa draw(t)/window.d3Motion, token dark
skill hanya muncul di canvas kecil. Angka presetnya sendiri sudah benar sejak
perbaikan deep dive 2026-12-15.

## Demo baru (51.639 byte, core asli di-inline)

`scripts/d3motion-core.js` di-inline persis, hanya awalan `export ` di-strip
(aturan HTML mandiri skill). Semua gerak memakai fungsi core itu:
`createSpring`, `SPRING_PRESETS`, `spring/soft/expo/io`, `tw`, `rollDigits`,
`registerD3Motion`.

1. **7 preset bersamaan** — tiap jalur `createSpring(0, preset)` target 0→1,
   kurva step-response disampel `step(1/120)`, overshoot/settle diukur dari
   step-response core (bukan ditulis tangan):

   | preset | k/c | overshoot | settle (1%) |
   |---|---|---:|---:|
   | follow | 900/50 | 0,01% | 0,16 dtk |
   | settle | 280/22 | 5,00% | 0,37 dtk |
   | soft | 260/24 | 1,86% | 0,38 dtk |
   | lead | 620/36 | 1,84% | 0,23 dtk |
   | trail | 190/19 | 3,90% | 0,45 dtk |
   | pop | 520/16 | 29,47% | 0,47 dtk |
   | fade | 420/32 | 0,76% | 0,19 dtk |

   Angka yang sama terukur independen via Node mengimpor core asli
   (`node ukur.mjs`) dan cocok dengan selftest di browser (`selftest.txt`,
   13/13 PASS).
2. **8 resep nyata** interactions.md berparameter persis: 01 magnetic
   (0,35×/0,15×, follow→settle), 02 hold-to-confirm 1000 ms + pop + check
   draw, 07 morph island (3 spring soft w/h/radius + crossfade blur 4→0),
   08 rubber dock dual-edge lead/trail, 12 jelly slider (squash-stretch dari
   velocity + skew), 16 command palette ⌘K (soft, skala 0,96→1, pill
   highlight), 18 OTP 6 kotak (pop + gelombang hijau stagger 35 ms),
   23 plan switch (pill + `rollDigits` $29↔$24 + badge pop).
3. **Deterministik draw(t)** — scene bento 6 dtk, intro stagger
   `0,12+(x/W)·0,55+(y/H)·0,38`, skala 0,86→1 `spring(p)`, opacity `expo(p)`,
   kursor `io(p)`, xswap `soft(p)` dua lapis, terdaftar
   `registerD3Motion({duration:6, fps:60})`. Uji acak-urutan di halaman:
   hash piksel renderAt(3,2) identik sebelum/sesudah renderAt(0,4)
   (`selftest.txt`: `8b7504aa` = `8b7504aa`, t=0,4 `269c2a5f`).
4. **Token asli** — permukaan netral `#09090B/#0F0F12/#141417/#1C1C20`, aksen
   tunggal `#2563EB/#3B82F6`, radius konsentris 28−10=18, tag seksi 10px
   uppercase, angka tabular. Kurva easing deterministik diplot dari fungsi
   core (puncak `spring(p)` terukur 1,1241 @ p=0,319, `spring(1)=1`).

## Bukti visual (folder ini)

- `sebelum-demo-lama.png` — screenshot demo templat generik sebelum rebuild.
- `sesudah-desktop.png` (1200×800) / `sesudah-mobile.png` (390×844).
- `frame-race-mid.png` — 7 spring di tengah perjalanan (pop melewati garis
  target), `frame-resep-island.png`, `frame-resep-dock-plan.png`,
  `frame-resep-otp.png`, `frame-palette.png`.
- `frame-draw-t0.png`, `frame-draw-t05.png`, `frame-draw-t32.png`,
  `frame-draw-t6.png` — frame awal/intro/tengah/hold akhir draw(t).
- `selftest.txt` — 13 assertion PASS dari `?selftest=1` di Chromium headless.
- Screenshot katalog `demos/hist-skill-d3motion-pro/screenshot.png` diperbarui
  via `scripts/demo_screenshots.py hist-skill-d3motion-pro` (1200×800).

Catatan metode: frame resep/draw di-crop dari tangkapan full-page 1200×5200
karena screenshot headless sesudah scroll programatik menghasilkan frame
kosong; state dipicu via `?state=…` di demo yang sama.

## Deviasi yang tetap ada (jujur)

- 8 dari 27 resep dieksekusi; 19 sisanya (goo menu, pull cord, cookie bite,
  mention picker, dst.) tidak didemokan.
- Ekspor MP4 60/120 fps di d3motion.pro/web tidak diuji; hanya hook
  `window.d3Motion.renderAt(t)` yang terverifikasi deterministik lokal.
- Font Plus Jakarta Sans/JetBrains Mono di stack tapi tidak di-embed.
- Resep rubber dock sumber menulis lead 640/38 + trail 150/16; demo memakai
  preset resmi core 620/36 + 190/19.
- Bug core: `createSpring` memegang referensi objek preset bersama sehingga
  `setTarget(…, override)` memutasi `SPRING_PRESETS` global; demo menyalin
  konfigurasi sebelum override (magnetic, jelly). Ditemukan juga saat QA:
  overshoot fade membuat `blur()` negatif yang ditolak browser — di-clamp.
- Scene bento demo adalah komposisi baru mengikuti rumus ui-patterns.md,
  bukan reproduksi scene asli mana pun (skill tidak menyertakan scene contoh).
- Tidak ada LICENSE di folder skill; token/preset mengacu d3motion.pro.

Status fidelitas usulan tetap: `1:1 dengan deviasi tercatat` (catalog.json
tidak diubah sesuai instruksi; keputusan vonis di tangan parent/Maringai).
