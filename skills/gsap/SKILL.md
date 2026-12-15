---
name: gsap
description: Timeline animasi web/HTML dengan GSAP 3.15.1 asli (core + ScrollTrigger + MotionPathPlugin; demo memvendor lokal, produksi via CDN), ease dan position parameter persis [VERIFIED].
---

# GSAP (GreenSock Animation Platform) — bahan asli

Sumber: https://github.com/greensock/GSAP, versi repo 3.15.1. Lisensi Standard
"no charge" (bukan MIT), 100% gratis termasuk semua plugin + komersial sejak
dukungan Webflow [VERIFIED README].

## Pasang

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/MotionPathPlugin.min.js"></script>
<script>gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);</script>
```

NPM: `npm install gsap`, `import gsap from "gsap"`, plugin `gsap/ScrollTrigger`
dsb., wajib `registerPlugin`. Plugin dist 3.15.1 [VERIFIED]: ScrollTrigger,
ScrollSmoother, ScrollTo, Flip, Draggable, MotionPath(+Helper), SplitText,
MorphSVG, DrawSVG, ScrambleText, Text, Observer, Physics2D/Props, Inertia,
CustomEase/Bounce/Wiggle, EasePack, Pixi, Easel, CSSRule, GSDevTools.

## Inti yang harus persis

- Default tween: `duration: 0.5` detik, `ease: "power1.out"` [VERIFIED].
  Ubah global dengan `gsap.defaults({duration:0.6, ease:"power2.out"})`.
- Ease: `power1`–`power4` (quad→quint), `back.out(1.7)` overshoot,
  `elastic.out(1,0.3)`, `bounce.out`, `circ`, `expo`, `sine`, `none`;
  sufiks `.in`/`.out`/`.inOut`.
- Timeline berlabel + position parameter:

```js
const tl = gsap.timeline({defaults:{ease:"power3.out"}});
tl.addLabel("masuk")
  .from(".headline .huruf", {y:44, opacity:0, duration:0.7, stagger:0.035})
  .from(".kartu", {y:28, opacity:0, duration:0.6, stagger:0.09}, "-=0.35")
  .from(".cta", {scale:0.9, opacity:0, duration:0.45, ease:"back.out(1.7)"}, "<0.15");
tl.progress(0.5); tl.timeScale(0.5); tl.reverse(); // scrub persis
```

- Stagger: detik (`0.08`) atau `{each:0.08, from:"center", grid:[3,4]}`.
- ScrollTrigger: `{trigger, start:"top 80%", end:"bottom 40%", scrub:1,
  toggleActions:"play none none reverse", pin:true}` [LIKELY API standar].
- MotionPath: `{motionPath:{path:"#rute", align:"#rute", alignOrigin:[0.5,0.5],
  autoRotate:true}}` [LIKELY API standar].
- Flip: `const state = Flip.getState(".item"); /* ubah DOM */ Flip.from(state,
  {duration:0.6, ease:"power3.inOut", stagger:0.04})`.
- `gsap.matchMedia()` untuk breakpoint + `(prefers-reduced-motion: reduce)`.
- Animasi transform/opacity (`x,y,scale,rotation,autoAlpha`), bukan layout.

## QA / jebakan

Plugin tanpa register = diam-diam tidak jalan. Cek state akhir tiap tween,
scrub timeline bolak-balik, dan fallback bila CDN gagal (konten tetap terbaca).
Demo library ini memvendor 3 berkas dist 3.15.1 utuh di demos/gsap/vendor/ (header lisensi dipertahankan, NOTICE.md) agar jalan offline; untuk produksi muat dari CDN dan baca lisensi Standard no-charge sebelum redistribusi.
Dossier: `research/gsap.md`.
