# Dossier: shap-e

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(parameter sampling, prompt contoh, batch, kamera pan, dan mode render persis
dari notebook resmi; model difusi asli PyTorch/CUDA tidak bisa jalan di
browser, jadi bentuk di demo adalah point cloud prosedural yang meniru
keluaran implisitnya — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/openai/shap-e — clone dangkal (`--depth 1`) ke
  `/tmp/dd-shap-e` pada 2026-12-15, HEAD `50131012ee11c9d2617f3886c10f000d3c7a3b43`
  bertanggal 2023-11-08 [VERIFIED dari `git log` clone]. Dibaca penuh:
  `README.md`, `setup.py`, `LICENSE`, `model-card.md`, `samples.md`,
  ketiga notebook di `shap_e/examples/`, `shap_e/util/notebooks.py`,
  `shap_e/diffusion/sample.py`, `shap_e/models/download.py` (grep struktur).
- Paper: arXiv:2305.02463 "Shap-E: Generating Conditional 3D Implicit
  Functions" — hanya dikutip dari README/model-card, paper tidak dibuka
  terpisah dalam riset ini [VERIFIED sebagai tautan resmi repo].
- Katalog lama entri ini menyebut push terakhir 2024-06-22 dari GitHub API;
  clone dangkal hanya membuktikan HEAD 2023-11-08. Selisih itu tidak
  diverifikasi ulang di sini [LIKELY repo riset tidak aktif dikembangkan].

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| Python + PyTorch (`torch`) | Runtime model difusi laten + encoder | `setup.py` install_requires [VERIFIED] |
| `clip @ git+https://github.com/openai/CLIP.git` | Encoder teks untuk conditioning | `setup.py` [VERIFIED] |
| `transmitter` | Encoder aset 3D → parameter fungsi implisit (NeRF/STF) | `model-card.md` Model Versions [VERIFIED] |
| `decoder` | Hanya lapisan proyeksi akhir transmitter; minimum untuk decode laten | `model-card.md` [VERIFIED] |
| `text300M` | Model difusi laten bersyarat teks (~300M) | `model-card.md` + notebook text [VERIFIED] |
| `image300M` | Model difusi laten bersyarat gambar | `model-card.md` + notebook image [VERIFIED] |
| Blender ≥ 3.3.1 + env `BLENDER_PATH` | Hanya jalur encode model yang sudah ada (render multiview) | README Usage + `encode_model.ipynb` [VERIFIED] |
| `scikit-image`, `scipy`, `numpy`, `Pillow`, `matplotlib`, `blobfile`, `filelock`, `fire`, `humanize`, `requests`, `tqdm` | Dependensi pendukung (marching cubes/render/unduh checkpoint) | `setup.py` [VERIFIED] |
| Instalasi `pip install -e .` | Satu-satunya jalur pasang resmi | README [VERIFIED] |

Arsitektur dua tahap [VERIFIED model-card]: (1) encoder mengubah aset 3D
menjadi parameter jaringan kecil yang merepresentasikan bentuk+tekstur
sebagai fungsi implisit; (2) difusi laten menghasilkan laten baru dari
teks/gambar, lalu proyeksi linear lapisan akhir encoder mengubahnya jadi
parameter implisit. Hasil bisa dirender dari sudut arbitrer (mode `nerf`)
atau diekspor sebagai mesh (mode `stf`, `decode_latent_mesh(...).tri_mesh()`
→ `.ply`/`.obj`).

## Parameter terukur (notebook resmi)

### Text-to-3D (`sample_text_to_3d.ipynb`) [VERIFIED]

- `xm = load_model('transmitter')`, `model = load_model('text300M')`,
  `diffusion = diffusion_from_config(load_config('diffusion'))`.
- `batch_size = 4`, `guidance_scale = 15.0`, prompt contoh `"a shark"`.
- `sample_latents(..., clip_denoised=True, use_fp16=True, use_karras=True,
  karras_steps=64, sigma_min=1e-3, sigma_max=160, s_churn=0)`.
- Render: `render_mode='nerf'` (alternatif `'stf'`), `size=64` px,
  `create_pan_cameras(size, device)`; ekspor mesh `.ply` + `.obj` per laten.

### Image-to-3D (`sample_image_to_3d.ipynb`) [VERIFIED]

- `model = load_model('image300M')`, `batch_size=4`, `guidance_scale=3.0`
  (jauh lebih rendah dari teks), parameter Karras sama persis.
- Masukan contoh `example_data/corgi.png`; README+notebook menekankan:
  hapus latar, tampilkan hanya objeknya.

### Encode (`encode_model.ipynb`) [VERIFIED]

- Contoh `example_data/cactus/object.obj`, `mv_light_mode="basic"`,
  `mv_image_size=256`, cache di `example_data/cactus/cached`,
  `xm.encoder.encode_to_bottleneck(batch)`, render `stf` ukuran 128
  (disarankan turunkan resolusi bila `nerf`).

### Kamera pan + GIF (`shap_e/util/notebooks.py`) [VERIFIED]

- `create_pan_cameras`: 20 kamera, `theta` merata `0..2π`,
  arah `z=[sinθ, cosθ, -0.5]` dinormalisasi, origin `-z*4`
  (jarak 4 satuan, sedikit dari atas).
- `gif_widget`: GIF loop, `duration=100` ms/frame → satu putaran penuh
  20 frame = 2,0 detik.
- `samples.md`: 36 folder prompt × 4 sampel acak, render NeRF 128×128.
  Prompt sorotan README: "a chair that looks like an avocado",
  "an airplane that looks like a banana", "a spaceship",
  "a birthday cupcake", "a chair that looks like a tree", "a green boot",
  "a penguin", "ube ice cream cone", "a bowl of vegetables".

### Batasan model (model-card) [VERIFIED]

- Tanggal model April 2023; encoder+image dilatih pada dataset Point-E
  (60 view vs 20, point cloud 16K vs 4K, material diffuse saja); teks
  ditambah ~1 juta aset + 120K caption manusia.
- Hasil di bawah fidelitas aset profesional: tepi kasar, lubang, tekstur
  buram; sulit menggabungkan banyak objek/atribut; jumlah objek sering
  meleset; gaya cenderung kartun sederhana; OpenAI menyarankan hati-hati
  untuk pemakaian komersial/akurasi tinggi.

## Prompt penulis yang dibagikan

Prompt contoh resmi di atas adalah prompt demo yang memang diterbitkan
untuk dipakai ulang (README/samples.md, MIT) — dikutip apa adanya dengan
kredit OpenAI. Tidak ada prompt rahasia/berbayar di repo ini.

## Lisensi

MIT, Copyright (c) 2023 OpenAI [VERIFIED `LICENSE`]. Kode dan checkpoint
boleh dipakai ulang dengan atribusi lisensi. Catatan model-card soal
kehati-hatian komersial adalah saran, bukan syarat lisensi tambahan
[VERIFIED teks model-card vs LICENSE].

## Demo yang dibangun (`demos/shap-e/index.html`)

- Three.js via CDN (modul ES `three@0.160.0`, jsDelivr) — bahan render
  asli untuk point cloud; model Shap-E sendiri tidak jalan di browser.
- Enam prompt persis dari samples resmi (kursi alpukat, pesawat ruang
  angkasa, penguin, cupcake ulang tahun, sepatu bot hijau, es krim ube)
  sebagai point cloud prosedural berwarna per-bagian dengan jitter
  permukaan meniru tepi kasar fungsi implisit — bukan low-poly filler:
  tiap bentuk disusun dari primitif bersampel permukaan (elipsoid, kapsul,
  kerucut, silinder, torus) dengan warna bagian spesifik.
- Semantik notebook ditiru persis: `batch_size=4` (4 varian seed),
  `guidance_scale` slider default 15,0 (memengaruhi kekasaran akhir),
  animasi denoising 64 langkah Karras dari awan Gaussian ke bentuk,
  kamera pan 20 posisi berjarak 4 dengan elevasi setara `z=-0.5`,
  putaran 100 ms/frame, mode `nerf` (titik lunak) vs `stf` (titik keras
  rapat), ekspor `.ply`/`.obj` sungguhan dari titik yang tampil.
- Atribusi OpenAI + tautan repo/paper di halaman.

## Deviasi dari 1:1 + alasan

1. **Model difusi tidak dijalankan.** `text300M`+`transmitter` butuh
   PyTorch/CUDA dan checkpoint ratusan MB; tidak ada jalur browser resmi.
   Bentuk diganti point cloud prosedural per prompt resmi. Ini deviasi
   terbesar dan dinyatakan terbuka di demo ("simulasi prosedural").
2. Guidance/Karras di demo adalah pemetaan visual (jitter + interpolasi
   denoising), bukan classifier-free guidance/sampler Karras sungguhan.
3. Ekspor PLY/OBJ berisi titik berwarna, bukan mesh segitiga hasil
   marching cubes `tri_mesh()` [deviasi format isi, nama alur sama].
4. Render demo WebGL resolusi layar, bukan NeRF 64×64/128×128.
5. Image-to-3D dan encode Blender tidak didemokan (butuh unggahan +
   Blender); didokumentasikan di SKILL.md.

## Yang tidak terverifikasi

- Kualitas/kecepatan sampling di GPU saat ini, kompatibilitas
  torch/CUDA modern [tidak dijalankan dalam riset ini].
- Tanggal push terakhir repo (klaim katalog 2024-06-22 tidak dicek ulang).
- Ukuran persis checkpoint yang diunduh `load_model` [GUESS ratusan MB
  dari nama 300M; tidak diunduh].

## Status fidelitas

**1:1 dengan deviasi tercatat** — parameter, prompt, batch, kamera, dan
alur ekspor persis sumber; mesin generatifnya diganti prosedural karena
tidak bisa jalan di browser. Screenshot perbandingan di luar cakupan
tugas ini (dilarang menyentuh screenshot).
