import { depthCases } from '../data/depthCases';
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
  table,
  t,
  teal,
  teamBar,
  tint,
  toggle,
  windowFrame,
  word,
} from './kit';
import { bar, tile, attendee } from './meeting';

// The same 1000 × 430 scene is used in the browser and rendered at double resolution for Word.
const compare = (id: string) => {
  const { title, columns, rows, widths } = depthCases[id];
  return windowFrame(
    title,
    table(columns, rows, 46, 82, widths, Math.min(77, Math.floor(319 / (rows.length + 1)))),
  );
};
const pane = (x: number, y: number, w: number, h: number, fill = 'white') => box(x, y, w, h, fill, 9, line);
const shell = (title: string, content: string, rail = 'Chat') =>
  teamBar(rail) + pane(85, 49, 915, 381) + t(113, 95, title, 24, 650) + content;
const menu = (x: number, y: number, w: number, items: string[], selected: number, step = 44) =>
  pane(x, y, w, items.length * step + 16) +
  repeat(items, (label, i) => {
    let yy = y + 8 + i * step;
    let [k, s] = label.split('|');
    return (
      (i === selected ? box(x + 6, yy, w - 12, step, tint) : '') +
      row(x + 15, yy + step / 2 + 6, k, s, i === selected ? 600 : 400, i === selected ? purple : ink)
    );
  });
const pill = (x: number, y: number, s: string, w: number, c = purple, b = tint) =>
  box(x, y, w, 33, b, 17) + center(x + w / 2, y + 22, s, 17, 600, c);
const pair = (a: string, b: string, left: string, right: string) =>
  pane(19, 18, 470, 394) +
  pane(511, 18, 470, 394) +
  t(42, 59, a, 22, 650) +
  t(534, 59, b, 22, 650) +
  left +
  right;
const graph = (x: number, y: number, w: number, h: number) =>
  pane(x, y, w, h) +
  repeat([0.47, 0.69, 0.42, 0.82, 0.6], (r, i) =>
    box(x + w * (0.09 + 0.18 * i), y + h * (0.9 - r), w * 0.11, r * h, i === 3 ? teal : purple, 3),
  );
const view = (x: number, y: number, w: number, h: number, idx: number) =>
  box(x, y, w, h, ['#e3e9f5', '#f0e8f2', '#e8f0ed', '#fff0e5'][idx]) +
  avatar(x + w / 2, y + h / 2, ['AL', 'BS', 'CR', 'DM'][idx], Math.min(52, h * 0.7));
const strip = (x: number, y: number, key: string, title: string, detail: string, c = purple) =>
  icon(x, y, key, 32, c) + t(x + 47, y + 12, title, 18, 650) + t(x + 47, y + 39, detail, 17, 400, muted);
const timeLine = (title: string, events: string[][]) =>
  windowFrame(
    title,
    repeat(events, ([time, k, a, b], i) => {
      const y = 109 + 99 * i;
      return (
        box(43, y - 20, 912, 84, i === 1 ? tint : light) +
        pill(65, y + 5, time, 113, 'white', i === 2 ? teal : purple) +
        strip(215, y + 2, k, a, b)
      );
    }),
  );
const sheet = (x: number, name: string, filtered: boolean) =>
  row(x, 106, 'filter', name, 600, filtered ? teal : muted) +
  table(
    ['', 'A   Hora', 'B   Situação'],
    [['1', '09h', 'Pendente'], ...(filtered ? [] : [['2', '10h', 'Concluída']]), ['3', '11h', 'Pendente']],
    x,
    132,
    [60, 142, 218],
    49,
  ) +
  focus(x + 204, 183, 208, 41) +
  t(x, 377, filtered ? '2 linhas visíveis' : '3 linhas visíveis', 18, 600, teal);
const office = (file: string, mode: string, content: string) =>
  box(0, 0, 1000, 430, light) +
  box(0, 0, 1000, 61, '#234e8e', 0) +
  badge(24, 12, 'W', '#1768c2') +
  t(74, 39, file, 21, 600, 'white') +
  btn(754, 12, 222, mode, false) +
  repeat(['Arquivo', 'Início', 'Inserir', 'Layout', 'Referências', 'Revisão', 'Exibir'], (v, i) =>
    t(
      [32, 134, 224, 326, 439, 603, 724][i],
      96,
      v,
      18,
      v === 'Revisão' ? 650 : 400,
      v === 'Revisão' ? purple : ink,
    ),
  ) +
  box(604, 105, 66, 3, purple) +
  pane(24, 126, 534, 284) +
  pane(575, 126, 402, 284) +
  content;
const modes = ['Destaque', 'Lado a lado', 'Repórter'];
const person = (x: number, y: number) =>
  dot(x, y, 29, '#f6d8bc') +
  box(x - 48, y + 32, 96, 87, '#414785', 28) +
  box(x - 25, y - 28, 50, 14, '#644939', 7);
export const depth: Record<string, string> = {
  roteiro: windowFrame(
    'Uma mesma frase em três lugares',
    box(47, 82, 896, 62, tint) +
      t(69, 121, 'Ana Lima', 19, 650, purple) +
      t(200, 121, '“A pauta foi atualizada.”', 21, 600) +
      table(
        ['Onde Ana escreveu', 'Quem recebe', 'Onde procurar'],
        [
          ['Chat individual', 'Bruno', 'Conversa com Ana'],
          ['Canal Pautas', 'Membros do canal', 'Postagem da equipe'],
          ['Chat da reunião', 'Pessoas com acesso', 'Conversa do encontro'],
        ],
        47,
        164,
        [305, 310, 290],
        59,
      ),
  ),
  correio: pair(
    'No Teams',
    'Compartilhar no Outlook',
    msg(40, 108, 'BS', 'Bruno Silva   10:20', 'A sessão começa às 14h.', 318) +
      menu(
        65,
        192,
        380,
        ['arrow_reply|Responder', 'arrow_forward|Encaminhar', 'mail|Compartilhar no Outlook'],
        2,
      ),
    form(537, 106, 419, 'Para', 'elisa@example.org') +
      form(537, 188, 419, 'Assunto', 'Horário da sessão') +
      box(537, 258, 419, 65, light) +
      t(551, 298, 'A sessão começa às 14h.') +
      btn(537, 350, 127, 'Enviar'),
  ),
  plataformas: pair(
    'Contas e organizações',
    'Teams no celular',
    avatar(76, 124, 'AL', 49, true) +
      t(116, 119, 'Ana Lima', 20, 600) +
      t(116, 146, 'ana@example.org', 17, 400, muted) +
      menu(
        43,
        179,
        423,
        [
          'checkmark|Cartório Central',
          'building|Escola Judicial (convidada)',
          'person_add|Adicionar outra conta',
        ],
        0,
        57,
      ),
    box(590, 79, 302, 313, ink, 24) +
      box(596, 85, 290, 301, 'white', 19) +
      avatar(627, 123, 'AL', 34) +
      t(657, 130, 'Chat', 20, 650) +
      icon(838, 112, 'search') +
      pill(610, 163, 'Escola Judicial', 262) +
      avatar(634, 245, 'EM', 38) +
      t(667, 240, 'Elisa Martins', 17, 600) +
      t(667, 264, 'Turma da tarde', 16, 400, muted) +
      row(621, 344, 'alert', 'Notificações'),
  ),
  cotas: compare('cotas'),
  plateia: pair(
    'Ana na reunião interativa',
    'Elisa em modo de exibição',
    tile(42, 90, 424, 192, 0) +
      row(56, 330, 'mic', 'Pode falar se for autorizada') +
      row(56, 373, 'hand_right', 'Pode levantar a mão'),
    graph(538, 90, 418, 192) +
      row(552, 330, 'eye', 'Vê e ouve a apresentação') +
      row(552, 373, 'mic_off', 'Sem participação por voz', 600, red),
  ),
  secoes: shell(
    'Chat',
    icon(389, 74, 'compose') +
      pill(106, 121, 'Não lidos', 111) +
      pill(225, 121, 'Chats', 83, ink, light) +
      pill(316, 121, 'Canais', 88, ink, light) +
      row(107, 190, 'chevron_right', 'Favoritos', 600) +
      row(107, 234, 'chevron_down', 'Plantão', 600) +
      box(108, 250, 297, 50, tint) +
      avatar(146, 275, 'BS', 34, true) +
      t(174, 282, 'Bruno Silva', 18, 600) +
      badge(130, 311, 'CC', teal) +
      t(174, 335, 'Pautas') +
      row(107, 387, 'chevron_right', 'Equipes e canais', 600) +
      pane(434, 65, 550, 348) +
      avatar(483, 110, 'BS', 42, true) +
      t(519, 118, 'Bruno Silva', 22, 600) +
      msg(462, 187, 'BS', 'Bruno   08:30', 'Bom dia! Já cheguei ao plantão.', 340) +
      composer(456, 337, 507),
  ),
  feedavisos: shell(
    'Atividade',
    pill(102, 123, 'Menções', 125) +
      box(103, 183, 321, 95, tint) +
      avatar(134, 217, 'BS', 39) +
      t(164, 216, 'Bruno mencionou você', 17, 600) +
      t(164, 247, 'Pautas     09:00', 16, 400, muted) +
      pane(441, 63, 542, 350) +
      badge(463, 88, 'CC', teal) +
      t(510, 112, 'Pautas', 22, 650) +
      msg(463, 168, 'BS', 'Bruno Silva   09:00', '@Ana, confira o horário da sessão.', 368) +
      focus(513, 184, 372, 48) +
      t(516, 282, 'Bruno Silva   09:02', 16, 400, muted) +
      word(517, 301, 'Pauta.docx'),
    'Atividade',
  ),
  tarefas:
    canal() +
    badge(376, 140, 'P', '#316eab') +
    t(425, 164, 'Planner', 21, 650) +
    pill(760, 138, 'Quadro', 118) +
    repeat(['A fazer', 'Em andamento', 'Concluído'], (v, i) => {
      const x = 368 + i * 205;
      return (
        box(x, 198, 194, 197, light) +
        t(x + 11, 228, v, 18, 600) +
        pane(x + 9, 248, 176, 116) +
        t(x + 20, 280, ['Separar autos', 'Revisar minuta', 'Enviar a pauta'][i], 17, 500) +
        avatar(x + 145, 331, ['CR', 'BS', 'AL'][i], 32) +
        icon(x + 21, 318, i === 2 ? 'checkmark_circle' : 'clock', 25, i === 2 ? teal : muted)
      );
    }),
  temas: pair(
    'Tema',
    'Densidade do chat',
    repeat(
      ['Claro', 'Escuro', 'Alto contraste', 'Seguir o sistema operacional'],
      (s, i) =>
        box(46, 99 + i * 76, 412, 57, ['white', '#292929', 'black', light][i], 7, line) +
        t(62, 135 + i * 76, s, 18, 600, ['#292929', 'white', 'yellow', ink][i]),
    ),
    t(540, 105, 'Confortável', 18, 650) +
      box(540, 125, 387, 49, tint) +
      t(557, 156, 'Já revisei a pauta.') +
      box(540, 191, 387, 49, light) +
      t(557, 222, 'Obrigada!') +
      t(540, 284, 'Compacta', 18, 650) +
      box(540, 301, 387, 36, tint) +
      t(557, 326, 'Já revisei a pauta.') +
      box(540, 340, 387, 36, light) +
      t(557, 365, 'Obrigada!'),
  ),
  indicadores: windowFrame(
    'Definir status',
    repeat(
      ['Disponível', 'Ocupado', 'Não incomodar', 'Volto logo', 'Ausente', 'Aparecer como offline'],
      (s, i) => {
        let y = 105 + i * 53;
        return (
          dot(62, y, 14, ['#148356', '#c53244', '#c53244', '#efa625', '#efa625', '#727279'][i]) +
          (i === 0
            ? icon(51, y - 11, 'checkmark', 22, 'white')
            : i === 2
              ? box(54, y - 2, 16, 4, 'white', 1)
              : i === 3
                ? icon(52, y - 10, 'arrow_left', 20, 'white')
                : i === 4
                  ? icon(52, y - 10, 'clock', 20, 'white')
                  : i === 5
                    ? dot(62, y, 11, 'white') + icon(54, y - 8, 'dismiss', 16, muted)
                    : '') +
          t(90, y + 6, s, 18)
        );
      },
    ) +
      pane(417, 84, 531, 299) +
      form(443, 129, 475, 'Mensagem de status', 'Em audiência até as 16h') +
      row(443, 224, 'checkmark_square', 'Mostrar quando entrarem em contato') +
      form(443, 270, 475, 'Limpar mensagem após', 'Hoje', true),
  ),
  teclas: compare('teclas'),
  limitesChat: compare('limitesChat'),
  notifica:
    chatHeader() +
    msg(131, 145, 'AL', 'Ana Lima   08:00', '@Bruno e @Carla, confiram a pauta.', 407) +
    row(647, 191, 'alert', 'Bruno e Carla', 600, purple) +
    msg(131, 236, 'AL', 'Ana Lima   08:05', '@Todos, a sala mudou.', 407) +
    row(647, 282, 'alert', 'Inclui Diego', 600, purple) +
    composer(142, 346, 803),
  anexar:
    chatHeader() +
    word(161, 180, 'Pauta.pptx', 'P') +
    t(161, 293, 'Editando mensagem', 18, 600, purple) +
    composer(148, 336, 792, 'Segue a apresentação') +
    focus(849, 341, 38, 41) +
    menu(547, 176, 369, ['attach|Anexar arquivo', 'apps|Aplicativos'], 0, 49),
  prazoenvio: timeLine('Plantão • envio programado', [
    ['Seg. 21h', 'send_clock', 'Ana confirma o agendamento', 'A mensagem fica visível para a remetente.'],
    ['Ter. 08h', 'send', 'O serviço envia o texto', 'O computador de Ana está desligado.'],
    ['Ter. 09h', 'chat', 'Bruno abre a conversa', 'Ele encontra a mensagem enviada às 8h.'],
  ]),
  loopchat:
    chatHeader() +
    avatar(146, 185, 'AL', 42) +
    pane(185, 140, 730, 214) +
    badge(205, 158, 'L', teal) +
    t(259, 183, 'Preparação da audiência', 20, 650) +
    avatar(836, 172, 'BS', 35) +
    avatar(864, 172, 'CR', 35) +
    row(211, 246, 'checkmark_square', 'Confirmar a sala', 600, teal) +
    t(683, 246, 'Bruno Silva') +
    box(214, 278, 19, 19, 'white', 3, muted) +
    t(247, 295, 'Conferir o projetor') +
    t(683, 295, 'Carla Rocha') +
    t(205, 394, 'Componente Loop    •    Alterações salvas', 17, 500, muted),
  fixar:
    chatHeader() +
    box(101, 132, 881, 54, light) +
    row(122, 165, 'pin', 'Ana   08:00     Sala 3, às 14h', 600, purple) +
    msg(136, 221, 'BS', 'Bruno Silva   09:00', 'Combinado!', 209) +
    composer(124, 349, 820) +
    menu(574, 198, 369, ['alert_off|Silenciar', 'eye_off|Ocultar', 'star|Adicionar aos favoritos'], 0, 38),
  encaminhar: pair(
    'Responder em Plantão',
    'Encaminhar para outra conversa',
    box(44, 104, 412, 238, tint) +
      pane(63, 124, 375, 99) +
      t(83, 156, 'Ana Lima    09:30', 17, 600) +
      t(83, 193, 'Qual é a sala?') +
      t(66, 264, 'Sala 3, no primeiro andar.') +
      t(66, 311, 'Bruno Silva    09:32', 16, 400, muted),
    form(537, 103, 411, 'Para', 'Carla Rocha') +
      pane(537, 185, 414, 128) +
      row(556, 225, 'arrow_forward', 'Encaminhada', 600, muted) +
      t(556, 271, 'Sala 3, no primeiro andar.') +
      btn(766, 343, 182, 'Encaminhar'),
  ),
  multitarefa: pair(
    'Reunião do plantão',
    'Elisa Martins',
    tile(38, 91, 431, 229, 1) +
      icon(143, 349, 'mic_off', 28) +
      icon(218, 349, 'video_off', 28) +
      box(285, 344, 69, 39, red) +
      icon(304, 349, 'call_end', 29, 'white'),
    msg(534, 135, 'EM', 'Elisa Martins   09:10', 'Você tem a lista?', 273) +
      composer(534, 320, 420, 'Envio daqui a pouco.'),
  ),

  estrutura: windowFrame(
    'Criar uma equipe do zero',
    form(45, 106, 452, 'Nome da equipe *', 'Cartório Central') +
      form(45, 194, 452, 'Descrição', 'Organizar audiências e pautas') +
      form(45, 282, 452, 'Tipo de equipe', 'Privada', true) +
      btn(338, 358, 159, 'Criar') +
      pane(525, 91, 433, 305, light) +
      strip(546, 121, 'people_team', 'Equipe', 'Canais e conversas do cartório') +
      strip(546, 217, 'people', 'Grupo do Microsoft 365', 'Associação das pessoas') +
      strip(546, 310, 'library', 'Site do SharePoint', 'Documentos da equipe'),
  ),
  orgtotal: compare('orgtotal'),
  compatibilidade: compare('compatibilidade'),
  tetocanal: compare('tetocanal'),
  respostas: pair(
    'Postagens do canal',
    'Painel da conversa',
    msg(42, 107, 'AL', 'Ana Lima   10:15', 'A sessão será amanhã.', 317) +
      row(97, 223, 'arrow_reply', '1 resposta', 600, purple) +
      msg(85, 252, 'BS', 'Bruno Silva   10:16', 'Em qual sala?', 271) +
      t(98, 372, 'Responder na conversa', 17, 600, purple),
    msg(537, 106, 'AL', 'Mensagem original', 'A sessão será amanhã.', 332) +
      msg(537, 211, 'AL', 'Ana Lima    10:20', 'Correção, será na quarta.', 332) +
      composer(533, 324, 421, 'Responder'),
  ),
  copias: pair(
    'A    Envio de uma cópia',
    'B    Pasta sincronizada',
    strip(48, 103, 'desktop', 'Downloads do computador', 'A versão local foi excluída.', red) +
      row(48, 207, 'arrow_upload', 'Envio anterior pelo Teams', 600, purple) +
      word(47, 250, 'Pauta.docx', 'W', 370) +
      row(48, 365, 'checkmark_circle', 'Cópia no canal preservada', 600, teal),
    strip(537, 103, 'folder', 'Pasta local do canal', 'A versão sincronizada foi excluída.', red) +
      row(537, 207, 'arrow_sync', 'A sincronização propaga a ação', 600, purple) +
      box(533, 250, 408, 56, light) +
      row(547, 286, 'delete', 'Pauta.docx', 500, muted) +
      row(537, 365, 'warning', 'Exclusão pode chegar ao site', 600, red),
  ),
  espaco: compare('espaco'),
  abrir:
    canal() +
    pill(380, 137, 'Minuta', 117) +
    icon(525, 142, 'add') +
    word(382, 206, 'Minuta.docx', 'W', 251) +
    focus(593, 214, 38, 38) +
    row(384, 329, 'arrow_download', 'Baixar uma cópia', 600, muted) +
    t(662, 155, 'Abrir em', 18, 650) +
    menu(656, 174, 312, ['apps|Teams', 'open|Navegador', 'desktop|Aplicativo da área de trabalho'], 0, 56),
  revisar: office(
    'Minuta.docx',
    'Revisão',
    t(55, 178, 'AVISO DE AUDIÊNCIA', 20, 650) +
      t(55, 242, 'A audiência será em') +
      t(227, 242, '15/12', 19, 600, red) +
      box(225, 234, 52, 2, red, 0) +
      t(296, 242, '16/12', 19, 600, teal) +
      box(296, 246, 51, 2, teal, 0) +
      t(353, 242, 'às 9h.') +
      avatar(619, 179, 'BS', 39) +
      t(654, 184, 'Bruno Silva', 19, 650) +
      t(600, 236, 'Sugeriu uma alteração de data.') +
      btn(598, 302, 157, 'Aceitar') +
      btn(775, 302, 161, 'Rejeitar', false),
  ),
  marcas: office(
    'Minuta.docx',
    'Comentários',
    t(55, 178, 'AVISO DE AUDIÊNCIA', 20, 650) +
      t(55, 242, 'A sessão terá início') +
      box(223, 217, 78, 34, '#fff1a4', 1) +
      t(230, 242, 'às 9h.') +
      icon(498, 219, 'chat', 25, purple) +
      avatar(619, 179, 'AL', 39) +
      t(654, 184, 'Ana Lima', 19, 650) +
      t(602, 239, '@Bruno Silva', 18, 600, purple) +
      t(602, 272, 'Confirma o horário da sala 3?') +
      row(603, 322, 'checkmark_square', 'Atribuir a Bruno Silva') +
      btn(802, 351, 151, 'Publicar'),
  ),
  filtros: pair(
    'Ana • exibição pessoal',
    'Bruno • exibição padrão',
    sheet(43, 'Filtro de pendentes', true),
    sheet(535, 'Sem filtro', false),
  ),
  tinta:
    bar('Compartilhar') +
    pane(19, 108, 635, 307) +
    t(47, 144, 'Audiências por dia', 21, 600) +
    repeat(['Seg', 'Ter', 'Qua', 'Qui', 'Sex'], (d, i) => {
      let h = [96, 76, 125, 105, 157][i];
      return box(70 + i * 115, 328 - h, 56, h, i === 4 ? teal : purple, 3) + center(98 + i * 115, 355, d, 17);
    }) +
    dot(561, 229, 12, '#ffabab') +
    dot(561, 229, 7, '#e31924') +
    row(58, 396, 'edit', 'Laser     Caneta     Marca-texto     Borracha', 600, purple) +
    pane(669, 108, 313, 307) +
    row(689, 150, 'note', 'Notas do apresentador', 600) +
    t(690, 208, 'Reforçar que a sexta-feira') +
    t(690, 238, 'tem o maior movimento.') +
    pill(691, 350, 'Só para você', 165),
  bloco: windowFrame(
    'OneNote',
    badge(49, 98, 'N', '#753b9f') +
      t(95, 124, 'Rotinas', 22, 600) +
      box(46, 170, 202, 214, '#f3eafa') +
      t(60, 206, 'Seções', 18, 600) +
      box(48, 229, 195, 45, '#ddcaf3') +
      t(60, 258, 'Audiências', 18, 600) +
      t(60, 316, 'Plantão') +
      box(254, 170, 246, 214, light) +
      t(271, 206, 'Páginas', 18, 600) +
      box(256, 229, 235, 45, 'white') +
      t(270, 258, 'Antes da sessão', 18, 600) +
      t(270, 316, 'Durante a sessão') +
      t(540, 181, 'Antes da sessão', 23, 650) +
      row(540, 235, 'checkmark_square', 'Testar áudio', 600, teal) +
      avatar(896, 230, 'BS', 32) +
      row(540, 294, 'link', 'Pauta da audiência', 600, purple) +
      avatar(896, 288, 'CR', 32) +
      btn(766, 87, 176, 'Compartilhar'),
  ),
  atender: windowFrame(
    'Chamada de vídeo recebida',
    avatar(490, 131, 'BS', 96) +
      center(490, 217, 'Bruno Silva', 25, 650) +
      repeat(['Atender com vídeo', 'Atender com áudio', 'Recusar'], (s, i) => {
        let x = 213 + 279 * i;
        return (
          box(x - 34, 249, 68, 53, i === 2 ? red : purple, 27) +
          icon(x - 16, 258, ['video', 'call', 'call_end'][i], 32, 'white') +
          center(x, 337, s, 19, 650) +
          center(x, 374, 'Ctrl + Shift + ' + ['A', 'S', 'D'][i], 18, 500, muted)
        );
      }),
  ),
  espera:
    bar('Mais') +
    tile(14, 104, 445, 306, 1) +
    menu(469, 104, 242, ['clock|Em espera', 'arrow_forward|Transferir', 'chat|Consultar primeiro'], 2, 49) +
    pane(720, 104, 270, 309) +
    avatar(853, 164, 'CR', 62) +
    center(853, 226, 'Carla Rocha', 20, 600) +
    center(853, 261, 'Pode atender agora?', 17) +
    btn(744, 290, 218, 'Consultar') +
    btn(744, 350, 218, 'Transferir', false) +
    pill(484, 327, 'Chamada de Bruno', 210),
  dispositivos: windowFrame(
    'Escolher opções de áudio e vídeo',
    tile(42, 88, 412, 222, 0) +
      row(47, 364, 'camera', 'Desfoque do fundo', 600) +
      toggle(376, 345) +
      form(503, 107, 431, 'Alto-falante', 'Fones de ouvido', true) +
      form(503, 192, 431, 'Microfone', 'Microfone USB', true) +
      repeat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], (i) => box(506 + i * 32, 274, 24, 9, i < 6 ? teal : line, 4)) +
      btn(739, 343, 194, 'Ingressar agora'),
  ),
  ouvir: windowFrame(
    'Pessoas na reunião',
    repeat(['Ana Lima', 'Bruno Silva', 'Carla Rocha', 'Diego Melo'], (name, i) => {
      let y = 122 + i * 75;
      return (
        box(46, y - 32, 905, 65, i === 3 ? light : 'white') +
        avatar(92, y, ['AL', 'BS', 'CR', 'DM'][i], 41) +
        t(132, y + 7, name, 19, 600) +
        row(
          337,
          y + 6,
          ['mic', 'mic_off', 'mic', 'person_clock'][i],
          ['Falando', 'Microfone mudo', 'Microfone aberto', 'Não ingressou'][i],
        ) +
        pill(
          660,
          y - 18,
          ['Transmite a voz', 'Ouve Ana', 'Ouve Ana', 'Não ouve Ana'][i],
          244,
          i === 3 ? red : teal,
          i === 3 ? '#fce8ed' : '#e5f5ee',
        )
      );
    }),
  ),
  ingresso:
    bar('Pessoas') +
    tile(12, 103, 282, 314, 0) +
    tile(303, 103, 282, 314, 2) +
    pane(597, 102, 391, 316) +
    t(618, 143, 'Participantes', 21, 600) +
    icon(942, 123, 'dismiss') +
    t(618, 181, 'No lobby', 17, 600, muted) +
    attendee(1, 220, btn(861, 196, 106, 'Admitir')) +
    t(618, 269, 'Outros convidados', 17, 600, muted) +
    attendee(4, 313, icon(928, 291, 'more_horizontal')) +
    btn(688, 353, 274, 'Solicitar para ingressar', false),
  atalhosSala: compare('atalhosSala'),
  visoes:
    bar('Exibição') +
    repeat(['Galeria', 'Locutor', 'Modo conjunto', 'Foco no conteúdo'], (s, i) => {
      const x = 12 + 247 * i;
      return (
        pane(x, 109, 235, 295) +
        center(x + 118, 146, s, 19, 600) +
        [
          repeat([0, 1, 2, 3], (j) =>
            view(x + 10 + (j % 2) * 110, 167 + Math.floor(j / 2) * 112, 105, 104, j),
          ),
          view(x + 10, 167, 215, 150, 0) +
            repeat([1, 2, 3], (j) => view(x + 10 + (j - 1) * 73, 325, 69, 58, j)),
          box(x + 10, 167, 215, 216, '#e4e3f2') +
            repeat(
              [0, 1, 2, 3],
              (j) =>
                avatar(
                  x + 62 + (j % 2) * 95,
                  212 + Math.floor(j / 2) * 103,
                  ['AL', 'BS', 'CR', 'DM'][j],
                  60,
                ) + box(x + 23 + (j % 2) * 95, 245 + Math.floor(j / 2) * 103, 77, 15, '#8a7259'),
            ),
          graph(x + 10, 183, 215, 176),
        ][i]
      );
    }),
  suceder: pair(
    '09h00    Ana compartilha',
    '09h12    Bruno compartilha',
    word(42, 89, 'Pauta.xlsx', 'X', 413) +
      table(
        ['Horário', 'Sala', 'Autos'],
        [
          ['09h', '3', 'Lote 1'],
          ['10h', '2', 'Lote 2'],
          ['11h', '4', 'Lote 3'],
        ],
        42,
        173,
        [145, 123, 149],
        51,
      ),
    word(533, 89, 'Minuta.docx', 'W', 422) +
      pane(534, 171, 418, 200, light) +
      t(557, 214, 'MINUTA DA ATA', 20, 650) +
      t(557, 257, 'A sessão começou às 9h.') +
      t(557, 295, 'Presentes as partes e os patronos.') +
      t(557, 333, 'A pauta foi lida e aprovada.'),
  ),
  posicao: windowFrame(
    'Compartilhar • modo de apresentador',
    repeat(modes, (s, i) => {
      let x = 42 + 308 * i;
      return (
        box(x, 94, 292, 228, '#e5e8f4') +
        graph(x + 10, 108, [272, 149, 166][i], [200, 200, 120][i]) +
        person(x + [209, 224, 221][i], [193, 193, 193][i]) +
        center(x + 146, 367, s, 20, 600)
      );
    }),
  ),

  agora: shell(
    'Calendário',
    btn(300, 68, 188, 'Reunir agora', false) +
      btn(505, 68, 224, 'Ingressar com uma ID', false) +
      btn(747, 68, 216, 'Novo evento') +
      focus(297, 65, 194, 42) +
      table(
        ['Hoje', 'Segunda', 'Terça', 'Quarta'],
        [
          ['08h', '', 'Recepção', ''],
          ['09h', 'Revisar autos', '', 'Plantão'],
          ['10h', '', 'Audiência', ''],
          ['11h', '', '', 'Conferência'],
        ],
        110,
        142,
        [133, 238, 238, 245],
        51,
      ),
    'Calendário',
  ),
  convite: windowFrame(
    'Novo evento',
    form(45, 103, 546, 'Título', 'Revisão das pautas') +
      form(45, 187, 546, 'Participantes obrigatórios', 'Bruno Silva, carla@example.org') +
      form(45, 271, 546, 'Local', 'Sala 3 e reunião do Teams') +
      row(46, 376, 'video', 'Reunião do Teams', 600) +
      toggle(365, 355) +
      box(610, 87, 337, 307, light) +
      row(634, 132, 'clock', 'Fusos horários', 600) +
      t(634, 194, 'Brasília', 19, 550) +
      pill(808, 169, '14h00', 110) +
      t(634, 254, 'Manaus', 19, 550) +
      pill(808, 229, '13h00', 110) +
      row(634, 344, 'calendar_clock', 'Duração de 45 minutos'),
    btn(755, 24, 153, 'Enviar'),
  ),
  canalAgenda: pair(
    'Novo evento',
    'Cartório Central • Pautas',
    form(43, 110, 418, 'Adicionar canal', 'Cartório Central / Pautas', true) +
      form(43, 207, 418, 'Participantes obrigatórios', 'Carla Rocha') +
      t(44, 314, 'Enviar convites pessoais ao canal', 17, 550) +
      toggle(402, 295, false) +
      btn(322, 352, 132, 'Enviar'),
    row(533, 119, 'calendar_month', 'Revisão da pauta', 650, purple) +
      t(571, 160, 'Sexta, 14h às 14h45') +
      btn(570, 189, 173, 'Ingressar') +
      avatar(565, 287, 'CR', 39) +
      t(599, 293, 'Carla recebeu o convite.') +
      avatar(565, 355, 'DM', 39) +
      t(599, 361, 'Diego vê a postagem.'),
  ),
  padroes: pair(
    'Repetir • menu clássico',
    'Recorrência personalizada',
    repeat(
      [
        'Não se repete',
        'Todos os dias da semana (seg. a sex.)',
        'Diariamente',
        'Semanalmente',
        'Mensalmente',
        'Anualmente',
        'Personalizado',
      ],
      (label, i) =>
        box(39, 78 + i * 45, 427, 43, i === 6 ? tint : 'white') +
        t(56, 106 + i * 45, label, 18, i === 6 ? 650 : 400, i === 6 ? purple : ink),
    ) + icon(423, 359, 'chevron_right', 21, purple),
    form(533, 112, 160, 'Repetir a cada', '3') +
      form(711, 112, 239, 'Unidade', 'Meses', true) +
      form(533, 207, 417, 'Dia do mês', '10', true) +
      t(535, 301, '10 de janeiro, 10 de abril, 10 de julho', 18, 550) +
      btn(772, 349, 178, 'Salvar'),
  ),
  vencimento: compare('vencimento'),
  matriz: compare('matriz'),
  salas:
    bar('Pessoas') +
    pane(18, 105, 600, 310) +
    t(40, 147, 'Salas simultâneas', 21, 600) +
    repeat(['Sala 1', 'Sala 2'], (s, i) => {
      let x = 42 + i * 287;
      return (
        box(x, 177, 266, 202, light) +
        t(x + 15, 211, s, 19, 600) +
        pill(x + 140, 189, 'Aberta', 104, teal, '#e0eee6') +
        avatar(x + 38, 261, ['BS', 'DM'][i], 39) +
        t(x + 73, 267, ['Bruno Silva', 'Diego Melo'][i]) +
        avatar(x + 38, 330, ['CR', 'EM'][i], 39) +
        t(x + 73, 336, ['Carla Rocha', 'Elisa Martins'][i])
      );
    }) +
    pane(629, 106, 352, 309) +
    t(655, 151, 'Enviar comunicado', 21, 650) +
    box(653, 179, 304, 87, light) +
    t(670, 215, 'Voltaremos em 2 minutos.') +
    btn(782, 280, 175, 'Enviar') +
    btn(650, 355, 309, 'Fechar salas', false),
  tiposlobby: windowFrame(
    'Opções de reunião • quem pode ignorar o lobby?',
    repeat(
      [
        'Somente organizadores e coorganizadores',
        'Pessoas que foram convidadas',
        'Pessoas na minha organização',
        'Pessoas na minha organização e convidados',
        'Pessoas da organização, de organizações confiáveis e convidados',
        'Todos',
      ],
      (s, i) => {
        const y = 85 + 52 * i;
        const selected = s === 'Pessoas da organização, de organizações confiáveis e convidados';
        return (
          box(41, y, 894, 48, selected ? tint : 'white') +
          dot(68, y + 25, 10, selected ? purple : muted) +
          dot(68, y + 25, 8, 'white') +
          (selected ? dot(68, y + 25, 5, purple) : '') +
          t(94, y + 31, s, 18, selected ? 650 : 400)
        );
      },
    ),
  ),
  fora: compare('fora'),
  capChat: compare('capChat'),
  escala: compare('escala'),
  lista: windowFrame(
    'Revisão da pauta • presença',
    table(
      ['Nome', 'Entrada', 'Saída', 'Duração'],
      [
        ['Ana Lima', '09h00', '10h00', '60 min'],
        ['Bruno Silva', '09h03', '09h20', '17 min'],
        ['Bruno Silva', '09h27', '10h00', '33 min'],
      ],
      45,
      89,
      [292, 215, 199, 196],
      56,
    ) +
      row(49, 367, 'clock', 'Tempo total de Bruno na reunião', 600, muted) +
      pill(727, 344, '50 minutos', 183),
    btn(743, 26, 162, 'Baixar'),
  ),
  politica:
    bar('Mais', true) +
    pane(15, 107, 495, 305) +
    pane(524, 107, 462, 305) +
    t(38, 149, 'Na reunião', 22, 600) +
    graph(35, 172, 243, 154) +
    t(51, 371, 'Slide, notas e quadro branco', 18, 500) +
    row(308, 210, 'note', 'Notas') +
    row(308, 272, 'board', 'Quadro') +
    t(548, 149, 'No vídeo gravado', 22, 600) +
    graph(548, 172, 243, 154) +
    repeat([0, 1, 2, 3], (i) =>
      avatar(847 + (i % 2) * 62, 208 + Math.floor(i / 2) * 72, ['AL', 'BS', 'CR', 'DM'][i], 44),
    ) +
    t(548, 371, 'Slide e até quatro câmeras', 18, 500),
  segmentos: timeLine('Um encontro • dois arquivos de vídeo', [
    ['09h00', 'record', 'Início da gravação', 'Começa o primeiro arquivo.'],
    [
      '11h00',
      'arrow_repeat_all',
      'O arquivo chega a 1,5 GB',
      'O primeiro trecho termina e o segundo começa automaticamente.',
    ],
    ['12h00', 'record_stop', 'Todos saem da reunião', 'O segundo trecho é finalizado após uma hora.'],
  ]),
  recuperar: windowFrame(
    'Reunião sem canal • onde procurar a gravação',
    repeat(
      [
        ['Organizador', 'OneDrive de Ana'],
        ['Coorganizadores', 'Na ordem indicada'],
        ['Quem gravou', 'OneDrive de Bruno'],
      ],
      ([a, b], i) => {
        let x = 44 + 313 * i;
        return (
          pane(x, 92, 271, 151, light) +
          icon(x + 115, 107, 'cloud', 39, purple) +
          center(x + 135, 181, a, 19, 650) +
          center(x + 135, 215, b, 17, 400, muted) +
          (i < 2 ? icon(x + 279, 151, 'arrow_right', 27, muted) : '')
        );
      },
    ) +
      box(43, 267, 899, 120, '#fff0eb') +
      strip(
        62,
        299,
        'warning',
        'Se o envio falhar por falta de espaço ou de conta',
        'O organizador deve baixar o vídeo em até 21 dias.',
        red,
      ) +
      btn(766, 307, 143, 'Baixar'),
  ),
  pessoal: compare('pessoal'),
};
