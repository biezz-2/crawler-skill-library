# Dossier: beegnyc-astra-playbook

Penulis sumber: Brendan Galvin (@beegnyc). Judul: "How I make launch videos
with Astra 6.3". Sumber: https://beegnyc-astra.vercel.app/playbook
Tanggal riset: 2026-12-15. Status fidelitas: **partial terhalang**.

## Keputusan bentuk entri: satu payung

Playbook adalah satu workflow utuh (launch video agentic) dengan 12 prompt,
9 video contoh, 1 skill gratis, dan tiga mode masuk (first cut, storyboard
first, fine-tune). Memecahnya jadi banyak entri akan mengarang isi bab yang
terkunci. Karena itu satu entri payung, mode-mode jadi flow di dalamnya.

## Sumber yang dibuka

| Sumber | Hasil |
|---|---|
| Halaman publik /playbook (HTML+CSS+JS bundle dibaca) | Terbuka: hero, gerbang 3 langkah, statistik 12/9/1, tiga mode + hint-nya, sampel storyboard 0:16 / motion graphics 0:07 / sound design 0:02, brief builder, footer atribusi |
| Isi playbook (12 prompt + skill launch-video-editor) | **Terkunci** gerbang: tempel tautan post X + follow @beegnyc + unlock via /api/unlock. Tidak di-bypass, tidak follow tanpa persetujuan Maringai (persetujuan follow lama hanya @caesarscales/@linusscales) |

## Token visual terukur dari CSS sumber

--paper #f9f9f6, --ink #191a1d, --blue #2744e6, --quiet #606168,
--line #d9dadb; serif Times New Roman judul clamp 52-85px letter-spacing
-0.063em; sans Helvetica Neue; mono SFMono/Menlo eyebrow 11px uppercase;
bound min(1250px,89vw); landing grid 0.85fr/1.15fr. Demo merekreasi
permukaan publik ini 1:1 tokennya, video contoh diganti launch film
prosedural 9 detik (cursor, jendela app, chat, judul) karena video penulis
tidak disalin.

## Workflow publik

Satu prompt first cut; fine-tune motion/sound di chat tanpa timeline.
Brief: footage, offer, referensi, musik berlisensi; simpan skill sebagai
launch-video-editor/SKILL.md; catatan revisi di chat sama, atau mode
Fine-tune di chat baru dengan cut terkini.

## Deviasi / batas

- 12 prompt + isi skill terkunci tidak dibaca: tidak diklaim, tidak disalin.
- Video penulis tidak diunduh/ditiru frame-nya; contoh demo prosedural.
- Klaim Astra 6.3 adalah klaim penulis, belum verifikasi independen.
- Lisensi: tidak dinyatakan di halaman; entri ringkasan orisinal + atribusi.

## Gelombang 4 video — 2026-12-16 (partial tetap)

Permukaan publik dicek ulang live (screenshot desktop 1440x900, mobile
390x844, penuh 1440x1191 di `docs/screenshots/video-gelombang4/
beegnyc-astra-playbook/`): header logo globe + "THE VIDEO PLAYBOOK" +
@beegnyc, hero serif + gerbang 1/3 "Paste the post link", video launch
film globe mosaik "across your entire market." 0:09, seksi "INSIDE THE
PLAYBOOK" 12 prompts / 9 videos / 1 free skill dengan 3 sampel
(storyboards 0:16, motion graphics 0:07, sound design 0:02), footer
"BRENDAN GALVIN / THE VIDEO PLAYBOOK / 2026 / BACK UP". Gerbang follow
TIDAK dibypass, tidak follow, isi terkunci (12 prompt + skill) tidak
dibaca/disalin. Status tetap **partial terhalang**.

Demo dibangun ulang mengikuti struktur permukaan itu persis (token
--paper #f9f9f6, --blue #2744e6, serif Times, bound min(1250px,89vw),
grid hero 0.85fr/1.15fr): gerbang 3 langkah jadi simulasi lokal
(validasi format tautan, langkah follow manual, langkah unlock jujur
menolak membuka isi terkunci), launch film 9 detik prosedural canvas
globe mosaik berputar + `example.mp4` lokal 960x540@30 9,0 detik
(h264, tanpa audio; frame 0/4/8 detik di folder screenshot), 3 sampel
SVG prosedural berdurasi sesuai label. Di bawah footer sumber ada
bagian "Demo CSL — bukan isi terkunci": tiga mode + brief builder
orisinal dari workflow publik.

Deviasi tercatat:
- Video penulis tidak disalin/diunduh: globe mosaik demo prosedural
  (benua gelombang, bukan peta/frame asli), teks film sama karena
  terbaca di permukaan publik.
- Thumbnail sampel bukan frame penulis: storyboard diganti lembar
  storyboard tergambar, motion graphics sampul rekaman generik,
  sound design tab kaleng tergambar.
- Bagian mode + brief builder di bawah footer tidak ada di permukaan
  publik terkunci; dilabeli eksplisit demo CSL.
- Simulasi gerbang tidak memverifikasi follow dan tidak memanggil
  /api/unlock; unlock di demo hanya mengarah ke brief builder.
- Klaim Astra 6.3 tetap klaim penulis, belum verifikasi independen.
