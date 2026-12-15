# Audit 1:1 — gsap (2026-12-15)

## Bukti
- Sumber sah dibuka ulang: github.com/greensock/GSAP, commit `5e6c35f`
  (sama dengan dossier), README: 100% gratis semua plugin, CDN
  `gsap@3.15/dist/gsap.min.js`, wajib `registerPlugin`, lisensi Standard
  no-charge. Crawl 2026-12-15 08:56 UTC.
- Screenshot sumber GAGAL: Chromium headless `ERR_TUNNEL_CONNECTION_FAILED`
  (proxy egress VM); bukti sumber = teks crawl di atas, bukan gambar.
- Hasil: `docs/screenshots/audit-1-1/gsap-hasil.png` + frame
  `gsap-frame-300ms.png`, `gsap-frame-1500ms.png` (1200x800).
- Vendor lokal 3.15.1: gsap.min.js sha256 `3d1bea37…`, ScrollTrigger
  `b5bb3606…`, MotionPath `695284c7…`, header lisensi utuh.
- Node menjalankan vendor: `gsap.version=3.15.1`, default duration 0,5;
  ease terukur pada t=0,5: power1.out 0,75, power3.out 0,9375,
  back.out(1.7) 1,0875 (overshoot), elastic.out(1,0.3) 1,0156, none 0,5.

## Perbedaan
- Layout/teks/warna: adegan demo orisinal Bahasa Indonesia (bg `#101210`,
  hijau `#88ce02` [LIKELY warna merek], amber `#e8a33d`); bukan replika
  gsap.com/GitHub dan tidak diklaim begitu.
- Interaksi/timing: timeline label + `-=0.35`/`<0.15`, stagger kartu 0,09 dtk,
  ease race 10 ease durasi sama 1 dtk, MotionPath 2,4 dtk power1.inOut,
  ScrollTrigger scrub:1 start "top 70%" — perilaku library asli.
- Inkonsistensi lama: skill/dossier bilang demo via CDN + "jangan salin
  dist", padahal demo memvendor lokal.
- Defek still: screenshot headless membeku di progress 0 (rAF ter-throttle),
  headline tampil "Ani" bertumpuk subjudul.

## Perbaikan (slug ini saja)
- Safety-complete timeline awal setelah 2,6 dtk bila rAF ter-throttle dan
  pengguna belum interaksi; screenshot kini headline utuh, kartu tampil.
- Skill + dossier disamakan dengan keadaan vendor lokal + catatan lisensi.
  Screenshot demo diregenerasi (validator 0 error).

## Deviasi tersisa
Visual gsap.com tidak dibandingkan (screenshot sumber terhalang proxy);
SplitText tidak dipakai (huruf manual); Flip tidak didemokan.

## Vonis
**Mesin 1:1 terverifikasi (library/ease/timing asli 3.15.1); visual bukan
1:1** — adegan orisinal. Label katalog "1:1 dengan deviasi tercatat" hanya
sah dengan pengertian itu.
