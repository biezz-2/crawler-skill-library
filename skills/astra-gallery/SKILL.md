---
name: astra-gallery
description: Mempelajari galeri prompt/skill referensi (contoh Astra Gallery, 528 item) dari bukti fetch, membedah pola UI/interaksi dan kelengkapan datanya, mengadopsi polanya secara orisinal untuk platform galeri Maringai, dan menilai item galeri mana yang layak jadi entri katalog gelombang kedua.
---

# Astra Gallery — mempelajari galeri referensi dan mengadopsi polanya secara orisinal

## Kapan dipakai

- Maringai memberi URL galeri prompt/skill/showcase sebagai referensi UI dan meminta analisis atau penerapan polanya ke crawler-skill-library.
- Saat merancang/mengaudit halaman katalog: hero + search, filter kategori/tag, grid kartu, detail/modal, dan fitur salin prompt/skill.
- Saat memanen kandidat entri baru dari galeri orang lain: menilai item mana punya bahan/metode yang bisa diteliti, bukan sekadar video viral.
- Bukan untuk menyalin situs referensi ke platform, mengambil kontennya, atau memverifikasi klaim produk/model yang dipamerkan situs tersebut. Demo deep-dive boleh merekreasi pola terukur berlabel jelas; identitas platform tetap orisinal.

## Input

- URL referensi dari user (buka verbatim; jangan menebak URL turunan sebelum melihat HTML-nya).
- Konteks platform tujuan: jenis entri (hasil crawler + skills), field katalog yang tersedia (slug, kategori, sumber, lisensi, status verifikasi, flow, input/output, contoh, jebakan), dan identitas visual Maringai yang sudah/akan dipakai.
- Batasan eksplisit user: bahasa, cakupan file output, hal yang tidak boleh ditulis/diubah.

## Fakta referensi Astra Gallery [VERIFIED 2026-12-15]

- https://gpt6-3-library.vercel.app/ — galeri **tidak resmi** postingan publik X
  (**mati sejak dicek 2026-12-16**: HTTP 402 `DEPLOYMENT_DISABLED`, tanpa arsip
  Wayback; parameter terukur 2026-12-15 di `work/ASTRA-ANALYSIS.md` adalah acuan
  yang tersisa — jangan klaim banding visual baru); footer
  situs: video dan prompt milik penulisnya masing-masing, tiap kartu menautkan postingan
  asli. HTML statis satu file (CSS/JS inline) + `data.json` runtime.
- Isi per `meta.updated 2026-12-13`: **528 item, 366 penulis**; Motion 269, Games 165,
  Ads 47, Other 42, Web 5; 12 tag (Blender 68 … Video understanding 5); total views
  tercatat 80.153.702. Klaim model "GPT-6.3 Astra" dan angka views/likes **tidak
  terverifikasi** — jangan kutip sebagai fakta.
- Hanya **35/528 (6,6%) item punya prompt** (19 postingan, 15 thread, 1 halaman tertaut;
  median 161 karakter). Janji "copy the prompt" jauh lebih besar dari isinya — pelajaran
  utama untuk katalog skill: kelengkapan harus jadi syarat tampil, bukan pengecualian.
- Parameter terukur lengkap (header 60px blur, hero 1fr/1.25fr, chip 34px, grid
  minmax 250px, modal 1.6fr/minmax(300px,1fr), token warna/font/radius, debounce 150ms,
  batch 48, deep-link `#v{id}`) ada di `research/astra-gallery.md` dan
  `work/ASTRA-ANALYSIS.md`.

## Workflow

1. **Fetch berlapis dan catat bukti.** Ambil teks halaman lalu HTML mentah: status HTTP, resolved URL, judul, ukuran. Bila JS memuat data runtime (mis. `data.json`), fetch file itu dan catat ukuran serta `meta` (jumlah, tanggal update). Tandai [VERIFIED] hanya yang benar-benar ter-fetch; perilaku runtime dari kode [LIKELY]; klaim situs [GUESS]/belum terverifikasi.
2. **Ukur isi sebagai agregat.** Total item, distribusi kategori/tag/subkategori, jumlah penulis, rentang tanggal, kelengkapan field kunci (berapa item benar-benar punya prompt). Jangan menyalin prompt/video/teks individual; prompt pendek yang penulis bagikan boleh dikutip berkredit, yang panjang diringkas.
3. **Bedah struktur + interaksi dari sumbernya.** Header, hero (statistik, search), toolbar filter/sort, grid kartu (field tampil vs disembunyikan), paginasi/lazy-load, detail/modal (preview vs metadata, copy provenance, prev/next, deep-link), footer/atribusi, popup. Catat token warna, tipografi, spacing, radius, breakpoint, timing dari CSS/JS yang terbaca; bila tidak terbaca, katakan jujur.
4. **Nilai dengan dua daftar.** Kelebihan pola yang layak diadopsi (fungsi, bukan rupa) dan kekurangan yang harus dihindari (janji vs kelengkapan data, lisensi/verifikasi per item, bias sort views, hitungan chip statis, tanpa URL state, judul kartu hilang, beban avatar base64, popup, tema setengah jadi).
5. **Terjemahkan ke platform Maringai secara orisinal.** Search-first + statistik bermakna; facet kategori/tag + toggle kualitas (terverifikasi, ada contoh, lisensi bebas) dengan hitungan dinamis; kartu berjudul + badge verifikasi/lisensi; detail dua panel/halaman slug dengan flow/input/output/contoh/jebakan dan kotak salin berprovenance; URL state penuh; atribusi per entri. Token, font, radius, bahasa sendiri.
6. **Nilai kandidat gelombang kedua** (bila diminta memanen entri): layak bila ada bahan/metode yang bisa diteliti dari sumber resmi dan belum terwakili katalog. Contoh hasil penilaian Astra ada di dossier: Suno MCP video musik, demoscene 64 KiB, video understanding, rekonstruksi Blender arsitektur hilang, pola game browser one-shot. Tolak item viral tanpa metode dan yang bertumpu IP pihak ketiga. Catat kandidat di dossier; jangan tambah katalog tanpa persetujuan.
7. **Tulis output sesuai skema yang diminta** dan laporkan temuan + bukti + rekomendasi. Jangan menulis file di luar cakupan yang disetujui.

## Output

- Dossier bersumber: bukti fetch, struktur UI, bahasa visual terukur, pola interaksi, ukuran konten, kelebihan, kekurangan, deviasi, status fidelitas.
- Demo pola (bila diminta) dengan data sampel berlisensi aman: metadata faktual + atribusi + tautan asli, pratinjau orisinal, prompt hanya kutipan pendek berkredit.
- Daftar kandidat entri gelombang kedua berprioritas beserta alasan dan risikonya.
- Rekomendasi UI yang bisa diterapkan tanpa meniru identitas visual referensi.

## QA

- Setiap angka cocok hitungan ulang dari data ter-fetch; persentase dihitung.
- Nilai visual hanya dari CSS yang benar-benar terbaca.
- Tidak ada video/thumbnail/avatar/logo referensi tersalin; kutipan pendek berkredit saja.
- Rekomendasi platform lolos uji orisinalitas berdampingan dengan referensi.
- Klaim model/views/waktu-bangun penulis tidak disajikan sebagai fakta.

## Jebakan

- Teks render awal bisa sangat sedikit (grid diisi JS); jangan simpulkan situs kosong sebelum memeriksa HTML dan file data runtime.
- Statistik hero bisa memamerkan kelemahan (prompt 6,6%); bandingkan janji UI dengan kelengkapan terukur.
- Hitungan chip statis/global menyesatkan saat filter digabung; periksa logikanya.
- Sort default popularitas + search substring tanpa ranking tidak cocok untuk katalog skill.
- Avatar base64 massal + autoplay preview membebani muat awal; hormati `prefers-reduced-motion` dan sediakan jeda pratinjau.
- Lisensi belum terverifikasi = jangan pakai ulang aset/konten; tampilkan status itu.

## Sumber

- Referensi: https://gpt6-3-library.vercel.app/ (HTTP 200 saat dianalisis 2026-12-15, data 528 item per 2026-12-13; **402 DEPLOYMENT_DISABLED saat dicek ulang 2026-12-16**).
- Analisis lengkap: `work/ASTRA-ANALYSIS.md`; dossier deep dive + kandidat gelombang kedua: `research/astra-gallery.md`; demo: `demos/astra-gallery/index.html`.
- Footer referensi menyatakan galeri tidak resmi dan konten milik penulis X masing-masing.
