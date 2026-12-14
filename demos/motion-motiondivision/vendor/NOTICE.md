# Vendor: Motion 12.43.0 (bundle ESM jsDelivr)

Demo sebelumnya memuat `https://cdn.jsdelivr.net/npm/motion@12.43.0/+esm`.
Bundle itu berantai: motion -> framer-motion/dom -> motion-dom + motion-utils.
Keempatnya disalin lokal agar demo tampil offline/headless:

- `motion.js`        <- motion@12.43.0/+esm
- `framer-motion-dom.js` <- framer-motion@12.43.0/dom/+esm
- `motion-dom.js`    <- motion-dom@12.43.0/+esm
- `motion-utils.js`  <- motion-utils@12.39.0/+esm

Satu-satunya perubahan: specifier import absolut `/npm/...` ditulis ulang jadi
relatif (`./motion-dom.js` dst.) dan komentar sourceMappingURL jsDelivr dibuang.
Isi bundle tidak diubah. Lisensi MIT (lihat LICENSE-motion.md dan
LICENSE-framer-motion.md; motion-dom/motion-utils bagian dari proyek Motion
yang sama, MIT).
