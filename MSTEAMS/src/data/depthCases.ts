import type { Case } from './review';

const build = (title: string, widths: number[], [columns, ...rows]: string[][]): Case => ({
  title,
  widths,
  columns,
  rows,
});
export const depthCases: Record<string, Case> = {
  teclas: build(
    'Teams para Windows • atalhos por contexto',
    [270, 331, 306],
    [
      ['Contexto', 'Ação', 'Teclas'],
      ['Aplicativo', 'Pesquisa geral', 'Ctrl + E'],
      ['Conversa aberta', 'Localizar no chat', 'Ctrl + F'],
      ['Mensagem', 'Expandir redação', 'Ctrl + Shift + X'],
      ['Texto selecionado', 'Inserir link', 'Ctrl + K'],
      ['Mensagem', 'Marcar como importante', 'Ctrl + Shift + I'],
      ['Aplicativo', 'Exibir atalhos', 'Ctrl + ponto'],
    ],
  ),
  limitesChat: build(
    'Plantão • o que muda ao adicionar uma pessoa',
    [349, 278, 280],
    [
      ['Recurso do chat', '20 pessoas', '21 pessoas'],
      ['Escrever no grupo', 'Sim', 'Sim'],
      ['Chamar o grupo pelo chat', 'Sim', 'Não'],
      ['Confirmação de leitura', 'Se habilitada', 'Indisponível'],
      ['Indicador de digitação', 'Pode aparecer', 'Indisponível'],
      ['Opções de entrega', 'Se disponíveis', 'Indisponíveis'],
    ],
  ),
  orgtotal: build(
    'O que está sendo contado',
    [313, 256, 338],
    [
      ['Objeto', 'Limite', 'Unidade'],
      ['Bruno', '1.000 equipes', 'Por usuário'],
      ['Cartório Central', '25.000 membros', 'Por equipe'],
      ['Ana e demais donos', '100 proprietários', 'Por equipe'],
      ['Toda a organização', '10.000 usuários', 'Tamanho da organização'],
      ['Equipes desse tipo', '5 equipes', 'Por organização'],
    ],
  ),
  compatibilidade: build(
    'Recursos conforme o tipo de canal',
    [345, 191, 171, 200],
    [
      ['Recurso', 'Padrão', 'Privado', 'Compartilhado'],
      ['Cadeado de canal privado', 'Não', 'Sim', 'Não'],
      ['Acesso sem entrar na equipe', 'Não', 'Não', 'Sim'],
      ['Conta de convidado', 'Sim', 'Sim', 'Não'],
      ['Site próprio do canal', 'Não', 'Sim', 'Sim'],
      ['Moderação', 'Sob condição', 'Não', 'Não'],
      ['Planner na guia', 'Sim', 'Não', 'Não'],
    ],
  ),
  tetocanal: build(
    'Limites de canais • a unidade faz diferença',
    [280, 371, 256],
    [
      ['Referência', 'Situação', 'Total computado'],
      ['Cartório Central', '999 ativos e 1 excluído ontem', '1.000 canais'],
      ['Canal privado', 'Membros selecionados', 'Até 5.000'],
      ['Canal compartilhado', 'Membros diretos', 'Até 5.000'],
      ['Canal compartilhado', 'Outras equipes vinculadas', 'Até 50 equipes'],
    ],
  ),
  espaco: build(
    'Anexo, mensagem e armazenamento',
    [254, 388, 265],
    [
      ['Local', 'Medida', 'Limite'],
      ['Chat', 'Quantidade de anexos', '10 arquivos'],
      ['Chat', 'Tamanho por arquivo', '100 MB'],
      ['Chat', 'Texto, links e menções', 'Cerca de 100 KB'],
      ['Biblioteca', 'Envio de um arquivo', '250 GB'],
      ['SharePoint', 'Conjunto de sites', 'Até 25 TB'],
    ],
  ),
  atalhosSala: build(
    'Reunião • Teams para Windows',
    [295, 292, 320],
    [
      ['Ação', 'Teclas', 'Observe'],
      ['Alternar microfone', 'Ctrl + Shift + M', 'Ligar ou silenciar'],
      ['Alternar câmera', 'Ctrl + Shift + O', 'Letra O'],
      ['Levantar ou baixar a mão', 'Ctrl + Shift + K', 'Pedido de palavra'],
      ['Compartilhamento', 'Ctrl + Shift + E', 'Abrir ou fechar a bandeja'],
      ['Admitir pelo aviso', 'Ctrl + Shift + Y', 'Exige permissão'],
      ['Tela inteira', 'F11', 'Alternar exibição'],
    ],
  ),
  vencimento: build(
    'Quando o link expira • regra em versão prévia',
    [294, 401, 212],
    [
      ['Reunião', 'Contar a partir de', 'Prazo inicial'],
      ['Agendada uma vez', 'Horário agendado', '60 dias'],
      ['Agora (agenda ou canal)', 'Criação do link', '60 dias'],
      ['Série com data final', 'Fim ou última data, a mais tardia', '60 dias'],
      ['Série sem data final', 'Último acesso, ingresso ou ajuste', '1 ano'],
    ],
  ),
  matriz: build(
    'Permissões na reunião • funções típicas',
    [330, 132, 140, 155, 150],
    [
      ['Ação', 'Organiza', 'Coorganiza', 'Apresenta', 'Participa'],
      ['Editar o convite', 'Sim', 'Não', 'Não', 'Não'],
      ['Encerrar para todos', 'Sim', 'Sim', 'Não', 'Não'],
      ['Compartilhar conteúdo', 'Sim', 'Sim', 'Sim', 'Não'],
      ['Admitir no padrão', 'Sim', 'Sim', 'Sim', 'Não'],
      ['Conversar se habilitado', 'Sim', 'Sim', 'Sim', 'Sim'],
    ],
  ),
  fora: build(
    'Acesso ao chat • reunião única com chat habilitado',
    [265, 326, 314],
    [
      ['Pessoa', 'Durante a reunião', 'Depois das 11h'],
      ['Elisa, conta confiável', 'Após admissão pelo lobby', 'Pode manter o acesso'],
      ['Diego, convidado', 'Acesso ao ingressar', 'Perde acesso ao sair'],
      ['Pessoa anônima', 'Acesso ao ingressar', 'Perde acesso ao sair'],
    ],
  ),
  capChat: build(
    'Chat de reunião • máximo de pessoas',
    [310, 295, 302],
    [
      ['Momento', 'Reunião única', 'Série'],
      ['Antes de iniciar', '750', '750'],
      ['Durante o encontro', '1.000', '1.000'],
      ['Depois do término', '1.000', '750'],
    ],
  ),
  escala: build(
    'Eventos • escolha conforme o público',
    [277, 339, 291],
    [
      ['Uso', 'Cenário', 'Pessoas'],
      ['Curso com inscrição', 'Webinar', 'Até 1.000'],
      ['Evento interativo', 'Enterprise elegível', 'Até 3.000'],
      ['Transmissão com P e R', 'Somente exibição', 'Até 10.000'],
      ['Evento ampliado', 'Com pacote de capacidade', 'Até 100.000'],
    ],
  ),
  cotas: build(
    'Capacidade por cenário e espaço por usuário',
    [258, 208, 201, 240],
    [
      ['Plano ou uso', 'Duração', 'Pessoas', 'Espaço na nuvem'],
      ['Gratuito individual', '30 h', '2', '5 GB'],
      ['Gratuito em grupo', '60 min', 'Até 100', '5 GB'],
      ['Teams Essentials', '30 h', 'Até 300', '10 GB'],
      ['Basic com Teams', '30 h', 'Até 300', '1 TB'],
    ],
  ),
  pessoal: build(
    'Depois de gravar • se a expiração estiver ativa',
    [323, 255, 329],
    [
      ['Conta', 'Prazo', 'Condição'],
      ['Trabalho', '120 dias', 'Padrão ajustável'],
      ['Educação A1', '30 dias', 'Máximo do prazo padrão'],
      ['Pessoal elegível', '30 dias', 'Assinatura compatível'],
      ['Reprodução do vídeo', 'Sem acréscimo', 'Assistir não renova'],
    ],
  ),
};
