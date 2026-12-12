import { lesson, type Chapter } from '../types/studyMaterial';

// One set of facts powers both the clickable comparisons and the printable diagrams.
export interface Case {
  title: string;
  columns: string[];
  widths: number[];
  rows: string[][];
}
export const comparisons: Record<string, Case> = {
  publico: {
    title: 'A mesma pauta em quatro espaços',
    columns: ['Local', 'Quem vê o pedido', 'Diego vê?'],
    widths: [266, 477, 165],
    rows: [
      ['Chat com Bruno', 'Somente Ana e Bruno', 'Não'],
      ['Pautas, padrão', 'Toda a equipe, inclusive Diego', 'Sim'],
      ['Minutas, privado', 'Ana e Bruno, incluídos no canal', 'Não'],
      ['Mutirão, compartilhado', 'Ana, Bruno e Elisa, adicionados', 'Não'],
    ],
  },
  arquivoCaso: {
    title: 'Escala.xlsx já existe no SharePoint',
    columns: ['Ação de Ana', 'O que Bruno recebe', 'Onde ele edita?'],
    widths: [305, 319, 290],
    rows: [
      ['Exibir a janela', 'Imagem da planilha', 'Não edita'],
      ['Enviar link de leitura', 'Acesso para consulta', 'Não edita'],
      ['Enviar link de edição', 'Acesso ao original', 'Na planilha comum'],
      ['Enviar cópia editável', 'Outro arquivo', 'Apenas na cópia'],
    ],
  },
  encontro: {
    title: 'O que continua após cada ação de Ana',
    columns: ['Ação', 'Ana continua na sala?', 'Gravação continua?'],
    widths: [331, 304, 281],
    rows: [
      ['Silenciar o microfone', 'Sim', 'Sim'],
      ['Parar de compartilhar', 'Sim', 'Sim'],
      ['Parar a gravação', 'Sim', 'Não'],
      ['Sair sozinha', 'Não', 'Sim'],
      ['Encerrar para todos', 'Não', 'Não'],
    ],
  },
};

export const review: Chapter = {
  title: 'Revisão por comparação',
  lessons: [
    lesson(
      'publico',
      'Quem lê a mensagem e quem recebe a menção',
      ['memb', 'chan', 'me'],
      [14, 15, 21],
      'Considere um novo exemplo. A equipe tem Ana, Bruno e Diego. Só Ana e Bruno estão no canal privado Minutas. No compartilhado Mutirão, os dois incluíram Elisa, de outra instituição, por conexão direta. Ana escreve “@Bruno, confirme a pauta”.',
      'A mensagem chama Bruno em todos os casos. Diego consegue ler o pedido apenas em Pautas. A coluna do meio mostra quem tem acesso em cada lugar.',
      'Em *Pautas*, Diego lê porque o canal é padrão e ele faz parte da equipe. Em *Minutas*, ser da equipe é necessário, mas ^não basta^. Alguém autorizado teria de incluí-lo também no canal privado.',
      'Em *Mutirão*, Elisa lê porque recebeu acesso ao canal compartilhado, mesmo sem pertencer à equipe de Ana. Diego faz parte da equipe, mas não foi incluído ali.',
      'A ~menção~ determina a quem o aviso se dirige. O espaço escolhido determina quem lê. Para conversar só com Bruno, Ana pode usar o *chat individual*.',
    ),
    lesson(
      'arquivoCaso',
      'Como dar acesso para corrigir a planilha original',
      ['share', 'coauth', 'block'],
      [17, 19, 28],
      'A célula B3 de Escala.xlsx indica 9h, mas o plantão começa às 10h. Ana quer que Bruno corrija a planilha da equipe no SharePoint. Ele ainda não tem acesso. O objetivo é mudar o *mesmo arquivo* que os demais consultam.',
      'Entre as quatro ações, só o link de edição permite a Bruno alterar B3 no original. Ana também pode conceder acesso de edição diretamente no arquivo.',
      'Se Ana exibir a janela, Bruno acompanha a tela. Com um link de leitura, ele abre a planilha por conta própria. Nos dois casos, ^não recebeu permissão para editar^ o original.',
      'Se Bruno editar uma cópia, B3 mostrará 10h na cópia e 9h no original. Para que Ana e Bruno trabalhem em *coautoria*, ou seja, editem juntos, ambos precisam de permissão de edição sobre a mesma planilha.',
      'Em prova, procure *mesmo arquivo* e *simultaneamente*. Poder visualizar não garante poder baixar. Poder baixar, por sua vez, não dá o direito de alterar o original.',
    ),
    lesson(
      'encontro',
      'O que continua depois de cada comando',
      ['mt', 'rec', 'leave'],
      [7, 25, 27],
      'Ana organiza a reunião, apresenta a tela e grava. Bruno e Carla estão conectados. Cada linha da figura começa desse mesmo ponto e mostra o efeito de *um único comando*. Não leia as linhas como uma sequência de cliques.',
      'Compare as duas últimas linhas. Em ambas, Ana sai. A diferença está em Bruno e Carla. Se eles continuam na sala, a gravação prossegue. Se o encontro termina para todos, ela para.',
      'Ao silenciar o microfone, Ana deixa de enviar a própria voz. Ao parar de compartilhar, retira a tela que estava mostrando. Nenhum desses comandos interrompe a gravação da reunião.',
      'Com ~Parar gravação~, Ana continua conversando, mas o arquivo termina ali. Com ~Sair~, só ela se desconecta. Com ~Encerrar reunião~, todos são desconectados.',
      'Para resolver um caso com várias saídas, verifique se alguém parou a gravação e quem permaneceu conectado. ^A saída de quem gravou não basta^ para concluir que o vídeo terminou.',
    ),
  ],
};
