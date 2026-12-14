---
name: shap-e
description: Sampling model 3D implisit dari teks/gambar dengan Shap-E OpenAI (text300M/image300M + transmitter, difusi laten Karras 64 langkah). Pakai untuk prototipe bentuk 3D cepat dari prompt; bukan aset hero final.
---

# Shap-E (OpenAI)

Kode dan model resmi untuk paper arXiv:2305.02463 "Generating Conditional
3D Implicit Functions" [VERIFIED repo]. Encoder mengubah aset 3D menjadi
parameter fungsi implisit (bentuk+tekstur); difusi laten menghasilkan
laten baru dari teks/gambar yang diproyeksikan jadi implisit, lalu
dirender mode `nerf` atau diekspor mesh mode `stf`. Model April 2023,
HEAD repo 2023-11-08 — proyek riset, anggap tidak aktif [VERIFIED clone
2026-12-15]. Dossier: `research/shap-e.md`.

## Kapan dipakai

- Eksplorasi bentuk cepat dari prompt, mis. "a chair that looks like an
  avocado" (prompt sorotan resmi), sebelum modeling serius.
- Image-to-3D dari satu render/gambar objek tanpa latar.
- Encode mesh yang ada ke laten implisit untuk render multiview.
- Bukan untuk: aset hero final (tepi kasar, lubang, tekstur buram —
  model-card sendiri memperingatkan), adegan multi-objek, jumlah objek
  presisi, atau kebutuhan akurasi tinggi.

## Bahan + versi

- Python + PyTorch, `pip install -e .` dari clone repo [VERIFIED setup.py].
- Checkpoint diunduh `load_model`: `transmitter` (encoder+proyeksi),
  `decoder` (proyeksi saja, minimum decode), `text300M`, `image300M`.
- CLIP dari git OpenAI untuk conditioning teks.
- Blender ≥3.3.1 + env `BLENDER_PATH` hanya untuk jalur encode.
- GPU CUDA sangat disarankan; notebook memilih `cuda` bila ada, else CPU.

## Workflow

### Text-to-3D (`shap_e/examples/sample_text_to_3d.ipynb`)

```python
import torch
from shap_e.diffusion.sample import sample_latents
from shap_e.diffusion.gaussian_diffusion import diffusion_from_config
from shap_e.models.download import load_model, load_config
from shap_e.util.notebooks import create_pan_cameras, decode_latent_images, gif_widget, decode_latent_mesh

device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
xm = load_model('transmitter', device=device)
model = load_model('text300M', device=device)
diffusion = diffusion_from_config(load_config('diffusion'))

batch_size, guidance_scale, prompt = 4, 15.0, "a shark"   # default resmi
latents = sample_latents(
    batch_size=batch_size, model=model, diffusion=diffusion,
    guidance_scale=guidance_scale,
    model_kwargs=dict(texts=[prompt] * batch_size),
    progress=True, clip_denoised=True, use_fp16=True,
    use_karras=True, karras_steps=64, sigma_min=1e-3, sigma_max=160, s_churn=0)

cameras = create_pan_cameras(64, device)          # 20 kamera pan, jarak 4
for i, latent in enumerate(latents):
    images = decode_latent_images(xm, latent, cameras, rendering_mode='nerf')  # atau 'stf'
    display(gif_widget(images))                   # GIF 100 ms/frame, loop
    t = decode_latent_mesh(xm, latent).tri_mesh()
    t.write_ply(open(f'example_mesh_{i}.ply', 'wb'))
    t.write_obj(open(f'example_mesh_{i}.obj', 'w'))
```

### Image-to-3D (`sample_image_to_3d.ipynb`)

Sama, tapi `load_model('image300M')`, `guidance_scale=3.0` (bukan 15),
`model_kwargs=dict(images=[image] * batch_size)` dengan
`load_image("example_data/corgi.png")`. Hapus latar dulu; hanya objeknya.

### Encode model ada (`encode_model.ipynb`)

`load_or_create_multimodal_batch(device, model_path=".../object.obj",
mv_light_mode="basic", mv_image_size=256, cache_dir=...)` lalu
`xm.encoder.encode_to_bottleneck(batch)`; render `stf` ukuran 128
(turunkan resolusi bila `nerf`). Butuh Blender, bisa beberapa menit.

## Parameter yang jangan ditebak

- Guidance teks 15,0 vs gambar 3,0 [VERIFIED notebook] — menukar keduanya
  adalah kesalahan klasik.
- Karras 64 langkah, sigma 1e-3..160, `s_churn=0`, fp16, clip_denoised.
- Batch 4 adalah cara resmi menilai varians; jangan nilai prompt dari
  satu sampel. `samples.md` resmi: 36 prompt × 4 sampel, NeRF 128×128.
- Kamera pan resmi: 20 posisi theta merata, elevasi dari `z=-0.5`,
  jarak 4; GIF 100 ms/frame = putaran 2 detik.

## QA / verifikasi

- Lihat keempat sampel batch sebagai GIF pan penuh, bukan still tunggal.
- Ekspor PLY/OBJ dan periksa mesh (lubang/tepi) di viewer sebelum pakai.
- Simpan prompt, guidance, seed [LIKELY perlu set manual; notebook tidak
  menetapkan seed], dan versi checkpoint bersama output.
- Tandai hasil sebagai generatif kasar; hero asset tetap model
  berlisensi nyata yang dipoles.

## Jebakan umum

- Mengharap kualitas aset profesional — model-card: di bawah fidelitas
  profesional, gaya kartun sederhana, atribut/jumlah sering meleset.
- Gambar masukan berlatar ramai menurunkan image-to-3D.
- Repo tua: cek kompatibilitas torch/CUDA saat ini sebelum janji jadwal
  [tidak terverifikasi di lingkungan modern].
- Saran kehati-hatian komersial di model-card bukan syarat lisensi,
  tapi baca sebelum pemakaian komersial serius.

## Sumber + lisensi

- Repo: https://github.com/openai/shap-e (HEAD 5013101, 2023-11-08)
- Paper: https://arxiv.org/abs/2305.02463
- Lisensi: MIT, Copyright (c) 2023 OpenAI [VERIFIED LICENSE].
- Demo perpustakaan ini: point cloud prosedural per prompt resmi +
  semantik notebook (batch 4, guidance, 64 langkah, kamera pan 20) —
  model asli tidak jalan di browser, deviasi tercatat di dossier.
