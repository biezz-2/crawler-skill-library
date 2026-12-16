# Banding histori gelombang 2: hist-skill-trading-bot-observers

Tanggal: 2026-12-16. Sumber: skill Maringai sendiri di
`~/workspace/custom-skills/trading_bot_observers/SKILL.md` (421 baris, 19.811 byte,
SHA256 `1c98814e...f5fa8`), wrapper `skills/hist-skill-trading-bot-observers/SKILL.md`,
dossier `research/hist-skill-trading-bot-observers.md`. Tanpa em dash di demo dan berkas
ini, sesuai syarat skill itu.

## Vonis demo lama

Demo lama (11.043 byte, `sebelum.png` 1200x800) sudah memakai angka kalibrasi persis
setelah audit 2026-12-15, tetapi tetap pajangan: lima kartu statis plus tombol yang
memutar 9 baris log kalengan sekali jalan. Tidak ada satu pun aturan skill yang
dijalankan. Pengguna tidak bisa mengubah close, bukti receipt, fill, atau jendela
drift untuk melihat vonis berubah. Tidak ada mode PREPARE tujuh pertanyaan, dashboard
lima view, event store, replay, pagar wewenang, eksperimen berpersetujuan, insiden
bersama yang bisa digeser parameternya, atau acceptance test. Bar visualnya juga
karangan (82%, 68%, 40%) tanpa hubungan ke angka di kartunya.

## Sebelum vs sesudah

| Aspek skill | Sebelum | Sesudah |
|---|---|---|
| Decision Auditor | Teks 101 dan 320, vonis tercetak | Input aturan, close, volume, aksi, hasil; fungsi `audit()` menghitung kondisi lolos/gagal, aksi yang diharapkan, kondisi pertama menyimpang, RULES_FOLLOWED atau DIVERGENCE; candle revisi belakangan dikeluarkan |
| Missed Signal Hunter | Timeline 12:04/12:05/12:06 statis | Toggle receipt, scheduler, invocation, cooldown, SKIP eksplisit; klasifikasi SCHEDULING_GAP, INVOCATION_GAP, COOLDOWN_SAH, DELIBERATE_SKIP, EVALUATED, atau UNOBSERVABLE plus record yang membukanya |
| Fill Analyst | Teks VWAP 2,052 total 5,50 | Input arah, jumlah, harga keputusan, quote, dua fill, fee; VWAP dan atribusi pra-submit/pasca-quote dihitung, tanda dibalik untuk sell, partial fill tercatat |
| Drift Monitor | Dua bar 40% karangan | Input hitungan baseline/terbaru, MIN_OBSERVATIONS, ALERT_THRESHOLD; rate nyata, BASELINE_PENDING, COVERAGE_DULU, DRIFT_TERDETEKSI, STABIL |
| Failure Investigator + insiden bersama | Teks candle +8 dtk | Slider keterlambatan dan scheduler, deadline, mode handler lama/baru, duplikat; lima temuan di bawah INC-FIXTURE-001, kebijakan late-data pending/proses sekali/label historis |
| Mode PREPARE | Disebut di kicker | Tujuh pertanyaan setup hidup; jawaban belum diputuskan sah dan daftar bukti yang terpengaruh dihitung |
| Dashboard | Tidak ada | Strip event terakhir, cakupan, order belum tuntas, versi; tab Decisions, Missed Setups, Execution, Drift, Incidents terisi dari vonis panel; klik temuan membuka record sumber |
| Event store | Tidak ada | Tabel 8 event fixture dengan kontrak field dan tiga timestamp UTC; replay dua kali membuktikan hash temuan identik tanpa baris ekstra; suntik duplikat ditolak per event_id; ekspor redacted |
| Wewenang | Chip READ-ONLY | Tombol place/cancel/sign/ubah parameter/deploy semuanya ditolak tercatat; usulan hanya eksperimen dan butuh persetujuan manusia; tidak ada kolom seed/secret |
| Acceptance | Tidak ada | 9 tes dijalankan nyata memakai fungsi observer yang sama: rugi sah, evaluasi hilang, cooldown sah, partial fill VWAP, sell tanda dibalik, event duplikat, candle telat, drift plus histori pendek, replay dua kali |
| Review harian | Tidak ada | Dihitung dari keadaan panel: jendela, evaluasi, fill, keputusan benar, isu eksekusi termahal, celah prioritas, satu investigasi berikutnya |

## Bukti uji (Chromium headless shell, 2026-12-16)

- Mode `?uji=1` menghasilkan judul `UJI:9/9:RULES_FOLLOWED:SCHEDULING_GAP:5,50:COVERAGE_DULU:CHECKPOINT_ERROR`:
  9 dari 9 tes lolos dan default persis kasus kalibrasi skill (close 101 volume 320
  masuk lalu rugi, gap 12:05 UTC, VWAP 2,052 total 5,50, drift 40/1.000 vs 12/300,
  candle telat 8 dtk scheduler 2 dtk).
- Em dash di demo baru: 0. En dash: 0.
- Screenshot desktop 1440x900 dan mobile 390x844 diperiksa visual; tidak ada teks
  tertimpa atau overflow horizontal pada fold pertama. Cacat yang ditemukan dan
  diperbaiki saat QA: tabel acceptance terpotong wadah scroll, tinggi maksimum
  wadah dinaikkan 340 ke 460 px.

## Deviasi yang tersisa (jujur)

1. Demo menjalankan aturan kalibrasi skill di browser dengan fixture fiktif generik
   (market `FIXTURE/USDT`, ID `evt-0001` sampai `evt-0008`). Ini bukan layanan
   observasi Python plus SQLite append-only yang dispesifikasikan skill untuk paket
   pertama; event store demo hanya di memori halaman dan hilang saat reload.
2. Lima observer adalah fungsi deterministik, bukan lima sesi agen LLM. Itu sejalan
   dengan aturan skill bahwa hitungan di kode deterministik dan LLM hanya
   menjelaskan bukti, tetapi penjelasan bahasa alami dan usul tes tambahan dari LLM
   tidak didemokan.
3. Kontrak event ditampilkan sebagian di tabel (event_id, event_type, market_id,
   tiga timestamp, strategy_version); session_id, bot_id, config_hash, decision_id,
   order_id, fill_id disebut di teks panel tetapi tidak jadi kolom. Field khusus
   meme coin Solana (network, mint, pool, quote mint, decimals) tidak didemokan.
4. Drift hanya memakai rate setup layak; metrik lain skill (latensi keputusan,
   acceptance order, fill rate, biaya eksekusi, distribusi hasil, PERSISTENCE,
   kondisi likuiditas/volatilitas/jam sebanding) tidak dihitung.
5. Alert kesehatan, review mingguan, filter market/tanggal/versi/severity, adapter
   read-only bot nyata, dan bukti urutan keputusan bot tidak berubah tidak
   didemokan; disebut di batas jujur dan alur penutup.
6. Tidak terhubung market, venue, akun, atau kanal laporan mana pun. Bukan sinyal
   trading, bukan saran finansial, tanpa klaim profit, hasil hipotetis dipisahkan
   dari profit terealisasi, referral video sumber dikeluarkan.

## Berkas

- `sebelum.png` - screenshot demo lama (1200x800).
- `sesudah-desktop.png` - sama dengan `demos/hist-skill-trading-bot-observers/screenshot.png` (1440x900).
- `sesudah-mobile-390x844.png` - tampilan mobile.
