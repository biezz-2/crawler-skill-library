# Audit 1:1 — hist-skill-mission-lead

Tanggal: 2026-12-15. Vonis: **1:1 dengan deviasi tercatat** (seluruh aturan
prosedural skill asli kini tampil; contoh misi fiktif berlabel).

## Bukti
- Sumber sah lokal dibaca utuh: `~/workspace/custom-skills/mission_lead/SKILL.md`
  (3.383 byte) + `skill.yaml` (238 byte) = 3.621 byte, terverifikasi ulang.
  Tanpa referensi/script/LICENSE. Ini aset histori Maringai, bukan sumber
  eksternal berbayar/gated.
- Dossier/demo/skill dibaca: `research/hist-skill-mission-lead.md`,
  `demos/hist-skill-mission-lead/index.html`,
  `skills/hist-skill-mission-lead/SKILL.md`, entri katalog
  (“Milik Maringai / lihat sumber”, 2 file 3.621 byte).
- Screenshot: [sumber](../screenshots/audit-1-1/hist-skill-mission-lead-sumber.png)
  (render teks SKILL.md asli) ·
  [hasil](../screenshots/audit-1-1/hist-skill-mission-lead-hasil.png)
  (1280×900, juga disalin ke `demos/hist-skill-mission-lead/screenshot.png`).
- Persis sumber [VERIFIED]: definisi done dua baris + cek pembukti, rencana
  bernomor per dependensi dengan cek per langkah, eksekusi tanpa babysitting,
  gerbang persetujuan, verifikasi vs kriteria asli, laporan + satu baris
  status, pasangan Operator Briefing.

## Perbedaan ditemukan
1. Demo/wrapper lama kehilangan aturan: deadline/stopping condition, bukti
   tersulit dulu (wrapper ada, demo tidak), serial repo/mesin/akun/file vs
   paralel riset, perubahan cakupan eksplisit, selesaikan yang tidak
   terhalang + sebut blocker, tantang asumsi tak realistis, pilihan langkah
   berikut.
2. Langkah contoh demo tidak berlabel fiktif (hanya definisi selesai yang
   berlabel contoh); checkbox bisa dicentang melompati dependensi.
3. “900 frame / 15,000 dtk” ambigu; status sumber ditulis kecil
   (done/untested/needs input), demo huruf besar tanpa catatan.
4. Skill wrapper berakhir dengan judul “Sumber + lisensi” kosong.
5. Bagian “Available connectors” di akhir SKILL.md adalah konteks Muse,
   bukan aturan misi — tidak ditampilkan sebagai alur (dicatat di dossier).

## Perbaikan (slug ini saja)
- Demo: jalur misi visual DEFINE→PLAN→EXECUTE→VERIFY→STATUS di header
  (identitas krem/hijau dipertahankan), label “Contoh misi fiktif”,
  checkbox hanya berurutan (uncheck membatalkan langkah sesudahnya),
  “900 frame (15,0 dtk × 60 fps)”, enam kartu aturan yang hilang, catatan
  status huruf besar vs kecil + ukuran/path sumber.
- Skill wrapper: aturan lengkap di workflow, bagian sumber/lisensi diisi.
  Dossier: catatan audit. `data/catalog.json` tidak diedit, tidak commit.

## Deviasi tersisa
- Contoh spot 15 detik fiktif; angka frame konsisten internal, bukan render
  nyata. Checkbox tidak memverifikasi bukti sungguhan. Status huruf besar
  mengikuti mode /mission Maringai. Tanpa LICENSE (milik Maringai).

## Vonis
**1:1 dengan deviasi tercatat.** Ini slug terkuat dari empat: sumber lokal
utuh, ukuran cocok, semua aturan kini tampil, visual layak pajang.
