# Dossier: antigravity-nano-banana-3

Penulis sumber: Lunar (@LunarResearcher). Sumber: https://x.com/LunarResearcher/status/2132467008906141969
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan terverifikasi
penuh — tidak ada perbandingan screenshot sumber-vs-demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| Pos X Lunar 14 Des 2026 | 2026-12-15 02:32–02:36 WIB | Dibuka penuh di live browser Maringai (hanya-baca), tanpa login wall/captcha. Ringkasan sah di `deep-dive-browser/x-findings.md`; prompt/teks panjang tidak disalin utuh. |
| https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/ | 2026-12-15 (gelombang sebelumnya) | Terbuka [VERIFIED]: pengumuman resmi Nano Banana 3, 8 Des 2026. |

## Koreksi jujur atas dossier lama

Dossier versi sebelumnya memuat daftar 16 repo dari snippet indeks pencarian (antara lain
banana3-25d-parallax, design.md, banana-slides sebagai "3 starter", klaim 396K+ bintang).
Dibanding pos aslinya yang dibuka langsung, daftar itu **salah**: repo-repo tersebut tidak ada
di pos, dan 3 saran mulai penulis juga berbeda. Seluruh daftar lama dibuang dan diganti daftar
persis di bawah. Pelajaran: snippet indeks bukan pembacaan sumber.

## Bahan persis penulis

Posingan tunggal: daftar 16 repo untuk Antigravity + Nano Banana 3 di atas "Gemini 4 Neon"
(**klaim penulis, belum terverifikasi**). Saran mulai: **graphify, ralph,
nb3-pixel-character-craft** — mulai dari 3, bukan 16.

| # | Repo | Fungsi (ringkasan temuan) |
|---|---|---|
| 1 | Graphify-Labs/graphify | codebase/dokumen/SQL → knowledge graph |
| 2 | addyosmani/agent-skills | skills rekayasa spec/plan/build/test/review/ship |
| 3 | gemini-cli-extensions/ralph | agen looping Gemini CLI |
| 4 | rominirani/antigravity-skills | contoh skills Antigravity |
| 5 | cayden970207/nb3-pixel-character-craft | sprite pixel 8 arah + walk cycle, Agent Skill |
| 6 | xikhar/terrabanana | sketsa layout → terrain 3D browser |
| 7 | fanhhh1103/nano-banana-3-live2d-rig | gambar → 25 bagian RGBA → rig Live2D |
| 8 | Kovname/nano-banana-render | render Blender s.d. 8K tanpa VRAM lokal (**klaim penulis**) |
| 9 | op7418/NanoBanana-PPT-Skills | deck + video transisi |
| 10 | HisMax/RedInk | kalimat → carousel |
| 11 | nroadley/Creating-Oneshot-Hero-Landing-Pages | hero parallax video satu prompt |
| 12 | 0xsline/StoryGen-Atelier | storyboard Gemini → film transisi Veo |
| 13 | YouMind-OpenLab/awesome-nano-banana-pro-prompts | 10.000+ prompt (**klaim penulis**) |
| 14 | ZeroLu/awesome-nanobanana-pro | prompt + hasil |
| 15 | YouMind-OpenLab/nano-banana-pro-prompts-recommend-skill | agen pencari prompt |
| 16 | smixs/visual-skills | skill sutradara film AI, sintaks prompt Veo |

Bahan lain yang disebut: Antigravity, Gemini CLI, Blender, Veo, Nano Banana 3.
Pengelompokan kategori di demo (mulai & agen / karakter & 3D / deck & landing /
storyboard & prompt) adalah pengelompokan kami yang masuk akal atas urutan pos, bukan
label kategori persis penulis — tab kategori memang ada di video sumber.

## Parameter visual terukur

Video pos 23 detik, vertikal ~4:5; kartu off-white aksen merah/oranye bernomor 01/16–16/16;
tab kategori; strip terminal gelap; potongan ±1,4 detik/kartu (16 × 1,4 ≈ 22,4 dtk ≈ durasi
video). Demo merekreasi persis parameter ini: deck aspect-ratio 4/5, auto-advance 1,4 dtk,
navigasi prev/next + klik tab/kartu/segmen, penanda 3 saran mulai, reduced-motion mematikan
auto-advance.

## Bahan dasar terverifikasi (di luar pos)

Nano Banana 3 = model gambar Google, diumumkan 8 Des 2026 [VERIFIED blog.google]: isolasi
objek, split layer background/objek/teks + inpainting, recolor hex persis, background
transparan, SVG editable via API/Flow, konsistensi subjek multi-turn, native 1K/2K upscale
4K/8K, SynthID + C2PA. Akses builder: Antigravity, Gemini API paid tier, AI Studio paid/Pro/Ultra.

## Lisensi / klaim belum terverifikasi

- Pos X: tidak ada lisensi pakai ulang terbaca — ringkasan berkredit saja.
- Lisensi 16 repo: **belum diverifikasi satu per satu**; cek owner persis + lisensi sebelum
  memasang (waspada typosquatting pada nama mirip).
- "Gemini 4 Neon", render 8K tanpa VRAM lokal, 10.000+ prompt: klaim penulis.
- Nano Banana 3: layanan berbayar/kuota Google, output ber-SynthID/C2PA [VERIFIED].

## Deviasi

- Fungsi repo adalah ringkasan temuan browser, bukan kutipan README tiap repo; repo tidak
  dibuka/diuji satu per satu dalam gelombang ini.
- Strip terminal demo (`antigravity add owner/repo`) adalah rekonstruksi tampilan, bukan
  perintah resmi yang tercatat dari pos.
- Warna/tipografi demo mendekati deskripsi temuan (off-white, merah/oranye), bukan hasil
  sampling piksel screenshot sumber.

## Status fidelitas

**1:1 dengan deviasi tercatat** — isi, urutan, nomor, dan parameter gerak deck mengikuti
temuan live browser; belum terverifikasi penuh karena tidak ada perbandingan screenshot
sumber-vs-demo.

## Gelombang 3 video (2026-12-16): demo dibangun ulang

Penilaian demo lama (screenshot `sebelum-screenshot-lama.png`): bukan slop isi —
16 repo dan parameter deck sudah spesifik — tetapi **templat generik CSL**:
layout beige dua kolom bukan thread X, tab kategori keempat terpotong di tepi deck,
separuh kartu kosong, owner abu-abu mendominasi nama repo, perintah terminal
`antigravity add owner/repo` karangan tampilan, tanpa alur pakai, tanpa tautan
GitHub, tanpa peran masuk→keluar, dan tiga saran awal hanya badge tanpa alasan/uji.

Demo baru `demos/antigravity-nano-banana-3/index.html` mengikuti ciri sumber:
kolom thread X gelap (pos Lunar @LunarResearcher 14 Des 2026, avatar inisial
dilabeli bukan foto asli, parafrase Indonesia bukan kutipan, baris aksi tanpa
angka karangan) dengan frame video 4:5 di dalamnya — kartu off-white aksen
merah/oranye, 01/16–16/16, tab kategori, strip terminal gelap, auto-advance
1,4 dtk/kartu, segmen 16, jam 0:00/0:23, reduced-motion mematikan auto-advance.
Balasan thread: (1) tiga awal saran penulis dengan alasan + uji kecil,
(2) alur pakai 4 langkah, (3) daftar 16 repo persis tergrup 4 kategori kami
dengan fungsi + masuk→keluar/peran + tautan GitHub, klik lompat ke kartu,
(4) catatan jujur koreksi + klaim belum terverifikasi + rekonstruksi.
Isi strip terminal diganti tautan `github.com/owner/repo` dan dilabeli susunan
kami, bukan perintah resmi (isi strip sumber tidak tercatat).

Verifikasi tambahan tiga awal via pencarian web 2026-12-16 (bukan dari pos):
graphify ada di GitHub Graphify-Labs/graphify, `/graphify .` menghasilkan
graph.html/GRAPH_REPORT.md/graph.json; ralph ada di
gemini-cli-extensions/ralph, `/ralph:loop` dengan `--max-iterations` dan
`--completion-promise`, konteks direset tiap putaran; nb3-pixel-character-craft
ada di cayden970207/nb3-pixel-character-craft, Agent Skill sprite pixel dengan
starter/mannequin CC0 menurut README hasil pencarian. 13 repo lain dan lisensi
ke-16 repo tetap belum diverifikasi satu per satu.

`example.mp4` lokal: 16 frame deck yang sama (mode `?bare`, headless Chromium
720×900) dirangkai ffmpeg H.264 30 fps, tiap kartu 1,4 dtk, total 22,4 dtk,
672 frame, 421.203 byte, tanpa suara — terverifikasi ffprobe 2026-12-16.
Bukti di `docs/screenshots/video-gelombang3/antigravity-nano-banana-3/`:
screenshot lama, sesudah desktop 1440×900, sesudah mobile 390×844,
banding parameter sumber vs kartu hasil, contact sheet 16 kartu,
frame MP4 4 kartu, kartu 05. QA visual menemukan dan memperbaiki luapan
kartu mobile (deck memanjang min-height 600px di ≤560px) dan tab terpotong.

Deviasi yang tetap dicatat: tidak ada screenshot X sumber (tanpa login, tidak
disalin) sehingga banding memakai parameter terukur temuan, bukan piksel sumber;
bingkai thread X/avatar/tab kategori/kotak masuk-keluar-peran/alur pakai adalah
rekonstruksi kami; warna/tipografi mendekati deskripsi temuan; rasio deck 4:5
hanya dipertahankan di >560px; fungsi 13 repo non-awal tetap ringkasan temuan
pos, bukan kutipan README. Fidelitas tetap **1:1 dengan deviasi tercatat** —
isi, urutan, nomor, tiga awal, dan parameter gerak mengikuti sumber; yang
berbeda bingkai rekonstruksi dan bahasa. `data/catalog.json` tidak diubah di
gelombang ini (example_video masih kosong di katalog, menunggu induk).
