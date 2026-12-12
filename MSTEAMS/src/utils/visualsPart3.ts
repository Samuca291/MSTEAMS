import { comparisons } from '../data/review';
import {
  avatar,
  box,
  btn,
  center,
  dot,
  form,
  icon,
  ink,
  light,
  line,
  muted,
  purple,
  red,
  repeat,
  row,
  t,
  table,
  teal,
  tint,
  toggle,
  windowFrame,
} from '../figures/kit';
import { attendee, bar, people, tile } from '../figures/meeting';

const peopleChat = ['João', 'Paula', 'Ricardo', 'Pedro'];
export const part3: Record<string, string> = {
  agenda: windowFrame(
    'Assistente de Agendamento',
    btn(765, 25, 141, 'Enviar') +
      form(45, 102, 499, 'Título', 'Revisão das pautas') +
      icon(608, 119, 'video', 27, purple) +
      t(649, 139, 'Reunião do Teams', 18, 600) +
      toggle(861, 117) +
      repeat(['09:00', '09:30', '10:00', '10:30'], (v, i) => center(366 + i * 165, 209, v, 19, 600)) +
      repeat(['Ana Lima', 'Bruno Silva', 'Carla Rocha'], (s, i) => {
        const y = 232 + 55 * i;
        return (
          avatar(70, y + 21, ['AL', 'BS', 'CR'][i], 37) +
          t(101, y + 28, s) +
          repeat([0, 1, 2, 3], (j) =>
            box(
              285 + j * 165,
              y,
              162,
              43,
              (!i && !j) || (i === 1 && j === 1) ? '#aab3ec' : j === 2 ? '#d6f4e7' : light,
              3,
            ),
          )
        );
      }) +
      box(614, 220, 165, 172, 'none', 6, teal, 3),
  ),
  recorrente: windowFrame(
    'Revisão semanal',
    form(55, 104, 397, 'Repetir', 'Semanalmente', true) +
      form(55, 195, 397, 'Dia da semana', 'Terça-feira', true) +
      form(55, 286, 397, 'Horário da série', '10:00 até 10:30') +
      box(483, 80, 452, 298, light, 10) +
      row(509, 118, 'arrow_repeat_all', 'Dezembro de 2026', 600, purple, 20) +
      repeat(['01 dez.       10:00', '08 dez.       11:00', '15 dez.       10:00'], (v, i) => {
        const y = 178 + i * 69;
        return (
          box(503, y - 35, 408, 55, i === 1 ? tint : 'white') +
          row(522, y, 'calendar_month', v, 600) +
          (i === 1 ? t(732, y, 'Alterada', 17, 600, purple) : '')
        );
      }),
  ),
  papeis:
    people() +
    repeat(['Organizadora', 'Coorganizador', 'Apresentadora', 'Participante'], (s, i) =>
      attendee(i, 198 + i * 59, t(823, 198 + i * 59, s, 16, 500, i === 3 ? muted : purple)),
    ),
  lobby: windowFrame(
    'Opções de reunião',
    form(50, 112, 560, 'Quem pode ignorar o lobby?', 'Somente organizadores e coorganizadores', true) +
      form(
        50,
        233,
        560,
        'Quem pode admitir pessoas do lobby?',
        'Organizadores, coorganizadores e apresentadores',
        true,
      ) +
      btn(50, 345, 158, 'Aplicar') +
      box(642, 86, 303, 296, light, 10) +
      t(664, 128, 'Aguardando no lobby', 19, 600) +
      avatar(794, 204, 'CR', 80) +
      center(793, 275, 'Carla Rocha', 18, 600) +
      btn(659, 313, 116, 'Recusar', false) +
      btn(789, 313, 136, 'Admitir'),
  ),
  chatunico: windowFrame(
    'Reunião única',
    box(52, 82, 390, 301, light) +
      row(72, 123, 'calendar_month', 'Revisão da pauta', 600, purple, 21) +
      repeat(peopleChat, (v, i) => {
        const y = 181 + i * 54;
        return (
          avatar(93, y - 6, ['JP', 'PS', 'RL', 'PA'][i], 38) +
          t(121, y, v, 18, 600) +
          t(
            235,
            y,
            ['Organizador', 'Convite original', 'Recebeu e faltou', 'Chamado às 10:10'][i],
            17,
            400,
            muted,
          )
        );
      }) +
      t(486, 123, 'Chat da reunião', 22, 650) +
      t(488, 174, 'João      10:15', 16, 500, muted) +
      box(483, 190, 460, 55, tint) +
      t(501, 224, 'A pauta revisada já está disponível.') +
      row(489, 307, 'checkmark_circle', 'Acesso após o fim', 600, teal) +
      t(525, 345, 'João, Paula, Ricardo e Pedro', 18, 500),
  ),
  chatserie: windowFrame(
    'Acesso ao chat na série semanal',
    table(
      ['Pessoa', 'Como entrou', 'Depois do encontro'],
      [
        ['Paula', 'Convite da série', 'Mantém acesso'],
        ['Pedro', 'Chamado no encontro', 'Acesso encerrado'],
        ['Carla', 'Link de uma ocorrência', 'Acesso encerrado'],
        ['Bruno', 'Adicionado ao chat', 'Mantém acesso'],
      ],
      50,
      81,
      [167, 387, 354],
      54,
    ) + row(56, 391, 'people', 'Pessoas da mesma organização. Chat habilitado e sem canal.', 500, muted),
  ),
  eventos: windowFrame(
    'Formatos de encontro',
    repeat(['Reunião', 'Webinar', 'Assembleia'], (v, i) => {
      const x = 48 + i * 308;
      return (
        box(x, 86, 283, 297, light, 10) +
        icon(x + 111, 112, ['people_team', 'presenter', 'people_audience'][i], 62, purple) +
        center(x + 141, 215, v, 22, 650) +
        center(x + 141, 264, ['Discussão da escala', 'Treinamento', 'Comunicado geral'][i], 18, 500) +
        center(x + 141, 313, ['Troca entre colegas', 'Inscrição prévia', 'Público amplo'][i], 17, 600, teal)
      );
    }),
  ),
  gravar:
    bar('Mais', true) +
    tile(16, 105, 445, 308, 0) +
    box(480, 105, 501, 308, 'white', 10, line) +
    dot(517, 149, 10, red) +
    t(544, 155, 'A gravação foi iniciada', 21, 650) +
    t(505, 207, 'Todos os participantes foram notificados.', 18, 400, muted) +
    box(496, 242, 468, 62, light) +
    row(517, 278, 'record_stop', 'Parar gravação', 600, red) +
    row(517, 359, 'document_text', 'Mostrar transcrição'),
  fim: windowFrame(
    'Gravação de uma reunião',
    box(58, 151, 879, 10, '#db6675', 5) +
      repeat(['10:00', '10:20', '10:25', '10:30'], (v, i) => {
        const x = 103 + 263 * i;
        return (
          center(x, 119, v, 21, 650) +
          dot(x, 156, 15, i === 3 ? ink : red) +
          dot(x, 156, 7, 'white') +
          center(x, 217, ['Início', 'Ana sai', 'Fim do compartilhamento', 'Todos saem'][i], 18, 600) +
          icon(
            x - 20,
            251,
            ['record', 'person', 'share_screen_start', 'record_stop'][i],
            40,
            i === 3 ? ink : red,
          ) +
          center(x, 333, i === 3 ? 'Gravação encerrada' : 'Gravando', 18, 600, i === 3 ? ink : red)
        );
      }),
  ),
  destino: windowFrame(
    'Destino do arquivo de gravação',
    repeat(['Reunião sem canal', 'Reunião em canal', 'Chamada direta'], (v, i) => {
      const y = 120 + i * 103;
      return (
        box(44, y - 42, 907, 85, light, 8) +
        row(66, y + 7, ['calendar_month', 'channel', 'call'][i], v, 600, ink, 19) +
        icon(368, y - 17, 'arrow_right', 35, muted) +
        icon(457, y - 20, i === 1 ? 'library' : 'cloud', 42, i === 1 ? teal : '#146aba') +
        t(
          523,
          y - 2,
          i === 1 ? 'SharePoint do canal' : 'OneDrive de ' + (i === 0 ? 'Ana' : 'Bruno'),
          20,
          650,
          i === 1 ? teal : '#146aba',
        ) +
        t(
          523,
          y + 26,
          ['Organizadora do encontro', 'Site correspondente ao canal', 'Quem iniciou a gravação'][i],
          17,
          400,
          muted,
        )
      );
    }),
  ),
  transcricao:
    bar('Mais', true) +
    tile(12, 103, 523, 313, 0, true) +
    box(36, 316, 477, 41, '#242428', 5) +
    center(275, 343, 'A primeira audiência começa às dez.', 19, 500, 'white') +
    box(547, 103, 442, 313, 'white', 9, line) +
    row(562, 146, 'document_text', 'Transcrição', 650, ink, 22) +
    icon(942, 125, 'dismiss') +
    repeat(
      ['Vamos conferir os horários.', 'Qual é a primeira audiência?', 'A primeira audiência começa às dez.'],
      (v, i) => {
        const y = 194 + i * 85;
        return (
          avatar(584, y - 5, i === 1 ? 'BS' : 'AL', 35) +
          t(613, y, i === 1 ? 'Bruno Silva' : 'Ana Lima', 18, 600) +
          t(774, y, '10:0' + i, 16, 400, muted) +
          t(612, y + 32, v, 17)
        );
      },
    ),
  validade: windowFrame(
    'Recapitulação',
    box(52, 88, 460, 298, light, 10) +
      tile(65, 104, 210, 141, 0) +
      tile(283, 104, 214, 141, 1) +
      row(70, 296, 'play_circle', 'Pauta de audiências.mp4', 600, ink, 20) +
      row(70, 351, 'clock', 'Expira em 30 dias', 600, red) +
      t(551, 112, 'Alterar data de expiração', 19, 600) +
      repeat(
        ['Estender por 7 dias', 'Estender por 30 dias', 'Selecionar uma data', 'Remover expiração'],
        (v, i) =>
          box(542, 144 + i * 61, 399, 50, i === 2 ? tint : light) +
          row(558, 176 + i * 61, i === 3 ? 'dismiss' : 'calendar_clock', v),
      ),
  ),
};

for (const [id, data] of Object.entries(comparisons)) {
  part3[id] = windowFrame(
    data.title,
    table(data.columns, data.rows, 45, 80, data.widths, data.rows.length > 4 ? 53 : 64),
  );
}
