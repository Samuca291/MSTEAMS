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
  teal,
  tint,
  toggle,
  windowFrame,
  word,
} from '../figures/kit';
import { attendee, bar, people, tile, users } from '../figures/meeting';

function member(x: number, y: number, i: number, role: string) {
  return (
    avatar(x, y - 5, users[i][0], 38, true) +
    t(x + 31, y, users[i][1], 18, 600) +
    t(x + 251, y, role, 17, 400, muted)
  );
}
const idCard = (s: string, type: string, ids: number[], subtitle: string) =>
  canal(s, true) +
  row(
    385,
    158,
    s === 'Mutirão' ? 'channel_share' : s === 'Minutas' ? 'lock_closed' : 'channel',
    type,
    600,
    purple,
    20,
  ) +
  t(385, 195, subtitle, 17, 400, muted) +
  repeat(ids, (k, i) =>
    member(
      412,
      240 + i * 50,
      k,
      ['Proprietário', 'Proprietário', 'Membro', 'Membro de outra equipe', 'Convidado'][k],
    ),
  ) +
  icon(916, 138, 'people_add');
const head = (kind: string, file: string, c: string) =>
  box(0, 0, 1000, 430, light, 0) +
  box(0, 0, 1000, 59, 'white', 0, line) +
  badge(17, 10, kind, c, 39) +
  t(72, 37, file, 21, 650) +
  icon(314, 18, 'cloud', 24, c) +
  avatar(678, 29, 'AL', 36) +
  avatar(722, 29, 'BS', 36) +
  btn(771, 11, 166, 'Compartilhar') +
  icon(958, 17, 'dismiss');
const rules = (x: number, y: number, w: number, n: number) =>
  repeat(
    Array.from({ length: n }, (_, i) => i),
    (i) => box(x, y + i * 27, i === n - 1 ? w * 0.64 : w, 10, '#e3e3ec', 3),
  );
const slide = (x: number, y: number, n: number, sub: string) =>
  box(x, y, 427, 204, 'white', 4, line) +
  box(x, y, 427, 42, '#443c81', 4) +
  t(x + 17, y + 28, 'Pauta de audiências', 18, 650, 'white') +
  t(x + 24, y + 87, sub, 24, 600) +
  rules(x + 25, y + 108, 190, 2) +
  repeat([41, 82, 64, 99], (h, i) =>
    box(x + 269 + i * 32, y + 163 - h, 23, h * (n === 2 ? 0.7 : 1), i === 3 ? '#1e9387' : '#7775d3', 4),
  ) +
  t(x + 23, y + 185, 'Slide ' + n + ' de 8', 16, 600, muted);
const agendaFile = (x: number, label: string, s: string, ico: string, c: string) =>
  box(x, 78, 437, 310, light, 10) +
  row(x + 24, 125, ico, label, 600, ink, 21) +
  word(x + 23, 155, 'Escala.xlsx', 'X', 386) +
  icon(x + 195, 231, 'chevron_down', 34, muted) +
  box(x + 23, 282, 387, 78, 'white', 6) +
  row(x + 42, 329, ico === 'chat' ? 'cloud' : 'library', s, 600, c, 19);

export const part2: Record<string, string> = {
  criar: windowFrame(
    'Criar uma equipe',
    form(52, 99, 884, 'Nome da equipe', 'Cartório Central') +
      form(52, 191, 884, 'Descrição', 'Atividades de rotina do cartório') +
      form(52, 282, 383, 'Tipo de equipe', 'Privada', true) +
      form(484, 282, 452, 'Nome do primeiro canal', 'Avisos') +
      btn(629, 355, 140, 'Cancelar', false) +
      btn(785, 355, 149, 'Criar'),
  ),
  funcoes: windowFrame(
    'Gerenciar equipe',
    badge(54, 87, 'CC', teal, 49) +
      t(124, 119, 'Cartório Central', 24, 650) +
      btn(724, 87, 212, 'Adicionar membro') +
      t(61, 177, 'Membros', 18, 650, purple) +
      t(521, 177, 'Função', 18, 600) +
      repeat([0, 1, 2, 4], (v, i) => {
        const y = 225 + i * 54;
        return (
          avatar(82, y - 7, users[v][0], 40) +
          t(119, y, users[v][1], 18, 600) +
          box(507, y - 29, 259, 41, light) +
          t(521, y, ['Proprietário', 'Proprietário', 'Membro', 'Convidado'][i]) +
          icon(727, y - 19, 'chevron_down', 20) +
          icon(901, y - 19, 'more_horizontal')
        );
      }),
  ),
  padrao: idCard('Pautas', 'Padrão', [0, 1, 2, 4], 'Todos os integrantes do Cartório Central têm acesso.'),
  privado:
    idCard('Minutas', 'Privado', [0, 4], 'Somente os integrantes da equipe incluídos neste canal.') +
    row(389, 349, 'eye_off', 'Bruno está fora deste canal', 600, red) +
    row(389, 397, 'lock_closed', 'Site do SharePoint próprio', 600, teal),
  compartilhado:
    idCard('Mutirão', 'Compartilhado', [0, 2, 3], 'Colaboração com Diego, da equipe de Atendimento.') +
    btn(388, 365, 217, 'Compartilhar canal'),
  moderacao: windowFrame(
    'Gerenciar canal',
    row(53, 105, 'channel', 'Cartório Central    /    Comunicados', 600, purple, 19) +
      form(53, 162, 406, 'Moderação do canal', 'Ativada', true) +
      t(53, 261, 'Moderadores', 18, 600) +
      member(76, 310, 0, 'Proprietário') +
      member(76, 366, 1, 'Proprietário') +
      box(506, 130, 433, 248, light, 10) +
      t(530, 170, 'Permissões de membros', 20, 600) +
      row(530, 219, 'checkmark_square', 'Permitir respostas', 600, teal) +
      t(531, 274, 'Quem inicia uma publicação?', 18, 500, muted) +
      t(531, 311, 'Apenas os moderadores', 19, 650),
  ),
  guias: windowFrame(
    'Guias de um canal',
    repeat(['Na imagem de 2023', 'Em uma interface atual'], (s, i) => {
      const y = 88 + i * 161;
      return (
        t(55, y + 16, s, 18, 600, purple) +
        box(49, y + 36, 902, 89, light, 8) +
        badge(67, y + 58, 'CC', teal, 41) +
        t(124, y + 86, i ? 'Avisos' : 'Geral', 22, 650) +
        t(303, y + 85, i ? 'Conversas' : 'Postagens', 19, 600) +
        t(493, y + 85, i ? 'Compartilhado' : 'Arquivos', 19, 600) +
        icon(711, y + 65, 'add') +
        icon(863, y + 65, 'video') +
        icon(902, y + 65, 'more_horizontal') +
        focus(278, y + 46, 389, 68)
      );
    }),
  ),
  arquivos: windowFrame(
    'Dois carregamentos do computador',
    agendaFile(50, 'Chat com Bruno', 'OneDrive de Ana', 'chat', '#146aba') +
      agendaFile(511, 'Canal Pautas', 'SharePoint da equipe', 'channel', teal),
  ),
  permissoes: windowFrame(
    'Configurações do link',
    word(53, 77, 'Pauta.docx', 'W', 366) +
      t(54, 182, 'Para quem funciona este link?', 18, 600) +
      repeat(['Pessoas da organização', 'Pessoas com acesso existente', 'Pessoas específicas'], (v, i) => {
        const y = 232 + i * 57;
        return (
          dot(68, y - 7, 11, i === 2 ? purple : muted) +
          dot(68, y - 7, 9, 'white') +
          (i === 2 ? dot(68, y - 7, 6, purple) : '') +
          t(94, y, v)
        );
      }) +
      form(508, 104, 429, 'Permissões', 'Pode exibir', true) +
      row(512, 217, 'arrow_download', 'Bloquear download') +
      toggle(879, 195) +
      avatar(537, 283, 'BS', 43) +
      t(574, 290, 'Bruno Silva', 18, 600) +
      btn(783, 348, 150, 'Aplicar'),
  ),
  word:
    head('W', 'Minuta.docx', '#185abd') +
    box(0, 61, 1000, 49, '#eff4fa', 0) +
    t(23, 93, 'Arquivo      Página Inicial      Inserir      Layout      Revisão      Exibir', 18, 500) +
    box(65, 126, 590, 304, 'white', 1, line) +
    t(102, 178, 'TERMO DE AUDIÊNCIA', 24, 700) +
    t(102, 247, 'Aos onze dias do mês de dezembro, nesta comarca,') +
    box(328, 222, 3, 33, '#ad2f75', 0) +
    box(328, 197, 95, 24, '#ad2f75', 3) +
    t(339, 215, 'Ana Lima', 15, 600, 'white') +
    t(102, 322, 'a audiência foi aberta às 14h30.') +
    box(378, 299, 3, 31, '#196fc5', 0) +
    box(378, 273, 118, 26, '#196fc5', 3) +
    t(386, 292, 'Bruno Silva', 16, 600, 'white') +
    rules(103, 355, 490, 2) +
    t(689, 166, 'Comentários', 21, 650) +
    box(678, 185, 296, 156, 'white', 8, line) +
    avatar(712, 217, 'BS', 38) +
    t(741, 224, 'Bruno Silva', 18, 600) +
    t(698, 268, 'Conferi a data e a hora.', 18) +
    row(698, 317, 'arrow_reply', 'Responder', 400, muted),
  excel:
    head('X', 'Escala.xlsx', teal) +
    box(18, 76, 958, 40, 'white', 3, line) +
    t(38, 102, 'C4', 18, 600) +
    t(168, 102, 'fx       14:30') +
    repeat(
      [
        ['', 'A', 'B', 'C', 'D'],
        ['1', 'Dia', 'Responsável', 'Horário', 'Sala'],
        ['2', 'Segunda', 'Ana', '10:00', '01'],
        ['3', 'Terça', 'Bruno', '11:00', '03'],
        ['4', 'Quarta', 'Carla', '14:30', '02'],
      ],
      (arr, i) =>
        repeat(arr, (v, j) => {
          const x = [17, 77, 312, 557, 784][j],
            w = [60, 235, 245, 227, 191][j],
            y = 128 + i * 49;
          return (
            box(x, y, w, 49, !j || !i ? '#e9ebef' : i === 1 ? '#d4eee4' : 'white', 0, line) +
            center(x + w / 2, y + 31, v, 19, i === 1 ? 650 : 400)
          );
        }),
    ) +
    box(312, 275, 245, 49, 'none', 0, '#2262bc', 3) +
    box(557, 324, 227, 49, 'none', 0, teal, 3) +
    avatar(327, 275, 'BS', 27) +
    avatar(573, 324, 'CR', 27) +
    t(74, 410, 'Escala', 18, 650, teal) +
    icon(161, 390, 'add') +
    avatar(518, 402, 'BS', 32) +
    t(543, 408, 'Bruno em B3', 17) +
    avatar(746, 402, 'CR', 32) +
    t(774, 408, 'Carla em C4', 17),
  powerpoint: windowFrame(
    'PowerPoint Live',
    t(54, 98, 'Apresentação de Ana', 19, 650, purple) +
      t(519, 98, 'Navegação de Bruno', 19, 650, purple) +
      slide(51, 120, 4, 'Semana atual') +
      slide(519, 120, 2, 'Semana anterior') +
      row(65, 380, 'live', 'Ao vivo', 600, red) +
      btn(548, 350, 370, 'Sincronizar com o apresentador'),
  ),
  onenote:
    head('N', 'Rotinas do cartório', '#7132a1') +
    box(0, 59, 1000, 47, '#712b98', 0) +
    t(22, 89, 'Página Inicial       Inserir       Desenhar       Exibir', 18, 500, 'white') +
    box(234, 108, 262, 322, '#ececf3', 0) +
    box(496, 108, 504, 322, 'white', 0) +
    t(29, 152, 'Seções', 18, 650) +
    t(261, 152, 'Páginas', 18, 650) +
    repeat(['Audiências', 'Prazos', 'Modelos'], (v, i) => {
      const y = 202 + i * 56;
      return (
        (i ? '' : box(12, 171, 208, 45, '#e5d4f3')) + row(24, y, 'notebook', v, 500, i ? ink : '#712b98')
      );
    }) +
    box(245, 171, 238, 45, 'white') +
    t(259, 202, 'Preparação da sala', 18, 600) +
    t(259, 258, 'Após a audiência') +
    t(534, 164, 'Preparação da sala', 25, 650) +
    repeat(['Abrir a pauta', 'Conferir microfones', 'Testar o link da reunião'], (s, i) =>
      row(537, 229 + i * 52, i === 2 ? 'checkmark_square' : 'checkmark_circle', s, 500, i === 2 ? ink : teal),
    ),
  biblioteca: windowFrame(
    'Histórico de versões',
    word(52, 80, 'Minuta.docx', 'W', 374) +
      row(607, 114, 'library', 'SharePoint do Cartório', 600, teal) +
      repeat(['14:00', '13:40', '12:20'], (v, i) => {
        const y = 207 + i * 69;
        return (
          box(51, y - 44, 888, 62, i === 1 ? tint : light, 5) +
          row(67, y - 6, 'history', v, 600) +
          t(232, y - 6, ['Versão atual', 'Versão 2', 'Versão 1'][i]) +
          avatar(444, y - 12, i === 1 ? 'BS' : 'AL', 36) +
          t(476, y - 6, i === 1 ? 'Bruno Silva' : 'Ana Lima') +
          (i === 1 ? btn(765, y - 32, 144, 'Restaurar') : icon(872, y - 26, 'more_horizontal'))
        );
      }),
  ),
  ligar:
    chatHeader('Bruno Silva', 'BS') +
    focus(696, 62, 111, 51) +
    msg(130, 171, 'BS', 'Bruno Silva     09:10', 'Podemos conferir a nova escala?', 365) +
    msg(465, 260, 'AL', 'Você     09:11', 'Sim. Vou ligar para você agora.', 385, true) +
    composer(125, 355, 817) +
    box(501, 125, 309, 89, 'white', 7, line) +
    row(520, 158, 'video', 'Chamada de vídeo') +
    row(520, 195, 'call', 'Chamada de áudio'),
  barra:
    people('Compartilhar') +
    repeat([0, 1, 2, 3], (v, i) => attendee(v, 198 + i * 58, icon(914, 178 + i * 58, 'mic_off', 22, muted))),
  mao:
    people('Levantar') +
    repeat([2, 1, 0, 3], (v, i) =>
      attendee(
        v,
        201 + i * 58,
        (i < 2
          ? icon(819, 179 + i * 58, 'hand_right', 25, purple) +
            t(852, 200 + i * 58, String(i + 1), 19, 700, purple)
          : '') + icon(918, 180 + i * 58, 'mic_off', 22, muted),
      ),
    ),
  galeria:
    bar('Exibição') +
    tile(11, 103, 480, 152, 0) +
    tile(503, 103, 484, 152, 1) +
    tile(11, 267, 480, 152, 2) +
    tile(503, 267, 484, 152, 3) +
    box(375, 94, 333, 134, 'white', 8, line) +
    row(395, 137, 'grid', 'Galeria', 600, purple) +
    icon(650, 116, 'checkmark', 24, purple) +
    t(394, 187, 'Tamanho máximo', 17) +
    icon(650, 166, 'chevron_right'),
  tela:
    bar('Compartilhar') +
    tile(13, 104, 374, 312, 0) +
    box(400, 104, 588, 312, 'white', 8, line) +
    t(424, 145, 'Compartilhar conteúdo', 22, 650) +
    icon(943, 124, 'dismiss') +
    row(425, 194, 'mic', 'Incluir som') +
    toggle(898, 174, false) +
    repeat(['Tela', 'Janela'], (v, i) => {
      const x = 427 + 267 * i;
      return (
        box(x, 222, 247, 113, i ? '#eff9f4' : light) +
        icon(x + 94, 247, i ? 'window' : 'desktop', 56, i ? teal : ink) +
        center(x + 122, 367, v, 20, 650, i ? purple : ink) +
        (i ? focus(x - 3, 217, 253, 163) : '')
      );
    }),
  controle: windowFrame(
    'Barra do apresentador',
    box(50, 79, 899, 61, light) +
      row(72, 117, 'person', 'Retomar', 600, purple) +
      row(268, 117, 'mic', 'Mic') +
      row(405, 117, 'video', 'Câmera') +
      row(615, 117, 'share_screen_start', 'Parar de compartilhar', 600, red) +
      repeat(
        [
          ['eye', 'Ana compartilha', 'Bruno vê a janela e acompanha a planilha.'],
          ['desktop', 'Ana concede o controle', 'Bruno pode selecionar e editar na janela.'],
          ['person', 'Ana usa Retomar', 'Bruno continua vendo, sem controlar.'],
        ],
        ([key, passo, efeito], i) => {
          const y = 161 + 79 * i;
          return (
            box(50, y, 899, 66, i === 1 ? tint : light) +
            row(72, y + 40, key, passo, 600, purple) +
            t(399, y + 40, efeito, 18)
          );
        },
      ),
  ),
};
