---
name: figma-motion-plugin
description: Konversi motion Figma ke kode via get_motion_context. Tautan mengarah ke plugin Figma resmi di repo openai/plugins, bukan produk mandiri bernama Figma Motion [VERIFIED].
---

# Figma Motion (plugin Figma di openai/plugins)

## Kapan dipakai

- Komponen hero di Figma sudah beranimasi; agen mengambil motion context lalu memasangnya ke komponen React yang sama.
- Tag terkait: figma, design-to-code, keyframe, mcp, motion.
- Bila kebutuhan di luar cakupan di bawah, berhenti dan pilih tool/skill lain yang lebih tepat.

## Input

- URL Figma dengan node-id
- Figma MCP terhubung
- Codebase target (React/CSS/framework lain)
- Contoh konkret: URL Figma `?node-id=42-15` + Figma MCP terhubung.

## Workflow

1. Siapkan Figma MCP server terhubung dan URL Figma berisi node-id.
2. Parse fileKey dan nodeId dari URL https://figma.com/design/:fileKey/:fileName?node-id=1-2.
3. Panggil get_design_context untuk struktur, aset, dan marker data-node-id.
4. Panggil get_motion_context (recursive:true bila perlu, maks 500 node) untuk keyframe/easing/timing.
5. Gabungkan motion ke elemen ber-data-node-id yang cocok; bungkus motion.{tag} bila elemen masih plain.
6. Untuk edit di dalam Figma, pakai figma-use + figma-use-motion lewat use_figma; berhenti bila error flag metronome.

Artefak kunci yang harus ada sebelum lanjut: Snippet motion.dev/CSS keyframes terpasang di node yang cocok.
Catat keputusan (timing, stack, aset, lisensi) di file proyek agar iterasi berikutnya tidak menebak ulang.

## Contoh panggilan tool

```text
get_design_context(fileKey=":fileKey", nodeId="42-15")
get_motion_context(fileKey=":fileKey", nodeId="42-15", recursive=true)
# gabungkan keyframe ke elemen ber-data-node-id="42-15"
```

- nodeId diambil dari query `node-id` pada URL Figma.
- fallbackNodeId hanya dipakai setelah nodeId persis gagal dicocokkan.

## Output

- Kode animasi produksi (motion.dev/CSS)
- Atau keyframe teredit di file Figma

## QA / verifikasi

- Bandingkan hasil dengan sumber/brief asli, bukan dengan ingatan atau still tunggal.
- Periksa gerak dan timing pada kecepatan penuh; catat frame/detik yang menyimpang.
- Pastikan file output benar-benar ada di path proyek dan bisa dibuka/dijalankan ulang.
- Tandai klaim yang belum terbukti sebagai [LIKELY] atau [GUESS], bukan [VERIFIED].

## Jebakan umum

- Lisensi bukan open source bebas: Figma Developer Terms, beta, bisa diubah/dihentikan
- API motion di Figma digerbangi feature flag metronome; error 'not a supported API' berarti berhenti, bukan retry
- get_design_context saja tidak memuat nilai animasi; sumber kebenaran motion adalah get_motion_context

## Sumber + lisensi

- Sumber tugas: https://t.co/T059mQDvqN
- URL ter-resolve: https://github.com/openai/plugins/tree/main/plugins/figma (HTTP 200) [VERIFIED]
- Lisensi: LicenseRef-Figma-Developer-Terms
- Status verifikasi entri ini: verified.
- Ringkasan ditulis ulang dengan kata sendiri; jangan salin teks sumber secara verbatim ke produksi.
