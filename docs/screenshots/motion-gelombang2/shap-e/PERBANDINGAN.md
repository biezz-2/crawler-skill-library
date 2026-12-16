# Bukti banding motion gelombang 2 — shap-e (2026-12-16)

## Sumber yang benar-benar diverifikasi hari ini

- `resolved_url` katalog `https://github.com/openai/shap-e` di-clone dangkal
  ulang: HEAD `50131012ee11c9d2617f3886c10f000d3c7a3b43` (2023-11-08,
  "normalize_scene bug fix (#60)"), lisensi MIT Copyright (c) 2023 OpenAI
  [VERIFIED clone + baca teks; kode upstream tidak dijalankan].
- Dibaca langsung: `README.md` (9 prompt sorotan + tabel sampel latar
  putih), `samples.md` (36 prompt × 4 sampel, NeRF 128×128), ketiga
  notebook `shap_e/examples/*.ipynb` sel demi sel, `shap_e/util/notebooks.py`,
  `model-card.md`.
- Parameter persis notebook [VERIFIED]: text `batch_size=4`,
  `guidance_scale=15.0`, prompt default `"a shark"`; image `image300M`,
  `guidance_scale=3.0`, `example_data/corgi.png`, hapus latar; encode
  `example_data/cactus/object.obj`, `mv_light_mode="basic"`,
  `mv_image_size=256`, render `stf` size 128; sampling `use_karras=True`,
  `karras_steps=64`, `sigma_min=1e-3`, `sigma_max=160`, `s_churn=0`,
  `clip_denoised/use_fp16=True`; ekspor `example_mesh_{i}.ply/.obj`.
- Kamera persis `create_pan_cameras` [VERIFIED kode]: 20 kamera
  `theta=np.linspace(0,2π,num=20)` (**ujung inklusif**, langkah 18,947°,
  kamera 20 = kamera 1), `z=[sinθ,cosθ,-0.5]` ternormalisasi,
  `origin=-z*4`, `x_fov=y_fov=0.7` rad. `gif_widget`: GIF loop
  `duration=100` ms/frame. Sampel `samples.md` ternyata GIF 24 frame /
  120 ms pada 128×128 [VERIFIED file `samples/*/2.gif`] — beda dari
  `gif_widget` notebook; demo meniru notebook dan mencatat bedanya.
- Frame sampel resmi kursi alpukat (`resmi-avocado-2gif-frame.png`,
  diekstrak dari `samples/a_chair_that_looks_like_an_avocado/2.gif`, MIT):
  scoop telur hijau di atas pedestal abu, latar putih, permukaan padat
  bertekstur kasar.

## Vonis demo lama: bukan slop mesin, tetapi permukaan template + 3 cacat

`lama-desktop.png`: point cloud proseduralnya jujur dan semantik
notebook-nya benar, jadi bukan AI slop. Tetapi (1) permukaannya kartu
krem/ungu generik, bukan permukaan sumber (notebook Jupyter/README
putih); (2) hanya 1 dari 4 sampel batch tampil, padahal notebook
menampilkan 4 `gif_widget` dan `samples.md` baris 4; (3) kamera pan
salah langkah (18° dari `i/20`, seharusnya `linspace` inklusif
18,947°); (4) vendor three.js ada tetapi tidak dipakai (renderer canvas
2D painter), ekspor hanya titik tanpa face, tab image/encode tidak ada,
prompt bebas tidak ada.

## Demo baru

| Aspek | Sumber resmi | Demo lama | Demo gelombang 2 |
|---|---|---|---|
| Permukaan | Notebook Jupyter: sel `In [1..6]`, kode Python, output GIF; README putih | Kartu krem/ungu generik | Jendela notebook 3 tab persis nama file resmi, sel kode hidup (prompt/guidance/mode/size mengubah teks sel), strip simulasi jujur di atas |
| Workflow | 3 notebook: text / image / encode | Text saja | Ketiganya: text (10 prompt), image (corgi + unggah gambar → relief titik piksel nyata), encode (kaktus + unggah .obj di-parse vertex/face nyata) |
| Batch | `batch_size=4`, 4 GIF output | 1 viewport, ganti sampel | Grid 4 viewport `latents[0..3]` serentak, varian seed/skala/warna beda, klik memilih untuk ekspor |
| Geometri | Fungsi implisit → render nerf / mesh stf | Titik canvas 2D | Mesh three.js 0.160.0 vendor lokal nyata + 14.000 titik tersampel area-weighted dari permukaan mesh; nerf = titik di atas permukaan padat, stf = mesh saja, tepi di-jitter sesuai guidance |
| Kamera | `linspace(0,2π,20)` inklusif, jarak 4, fov 0,7, 100 ms/frame | `i/20` (18°), elevasi pendekatan | Persis rumus resmi termasuk kamera 20 = kamera 1; seret orbit manual, tombol pan |
| Prompt | Bebas (model asli) | 6 chip | 9 sorotan README + `"a shark"` + input bebas kata-kunci; prompt di luar pemetaan **ditolak jujur**, tidak dikarang bentuknya |
| Ekspor | `example_mesh_{i}.ply/.obj` mesh segitiga | Titik saja | Mesh segitiga berwarna sungguhan (terukur 7.920 face untuk alpukat), nama file persis notebook |
| Render size | `size=64` (128 encode) | Resolusi layar | Selector 64/128/256 mengubah resolusi render internal sungguhan |

## Verifikasi gerak/frame [VERIFIED, Chromium headless CDP + SwiftShader]

- 10 prompt text dirender dan dilihat sebagai gambar
  (`baru-10-prompt.png`): alpukat, pesawat pisang, spaceship, cupcake,
  kursi pohon, boot hijau, penguin, ube, mangkuk sayur, hiu — semua
  terbaca; cacat yang ditemukan & diperbaiki sebelum final: titik
  transparan menimbulkan speckle oklusi (diganti `alphaTest`), kamera
  awal dari belakang, kanopi pohon terpotong atas, sayap pisang tak
  terlihat, daging alpukat tertutup kulit, highlight komentar bocor.
- Mode `stf` penguin (`baru-penguin-stf.png`): mesh padat tepi kasar
  sesuai peringatan model-card. Tab image corgi + encode kaktus
  (`baru-tab-image.png`, `baru-tab-encode.png`): guidance 3,0 / mode
  stf size 128 terbaca dari state.
- Interaksi teruji via CDP: klik chip prompt, klik tab, prompt tak
  dikenal (`"a quantum toaster on mars"`) ditolak dengan pesan jujur,
  ekspor OBJ 7.920 baris `f` dan PLY 7.920 face terbaca dari blob
  unduhan, konsol bersih.
- Overflow horizontal nol: desktop 1440 dan mobile 390
  (`scrollWidth == clientWidth`); grid mobile 2×2 (`baru-mobile.png`).
- `demos/shap-e/example.mp4`: 1280×720, 24 fps, 84 frame, 3,5 dtk,
  H.264, 740.983 byte, sha256 `aff530d3…` — frame di-step deterministik
  dari state demo (denoising langkah 0→64 lalu pan 20 kamera), bukan
  rekaman layar bebas. Contact sheet: `mp4-contact-sheet.png`.
- `demos/shap-e/screenshot.png` 1200×800 sha256 `78777158…`;
  `index.html` sha256 `af8a640f…`; vendor three.js tidak diubah
  (sha256 `3e690ac7…`, MIT, `vendor/NOTICE.md`).

## Deviasi jujur

1. **Model difusi tidak dijalankan** — deviasi terbesar, dinyatakan di
   strip atas + kotak peringatan demo. `text300M`/`image300M`/
   `transmitter` butuh PyTorch/CUDA + checkpoint ratusan MB; tidak ada
   jalur browser resmi. Bentuk adalah geometri prosedural per prompt
   resmi, bukan keluaran model. Hero 3D unduhan berlisensi tidak dipakai
   karena objeknya memang hasil generatif prompt, bukan aset hero.
2. Guidance/Karras adalah pemetaan visual (kekasaran tepi + interpolasi
   denoising 64 langkah), bukan classifier-free guidance/sampler Karras.
3. Ekspor mesh berasal dari primitif prosedural yang tampil, bukan
   marching cubes `tri_mesh()` atas fungsi implisit.
4. Image-to-3D unggahan adalah relief titik dari piksel (kedalaman
   luminansi), bukan inferensi `image300M`; encode unggahan mem-parse
   .obj lokal tanpa Blender/render multiview/`encode_to_bottleneck`.
5. Prompt bebas hanya dikenali lewat kata kunci 10 bentuk; sisanya
   ditolak. Render WebGL, bukan NeRF volumetrik; `size` meniru
   resolusi notebook secara internal saja.
6. Demo butuh http(s) untuk modul ES three.js vendor (file:// diblokir
   CORS Chrome) — sama seperti demo three-js/game-studio-plugin lain.

## USULAN field katalog (tidak diterapkan; katalog tidak diedit)

```json
"materials": [
  "Shap-E MIT (openai/shap-e HEAD 5013101), text300M/image300M+transmitter",
  "Notebook resmi: batch 4, guidance teks 15.0 / gambar 3.0, Karras 64 langkah",
  "Demo: simulasi prosedural three.js 0.160.0 vendor, model asli tidak jalan di browser"
],
"description_id": "Kode dan model resmi Shap-E untuk menghasilkan fungsi implisit 3D bersyarat teks atau gambar [VERIFIED]. Repo menyediakan notebook contoh text-to-3d, image-to-3d, dan encode model yang sudah ada; demo CSL meniru ketiga notebook itu sel demi sel sebagai simulasi prosedural jujur (batch 4, 20 kamera pan, mode nerf/stf, ekspor mesh) karena model PyTorch/CUDA tidak bisa jalan di browser. HEAD repo 2023-11-08, anggap proyek riset yang tidak aktif dikembangkan [VERIFIED].",
"outputs": [
  "Model 3D implisit/mesh hasil sampling (notebook asli: example_mesh_{i}.ply/.obj)",
  "Render multiview GIF 20 kamera pan untuk QA bentuk",
  "Demo: mesh segitiga berwarna + point cloud prosedural per prompt resmi"
],
"example_video": "demos/shap-e/example.mp4",
"comparison": "docs/screenshots/motion-gelombang2/shap-e/PERBANDINGAN.md"
```
