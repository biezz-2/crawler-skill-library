# Vendor: three.js 0.187.0

Disalin dari CDN resmi yang sebelumnya dipakai demo
(`https://cdn.jsdelivr.net/npm/three@0.187.0/`) agar scene tampil
offline/headless:

- `three.module.js` <- build/three.module.min.js (minifikasi jsDelivr dari
  build/three.module.js; import `./three.core.js`-nya dipertahankan)
- `three.core.js`   <- build/three.core.min.js (minifikasi jsDelivr)
- `OrbitControls.js`  <- examples/jsm/controls/OrbitControls.js (utuh)
- `RoomEnvironment.js` <- examples/jsm/environments/RoomEnvironment.js (utuh)

Addon tetap mengimpor bare specifier `three`, dipetakan import map halaman ke
`vendor/three.module.js`. Lisensi MIT, Copyright 2010-2026 three.js authors —
teks penuh di `LICENSE`.
- `RobotoMono-Regular.woff2`, `RobotoMono-Medium.woff2` <- threejs.org/files/
  (font yang sama dipakai situs three.js). Roboto Mono berlisensi Apache-2.0
  (Google Fonts); dipakai untuk rasa tipografi panel 1:1 threejs.org.
