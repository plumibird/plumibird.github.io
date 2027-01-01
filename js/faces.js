const INK = '#1A0202';
const LE = [356, 462, 206], RE = [861, 630, 300];
const LP = [435, 422, 95], RP = [949, 575, 160];
let uid = 0;

const c = (x, y, r, f = INK, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
const shine = (x, y, r) => c(x - r * .35, y - r * .4, r * .28, '#fff');
const pupil = (x, y, r) => c(x, y, r) + shine(x, y, r);
const noPupils = () => c(LP[0], LP[1], 112, '#fff') + c(RP[0], RP[1], 182, '#fff');
const clips = (u) => `<clipPath id="l${u}"><path d="M0 0H739V422L55 722L0 746Z"/></clipPath>
  <clipPath id="le${u}"><circle cx="${LE[0]}" cy="${LE[1]}" r="${LE[2]}"/></clipPath><clipPath id="re${u}"><circle cx="${RE[0]}" cy="${RE[1]}" r="${RE[2]}"/></clipPath>`;
const blank = (u) => `<g clip-path="url(#l${u})">${c(...LE, '#fff')}</g>${c(...RE, '#fff')}`;
const blush = () => `<ellipse cx="190" cy="700" rx="70" ry="36" fill="#FF2E6E" opacity=".35"/><ellipse cx="1090" cy="900" rx="62" ry="34" fill="#FF2E6E" opacity=".35"/>`;
const arc = (x, y, w, h, sw, down) => `<path d="M${x - w} ${y} Q${x} ${y + (down ? h : -h)} ${x + w} ${y}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
const heart = (x, y, s, f = '#FF2E5E') => `<path transform="translate(${x} ${y - s * .5}) scale(${s})" d="M0 .3C0-.1-.5-.1-.5.25-.5.55 0 .8 0 1 0 .8.5.55.5.25.5-.1 0-.1 0 .3Z" fill="${f}"/>`;
const star = (x, y, r, f = '#FFC21A') => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p.push(`${(x + Math.cos(a) * rr).toFixed(0)},${(y + Math.sin(a) * rr).toFixed(0)}`); } return `<polygon points="${p.join(' ')}" fill="${f}" stroke="${INK}" stroke-width="${r * .12}" stroke-linejoin="round"/>`; };
const spiral = (x, y, r, sw) => { let d = ''; for (let i = 0; i <= 64; i++) { const t = i / 64, a = t * Math.PI * 6, rr = r * t; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(0)} ${(y + Math.sin(a) * rr).toFixed(0)}`; } return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`; };
const openBeak = (big) => `<polygon points="70,722 560,${big ? 560 : 600} 560,${big ? 740 : 700}" fill="#3A0A10"/><path d="M300 ${big ? 700 : 690} Q450 ${big ? 650 : 660} 560 ${big ? 700 : 680} L560 ${big ? 740 : 700} Z" fill="#FF4F7A"/>`;
const tongue = () => `<path d="M350 850 C340 1010 380 1090 445 1090 C510 1090 535 1010 515 921 Z" fill="#FF4F7A" stroke="${INK}" stroke-width="16" stroke-linejoin="round"/><path d="M440 900 L438 1010" stroke="#C22650" stroke-width="14" stroke-linecap="round"/><path d="M55 722 L739 1017" stroke="#FFE9D2" stroke-width="10" opacity=".0"/>`;
const lids = (u, l, r, f1 = '#FF78B4', f2 = '#FF5550') => `<g clip-path="url(#le${u})"><g clip-path="url(#l${u})"><polygon points="${l}" fill="${f1}"/></g></g><g clip-path="url(#re${u})"><polygon points="${r}" fill="${f2}"/></g>`;

export const FACES = [
  ['classico', 'Clássico', () => ''],
  ['feliz', 'Feliz', (u) => blank(u) + arc(356, 500, 120, 150, 46) + arc(861, 690, 170, 230, 60) + blush()],
  ['pisca', 'Piscadinha', (u) => `<g clip-path="url(#l${u})">${c(...LE, '#fff')}</g>` + arc(356, 480, 120, 110, 46) + tongue()],
  ['chocado', 'Chocado', () => noPupils() + pupil(415, 440, 38) + pupil(880, 610, 56) + openBeak(true)],
  ['amor', 'Apaixonado', () => noPupils() + heart(430, 425, 190) + heart(930, 590, 300) + blush()],
  ['estrela', 'Brilhando', () => noPupils() + star(430, 425, 96) + star(925, 600, 150)],
  ['tonto', 'Tonto', (u) => blank(u) + spiral(356, 440, 125, 26) + spiral(861, 625, 230, 36) + openBeak()],
  ['choro', 'Chorando', () => noPupils() + pupil(420, 360, 72) + pupil(930, 450, 110)
    + `<path d="M800 905 Q770 1010 800 1110 L900 1110 Q935 1010 905 912 Z" fill="#5BC8FF" opacity=".92"/><path d="M150 540 Q95 610 100 650 A42 42 0 0 0 184 650 Q186 610 150 540 Z" fill="#5BC8FF"/>` + openBeak()],
  ['bravo', 'Bravo', (u) => noPupils() + pupil(470, 470, 66) + pupil(880, 650, 110)
    + lids(u, '140,200 600,200 600,430 140,330', '540,300 1180,300 1180,430 540,560')
    + `<g stroke="#FF2A1F" stroke-width="30" stroke-linecap="round" fill="none"><path d="M1070 70 Q1110 110 1150 70"/><path d="M1070 190 Q1110 150 1150 190"/><path d="M1050 90 Q1090 130 1050 170"/><path d="M1170 90 Q1130 130 1170 170"/></g>`],
  ['sono', 'Sono', (u) => noPupils() + pupil(420, 520, 70) + pupil(900, 760, 110)
    + lids(u, '140,240 600,240 600,480 140,480', '540,320 1180,320 1180,660 540,660')
    + `<line x1="160" y1="480" x2="570" y2="480" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><line x1="570" y1="660" x2="1160" y2="660" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>`
    + `<text x="1030" y="190" font-family="Arial Black, sans-serif" font-weight="900" font-size="190" fill="#8F6BFF">Z</text><text x="1150" y="80" font-family="Arial Black, sans-serif" font-weight="900" font-size="120" fill="#8F6BFF">z</text>`],
  ['vesgo', 'Vesgo', () => noPupils() + pupil(500, 430, 80) + pupil(730, 640, 120)],
  ['lingua', 'Doidinho', () => noPupils() + pupil(395, 380, 42) + pupil(975, 650, 180) + tongue()],
  ['oculos', 'Descolado', (u) => `<g clip-path="url(#l${u})">${c(LE[0], LE[1], LE[2] + 14, '#141014')}</g>${c(RE[0], RE[1], RE[2] + 10, '#141014')}`
    + `<path d="M560 470 Q600 430 640 450" stroke="#141014" stroke-width="40" fill="none"/>`
    + `<path d="M230 330 L330 280" stroke="#fff" stroke-width="30" stroke-linecap="round" opacity=".5"/><path d="M700 440 L860 360" stroke="#fff" stroke-width="40" stroke-linecap="round" opacity=".5"/><path d="M720 520 L780 490" stroke="#fff" stroke-width="30" stroke-linecap="round" opacity=".35"/>`],
  ['peruca', 'De peruca', (u) => { const C = [[200,250,120],[330,150,130],[490,95,135],[650,90,135],[800,120,130],[940,190,125],[1060,290,115],[120,400,105],[1140,430,100],[90,560,90],[1170,580,90],[270,90,90],[1000,90,85]];
    const curls = (f, k) => C.map(([x, y, r]) => c(x, y, r * k, f)).join('');
    return `<g stroke="#7A3A00" stroke-width="22">${curls('#FFC21A', 1)}</g>${curls('#FFC21A', .98)}${C.map(([x, y, r]) => `<path d="M${x - r * .45} ${y + r * .1} q${r * .45} -${r * .55} ${r * .9} 0" fill="none" stroke="#E59A00" stroke-width="18" stroke-linecap="round"/>`).join('')}${c(620, 60, 26, '#fff', 'opacity=".55"')}`; }],
];

export function faceHtml(id, cls = '') {
  const f = FACES.find((x) => x[0] === id) || FACES[0], u = 'f' + (++uid);
  const art = f[2](u);
  return `<span class="face ${cls}" data-face="${f[0]}"><svg viewBox="0 0 1222 1124" aria-hidden="true"><defs>${clips(u)}</defs><image href="/img/bird-face.png" width="1222" height="1124"/>${art}</svg></span>`;
}

