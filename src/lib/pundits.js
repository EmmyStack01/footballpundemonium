const INK = '#111A16', PA = '#F2F5F0';
export const MOODS = ['neutral', 'laugh', 'rage', 'sulk'];
export const START = [1, 0, 3];
export const CH = [
  { n: 'Chidi “The Professor” Okafor', t: 'Nigeria · Chelsea fan', skin: '#7A4A30', shirt: '#1D4ED8', hair: 'flat', hc: INK, x: 'stud', d: 'Booming, proverb-loving, treats every referee call as a personal attack.' },
  { n: 'Marco “Il Maestro” Bellandi', t: 'Italy · Juventus fan', skin: '#E0AE7C', shirt: 'st', hair: 'slick', hc: INK, x: 'tache', d: 'Tactics snob. Hates ugly football, defends boring 1-0 wins.' },
  { n: '“Big Dave” Pemberton', t: 'England · Man United fan', skin: '#F2C7A5', shirt: '#D62839', hair: 'ginger', hc: '#D9692A', x: 'bags', d: 'Permanently disappointed. Sarcasm is his only language.' },
];

export function face(c, e, id) {
  let s = `<defs><pattern id="p${id}" width="28" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="${PA}"/><rect x="14" width="14" height="10" fill="${INK}"/></pattern></defs><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">`;
  s += `<path d="M22 240Q22 172 100 168Q178 172 178 240Z" fill="${c.shirt === 'st' ? `url(#p${id})` : c.shirt}"/><rect x="84" y="150" width="32" height="26" fill="${c.skin}"/><path d="M82 170Q100 190 118 170" fill="${PA}"/>`;
  s += `<circle cx="50" cy="104" r="11" fill="${c.skin}"/><circle cx="150" cy="104" r="11" fill="${c.skin}"/>`;
  if (c.x === 'stud') s += `<circle cx="150" cy="112" r="3" fill="#FFD23F" stroke-width="2"/>`;
  s += `<ellipse cx="100" cy="100" rx="52" ry="58" fill="${c.skin}"/>`;
  if (c.hair === 'flat') s += `<path d="M50 80Q48 36 100 38Q152 36 150 80Q140 58 100 58Q60 58 50 80Z" fill="${c.hc}"/>`;
  if (c.hair === 'slick') s += `<path d="M48 84Q40 32 104 36Q158 40 152 84Q136 54 112 62Q80 56 48 84Z" fill="${c.hc}"/>`;
  if (c.hair === 'ginger') s += `<path d="M48 80Q44 30 100 34Q158 32 152 80L140 64Q120 52 100 60Q76 52 60 66Z" fill="${c.hc}"/>`;
  s += e === 'laugh'
    ? `<path d="M64 98Q78 84 92 98M108 98Q122 84 136 98" fill="none"/>`
    : `<ellipse cx="78" cy="98" rx="12" ry="14" fill="#fff"/><ellipse cx="122" cy="98" rx="12" ry="14" fill="#fff"/><circle cx="80" cy="100" r="5" fill="${INK}" stroke="none"/><circle cx="120" cy="100" r="5" fill="${INK}" stroke="none"/>`;
  const brows = { neutral: 'M64 76L92 76M108 76L136 76', laugh: 'M64 70Q78 58 92 68M108 68Q122 58 136 70', rage: 'M62 62L92 78M138 62L108 78', sulk: 'M64 78L92 66M136 78L108 66' };
  s += `<path d="${brows[e]}" fill="none" stroke-width="8"/>`;
  if (c.x === 'bags') s += `<path d="M68 116Q78 122 88 116M112 116Q122 122 132 116" fill="none" stroke-width="3"/>`;
  if (c.x === 'tache') s += `<path d="M70 130Q84 122 100 130Q116 122 130 130Q116 138 100 132Q84 138 70 130Z" fill="${INK}"/>`;
  const mouths = {
    neutral: `<path d="M80 144Q100 150 120 144" fill="none"/>`,
    laugh: `<path d="M72 132Q100 176 128 132Z" fill="#7A1020"/><path d="M84 152Q100 144 116 152" fill="#E8667A" stroke-width="3"/>`,
    rage: `<path d="M76 152Q100 126 124 152Z" fill="#7A1020"/>`,
    sulk: `<path d="M82 150Q100 136 118 150" fill="none"/>`,
  };
  return s + mouths[e] + '</g>';
}

export function heroHtml(mood) {
  return `<ellipse cx="180" cy="205" rx="165" ry="38" fill="#FFD23F" stroke="${INK}" stroke-width="5"/><ellipse cx="180" cy="200" rx="145" ry="28" fill="#1F6B4A" stroke="${INK}" stroke-width="5"/>` +
    [0, 1, 2].map((i) => `<svg x="${[12, 122, 232][i]}" y="${[48, 28, 48][i]}" width="116" height="140" viewBox="0 0 200 240">${face(CH[i], MOODS[mood[i]], 'h' + i)}</svg>`).join('');
}

export function castHtml(mood) {
  return CH.map((c, i) => `<button class="pc" data-i="${i}" aria-label="${c.n}, tap to change mood"><div class="a"><svg viewBox="0 0 200 240" aria-hidden="true">${face(c, MOODS[mood[i]], 'c' + i)}</svg></div><div class="t"><h3>${c.n}</h3><p><b>${c.t}</b></p><p>${c.d}</p></div></button>`).join('');
}
