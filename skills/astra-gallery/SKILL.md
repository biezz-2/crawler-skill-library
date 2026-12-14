---
name: astra-gallery
description: Mempelajari galeri prompt/skill referensi (contoh Astra Gallery) dari bukti fetch, membedah pola UI/interaksi dan kelengkapan datanya, lalu mengadopsi polanya secara orisinal untuk platform galeri Maringai tanpa menyalin desain atau konten 1:1.
---

# Astra Gallery — mempelajari galeri referensi dan mengadopsi polanya secara orisinal

## Kapan dipakai

- Maringai memberi URL galeri prompt/skill/showcase sebagai referensi UI dan meminta analisis atau penerapan polanya ke crawler-skill-library.
- Saat merancang/mengaudit halaman katalog: hero + search, filter kategori/tag, grid kartu, detail/modal, dan fitur salin prompt/skill.
- Bukan untuk menyalin situs referensi, mengambil kontennya, atau memverifikasi klaim produk/model yang dipamerkan situs tersebut.

## Input

- URL referensi dari user (buka verbatim; jangan menebak URL turunan sebelum melihat HTML-nya).
- Konteks platform tujuan: jenis entri (hasil crawler + skills), field katalog yang tersedia (slug, kategori, sumber, lisensi, status verifikasi, flow, input/output, contoh, jebakan), dan identitas visual Maringai yang sudah/akan dipakai.
- Batasan eksplisit user: bahasa, cakupan file output, hal yang tidak boleh ditulis/diubah.

## Workflow

1. **Fetch berlapis dan catat bukti.** Ambil teks halaman (browser.open) lalu HTML mentah (curl ringan): status HTTP, resolved URL, judul, server/cache, ukuran. Bila JS memuat data runtime (mis. `data.json`), fetch file itu dan catat ukuran serta `meta` (jumlah, tanggal update). Tandai [VERIFIED] hanya yang benar-benar ter-fetch; perilaku runtime yang disimpulkan dari kode tandai [LIKELY]; klaim situs yang tidak dicek tandai belum terverifikasi.
2. **Ukur isi sebagai agregat.** Hitung total item, distribusi kategori/tag/subkategori, jumlah penulis, rentang tanggal, dan kelengkapan field kunci (mis. berapa item benar-benar punya prompt). Jangan menyalin prompt/video/teks individual ke laporan; cukup agregat dan contoh pola.
3. **Bedah struktur UI dari sumbernya.** Header, hero (statistik, search, fitur), toolbar filter/sort, grid kartu (field yang tampil vs disembunyikan), paginasi/lazy-load, detail/modal (panel preview vs metadata, copy, prev/next, deep-link), footer/atribusi, popup. Bila CSS terbaca (inline/ter-fetch), catat token warna, tipografi, spacing, radius, bayangan, breakpoint; bila SPA dan CSS tidak terbaca, katakan jujur dan jangan mengarang nilai visual.
4. **Bedah interaksi dari kode.** Search (field yang dicari, debounce, shortcut, ranking), filter (single/multi, AND/OR, hitungan statis vs dinamis), sort default dan biasnya, preview media (poster, lazy per viewport, pause, reduced-motion), copy (clipboard + fallback + label provenance), URL state, empty/error state, aksesibilitas (aria-pressed, focus-visible, keyboard, alt).
5. **Nilai dengan dua daftar.** Kelebihan pola yang layak diadopsi (fungsi, bukan rupa) dan kekurangan yang harus dihindari (janji vs kelengkapan data, lisensi/verifikasi per item, bias sort, beban data, popup, tema setengah jadi, klaim tak terverifikasi).
6. **Terjemahkan ke platform Maringai secara orisinal.** Petakan tiap pola terpilih ke kebutuhan katalog skill: search-first + statistik bermakna, facet kategori/tag + toggle kualitas (terverifikasi, ada contoh, lisensi bebas), kartu berjudul dengan badge status verifikasi/lisensi, detail dua panel atau halaman slug dengan flow/input/output/contoh/jebakan dan kotak salin berprovenance, URL state penuh, atribusi per entri. Tetapkan token warna, font, radius, bayangan, dan bahasa sendiri; jangan memakai aksen, gradien, komposisi hero, ikon/logo, atau teks referensi.
7. **Tulis output sesuai skema yang diminta** (analisis bersumber, entri katalog JSON, skill) dan laporkan ringkasan temuan + bukti fetch + rekomendasi teratas. Jangan menulis file di luar cakupan yang disetujui.

## Output

- Dokumen analisis bersumber: bukti fetch (HTTP, judul, teks terlihat, file data), struktur UI, bahasa visual yang terbukti, pola interaksi, ukuran konten, kelebihan, kekurangan, rekomendasi konkret orisinal, dan batas analisis.
- Entri katalog referensi (bila diminta) dengan `verification` jujur (`verified` hanya bila fetch berhasil dan terukur; `partial`/`unreachable` bila tidak), lisensi "Belum terverifikasi" kecuali terbukti, flow adopsi, contoh pakai, dan jebakan termasuk "jangan salin 1:1".
- Rekomendasi UI teratas yang bisa langsung diterapkan tanpa meniru identitas visual referensi.

## QA

- Setiap angka (item, kategori, tag, kelengkapan) cocok dengan hitungan ulang dari data ter-fetch; persentase dihitung, bukan dikira.
- Nilai visual (warna/font/radius/spacing) hanya dari CSS yang benar-benar terbaca; tidak ada nilai karangan dari ingatan/screenshot.
- JSON output valid (parse ulang) dan sesuai skema field yang diminta; slug/kategori/tag konsisten.
- Tidak ada konten individual referensi (prompt, video, teks panjang) yang tersalin; kutipan pendek hanya seperlunya untuk bukti (judul, label UI, disclaimer).
- Rekomendasi lolos uji orisinalitas: berdampingan dengan referensi, tidak terbaca sebagai salinan (aksen, hero, kartu, ikon, bahasa berbeda).
- Klaim situs referensi (model, views, "updated daily") tidak disajikan sebagai fakta terverifikasi.

## Jebakan

- Jangan salin desain/konten 1:1 — pola boleh diadopsi, identitas visual dan isi milik pemilik/penulisnya.
- Teks hasil render awal bisa sangat sedikit (grid diisi JS); jangan simpulkan situs kosong sebelum memeriksa HTML dan file data runtime.
- Statistik hero bisa memamerkan kelemahan (mis. prompt hanya 6,6%); selalu bandingkan janji UI dengan kelengkapan data terukur.
- Hitungan chip bisa statis/global dan menyesatkan saat filter digabung; periksa logika filternya, bukan tampilannya saja.
- Sort default popularitas dan search substring tanpa ranking tidak cocok untuk katalog skill; utamakan relevansi dan status verifikasi.
- Avatar/gambar base64 massal dan autoplay preview membebani awal muat; sarankan file cache-able, poster statis, preview saat hover/fokus, dan hormati `prefers-reduced-motion`.
- Lisensi belum terverifikasi berarti jangan pakai ulang aset/konten; tampilkan status itu di entri katalog.

## Sumber

- Referensi yang dianalisis: https://gpt6-3-library.vercel.app/ (Astra Gallery; HTTP 200 saat dianalisis 2026-12-15, data 528 item per 2026-12-13) — analisis lengkap di `~/workspace/crawler-skill-library/work/ASTRA-ANALYSIS.md`.
- Footer referensi menyatakan galeri tidak resmi dan video/prompt milik penulis X masing-masing; perlakukan semua kontennya sebagai milik pihak ketiga.
