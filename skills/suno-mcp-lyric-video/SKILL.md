---
name: suno-mcp-lyric-video
description: Buat video musik sinkron lirik dengan pipeline agen + Suno MCP resmi (musik/vokal) + gambar generatif - agen menulis lirik/struktur, memanggil Suno lewat MCP, menganalisis beat, lalu menganimasi karaoke per kata tepat di grid beat dan mengedit video. Berdasarkan item galeri Astra @shotatykr; dossier research/suno-mcp-lyric-video.md.
---

# Suno MCP Lyric Video

Satu agen mengerjakan seluruh rantai video musik: lirik, animasi, edit,
sinkron beat dan lirik — musik+vokalnya bukan dibuat agen, melainkan
dipanggil dari Suno lewat MCP resmi, gambarnya dari generator gambar
(ChatGPT pada item sumber). Kunci formatnya bukan lagunya, melainkan
**timing**: tiap kata lirik menyala tepat di beat, potongan gambar jatuh
di downbeat.

Atribusi sumber: @shotatykr (豊藏 翔太, ThinkMove Inc.), item galeri
Astra 2026-12-12, video 196,8 dtk 1280×720. Klaim model galeri
("GPT-6.3 Astra") belum terverifikasi; tidak ada prompt yang dibagikan.

## Kapan dipakai

Video lirik/animasi pendek dari satu ide lagu: lagu tema produk, jingle
komunitas, video lirik bahasa daerah, konten musik vertikal. Jangan
dipakai bila hak komersial lagu tidak jelas — cek plan Suno dulu (plan
gratis: kepemilikan di Suno, non-komersial menurut halaman kepemilikan
Suno; verifikasi ulang sebelum publish).

## Input yang dibutuhkan

- Ide lagu: tema, bahasa, genre/gaya, tempo target, durasi.
- Akun Suno + kredit plan (MCP memakai kredit yang sama seperti web).
- Klien MCP yang mendukung custom connector (Claude/ChatGPT/Gemini/
  Claude Code/Cursor) atau agen dengan akses MCP setara.
- ffmpeg + alat analisis beat (librosa/aubio) untuk tahap sinkron lokal.

## Sambungkan Suno MCP (resmi, terverifikasi 2026-12-15)

Sumber: https://suno.com/mcp — endpoint `https://api.suno.com/mcp`,
OAuth akun Suno, **tanpa API key**, lagu tersimpan ke library Suno.

- Claude Code: `claude mcp add --transport http suno https://api.suno.com/mcp`
  lalu `/mcp` untuk sign-in.
- Claude: Customize → Connectors → Add custom connector, nama `Suno`,
  URL di atas, Connect + setujui.
- ChatGPT: Plugins → Suno (atau Add custom MCP server manual).
- Gemini: Customize → Connectors → Add custom MCP server, panggil `@Suno`.
- Cursor: Customize → MCPs → New MCP Server (User), isi `mcp.json`.

Catatan akses: sebagian klien membatasi custom connector ke plan
berbayar; ketersediaan MCP bisa berubah (beta/early access pada
peluncuran 2026-10-28 menurut liputan; halaman resmi kini menampilkan
instalasi langsung). Jangan pakai server MCP Suno pihak ketiga yang
meminta kredensial akun — endpoint resmi di atas satu-satunya yang
terverifikasi di dossier.

## Alur kerja

1. **Lirik + struktur.** Agen menulis lirik dengan penanda struktur
   ([Verse], [Chorus], [Bridge]), satu baris = satu frasa yang bisa
   dinyanyikan dalam 2–4 beat. Tentukan BPM target dan gaya (genre,
   instrumen, vokal) sebagai prompt gaya terpisah dari lirik.
2. **Generate via MCP.** Panggil tool Suno dari chat/agen: buat lagu dari
   lirik+gaya, atau unggah memo suara jadi lagu penuh; Cover/Mashup/
   Extend untuk iterasi. Dengarkan hasil, ulangi dengan gaya/tempo
   disesuaikan. Catat kredit terpakai tiap generate.
3. **Ambil audio + timing.** Unduh lagu dari library Suno. Analisis beat
   lokal (librosa `beat_track`) untuk BPM dan posisi beat; sejajarkan
   tiap baris lirik ke beat/downbeat terdekat. Bila Suno menyediakan
   timing lirik, pakai sebagai awal lalu koreksi manual per baris.
4. **Gambar per adegan.** Satu gambar per baris/bait (ChatGPT image pada
   item sumber; generator lain setara). Gaya visual konsisten: satu
   deskripsi gaya yang sama di semua prompt, tanpa teks di gambar —
   teks lirik digambar tahap edit.
5. **Animasi karaoke.** Kata menyala berurutan mengikuti grid beat
   (bukan perkiraan durasi baris): bagi kata baris ke beat dalam bar-nya,
   kata aktif berwarna aksen, kata berikutnya redup. Gerak kamera lambat
   (zoom/pan) per adegan, potongan hanya di downbeat.
6. **Edit + ekspor.** ffmpeg: gambar per adegan direntang ke rentang
   baris persis, caption karaoke dibakar, audio lagu utuh. Ekspor
   1280×720 (format item sumber) atau 1080×1920 untuk vertikal.

## Parameter acuan

- Item sumber: 196,8 dtk, 1280×720, tag Music+Animation, tanpa prompt
  terbagikan (data galeri 2026-12-15).
- Demo library: 112 BPM (dapat diatur 84–140), 8 baris × 4 beat, kata
  menyala per beat, audio prosedural WebAudio sebagai pengganti Suno.
- Grid: 4/4; satu baris lirik = satu bar (4 beat) adalah pemetaan paling
  aman untuk karaoke; baris panjang pecah jadi dua bar.

## QA / verifikasi

- Putar hasil dengan metronom visual: kata pertama tiap baris harus
  jatuh di downbeat, bukan di antaranya.
- Cek 3 titik acak (awal/tengah/akhir) — drift timing menumpuk di akhir
  lagu bila BPM hasil analisis meleset sedikit.
- Lirik di layar = lirik yang dinyanyikan (Suno bisa mengubah kata);
  transkrip ulang dari audio jadi, jangan percaya naskah awal.
- Kredit dan hak pakai tercatat sebelum publish.

## Jebakan umum

- Menganggap MCP gratis: connector-nya tanpa biaya tambahan, lagunya
  tetap memakai kredit plan.
- Timing lirik dari naskah, bukan dari audio jadi — vokal generatif
  menggeser frasa; selalu sejajarkan ke beat hasil analisis.
- Teks lahir dari gambar generatif (huruf rusak); semua kata digambar
  tahap edit.
- Server MCP Suno tidak resmi yang meminta login/kredensial — tolak.

## Lisensi bahan

Suno MCP: layanan Suno, hak lagu mengikuti plan + Terms of Service Suno
(cek sebelum komersial). Demo library: lirik/melodi/visual orisinal,
audio prosedural, tanpa aset penulis. Dossier:
`research/suno-mcp-lyric-video.md`. Fidelitas: 1:1 dengan deviasi tercatat.

## Audit 1:1 2026-12-15

Lihat `docs/audit-1-1/suno-mcp-lyric-video.md` untuk bukti screenshot sumber vs hasil,
perbedaan yang diperbaiki, deviasi + sebab, dan vonis fidelitas terbaru.
