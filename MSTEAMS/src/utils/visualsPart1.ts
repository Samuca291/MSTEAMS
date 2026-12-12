import {
  avatar,
  badge,
  box,
  btn,
  canal,
  center,
  chatHeader,
  composer,
  dot,
  focus,
  form,
  icon,
  ink,
  light,
  line,
  msg,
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
  word,
} from '../figures/kit';

const preview = (x: number, s: string, compact: boolean) =>
  box(x, 173, 435, 187, light, 8) +
  dot(x + 24, 201, 10, purple) +
  dot(x + 24, 201, 7, 'white') +
  (compact ? dot(x + 24, 201, 5, purple) : '') +
  t(x + 48, 208, s, 20, 600) +
  repeat(['A pauta está pronta?', 'Vou enviar agora.', 'Obrigada, Bruno.'], (v, i) => {
    const y = 244 + i * (compact ? 32 : 47);
    return i === 2 && !compact ? '' : avatar(x + 30, y - 6, i === 1 ? 'BS' : 'AL', 26) + t(x + 55, y, v, 17);
  });
const group = (x: number, s: string, split = false) =>
  box(x, 78, 438, 307, light, 8) +
  t(x + 20, 111, s, 20, 650, purple) +
  icon(x + 33, 134, 'chat', 26, split ? muted : purple) +
  center(x + 44, 180, 'Chat', 15) +
  icon(x + 31, 206, split ? 'people_team' : 'calendar_month', 26, split ? purple : muted) +
  center(x + 44, 250, split ? 'Equipes' : 'Agenda', 15) +
  box(x + 89, 126, 332, 242, 'white', 6, line) +
  t(x + 106, 160, split ? 'Equipes' : 'Chat', 21, 600) +
  icon(x + 366, 137, 'compose') +
  (split
    ? row(x + 105, 202, 'chevron_down', 'Suas equipes')
    : avatar(x + 118, 199, 'BS', 29, true) + t(x + 144, 205, 'Bruno Silva', 17)) +
  badge(x + 107, 227, 'CC', teal) +
  t(x + 151, 250, 'Cartório Central', 18, 650) +
  t(x + 155, 292, 'Avisos') +
  box(x + 114, 308, 287, 44, tint) +
  t(x + 155, 337, 'Pautas', 18, 600, purple);

export const part1: Record<string, string> = {
  mapa:
    canal() +
    box(373, 136, 605, 216, 'white', 10, line) +
    avatar(415, 176, 'AL', 45, true) +
    t(454, 174, 'Ana Lima', 19, 650) +
    t(550, 174, 'Hoje, 09:12', 16, 400, muted) +
    icon(931, 155, 'more_horizontal') +
    t(404, 224, 'Revisão da pauta de sexta-feira', 23, 650) +
    t(404, 258, '@Bruno Silva', 18, 650, purple) +
    t(528, 258, 'pode conferir os horários da tarde?', 18) +
    word(403, 278, 'Pauta.xlsx', 'X', 300) +
    row(399, 396, 'arrow_reply', 'Responder', 500, muted) +
    btn(733, 371, 235, 'Iniciar uma postagem'),
  conta: windowFrame(
    'Contas e organizações',
    avatar(96, 131, 'AL', 75, true) +
      t(155, 126, 'Ana Lima', 24, 650) +
      t(155, 155, 'ana@forum.example', 19, 400, muted) +
      box(54, 192, 888, 79, tint, 10) +
      badge(73, 210, 'FC', teal, 44) +
      t(144, 228, 'Fórum Central', 20, 600) +
      t(144, 252, 'Organização de origem', 17, 400, muted) +
      row(801, 237, 'checkmark_circle', 'Ativa', 600, purple) +
      badge(73, 294, 'EM', '#7c449a', 44) +
      t(144, 321, 'Escola Municipal (Convidado)', 20, 600) +
      btn(745, 296, 176, 'Alternar', false) +
      row(69, 391, 'add', 'Adicionar outra conta', 500, purple),
  ),
  acesso: windowFrame(
    'Ingressar na reunião de revisão',
    box(46, 83, 480, 276, '#25252a', 12) +
      avatar(286, 205, 'EM', 98) +
      icon(67, 310, 'video_off', 28, 'white') +
      t(108, 332, 'Câmera desligada', 18, 400, 'white') +
      toggle(452, 312, false) +
      form(560, 105, 374, 'Digite seu nome', 'Elisa Martins') +
      row(561, 208, 'desktop', 'Áudio do computador', 600) +
      row(561, 263, 'mic_off', 'Microfone desligado') +
      toggle(882, 243, false) +
      btn(564, 332, 143, 'Cancelar', false) +
      btn(723, 332, 212, 'Ingressar agora'),
  ),
  planos: windowFrame(
    'Reuniões em grupo',
    table(
      ['Plano', 'Participantes', 'Duração máxima'],
      [
        ['Teams Gratuito', '100', '60 minutos'],
        ['Teams Essentials', '300', '30 horas'],
        ['Microsoft 365 E3', '1.000', '30 horas'],
      ],
      48,
      82,
      [349, 270, 290],
      64,
    ) + row(53, 382, 'people', 'Participantes interativos. O limite depende da licença.', 500, purple),
  ),
  navegar: windowFrame('Exibição de chats e canais', group(49, 'Combinada') + group(511, 'Separada', true)),
  aparencia: windowFrame(
    'Aparência e acessibilidade',
    t(51, 107, 'Tema', 19, 600) +
      box(247, 75, 660, 42, light) +
      t(265, 103, 'Seguir tema do sistema operacional') +
      icon(864, 83, 'chevron_down') +
      t(51, 154, 'Densidade do chat', 19, 600) +
      preview(50, 'Confortável', false) +
      preview(515, 'Compacto', true) +
      t(54, 395, 'Mostrar prévias de mensagens') +
      toggle(895, 375),
  ),
  presenca: windowFrame(
    'Perfil',
    avatar(101, 134, 'AL', 86) +
      dot(132, 163, 14, red) +
      box(124, 161, 16, 4, 'white', 2) +
      t(173, 131, 'Ana Lima', 23, 650) +
      t(173, 160, 'ana@forum.example', 18, 400, muted) +
      form(56, 231, 394, 'Duração', '1 hora', true) +
      form(56, 333, 394, 'Mensagem de status', 'Em audiência até as 15h.') +
      box(483, 63, 461, 329, 'white', 9, line) +
      repeat(
        [
          'Disponível',
          'Ocupado',
          'Não incomodar',
          'Volto logo',
          'Aparecer como ausente',
          'Aparecer como offline',
        ],
        (v, i) => {
          const y = 100 + i * 51;
          return (
            (i === 2 ? box(496, y - 29, 431, 46, tint) + icon(880, y - 19, 'checkmark', 24, purple) : '') +
            dot(527, y - 6, 10, [teal, red, red, '#be7502', '#be7502', '#777'][i]) +
            (i === 2 ? box(521, y - 8, 12, 4, 'white', 2) : '') +
            t(554, y, v, 18, i === 2 ? 600 : 400)
          );
        },
      ),
  ),
  atalhos: windowFrame(
    'Atalhos de teclado',
    table(
      ['Ação', 'Windows', 'Web'],
      [
        ['Novo chat', 'Ctrl + N', 'Alt esquerdo + N'],
        ['Configurações', 'Ctrl + vírgula', 'Ctrl + Shift + vírgula'],
        ['Primeiro aplicativo', 'Ctrl + 1', 'Ctrl + Shift + 1'],
        ['Localizar na conversa', 'Ctrl + F', 'Ctrl + F'],
        ['Lista de atalhos', 'Ctrl + ponto', 'Ctrl + ponto'],
      ],
      48,
      76,
      [316, 269, 320],
      54,
    ),
  ),
  grupo: windowFrame(
    'Nova mensagem',
    form(51, 104, 870, 'Nome do grupo', 'Plantão') +
      t(51, 208, 'Para', 17, 600) +
      repeat(['Bruno Silva', 'Carla Rocha', 'Diego Melo'], (v, i) => {
        const x = 120 + i * 239;
        return (
          box(x, 175, 220, 50, light, 25) +
          avatar(x + 25, 200, ['BS', 'CR', 'DM'][i], 36) +
          t(x + 54, 206, v, 17) +
          icon(x + 188, 190, 'dismiss', 20)
        );
      }) +
      icon(907, 189, 'chevron_down') +
      t(53, 278, 'Inicie a conversa com o grupo', 18, 400, muted) +
      composer(53, 318, 882, 'Vamos combinar a próxima escala?'),
  ),
  historico: windowFrame(
    'Adicionar pessoas ao Plantão',
    form(53, 111, 894, 'Nome ou e-mail', 'Bruno Silva') +
      repeat(
        [
          'Não incluir o histórico de chats',
          'Incluir o histórico dos últimos',
          'Incluir todo o histórico de chats',
        ],
        (v, i) => {
          const y = 209 + i * 55;
          return (
            dot(70, y - 6, 11, i === 1 ? purple : '#777') +
            dot(70, y - 6, 9, 'white') +
            (i === 1 ? dot(70, y - 6, 6, purple) : '') +
            t(99, y, v, 19)
          );
        },
      ) +
      box(371, 235, 57, 43, light, 5, line) +
      center(399, 264, '2', 18, 700) +
      t(445, 264, 'dias') +
      btn(626, 353, 147, 'Cancelar', false) +
      btn(789, 353, 153, 'Adicionar'),
  ),
  mencao:
    chatHeader() +
    repeat(['AL', 'BS', 'CR', 'DM'], (v, i) => avatar(766 + i * 44, 154, v, 36)) +
    t(114, 160, '4 participantes', 18, 600, muted) +
    box(211, 184, 730, 65, tint, 10) +
    t(234, 223, '@Bruno Silva   @Carla Rocha', 19, 650, purple) +
    t(506, 223, 'podem conferir os horários?', 19) +
    msg(116, 274, 'DM', 'Diego Melo     09:16', 'Também vi o aviso. Vou conferir a sala.', 436) +
    composer(123, 356, 830),
  redigir:
    chatHeader() +
    row(150, 170, 'send_clock', 'Entrega agendada para amanhã às 08:00', 600, purple) +
    box(132, 194, 825, 207, 'white', 10, line) +
    repeat(
      ['text_bold', 'text_italic', 'text_underline', 'text_bullet_list_ltr', 'link', 'more_horizontal'],
      (v, i) => icon(156 + i * 53, 208, v),
    ) +
    t(159, 276, 'Bom dia, pessoal!', 19, 650) +
    t(159, 306, 'A escala de plantão está disponível na pasta do canal.', 18) +
    icon(160, 352, 'attach') +
    icon(207, 352, 'emoji') +
    icon(253, 352, 'add') +
    btn(757, 342, 174, 'Agendar envio') +
    box(141, 399, 805, 3, purple),
  entrega: windowFrame(
    'Definir opções de entrega',
    repeat(['Padrão', 'Importante', 'Urgente'], (s, i) => {
      const y = 116 + 83 * i;
      return (
        (i === 2 ? box(39, y - 41, 447, 71, '#fdf0f0', 8) + icon(426, y - 17, 'checkmark', 25, red) : '') +
        row(59, y, ['send', 'important', 'alert'][i], s, 600, i === 0 ? ink : red)
      );
    }) +
      box(503, 77, 451, 309, light, 10) +
      t(531, 120, 'Urgente', 22, 650, red) +
      repeat(
        [
          '09:00     Mensagem enviada',
          '09:02     Novo aviso',
          '09:04     Novo aviso',
          '09:05     Mensagem lida',
        ],
        (v, i) =>
          row(535, 178 + i * 53, i === 3 ? 'checkmark_circle' : 'alert', v, 500, i === 3 ? teal : ink),
      ) +
      t(58, 371, 'A repetição termina com a leitura.', 18, 500, muted),
  ),
  ocultar: windowFrame(
    'Mais opções',
    row(54, 104, 'chat', 'Chat do Plantão', 600, purple, 20) +
      row(516, 104, 'send', 'Sua mensagem', 600, purple, 20) +
      repeat(
        [
          ['alert_off', 'Silenciar', 'edit', 'Editar'],
          ['eye_off', 'Ocultar', 'delete', 'Excluir'],
          ['mail', 'Marcar como não lida', 'bookmark', 'Salvar'],
          ['arrow_right', 'Sair', 'link', 'Copiar link'],
        ],
        ([a, b, c, d], i) => {
          const y = 162 + i * 65;
          return (
            box(48, y - 34, 424, 53, i % 2 ? 'white' : light) +
            box(508, y - 34, 433, 53, i % 2 ? 'white' : light) +
            row(70, y, a, b) +
            row(530, y, c, d)
          );
        },
      ),
  ),
  buscar:
    chatHeader() +
    msg(111, 167, 'BS', 'Bruno Silva     09:12', 'A pauta de hoje já está pronta?', 330) +
    msg(140, 262, 'AL', 'Você     09:15', 'Sim. Alterei o segundo horário.', 318, true) +
    composer(114, 354, 418) +
    box(558, 130, 425, 283, 'white', 9, line) +
    t(579, 164, 'Localizar no chat', 21, 600) +
    icon(932, 145, 'dismiss', 23) +
    box(576, 185, 384, 42, light) +
    row(590, 212, 'search', 'pauta') +
    focus(576, 185, 384, 42) +
    t(581, 264, '1 resultado', 17, 500, muted) +
    box(576, 284, 380, 97, tint) +
    t(594, 318, 'Bruno Silva', 18, 650) +
    t(594, 352, 'A pauta de hoje já está pronta?', 18),
};
