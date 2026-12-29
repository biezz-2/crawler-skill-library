export interface LumenPhoto {
  id: string;
  alt: string;
  src: string;
}

export interface LumenAvatar {
  id: string;
  name: string;
  src: string;
}

const svgUri = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const LUMEN_PHOTOS: LumenPhoto[] = [
  {
    id: 'flowers',
    alt: 'Flowers',
    src: svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="55%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#14532d"/></linearGradient></defs><rect width="600" height="400" fill="url(#g1)"/><circle cx="150" cy="240" r="46" fill="#f59e0b"/><circle cx="150" cy="240" r="18" fill="#fef08a"/><circle cx="290" cy="210" r="54" fill="#fb923c"/><circle cx="290" cy="210" r="20" fill="#fef9c3"/><circle cx="445" cy="245" r="48" fill="#facc15"/><circle cx="445" cy="245" r="18" fill="#ea580c"/><circle cx="220" cy="310" r="42" fill="#f97316"/><circle cx="380" cy="315" r="44" fill="#fbbf24"/></svg>'),
  },
  {
    id: 'mountain',
    alt: 'Mountain',
    src: svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="55%" stop-color="#93c5fd"/><stop offset="100%" stop-color="#e0f2fe"/></linearGradient></defs><rect width="600" height="400" fill="url(#g2)"/><polygon points="40,360 220,115 395,360" fill="#475569"/><polygon points="220,115 170,185 215,172 252,190" fill="#f8fafc"/><polygon points="230,360 415,145 590,360" fill="#334155"/><polygon points="415,145 375,200 418,188 452,204" fill="#f1f5f9"/><rect y="330" width="600" height="70" fill="#1e293b"/></svg>'),
  },
  {
    id: 'beach',
    alt: 'Beach',
    src: svgUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fda4af"/><stop offset="45%" stop-color="#fde68a"/><stop offset="72%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#d6d3d1"/></linearGradient></defs><rect width="600" height="400" fill="url(#g3)"/><circle cx="300" cy="175" r="52" fill="#fffbeb" opacity="0.9"/><path d="M0,255 Q150,238 300,255 T600,255 L600,400 L0,400 Z" fill="#0ea5e9" opacity="0.55"/><path d="M0,305 Q180,285 360,305 T600,305 L600,400 L0,400 Z" fill="#e7e5e4"/></svg>'),
  },
];

const mkAvatar = (bg: string, hair: string, skin: string, shirt: string) =>
  svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${bg}"/><circle cx="50" cy="40" r="22" fill="${hair}"/><circle cx="50" cy="44" r="17" fill="${skin}"/><path d="M18,96 C20,70 80,70 82,96 Z" fill="${shirt}"/></svg>`
  );

export const LUMEN_AVATARS: LumenAvatar[] = [
  { id: 'member-0', name: 'Nadia Rahman', src: mkAvatar('#dbeafe', '#1e293b', '#f1c27d', '#2563eb') },
  { id: 'member-1', name: 'Arlo Okafor', src: mkAvatar('#dcfce7', '#0f172a', '#8d5524', '#059669') },
  { id: 'member-2', name: 'Imani Moreau', src: mkAvatar('#fef3c7', '#451a03', '#c68642', '#d97706') },
  { id: 'member-3', name: 'Yara Silva', src: mkAvatar('#fce7f3', '#3b0764', '#e0ac69', '#db2777') },
  { id: 'member-4', name: 'Kai Lee', src: mkAvatar('#e0e7ff', '#111827', '#ffdbac', '#4f46e5') },
  { id: 'member-5', name: 'June Park', src: mkAvatar('#ccfbf1', '#1f2937', '#f5cba7', '#0d9488') },
  { id: 'member-6', name: 'Leo Li', src: mkAvatar('#fee2e2', '#18181b', '#f1c27d', '#dc2626') },
  { id: 'member-7', name: 'Enzo Rossi', src: mkAvatar('#f3e8ff', '#27272a', '#e0ac69', '#7c3aed') },
];
