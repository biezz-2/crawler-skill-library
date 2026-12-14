# Dossier: antigravity-nano-banana-3

Penulis sumber: Lunar (@LunarResearcher). Sumber: https://x.com/LunarResearcher/status/2132467008906141969
Tanggal riset: 2026-12-15. Status fidelitas: **partial terhalang**.

## Sumber yang benar-benar dicoba/dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| https://x.com/LunarResearcher/status/2132467008906141969 (browser.open) | 2026-12-15 | GAGAL persis: `browser.open failed: Domain x.com is blocked by policy`. Pos tidak terbaca langsung; tidak diakali lewat mirror. |
| Pencarian web "LunarResearcher Antigravity Nano Banana 3 ..." | 2026-12-15 | Snippet indeks pencarian memuat teks daftar 16 repo (lihat bawah) [LIKELY — snippet indeks, bukan pembacaan pos]. |
| https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/ | 2026-12-15 | Terbuka [VERIFIED]: pengumuman resmi Nano Banana 3, 8 Des 2026. |
| Pencarian repo banana3-25d-parallax, google-labs-code, banana-slides | 2026-12-15 | Metadata repo + lisensi dari hasil pencarian GitHub/pihak ketiga [LIKELY]. |

## Bahan persis penulis (dari snippet indeks, belum dari pos langsung)

Judul/hook snippet [LIKELY]: "stop using Nano Banana 3 like a meme generator until you send this to Antigravity" dan klaim "396K+ GitHub stars across 16 open-source repos for Nano Banana 3, Gemini 4 Neon and Antigravity", anjuran "start with 3, not 16: banana3-25d-parallax, design.md, banana-slides" dan "paste this post into Antigravity and let it pick what your project actually needs" (kutipan pendek, kredit @LunarResearcher).

Daftar 16 repo sebagaimana snippet [LIKELY, owner terpotong di snippet untuk beberapa]:

- Official Google: 1) gemini-cli (109.9K★ klaim), 2) design.md (29.9K★), 3) Gemini cookbook (18.2K★), 4) stitch-skills (17.9K★).
- Banana 3D & motion: 5) banana3-25d-parallax (1K★), 6) banana3-3d-poster (146★), 7) playbanana3 (389★), 8) langcore-live2d-studio (2.8K★).
- Design & decks: 9) ui-ux-pro-max (162.8K★), 10) banana-slides (16.2K★), 11) Edit-Banana (5.5K★), 12) GenMedia Creative Studio (1.3K★), 13) Awesome Nano Banana (24.2K★), 14) awesome-image-video-prompts (3.7K★), 15) gflow-cli (2.1K★), 16) Nano Banana 3 usecases (240★).

Angka bintang adalah klaim pos saat itu, bukan verifikasi hari ini. Katalog lama menyebut "studio game, pabrik konten, kru film" dari meta description [VERIFIED sebatas meta katalog]; snippet yang ditemukan menekankan "full 3D, motion and design studio" — nuansa berbeda, jangan digabung jadi satu klaim.

## Bahan dasar terverifikasi

- Nano Banana 3 = model gambar Google, diumumkan 8 Des 2026 [VERIFIED blog.google]: isolasi objek per tap/prompt, split gambar jadi layer (background/objek/teks) dengan inpainting bagian tersembunyi, recolor hex persis + kontrol font, background transparan, SVG editable via API/Flow, konsistensi subjek & multi-turn, output native 1K/2K upscale 4K/8K, SynthID + C2PA di semua output. Builder: Google Antigravity, Gemini API paid tier, AI Studio (paid key / Pro / Ultra) [VERIFIED].
- banana3-25d-parallax (maobao-ai) [LIKELY dari metadata GitHub di pencarian]: skill Antigravity, MIT, dibuat 2026-12-09; satu gambar datar → 3–6 layer RGBA native Nano Banana 3 (maks 3 panggilan konkuren) → render proyeksi perspektif OpenCV+FFmpeg 60fps, preset depth low/medium/high, loop 8 detik, contoh 1080×1920 (9:16) / 1920×1080 (16:9), Python 3.10+ (Pillow, NumPy, opencv-python), FFmpeg di PATH. Ini parameter terukur repo tersebut, bukan parameter pos Lunar.
- google-labs-code/design.md dan stitch-skills: Apache-2.0 [LIKELY metadata GitHub]; DESIGN.md = token warna/tipografi/spacing dalam YAML front matter + markdown; stitch-skills = 16 agent skill untuk Stitch MCP, kompatibel Antigravity/Gemini CLI/Claude Code/Cursor; sebagian skill butuh Stitch API key/sign-in.
- banana-slides (Anionex/banana-slides): AGPL-3.0 [LIKELY], deck dari satu prompt/outline/dokumen, tiap slide dirender model gambar (default Nano Banana Pro di sumber yang terbaca — bukan otomatis Nano Banana 3), ekspor PPTX/PDF/editable-PPTX beta/video bernarasi; biaya model per slide, editable export butuh layanan OCR tambahan.

## Parameter desain/animasi terukur dari sumber pos

Tidak ada yang terbaca: media pos (gambar/video), layout, warna, font, durasi, easing tidak terakses. Parameter repo di atas tidak boleh disajikan sebagai parameter visual pos.

## Lisensi

Pos X: tidak ada lisensi pakai ulang yang terbaca — kutip pendek berkredit saja. Repo: lisensi per repo (MIT/Apache-2.0/AGPL-3.0 untuk tiga starter di atas [LIKELY]); 13 repo lain belum diverifikasi lisensinya. Nano Banana 3: layanan berbayar/kuota Google, output ber-SynthID/C2PA [VERIFIED].

## Tidak terverifikasi / deviasi

- Isi pos penuh, urutan utas, media, tautan persis 13 repo lain, dan apakah "Gemini 4 Neon" dipakai di semua repo: belum terverifikasi.
- Demo lama dibiarkan apa adanya (peta pipeline konsep orisinal, bukan rekreasi pos). Tidak dibangun ulang 1:1 karena sumber visual tidak terbaca — membuat versi "mirip" dari snippet adalah rekreasi palsu.
- Yang dibutuhkan dari live browser Maringai: buka pos login, screenshot seluruh utas + media, salin 16 tautan GitHub persis, catat tanggal pos dan teks lengkap hook/penutup.

## Status fidelitas

**partial terhalang** — x.com terblokir policy fetch; daftar repo hanya dari snippet indeks [LIKELY], bahan dasar (model + 3 starter) terverifikasi sebagian.
