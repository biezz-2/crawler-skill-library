# Benchmark MCP CSL

Diukur 2026-12-15 dengan klien Python (http.client, thread) — angka
dibatasi klien dan host bersama, bukan batas aplikasi murni. wrk2/oha
tidak tersedia di biezz maupun Altare saat pengukuran. Campuran beban:
70% search_skills, 20% tools/list, 10% get_skill_md, era modern,
limiter dimatikan (CSL_MCP_RATE_PER_MIN=0) di port alternatif.

## Host biezz (4 core, load ~4 saat ukur)

| Skenario | Request | Konkurensi | RPS tercapai | p50 | p99 | Error |
|---|---|---|---|---|---|---|
| S1 campuran | 3.000 | 64 | 1.325 | 40,10 ms | 115,03 ms | 0 |
| S2 campuran | 6.000 | 128 | 1.294 | 74,48 ms | 254,25 ms | 0 |
| S3 campuran | 3.000 | 32 | 1.394 | 20,48 ms | 58,82 ms | 0 |

Rata-rata respons 10.814 byte (tools/list besar). RSS proses server
terbaca ~2,3 MB saat ukur (snapshot katalog di memori).

## Altare Sandbox (125% CPU, load host sangat tinggi saat ukur)

Benchmark campuran penuh (3.000 request, konkurensi 64) tidak selesai
dalam 120 detik dan dihentikan manual agar tidak membebani produksi;
health produksi tetap 200 selama itu. Uji ringan pengganti di port
alternatif, hanya search_skills:

| Skenario | Request | Konkurensi | RPS tercapai | p50 | p99 | Error |
|---|---|---|---|---|---|---|
| Ringan search | 300 | 8 | 164 | 42,09 ms | 175,93 ms | 0 |

Kesimpulan jujur: target dokumen S1 1.000 RPS p99 < 50 ms belum
terbukti di Altare dengan metode ini; di biezz throughput campuran
~1.300 RPS 0 error tercapai tetapi p99 di atas target, dengan klien
Python sebagai tersangka utama. Ukur ulang dengan wrk2 dari mesin
terpisah sebelum menyimpulkan batas aplikasi.
