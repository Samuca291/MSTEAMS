import { lessons, pad } from './msTeamsDocument';

// Os seis itens correspondem à redação do programa. Um link pode levar a outra parte do curso.
function topic(title: string, links: Record<string, string>) {
  return {
    title,
    links: Object.entries(links).map(([id, label]) => {
      const index = lessons.findIndex((l) => l.id === id);
      if (index < 0) throw Error('Aula não encontrada no programa: ' + id);
      return { id, label: pad(index + 1) + ' ' + label };
    }),
  };
}
export const program = [
  topic('Chats', {
    grupo: 'Grupos',
    historico: 'Histórico',
    mencao: 'Menções',
    anexar: 'Anexos',
    entrega: 'Urgência',
    chatunico: 'Chat de reunião',
    chatserie: 'Séries',
  }),
  topic('Chamadas de áudio e vídeo', {
    ligar: 'Chamadas',
    atender: 'Atendimento',
    espera: 'Espera',
    barra: 'Controles',
    ouvir: 'Áudio',
    mao: 'Mão',
    galeria: 'Exibição',
    tela: 'Tela',
  }),
  topic('Criação de grupos, equipes e canais', {
    grupo: 'Chat em grupo',
    criar: 'Equipe',
    funcoes: 'Funções',
    padrao: 'Padrão',
    privado: 'Privado',
    compartilhado: 'Compartilhado',
    moderacao: 'Moderação',
  }),
  topic('Trabalho em equipe no Microsoft 365', {
    arquivos: 'Arquivos',
    copias: 'Cópias',
    permissoes: 'Acessos',
    word: 'Word',
    excel: 'Excel',
    powerpoint: 'PowerPoint',
    biblioteca: 'SharePoint',
    onenote: 'OneNote',
  }),
  topic('Agendamento de reuniões', {
    agenda: 'Agenda',
    agora: 'Reunir agora',
    convite: 'Convite',
    canalAgenda: 'Canal',
    recorrente: 'Séries',
    padroes: 'Repetição',
    papeis: 'Funções',
    lobby: 'Lobby',
  }),
  topic('Gravação', {
    gravar: 'Início',
    politica: 'Captura',
    fim: 'Parada',
    segmentos: 'Limites',
    destino: 'Destino',
    recuperar: 'Falha no envio',
    transcricao: 'Transcrição',
    validade: 'Validade',
    pessoal: 'Planos',
  }),
];

// Atalhos recíprocos para comparar ações parecidas sem trocar de edição do guia.
const groups: Record<string, string>[] = [
  { conta: 'Organização', funcoes: 'Funções na equipe', papeis: 'Funções na reunião' },
  { aparencia: 'Aparência', indicadores: 'Presença' },
  { atalhos: 'Windows e Web', teclas: 'Redação', atalhosSala: 'Reunião' },
  { grupo: 'Chat em grupo', criar: 'Equipe', secoes: 'Seção da lista' },
  { limitesChat: 'Limite do chat', ligar: 'Chamada', capChat: 'Chat de reunião' },
  { historico: 'Histórico do grupo', chatunico: 'Reunião única', chatserie: 'Série' },
  { mencao: 'Menção', publico: 'Quem lê', feedavisos: 'Notificação' },
  { redigir: 'Envio no chat', agenda: 'Agendamento de reunião' },
  { ocultar: 'Silenciar chat', ouvir: 'Silenciar microfone' },
  { fixar: 'Fixar mensagem', galeria: 'Fixar vídeo' },
  { padrao: 'Canal padrão', privado: 'Canal privado', compartilhado: 'Compartilhado' },
  { arquivos: 'Onde fica o arquivo', copias: 'Cópias', destino: 'Vídeos' },
  { revisar: 'Revisar', word: 'Editar', arquivoCaso: 'Cópia ou original' },
  { tela: 'Mostrar a tela', controle: 'Dar controle', suceder: 'Trocar de tela' },
  { ingresso: 'Admitir ou chamar', fora: 'Acesso de externos', acesso: 'Link de entrada' },
  { recorrente: 'Alterar uma data', vencimento: 'Validade do link', validade: 'Prazo do vídeo' },
  { gravar: 'Gravar', transcricao: 'Transcrever', politica: 'O que fica no vídeo' },
  { fim: 'Última saída', segmentos: 'Limite do arquivo', encontro: 'Encerrar para todos' },
];

const related = new Map<string, (typeof program)[number]['links']>();
for (const group of groups) {
  const { links } = topic('Compare', group);
  for (const entry of links) {
    if (related.has(entry.id)) throw Error('Aula em duas comparações: ' + entry.id);
    related.set(
      entry.id,
      links.filter((link) => link.id !== entry.id),
    );
  }
}
export const compareWith = (id: string) => related.get(id) ?? [];
