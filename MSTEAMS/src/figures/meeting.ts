import { avatar, box, center, dot, icon, ink, line, muted, purple, red, repeat, t, tint } from './kit';

export const bar = (active = '', recording = false) => {
  const keys = [
    'chat',
    'people',
    'hand_right',
    'emoji',
    'grid',
    'more_horizontal',
    'video_off',
    'mic_off',
    'share_screen_start',
    'call_end',
  ];
  const names = [
    'Chat',
    'Pessoas',
    'Levantar',
    'Reagir',
    'Exibição',
    'Mais',
    'Câmera',
    'Mic',
    'Compartilhar',
    'Sair',
  ];
  return (
    box(0, 0, 1000, 430, '#f5f5f5', 0) +
    box(0, 0, 1000, 91, 'white', 0, line) +
    (recording ? dot(30, 43, 10, red) + dot(30, 43, 5, 'white') : icon(17, 31, 'shield_lock', 23, muted)) +
    t(49, 49, '12:34', 17, 500, muted) +
    repeat(keys, (k, i) => {
      const x = [145, 226, 314, 396, 476, 553, 634, 705, 816, 938][i],
        selected = active === names[i];
      const c = selected ? purple : ink;
      return (
        (selected ? box(x - (i === 8 ? 65 : 40), 7, i === 8 ? 130 : 80, 76, tint, 7) : '') +
        (i === 9 ? box(x - 30, 13, 60, 33, red, 7) : '') +
        icon(x - 14, 15, k, 28, i === 9 ? 'white' : c) +
        center(x, 68, names[i], 16, selected ? 650 : 400, c) +
        ([6, 7, 9].includes(i) ? icon(x + (i === 9 ? 35 : 15), 22, 'chevron_down', 16) : '')
      );
    })
  );
};
export const users = [
  ['AL', 'Ana Lima'],
  ['BS', 'Bruno Silva'],
  ['CR', 'Carla Rocha'],
  ['DM', 'Diego Melo'],
  ['EM', 'Elisa Martins'],
];
export const tile = (x: number, y: number, w: number, h: number, i: number, speaking = false) =>
  box(x, y, w, h, ['#e9e5eb', '#e3e8ef', '#e1eae7', '#efe8df', '#e7e4ef'][i], 11) +
  avatar(x + w / 2, y + h / 2 - 9, users[i][0], Math.min(h * 0.53, 105)) +
  box(x + 10, y + h - 37, 144, 28, '#3d3a42', 5) +
  icon(x + 17, y + h - 32, speaking ? 'mic' : 'mic_off', 18, 'white') +
  t(x + 43, y + h - 18, users[i][1], 16, 500, 'white');
export const people = (highlight = 'Pessoas', title = 'Participantes') =>
  bar(highlight) +
  tile(12, 103, 282, 152, 0) +
  tile(303, 103, 282, 152, 1) +
  tile(12, 265, 282, 152, 2) +
  tile(303, 265, 282, 152, 3) +
  box(597, 102, 391, 316, 'white', 8, line) +
  t(618, 143, title, 21, 600) +
  icon(942, 123, 'dismiss');
export const attendee = (i: number, y: number, extra = '') =>
  avatar(641, y - 6, users[i][0], 39) + t(672, y, users[i][1], 17, 600) + extra;
