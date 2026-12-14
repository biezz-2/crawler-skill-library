---
name: motion-motiondivision
description: Animasi spring/gestur React/JS/Vue dengan Motion. Pustaka animasi modern untuk React, JavaScript, dan Vue, penerus Framer Motion dengan import motion/react [VERIFIED].
---

# Motion (motiondivision)

## Kapan dipakai

- Kartu produk React yang membesar halus saat hover dan berpindah layout tanpa lompatan posisi.
- Tag terkait: react, spring, gestur, layout-animation, javascript, vue.
- Bila kebutuhan di luar cakupan di bawah, berhenti dan pilih tool/skill lain yang lebih tepat.

## Input

- Komponen React/Vue atau elemen DOM
- State interaksi (hover, tap, drag, mount/unmount)
- Contoh konkret: `npm install motion` dan `import { motion } from "motion/react"`.

## Workflow

1. Pasang: npm install motion (React/JS) atau npm install motion-v (Vue).
2. React: import { motion } from 'motion/react', animasikan lewat prop animate/whileHover/whileTap.
3. Atur transisi spring (stiffness/damping) atau tween sesuai rasa gerak yang diinginkan.
4. Gunakan layout prop / AnimatePresence untuk transisi layout dan exit.
5. JS vanilla: import { animate } from 'motion' lalu animate('#box', { x: 100 }).
6. QA gestur dan exit animation di perangkat nyata, bukan hanya desktop.

Artefak kunci yang harus ada sebelum lanjut: Komponen dengan animate/whileHover/exit.
Catat keputusan (timing, stack, aset, lisensi) di file proyek agar iterasi berikutnya tidak menebak ulang.

## Contoh kode

```jsx
import { motion } from "motion/react";

export function Kartu() {
  return <motion.div whileHover={{ scale: 1.03 }}
    transition={{ type: "spring", stiffness: 300, damping: 24 }} />;
}
```

- JS vanilla: `import { animate } from "motion"; animate("#box", { x: 100 });`.

## Output

- Komponen animasi spring/gestur
- Transisi layout dan exit

## QA / verifikasi

- Bandingkan hasil dengan sumber/brief asli, bukan dengan ingatan atau still tunggal.
- Periksa gerak dan timing pada kecepatan penuh; catat frame/detik yang menyimpang.
- Pastikan file output benar-benar ada di path proyek dan bisa dibuka/dijalankan ulang.
- Tandai klaim yang belum terbukti sebagai [LIKELY] atau [GUESS], bukan [VERIFIED].

## Jebakan umum

- Import lama framer-motion sudah diganti motion/react; jangan campur dua paket
- Fitur Motion+ berbayar; inti pustaka MIT, contoh/sumber Motion+ tidak otomatis bebas
- Spring tanpa damping cukup bisa terasa memantul berlebihan untuk UI serius

## Sumber + lisensi

- Sumber tugas: https://t.co/rRI93jd1Eq
- URL ter-resolve: https://github.com/motiondivision/motion (HTTP 200) [VERIFIED]
- Lisensi: MIT
- Status verifikasi entri ini: verified.
- Ringkasan ditulis ulang dengan kata sendiri; jangan salin teks sumber secara verbatim ke produksi.
