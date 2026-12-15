---
name: motion-motiondivision
description: Animasi spring/gestur React/JS/Vue dengan Motion asli (npm motion 12.43.0 via CDN ESM, repo 15.0.2), parameter spring persis docs [VERIFIED].
---

# Motion (motiondivision) — bahan asli

Sumber: https://github.com/motiondivision/motion (MIT, Matt Perry). Repo main
`framer-motion` 15.0.2; npm terbit `motion@12.43.0` [VERIFIED keduanya].
Motion+ berbayar — contoh/API premiumnya jangan disalin.

## Pasang

```bash
npm install motion      # React / JavaScript
npm install motion-v    # Vue
```

```jsx
import { motion } from "motion/react"   // bukan lagi framer-motion
<motion.div animate={{ x: 100 }} whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
  transition={{ type: "spring", stiffness: 300, damping: 24 }} />
```

Vanilla JS / CDN ESM (ekspor persis entry DOM [VERIFIED]: `animate, inView,
scroll, scrollInfo, delay, distance, distance2D, animateMini`):

```html
<script type="module">
import { animate, inView, scroll } from "https://cdn.jsdelivr.net/npm/motion@12.43.0/+esm";
animate("#box", { x: 100 }, { type: "spring", stiffness: 100, damping: 10, mass: 1 });
inView(".baris", (el) => animate(el, { opacity: [0,1], y: [18,0] }, { duration: 0.45 }));
scroll((p) => { bar.style.transform = `scaleX(${p})`; });
</script>
```

## Spring persis docs [VERIFIED motion.dev]

- Fisik: `stiffness` default 100, `damping` default 10, `mass` default 1,
  `velocity` default kecepatan saat ini, `restSpeed` 0.1, `restDelta` 0.01.
- Berbasis durasi: `duration` default 0.3s (0.8s banyak keyframe), `bounce`
  default 0.25 rentang -1..1 (0 = tanpa overshoot, negatif = overdamped).
  Keduanya diabaikan bila stiffness/damping/mass diset.
- Contoh homepage motion.dev [VERIFIED 2026-12-15]: `useSpring`
  stiffness 200, damping 18, mass 1 untuk mengikuti pointer.
- Preset rasa [LIKELY pola umum]: snappy 500/30, smooth 300/25, gentle 200/20,
  bouncy 400/15. Tanpa bounce: damping ≥ 2×√stiffness.
- Spring mewarisi velocity gestur/animasi berjalan — interupsi terasa alami;
  teruskan velocity lepas drag ke spring pulang.
- `spring({keyframes:[0,100], stiffness:400})` generator untuk CSS/JS;
  durasi visual default 800ms.

## Pola

- Entrance: `initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}`; stagger
  React via variants `staggerChildren:0.08, delayChildren:0.1`; vanilla via
  `delay` per elemen (tidak ada ekspor stagger di entry DOM [VERIFIED]).
- Layout/exit React: prop `layout`, `layoutId`, `AnimatePresence` + `exit`.
- Scroll: `whileInView` + `viewport={{once:true}}`, `useScroll`/`useTransform`;
  vanilla `inView()` + `scroll()`.
- Animasi transform/opacity saja; hormati reduced-motion.

## QA / jebakan

Jangan campur `framer-motion` lama dengan `motion/react`. Spring damping terlalu
kecil untuk UI serius = memantul berlebihan. Uji gestur di perangkat nyata.
Fallback bila CDN ESM gagal: konten tetap terbaca. Dossier:
`research/motion-motiondivision.md`.

## Untuk agen (README repo, dicek 2026-12-15)

`npx motion-ai` memasang skill `/motion` gratis (MIT) + MCP server
Motion; MCP `https://mcp.motion.dev` gratis tanpa akun. Motion+
dan Motion Studio berbayar — contoh/API premiumnya jangan disalin.
Demo library memvendor bundle ESM lokal: sajikan lewat HTTP,
`file://` memblokir modul ES lokal sehingga fallback tampil.
