declare const __fluent: Record<string, string>;
const paths = __fluent;
export const purple = '#5659b8',
  ink = '#242424',
  muted = '#55565f',
  light = '#f5f5f8',
  tint = '#e9eafa',
  line = '#d7d7de',
  red = '#b32638',
  teal = '#00765f';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const box = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill = 'white',
  radius = 7,
  stroke = 'none',
  sw = 1,
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
export const dot = (x: number, y: number, r: number, fill: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
export const t = (
  x: number,
  y: number,
  value: string,
  size = 18,
  bold = 400,
  color = ink,
  anchor = 'start',
) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${bold}" fill="${color}" text-anchor="${anchor}">${esc(value)}</text>`;
export const center = (x: number, y: number, v: string, s = 18, b = 400, c = ink) =>
  t(x, y, v, s, b, c, 'middle');
export function icon(x: number, y: number, key: string, size = 24, color = ink) {
  if (!paths[key]) throw Error('Ícone ausente: ' + key);
  return `<g transform="translate(${x} ${y}) scale(${size / 24})" fill="${color}">${paths[key]}</g>`;
}
export const repeat = <T>(items: T[], fn: (v: T, i: number) => string) => items.map(fn).join('');
export const row = (x: number, y: number, key: string, s: string, b = 400, c = ink, size = 18) =>
  icon(x, y - 20, key, 25, c) + t(x + 36, y, s, size, b, c);
export const focus = (x: number, y: number, w: number, h: number) => box(x, y, w, h, 'none', 8, '#6964d9', 3);
export const btn = (x: number, y: number, w: number, s: string, sel = true) =>
  box(x, y, w, 36, sel ? purple : 'white', 6, sel ? purple : line) +
  center(x + w / 2, y + 24, s, 17, 600, sel ? 'white' : ink);
export const toggle = (x: number, y: number, on = true) =>
  box(x, y, 46, 25, on ? purple : '#888', 14) + dot(x + (on ? 33 : 13), y + 12.5, 9, 'white');
export const colors: Record<string, string[]> = {
  AL: ['#f6d6e0', '#87284c'],
  BS: ['#d6e6fe', '#204989'],
  CR: ['#c7eee2', '#075f4b'],
  DM: ['#ffe0b9', '#83470d'],
  EM: ['#dcd6f4', '#563796'],
  JP: ['#c6e6ff', '#154773'],
  PS: ['#ffddcb', '#933922'],
  RL: ['#f3cde2', '#87184f'],
  PA: ['#e2e7f6', '#365186'],
};
export function avatar(x: number, y: number, s: string, size = 40, status = false) {
  const [bg, fg] = colors[s] ?? colors.EM;
  return (
    dot(x, y, size / 2, bg) +
    center(x, y + size * 0.14, s, size * 0.39, 600, fg) +
    (status
      ? dot(x + size * 0.36, y + size * 0.36, size * 0.19, 'white') +
        dot(x + size * 0.36, y + size * 0.36, size * 0.145, '#188047') +
        icon(x + size * 0.24, y + size * 0.24, 'checkmark', size * 0.24, 'white')
      : '')
  );
}
export const badge = (x: number, y: number, s: string, c = purple, w = 34) =>
  box(x, y, w, w, c, 6) + center(x + w / 2, y + 0.68 * w, s, w * 0.48, 700, 'white');
export const form = (x: number, y: number, w: number, label: string, value: string, open = false) =>
  t(x, y, label, 17, 600) +
  box(x, y + 10, w, 39, light, 5) +
  t(x + 12, y + 36, value, 18) +
  (open ? icon(x + w - 32, y + 18, 'chevron_down', 22) : '');
export function windowFrame(title: string, content: string, action = '') {
  return (
    box(0, 0, 1000, 430, light, 0) +
    box(16, 13, 968, 404, 'white', 12, line) +
    t(42, 52, title, 24, 650) +
    icon(937, 31, 'dismiss') +
    action +
    content
  );
}
export const word = (x: number, y: number, s: string, kind = 'W', w = 255) => {
  const c = ({ W: '#175dc2', X: '#10784e', P: '#be4721', N: '#7636ae' } as Record<string, string>)[kind];
  return (
    box(x, y, w, 56, 'white', 8, line) +
    badge(x + 12, y + 11, kind, c) +
    t(x + 57, y + 34, s, 17, 600) +
    icon(x + w - 33, y + 17, 'more_horizontal', 21)
  );
};
export const teamBar = (focusOn = 'Chat') =>
  box(0, 0, 1000, 430, '#f5f5f7', 0) +
  box(0, 0, 1000, 49, '#eeedf3', 0) +
  dot(39, 15, 8, '#8b8cdf') +
  box(26, 25, 27, 17, '#797bcc', 7) +
  box(12, 13, 26, 27, '#5053ab', 4) +
  center(25, 33, 'T', 20, 700, 'white') +
  icon(192, 14, 'chevron_left', 20, muted) +
  icon(226, 14, 'chevron_right', 20, '#94949f') +
  box(267, 7, 484, 35, 'white', 7, line) +
  row(284, 31, 'search', 'Pesquisar', 400, muted, 17) +
  icon(877, 12, 'more_horizontal') +
  avatar(956, 24, 'AL', 34, true) +
  repeat(['Atividade', 'Chat', 'Calendário', 'Chamadas', 'OneDrive'], (s, i) => {
    const sel = s === focusOn,
      c = sel ? purple : '#484852',
      y = 55 + i * 66;
    return (
      (sel ? box(4, y, 77, 61, 'white', 6) + box(4, y + 8, 4, 45, purple, 3) : '') +
      icon(29, y + 6, ['alert', 'chat', 'calendar_month', 'call', 'cloud'][i], 27, c) +
      center(42, y + 51, s, 14, sel ? 700 : 400, c)
    );
  }) +
  icon(31, 395, 'more_horizontal', 22);
export function nav(left = 'Pautas') {
  const ch = ['Avisos', 'Pautas', 'Minutas', 'Mutirão'];
  return (
    teamBar() +
    t(104, 89, 'Chat', 25, 700) +
    icon(234, 67, 'more_horizontal') +
    icon(276, 67, 'compose') +
    icon(307, 69, 'chevron_down', 20) +
    box(100, 106, 95, 30, 'white', 15, line) +
    center(147, 127, 'Não lidos', 16) +
    box(202, 106, 64, 30, 'white', 15, line) +
    center(234, 127, 'Chats', 16) +
    box(272, 106, 66, 30, tint, 15) +
    center(305, 127, 'Canais', 16, 600, purple) +
    icon(100, 155, 'chevron_down', 17) +
    t(124, 169, 'Equipes e canais', 16, 600, muted) +
    badge(104, 188, 'CC', '#487265') +
    t(147, 211, 'Cartório Central', 18, 600) +
    repeat(ch, (v, i) => {
      const y = 250 + i * 46;
      return (
        (v === left ? box(98, y - 27, 237, 40, 'white', 6, line) : '') +
        t(151, y, v, 18, v === left ? 650 : 400) +
        (i > 1 ? icon(271, y - 18, i === 2 ? 'lock_closed' : 'channel_share', 21) : '') +
        (v === left ? icon(303, y - 18, 'more_horizontal', 22) : '')
      );
    }) +
    box(350, 49, 650, 381, 'white', 7, line)
  );
}
export const canal = (s = 'Pautas', manage = false) =>
  nav(s) +
  badge(371, 67, 'CC', '#487265', 37) +
  t(420, 93, s, 21, 650) +
  (manage
    ? row(583, 92, 'people_settings', 'Gerenciar canal', 600, muted)
    : t(538, 92, 'Postagens', 17, 600) +
      t(656, 92, 'Compartilhado', 17, 400) +
      box(538, 109, 88, 3, purple, 1) +
      icon(809, 72, 'add') +
      icon(883, 71, 'video')) +
  icon(950, 72, 'more_horizontal');
export const composer = (x: number, y: number, w: number, placeholder = 'Digite uma mensagem') =>
  box(x, y, w, 53, 'white', 8, '#9c9ca5') +
  box(x + 6, y + 51, w - 12, 3, purple, 1) +
  t(x + 14, y + 33, placeholder, 17, 400, muted) +
  repeat(['text_font', 'emoji', 'add', 'send'], (s, i) =>
    icon(x + w - 164 + i * 41, y + 14, s, 24, i === 3 ? purple : ink),
  );
export const chatHeader = (name = 'Plantão', initials = '') =>
  teamBar() +
  box(85, 49, 915, 381, 'white', 8, line) +
  (initials ? avatar(125, 87, initials, 43, true) : avatar(116, 82, 'BS', 34) + avatar(135, 93, 'CR', 34)) +
  t(164, 95, name, 23, 650) +
  t(392, 94, 'Chat', 18, 600) +
  box(391, 110, 41, 3, purple, 2) +
  t(465, 94, 'Compartilhado', 18) +
  repeat(['video', 'call', 'people_add', 'search', 'more_horizontal'], (s, i) =>
    icon(710 + i * 58, 74, s, 26),
  );
export const msg = (
  x: number,
  y: number,
  initials: string,
  name: string,
  text: string,
  w: number,
  own = false,
) =>
  (own ? '' : avatar(x + 18, y + 38, initials, 38, true)) +
  t(x + 54, y + 9, name, 16, 500, muted) +
  box(x + 52, y + 18, w, 44, own ? tint : light, 9) +
  t(x + 67, y + 46, text, 18);
export function table(
  labels: string[],
  results: string[][],
  x = 48,
  y = 88,
  cols = [235, 320, 340],
  height = 62,
) {
  const offsets = cols.map((_, i) => x + cols.slice(0, i).reduce((a, b) => a + b, 0));
  return repeat([labels, ...results], (r, i) =>
    repeat(
      r,
      (v, j) =>
        box(
          offsets[j],
          y + i * height,
          cols[j] - 4,
          height - 4,
          i === 0 ? '#5053a4' : i % 2 ? light : '#eeeffa',
          5,
        ) +
        t(
          offsets[j] + 14,
          y + i * height + height / 2 + 5,
          v,
          18,
          j === 0 || !i ? 600 : 400,
          i ? ink : 'white',
        ),
    ),
  );
}
export const svg = (s: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="430" viewBox="0 0 1000 430" font-family="Segoe UI, Arial, sans-serif"><rect width="1000" height="430" fill="white"/>${s}</svg>`;
