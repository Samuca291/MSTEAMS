import { lesson, type Body, type Lesson } from '../types/studyMaterial';
import type { SourceId } from './sources';

// Keep the existing anchors stable. Insert each example after its prerequisite.
export const additions: Record<string, Lesson[]> = {};
function add(
  after: string,
  id: string,
  title: string,
  refs: SourceId[],
  exams: number[],
  lead: string,
  caption: string,
  ...body: Body[]
) {
  (additions[after] ??= []).push(lesson(id, title, refs, exams, lead, caption, ...body));
}

add(
  'mapa',
  'roteiro',
  'O que identificar antes de marcar a resposta',
  ['fullEd', 'vu', 'links', 'mt'],
  [11, 31],
  'O concurso de Escrevente prevê 70 questões objetivas e redação. O *Bloco III* inclui nove questões de Informática, distribuídas entre vários assuntos. Ao estudar Teams, procure três pistas em cada enunciado. Elas são o local, a função da pessoa e o alcance da ação.',
  'O mesmo texto produz efeitos diferentes conforme a área usada. Observe o local e o verbo antes de olhar as alternativas.',
  'Primeiro, localize a conversa. “A pauta foi atualizada” pode chegar a Bruno em particular ou a todos os membros do canal. Se a questão disser “configuração padrão”, considere as opções iniciais da versão indicada e as condições expressas no enunciado.',
  'Depois, identifique a função. Carla é membro da equipe e apresentadora da reunião. Pode exibir uma janela por ser apresentadora. Isso ^não a torna proprietária da equipe^ nem lhe dá todos os poderes de administração.',
  'Por fim, veja quem é afetado. ~Fixar para mim~ muda só a minha tela. ~Destacar para todos~ dá prioridade ao vídeo de alguém para o grupo.',
);

add(
  'mapa',
  'correio',
  'Quando o Teams usa o Outlook para enviar e-mail',
  ['email', 'sendteam', 'emchan'],
  [31],
  'O *Teams* organiza mensagens em chats e canais. O *Outlook* envia e recebe e-mails. A integração permite levar uma cópia de uma conversa de um aplicativo para o outro. Essa diferença foi explorada pelo TJRS.',
  'Bruno avisou o horário no chat. Ana usa Compartilhar no Outlook. Elisa receberá um e-mail com o aviso de Bruno, sem entrar na conversa.',
  [
    'Para enviar a cópia sem redigitar o aviso:',
    'Na mensagem, abra ~Mais opções~ e selecione ~Compartilhar no Outlook~, se disponível.',
    'Informe o destinatário e envie. Elisa recebe o conteúdo pelo correio, sem entrar no chat.',
  ],
  'Também é possível selecionar um e-mail no Outlook e compartilhá-lo em um chat ou canal. Outra possibilidade, quando habilitada, é enviar um e-mail diretamente ao endereço do canal. O conteúdo aparece como uma publicação.',
  'Se a equipe responder no canal a uma publicação recebida por e-mail, a resposta ^não volta automaticamente ao remetente^ por correio. Para tanto, responda ao e-mail pelo Outlook.',
);

add(
  'conta',
  'plataformas',
  'Conta ativa, dispositivo e notificações',
  ['org', 'web', 'a', 'shslides'],
  [23, 37],
  'O Teams é *multiplataforma*, ou seja, uma conta pode ser usada em diferentes dispositivos. O que aparece depende da conta selecionada, das permissões e dos recursos disponíveis em cada dispositivo.',
  'No computador, Ana tem acesso ao cartório e à escola. No celular, ela selecionou a escola. Por isso vê a conversa sobre a turma.',
  'No aplicativo para Windows ou macOS, abra a foto de perfil e use ~Adicionar outra conta~. É possível manter contas pessoais, de trabalho e de estudo e escolher de quais ambientes receber notificações.',
  'No navegador, uma pessoa pode abrir o link de reunião sem instalar o programa, se o ambiente permitir. No Android ou iOS, o aplicativo móvel reúne chat, arquivos e chamadas com controles adaptados.',
  'Antes de concluir que a conversa foi apagada, confira o e-mail conectado e a organização ativa. A *sincronização*, ou seja, a atualização dos dados entre aparelhos, mantém o conteúdo da mesma conta. ^Não reúne os históricos de instituições diferentes^.',
);

add(
  'planos',
  'cotas',
  'Participantes, duração e espaço por licença',
  ['frsolo', 'bplan', 'lim', 'subs'],
  [9],
  '*Duração* mede quanto tempo o encontro pode continuar. *Armazenamento* mede quanto cabe na nuvem, ou seja, no espaço online da conta. Na tabela, h indica horas, GB significa gigabytes e TB significa terabytes.',
  'Se Ana e Bruno agendam uma conversa individual gratuita de duas horas, estão dentro do limite. Com Carla, vale o limite de grupo.',
  'Na oferta gratuita, a Microsoft distingue até ~30 horas entre duas pessoas~ e *60 minutos em grupo*. A terceira pessoa muda o cenário, ainda que o assunto seja o mesmo.',
  'No Teams Essentials e nas ofertas Business com Teams, a reunião pode chegar a ~30 horas~ e ~300 participantes~. O Essentials oferece 10 GB por usuário. No Business Basic do quadro, o espaço é de 1 TB por usuário.',
  'Se a prova indicar Microsoft 365 E3 com Teams, considere até 1.000 participantes interativos. ^Nem todos os planos pagos têm o mesmo limite^ de tempo, de pessoas ou de armazenamento.',
);

add(
  'planos',
  'plateia',
  'Participante interativo, espectador e Teams Premium',
  ['viewonly', 'premium', 'lim'],
  [9, 31],
  'Uma pessoa em modo *somente exibição* pode acompanhar uma transmissão sem ter os mesmos controles de quem está na sala interativa. A diferença explica por que uma instituição pode agendar um evento para mais de mil pessoas.',
  'Ana interage na sala principal. Elisa acompanha em modo de exibição, se o plano e as regras de ingresso permitirem.',
  'Em planos compatíveis, perto de 1.000 pessoas na sala principal, os próximos ingressos podem ser em ~somente exibição~. O limite de *10.000 no total* já inclui a sala principal. ^Não são 11.000 vagas^.',
  'Elisa pode acompanhar o som, os vídeos e a tela compartilhada. Nesse modo, não pode abrir o microfone, usar o chat da reunião ou avançar pelos slides por conta própria. Entrar como espectadora não equivale a entrar com o microfone em mudo.',
  '~Teams Premium~ é uma licença adicional. Pode oferecer proteção como marca-d’água, ou seja, dados sobrepostos à imagem para identificar quem a recebeu. A palavra “Premium” de uma questão antiga pode apenas designar a oferta paga.',
);

add(
  'navegar',
  'secoes',
  'Favoritos, filtros e seções personalizadas',
  ['nav', 'sort', 'follow'],
  [47],
  'Uma *seção* é uma parte da sua lista de conversas. ~Favoritos~ é uma seção que já vem pronta, como cobrou a Câmara de São Roque. Você também pode criar uma com o nome Plantão para reunir os atalhos que mais usa.',
  'Ana colocou o chat de Bruno e o canal Pautas juntos em Plantão. Só a lista de Ana mudou.',
  [
    'Para reunir os dois atalhos no computador:',
    'Abra ~Novos itens~, escolha ~Nova seção~, digite Plantão e clique em Criar.',
    'No menu de três pontos de cada item, escolha ~Mover para~ e indique Plantão. Na ordenação personalizada, também é possível arrastar os itens.',
  ],
  'Uma seção pode conter até ~50 conversas~ e é possível criar até ~50 seções~. Use os filtros de não lidos, chats e canais para reduzir o que aparece. As opções variam entre as vistas combinada e separada.',
  'Mover o canal para Plantão ^não muda quem participa dele^. Bruno continua vendo a própria lista. Se ainda não fazia parte do canal privado, colocar o chat dele ao lado desse canal não lhe concede entrada.',
);

add(
  'navegar',
  'feedavisos',
  'Atividade, avisos e histórico de mensagens',
  ['feed', 'me', 'notif', 'follow'],
  [38, 52],
  '*Atividade* é o painel de avisos, ou seja, uma lista de fatos que merecem sua atenção. Nele podem aparecer menções, respostas, reações e chamadas perdidas. A conversa completa fica em seu local de origem.',
  'Às 9h, Ana recebe uma menção. Às 9h02, vem um arquivo. Ao abrir o aviso das 9h, ela chega à mensagem que a citou.',
  'Em Aparecida, a VUNESP colocou várias mensagens antes e depois de uma menção. A pista era o aviso selecionado. Ele conduz ao trecho em que a pessoa foi mencionada, mesmo que depois alguém tenha anexado um documento.',
  'Segundo a ajuda da Microsoft, as notificações permanecem no painel por ~30 dias~. O fim desse prazo ^não apaga automaticamente a conversa^. O tempo de guarda das mensagens depende das políticas da organização.',
  'Se a dúvida for “em qual mensagem me chamaram?”, abra a menção em ~Atividade~. Para acompanhar novas respostas de um único assunto no canal, use ~Seguir~ na conversa. Para procurar uma palavra em mensagens antigas, use a pesquisa.',
);

add(
  'navegar',
  'tarefas',
  'Aplicativos, Tarefas e quadro do Planner',
  ['planner', 'links', 'tab', 'nav'],
  [31, 54],
  'Na barra lateral, ~Aplicativos~ permite localizar ferramentas autorizadas pela organização. Entre os exemplos estão Planner, Forms e OneNote. Uma prova anterior pode mostrar o aplicativo de tarefas com outro nome ou ícone.',
  'As colunas do quadro mostram o andamento de cada trabalho. A minuta passa de Em andamento para Concluído quando Bruno termina a revisão.',
  'Na prova da SP Regula, o símbolo de tarefas precisava ser distinguido dos atalhos de Atividade, Chat, Equipes e Calendário. Atividade reúne avisos. Uma *tarefa* é um trabalho a executar e pode ter responsável e prazo.',
  'Em um canal compatível, selecione o sinal de mais e escolha ~Planner~. Crie um plano ou use um existente. No quadro da figura, as colunas representam etapas. Arrastar o cartão para a coluna seguinte registra a mudança de etapa.',
  'No Planner, as colunas podem agrupar tarefas por andamento ou por categorias criadas no plano. Se agrupadas por categoria, mudar de coluna troca a categoria. ^Isso não significa concluir a tarefa^ nem mudar a função do responsável na equipe.',
);

add(
  'aparencia',
  'temas',
  'Escolher a configuração pelo efeito na tela',
  ['app', 'nav', 'st'],
  [3],
  'Ana quer fundo escuro, mais mensagens à vista e nenhum trecho da última fala na lista lateral. Ela precisa ajustar *três controles diferentes*. Mudar apenas a cor deixa os outros dois como estavam.',
  'Observe o fundo à esquerda e os espaços entre as falas à direita. Os dois exemplos mostram as mesmas mensagens.',
  'Na tela da prova de 2024, ~Claro~, ~Escuro~, ~Alto contraste~ e ~Seguir o tema do sistema operacional~ eram referências de aparência. Se o Windows mudar de claro para escuro, a última opção permite que o Teams acompanhe a troca.',
  'Para o segundo objetivo, selecione a densidade ~Compacta~. Para o terceiro, desative ~Mostrar prévias de mensagens~. O chat continua na lista. Abra a conversa para ler o conteúdo.',
  'Na prova, ^Suave não era uma opção de tema^. Privacidade tratava de outras configurações. Duração indicava por quanto tempo manter a presença escolhida. Nenhuma dessas opções compactava as mensagens.',
);

add(
  'presenca',
  'indicadores',
  'Ler os seis indicadores de presença',
  ['st', 'notif', 'org'],
  [50],
  'O Teams pode definir a *presença* pela atividade da conta e pelo calendário do Outlook. Se Ana estiver em uma reunião, o estado pode passar para Em reunião. Se bloquear o computador, pode passar para Ausente. A VUNESP explorou esse comportamento em Jundiaí.',
  'O círculo vermelho liso indica Ocupado. O traço branco sobre o vermelho indica Não incomodar. O texto de status é independente desses símbolos.',
  '~Disponível~ sugere que a pessoa está ativa. ~Ocupado~ ainda permite avisos. ~Não incomodar~ restringe interrupções, com exceções como os contatos com permissão para avisar mesmo durante esse período.',
  '~Volto logo~ é escolhido pela pessoa. ~Ausente~ pode decorrer de inatividade ou de escolha manual. ~Aparecer como offline~ mostra o usuário como desconectado, mas ele continua recebendo mensagens.',
  '^Presença não é confirmação de leitura^. A marca verde de Bruno diz algo sobre a disponibilidade dele. Ela não informa se ele abriu a pauta que Ana enviou.',
);

add(
  'atalhos',
  'teclas',
  'Pesquisa, comandos e formatação por teclado',
  ['keys', 'kben', 'slash', 'feed'],
  [1, 52],
  'O *foco* é o lugar que recebe o que você digita. Se estiver na pesquisa superior, o Teams procura conteúdo acessível. Na conversa, um comando pode iniciar uma ação. No editor, o mesmo teclado formata a mensagem.',
  'Compare as duas primeiras linhas da lista para Windows. A pesquisa geral tem alcance maior que a busca dentro da conversa aberta.',
  'A lista em inglês indica ~Ctrl + E~ no aplicativo e ~Ctrl + Alt + E~ na Web. A página em português também atribui ~Ctrl + H~ à pesquisa, embora o associe ao histórico. Se a prova mostrar o painel de atalhos, use a combinação da imagem.',
  'Com Plantão aberto, ~Ctrl + F~ procura “escala” só ali. Na pesquisa geral, “escala” pode localizar mensagens de outros chats e documentos acessíveis. Digitar ~/~ abre comandos disponíveis, como /chat. A arroba seleciona alguém para uma menção.',
  'Ao redigir, ~Ctrl + Shift + X~ expande o editor, ~Ctrl + K~ insere um link e ~Ctrl + Shift + I~ marca a mensagem como importante. Neste guia interativo, ~Ctrl + K~ pesquisa as aulas.',
);

add(
  'grupo',
  'limitesChat',
  'O que muda do 20º para o 21º participante',
  ['lim', 'memb', 'msaccess'],
  [21],
  'O tamanho do *chat em grupo* e o limite da *chamada iniciada pelo chat* são diferentes. Conte todas as pessoas da conversa, inclusive quem a criou. O que importa é o total de participantes do chat, mesmo que alguns estejam desconectados.',
  'Plantão tinha 20 integrantes. Com a entrada de Elisa, passou a 21. O grupo pode continuar escrevendo, mas a chamada direta fica indisponível.',
  'Até 20 pessoas, chamadas e confirmações de leitura podem estar disponíveis. Acima de 20, também ficam indisponíveis o compartilhamento de tela pelo chat, o indicador de digitação, as mensagens de status, as respostas automáticas do Outlook e as opções de entrega.',
  'Para reunir 21 pessoas em vídeo, envie um convite de reunião compatível com a licença. ^O limite de uma chamada do chat não é o de uma reunião agendada^.',
  'Para reunir ~210 pessoas~ no chat, Ana pode adicionar 200 colegas e, depois, mais nove. Com a própria Ana, o total chega a 210, abaixo do teto de 250.',
);

add(
  'mencao',
  'notifica',
  'Uma pessoa, duas pessoas ou todos no chat',
  ['me', 'lim', 'feed'],
  [22, 49, 53],
  'No chat de Plantão há Ana, Bruno, Carla e Diego. Ana quer que Bruno e Carla recebam o aviso de menção. Ela digita ~@Bruno~, escolhe o nome sugerido e repete o processo com ~@Carla~.',
  'Às 8h, Diego vê o texto, mas não recebe uma menção pessoal. Às 8h05, a menção coletiva também o inclui.',
  'Na prova de Osasco, dois nomes exigiam *duas menções*. Em vez de tentar excluir um nome de uma menção geral, marque apenas quem precisa receber o aviso. As demais pessoas podem receber os avisos comuns do chat.',
  'Na prova da Autoridade Portuária, o comando era ~@Todos~. A ajuda também usa ~@everyone~. Selecione a opção sugerida pelo Teams. A pessoa desconectada continua no grupo e pode consultar a mensagem quando voltar. ^O alerta imediato depende das notificações^.',
  'No canal, ~@nome da equipe~ avisa os integrantes da equipe. ~@nome do canal~ se dirige aos membros daquele canal. O proprietário precisa permitir esses recursos. Acima de 10.000 membros na equipe, a Microsoft bloqueia as menções de equipe e de canal.',
);

add(
  'redigir',
  'anexar',
  'Anexar um arquivo à mensagem que já foi enviada',
  ['up', 'edit', 'keys', 'files'],
  [48],
  'Ana escreveu “Segue a apresentação” e só depois de enviar percebeu que faltava o arquivo. Na prova do MPSP, o ponto decisivo era localizar o anexo enquanto se corrigia uma mensagem já enviada.',
  'No editor, o sinal de mais abre Ações e aplicativos. O clipe identifica Anexar arquivo. O cartão Pauta.pptx mostra o anexo selecionado.',
  [
    'Quando a edição estiver permitida:',
    'Passe o ponteiro sobre sua mensagem e escolha ~Editar~. Procure o sinal de mais no editor.',
    'Abra *Ações e aplicativos* e selecione *Anexar arquivo*. Para um arquivo local, escolha ~Carregar deste dispositivo~. Para um existente, procure os recentes ou a nuvem.',
    'Escolha Pauta.pptx, confira o acesso dos colegas e selecione ~Concluído~ para salvar.',
  ],
  '~Alt + Shift + O~ é o atalho para anexar na caixa de composição. ~Mostrar opções de formatação~ permite mudar a aparência do texto. ^Não abre a lista de arquivos^. Se a edição estiver bloqueada, envie o anexo em uma nova mensagem.',
);

add(
  'redigir',
  'prazoenvio',
  'Mensagem agendada com o computador desligado',
  ['msg', 'posttime'],
  [46],
  'Na questão de Sorocaba, o usuário já tinha concluído o agendamento. Esse detalhe muda a resposta. O serviço online assume o envio da *mensagem agendada*. Um rascunho, ou seja, texto ainda em preparação, continua sem ordem de envio.',
  'Ana agendou às 21h de segunda-feira. O serviço envia às 8h de terça. Bruno volta às 9h e encontra a mensagem no chat.',
  'Na interface da questão, o botão direito em ~Enviar~ abria o agendamento. Na ajuda atual, em uma conversa já iniciada, use ~Ações e aplicativos~, ~Agendar mensagem~, data e hora, ~Continuar~ e ~Enviar~.',
  'Quando o serviço aceita a programação, *os computadores podem ser desligados*. O horário de envio é o escolhido por Ana. O aviso depende do aparelho e das preferências de Bruno. A leitura depende de quando ele consultar a conversa.',
  'Para remarcar, abra ~Editar~, use a seta ao lado da data e da hora, escolha outro horário e confirme. Para impedir o envio, use ~Mais opções~ e ~Excluir~ antes da entrega. Cancelar o agendamento é diferente de apagar uma mensagem já enviada.',
);

add(
  'redigir',
  'loopchat',
  'Lista que os colegas editam dentro da mensagem',
  ['loop', 'up', 'keys'],
  [],
  'Um componente do *Loop* é um trecho de conteúdo que as pessoas autorizadas editam dentro da conversa. Em vez de mandar três mensagens com versões da escala, Ana envia uma lista de verificação e os colegas marcam os itens.',
  'Ana enviou uma lista para o grupo. Bruno marcou a sala como confirmada e Carla ainda precisa conferir o projetor. Todos com acesso veem o mesmo estado.',
  [
    'Para montar a lista em um chat compatível:',
    'Na caixa de redação, abra ~Componentes do Loop~. Escolha uma lista, um parágrafo ou uma tabela.',
    'Escreva os itens e envie. Os colegas podem clicar no conteúdo da própria mensagem para atualizar a parte que lhes cabe.',
  ],
  'Se Ana tivesse digitado uma lista comum, Bruno poderia respondê-la, mas ^não poderia marcar um item dentro do texto de Ana^. No componente do Loop, quem tem permissão edita o próprio conteúdo compartilhado.',
  'A disponibilidade depende da conta, do OneDrive e das regras da instituição. Um link para uma planilha também pode permitir trabalho em conjunto, mas leva ao arquivo. O componente permite a colaboração diretamente no chat.',
);

add(
  'ocultar',
  'fixar',
  'Fixar para todos, salvar ou silenciar',
  ['pin', 'save', 'fl'],
  [42],
  'Observe o que fica marcado e para quem. *Fixar uma mensagem* deixa um trecho visível na parte superior daquele chat. *Salvar* permite que você encontre o texto mais tarde. *Silenciar* altera seus avisos da conversa.',
  'A mensagem de Ana, das 8h, fica no alto do chat mesmo depois da resposta de Bruno. Silenciar, no menu da conversa, afeta só quem acionou o comando.',
  'Passe o mouse sobre a mensagem e use ~Mais opções~ e ~Fixar para todos~. Só uma mensagem fica fixada por vez no chat. Selecioná-la leva à publicação original. Substituir a fixação ^não apaga o texto anterior^.',
  'Participantes, ^exceto convidados^, podem desafixar ou substituir a mensagem. Já ~Salvar esta mensagem~ cria um atalho em Salvas só para você. Se o autor excluir a mensagem, o atalho não preserva uma cópia do conteúdo.',
  'Em Jundiaí, a opção Mudo dizia respeito às notificações do chat. O usuário podia ler e responder. Uma ~@menção~ ainda podia gerar aviso. Para impedir a transmissão da própria voz, seria preciso silenciar o microfone na chamada.',
);

add(
  'ocultar',
  'encaminhar',
  'Responder, encaminhar ou corrigir uma mensagem',
  ['forward', 'edit', 'read', 'keys'],
  [],
  '*Responder* mantém a fala vinculada ao texto escolhido. *Encaminhar* leva uma cópia a outro destino. *Editar* corrige a sua própria mensagem já enviada, quando permitido.',
  'Bruno responde a Ana no Plantão. Depois, encaminha a resposta para o chat de Carla. A cópia aparece em outra conversa.',
  'Use os três pontos da mensagem para encaminhar. Selecione uma pessoa, grupo ou canal, confira o conteúdo e acrescente contexto se quiser. A ajuda admite até ~cinco mensagens por vez~, agrupadas na ordem original.',
  'Se o texto encaminhado contém o endereço de um arquivo, confira quem consegue abri-lo. ^Encaminhar o texto não equivale a liberar o documento^ nem a adicionar o destinatário ao chat de origem.',
  'No aplicativo para Windows, ~Alt + Shift + R~ responde à última mensagem. Se Ana fez outra pergunta depois, esse atalho pode citar a pergunta errada. Para responder à primeira, escolha ~Responder~ naquela mensagem.',
);

add(
  'buscar',
  'multitarefa',
  'Responder em particular sem sair da reunião',
  ['pop', 'mt', 'mchat'],
  [45],
  'Durante a reunião de revisão, Elisa envia uma mensagem privada a Ana. Se Ana responder no chat da reunião, as pessoas com acesso àquela conversa poderão ler. Para responder só a Elisa, deve usar o *chat individual* dela.',
  'À esquerda, Bruno continua na reunião com Ana. À direita, o nome Elisa Martins identifica o destino da resposta. As janelas têm públicos diferentes.',
  [
    'Para responder só a Elisa:',
    'Alterne para a janela principal do Teams e abra ~Chat~. Escolha a conversa com Elisa.',
    'Se preferir, clique duas vezes no nome dela ou abra ~Mais opções~ e selecione ~Abrir chat em uma nova janela~.',
    'Confira o destinatário, responda e volte à reunião.',
  ],
  'O MPSP explorou justamente essa alternância. ^Não é necessário abandonar o encontro^ ou criar outra reunião. É possível abrir várias conversas separadas, mas não o mesmo chat duas vezes nesse modo.',
  'Se Ana estiver transmitindo a tela inteira, os participantes poderão ver o chat individual na tela dela. Antes de abrir a mensagem, interrompa o compartilhamento ou compartilhe apenas a janela do documento.',
);

add(
  'criar',
  'estrutura',
  'Nome, descrição, grupo e site da equipe',
  ['te', 'grp', 'links', 'lim'],
  [11, 40],
  'Ao criar uma equipe do zero, o Microsoft 365 associa três elementos. A *equipe* reúne os canais. O *grupo do Microsoft 365* mantém a lista de integrantes. O *site do SharePoint* guarda os documentos dos canais padrão.',
  'À esquerda, Ana dá nome ao espaço de trabalho. À direita, veja os recursos associados à equipe. Essa parte explica o resultado da criação.',
  'Na tela de Santa Bárbara do Oeste, a banca distinguiu o nome obrigatório, a descrição opcional e a seleção de pessoas após avançar. A tela atual também pode pedir o primeiro canal antes da criação.',
  'Quando já existe um grupo compatível do Microsoft 365, o proprietário pode criar a equipe a partir dele. Nesse caso, aproveita os integrantes e o site daquele grupo. Criar um chat com as mesmas pessoas ^não cria esses recursos^.',
  'Na prova do TJSP de 2021, outra distinção era importante. A conta de Ana pode pertencer a várias equipes. Entrar em uma nova não retira Ana das anteriores.',
);

add(
  'funcoes',
  'orgtotal',
  'Limites por pessoa, por equipe e por organização',
  ['lim', 'orgwide', 'roles'],
  [11, 14, 37],
  'Observe a unidade de contagem. Um usuário pode participar de até *1.000 equipes*. Uma equipe pode ter até *25.000 integrantes*. O primeiro número responde de quantas equipes Bruno participa. O segundo mede o tamanho do Cartório Central.',
  'Se Cartório Central tem 100 integrantes, dos quais dois são proprietários, o total continua sendo 100. A função não cria uma vaga extra.',
  'Equipes arquivadas contam no limite por usuário. O teto é de ~100 proprietários por equipe~. No limite de 25.000 também entram membros diretos dos canais compartilhados, inclusive pessoas de fora da equipe.',
  'Uma equipe de toda a organização permite inclusão automática dos usuários elegíveis. Um administrador global pode criá-la em instituições com até ~10.000 usuários~. O teto é de ~cinco~ equipes desse tipo por organização.',
  'Na equipe de toda a organização, ^o membro comum não pode sair por conta própria^. Quem deixa a instituição é retirado pela atualização da lista de usuários. Um convidado de reunião não é incluído automaticamente.',
);

add(
  'compartilhado',
  'compatibilidade',
  'Cadeado, moderação e recursos por canal',
  ['links', 'prv', 'shared', 'mod'],
  [4, 13, 39],
  'O *cadeado* de Minutas indica canal privado. Na questão de Taubaté, o símbolo ^não significava senha, inatividade ou acesso somente para leitura^. Para identificar o canal, comece por quem pode entrar.',
  'Elisa, como convidada da equipe, pode participar do privado se for incluída. Diego pode entrar no compartilhado sem integrar a equipe principal.',
  'Na tabela da Microsoft, o canal padrão permite integrar o Planner e oferece suporte a bots, conectores e extensões de mensagem. Um bot responde automaticamente. Um conector traz atualizações de outro serviço. Uma extensão permite usar um aplicativo ao redigir a mensagem.',
  'O administrador pode restringir aplicativos. O canal privado também tem limitações de guias, como Forms e Planner. A indicação “Sim” na tabela descreve o tipo de canal, sem garantir que aquele recurso esteja habilitado para sua conta.',
  '“Sob condição” lembra que nem todo canal padrão aceita moderação. O canal Geral é uma exceção documentada. Nos canais privado e compartilhado, a opção também não está disponível.',
);

add(
  'compartilhado',
  'tetocanal',
  'Converter, compartilhar e excluir canais',
  ['lim', 'prv', 'shared', 'links'],
  [15, 16],
  'O *tipo de canal* é escolhido na criação. O canal fica vinculado à equipe de origem. Para substituir um padrão por um privado, crie o novo canal, selecione os membros e confira o conteúdo que deve ir para ele.',
  'Ontem havia 1.000 canais. A equipe excluiu um e ficou com 999 ativos, mas o excluído ainda ocupa uma vaga. A soma continua em 1.000.',
  'O total de ~1.000~ inclui os três tipos e os canais excluídos nos últimos ~30 dias~, enquanto podem ser restaurados. A tabela atual inclui os privados nesse total e prevê até ~5.000 membros~ por privado. Os antigos limites de 30 canais privados e 250 pessoas não descrevem a regra atual dos ambientes atualizados.',
  'Um canal compartilhado admite ~5.000 membros diretos~, incluindo até ~50 outras equipes~. Cada equipe vinculada conta como uma unidade nesse cálculo. Assim, dez equipes ocupam dez das 5.000 posições. A equipe de origem não entra nas 50.',
  '^Não há conversão direta entre os tipos^. Compartilhar não muda a equipe de origem. Clonar a equipe não clona seus canais compartilhados.',
);

add(
  'guias',
  'respostas',
  'Postar, responder, seguir e agendar no canal',
  ['chpost', 'follow', 'posttime', 'chanmeet'],
  [8, 38],
  'Às 10h15 de segunda-feira, Ana anuncia que a sessão será amanhã. Bruno pergunta a sala às 10h16. Às 10h20, Ana corrige a data para quarta-feira. A correção precisa ficar no *mesmo tópico* do aviso inicial.',
  'As imagens comparam duas formas de organizar respostas. No formato Postagens, Bruno escreve abaixo do aviso. Em Conversas, Ana responde no painel do mesmo assunto.',
  'Em ~Postagens~, escolha ~Responder~ abaixo do aviso. Em ~Conversas~, abra o tópico para ver as respostas. Se abrir uma nova postagem, a correção aparecerá como assunto separado e o leitor poderá não perceber a ligação.',
  'Para receber as novidades de um assunto, abra o menu da conversa e escolha ~Seguir~. Isso ^não dá permissão de moderador^ nem autoriza novas postagens se estiverem restritas.',
  'Para programar a publicação, abra ~Ações e aplicativos~, selecione ~Agendar mensagem~, indique data e hora, clique em ~Continuar~ e confirme com ~Enviar~. O aviso será publicado no canal. Nenhum horário será reservado na agenda.',
);

add(
  'arquivos',
  'copias',
  'Apagar o original do computador depois de enviar',
  ['files', 'sync', 'erase'],
  [43],
  'Na questão da Câmara de Marília, o arquivo estava em uma *pasta local sem sincronização*, ou seja, uma pasta do computador que não atualizava a nuvem. O envio concluído para o canal criou uma cópia no SharePoint.',
  'Compare a origem do arquivo apagado. Em A, a pasta é independente. Em B, ela troca atualizações com a biblioteca do canal.',
  'Caso A. Ana enviou Pauta.docx e depois o excluiu de Downloads. Bruno continua abrindo a cópia do canal mesmo com o computador de Ana desligado. O envio já tinha terminado.',
  'Caso B. Ana excluiu Pauta.docx de uma pasta sincronizada com a biblioteca do canal. Quando houver sincronização, a exclusão poderá alcançar a biblioteca e os outros dispositivos. Se isso ocorrer, verifique a lixeira e as permissões para restaurar.',
  'Há ainda a hipótese do link. Se Ana apenas enviou o endereço de um arquivo e depois apagou o arquivo de destino, ^o link não preserva uma cópia^ para Bruno.',
);

add(
  'arquivos',
  'espaco',
  'Dez anexos, tamanho do chat e tamanho do arquivo',
  ['lim', 'up', 'files'],
  [43, 48],
  'Distinga o *número de anexos*, o *tamanho por arquivo* e o *tamanho da mensagem*. KB, MB, GB e TB significam, respectivamente, quilobytes, megabytes, gigabytes e terabytes. São unidades de tamanho em ordem crescente.',
  'Um link para uma apresentação de 150 MB ocupa poucas linhas no chat. A mensagem contém o endereço. O arquivo permanece na biblioteca.',
  'Na tabela de chat da Microsoft constam ~10 anexos de arquivo~, ~100 MB~ para o arquivo e aproximadamente ~100 KB~ para o conteúdo da postagem. Texto, links e menções entram no cálculo da postagem.',
  'Para enviar um arquivo à biblioteca do SharePoint, o limite de carregamento é de ~250 GB por arquivo~. O espaço de um conjunto de sites pode chegar a ~25 TB~, conforme a capacidade contratada. O limite de um arquivo não aumenta o espaço disponível.',
  'Se Ana quiser enviar onze anexos, pode dividir o envio em duas mensagens. Para o arquivo de 150 MB, pode compartilhar o link autorizado. ^O limite de 250 GB não é o limite de anexo do chat^.',
);

add(
  'permissoes',
  'abrir',
  'Abrir no Teams, no navegador ou no aplicativo',
  ['editfiles', 'tab', 'co'],
  [17, 28],
  'Bruno abre a minuta no Teams. Ana prefere o Word instalado. Se ambos abriram o *mesmo arquivo online* com permissão de edição, ainda podem trabalhar juntos. O programa usado para exibir o arquivo não define onde ele está salvo.',
  'Ao escolher Abrir em, Bruno escolhe onde trabalhar sobre Minuta.docx. Ao escolher Baixar, obtém uma cópia local. A guia Minuta é um atalho para o documento.',
  'Nos três pontos do arquivo, abra ~Abrir~ e escolha uma das opções disponíveis. A preferência de abertura pode ser ajustada nas configurações de arquivos. O aplicativo da área de trabalho deve estar instalado e autorizado.',
  'Para deixar a minuta à vista no canal, use ~Adicionar uma guia~, escolha o aplicativo do tipo de arquivo e selecione a minuta já compartilhada. Salve. Se permitido, inicie uma conversa sobre a guia.',
  'A guia ^não concede permissão de edição^. Se Bruno editar a cópia de Downloads, sem sincronização, Ana não verá a mudança no original. Para colaborar, os dois precisam abrir o arquivo do canal.',
);

add(
  'word',
  'revisar',
  'Ler, sugerir e editar no Word para a Web',
  ['reviewing', 'block', 'co'],
  [19, 28],
  'Ana precisa que Bruno proponha correções, mas quer decidir quais entram na versão final. Em um documento do Word para a Web, a permissão *Pode revisar* permite usar comentários e sugestões de alteração.',
  'Bruno sugeriu substituir 15/12 por 16/12. O dia 15 aparece riscado e o dia 16 aparece inserido. A proposta ainda aguarda decisão.',
  'Em ~Compartilhar~, escolha o destinatário e procure ~Pode revisar~. No modo de revisão, as mudanças ficam registradas. Se Ana aceitar a proposta da figura, o texto final indicará 16/12. Se rejeitá-la, conservará 15/12.',
  '~Pode editar~ permite alterar diretamente o documento. ~Pode exibir~ permite lê-lo. A opção ~Bloquear download~ trata da obtenção de uma cópia. ^Ela não autoriza a revisão^.',
  'Se Bruno já podia editar por pertencer a um grupo, o envio de um link para revisão não retira esse direito. Confira as permissões anteriores. A opção Pode revisar deste exemplo é do Word para a Web.',
);

add(
  'word',
  'marcas',
  'Comentar um trecho e pedir revisão com arroba',
  ['action', 'tab', 'editfiles'],
  [17, 28],
  'Compare o local onde a observação precisa ficar. Um *comentário* se prende ao trecho do Word, à célula do Excel ou ao slide do PowerPoint. Uma conversa da guia reúne a discussão do grupo sobre o arquivo.',
  'No trecho selecionado, Ana marcou Bruno para confirmar o horário. A pergunta aparece na margem. O corpo da minuta continua igual.',
  [
    'Para pedir uma conferência pontual:',
    'Selecione o trecho, a célula ou o elemento do slide e abra ~Novo comentário~.',
    'Digite ~@~, escolha o nome sugerido e escreva o pedido. Se o aplicativo solicitar o compartilhamento do arquivo, confira a permissão antes de prosseguir.',
    'Se quiser delegar a tarefa e a opção aparecer, marque ~Atribuir a~ antes de selecionar ~Publicar~. Bruno poderá responder e resolver o comentário após conferir o horário.',
  ],
  'O comentário fica ligado ao trecho selecionado. A conversa da guia serve para discutir o arquivo como um todo. ^Mencionar Bruno não altera as 9h do documento^. Se o horário estiver errado, será preciso editar o texto ou aceitar uma sugestão.',
);

add(
  'excel',
  'filtros',
  'Filtrar uma planilha só para você',
  ['sheet', 'xl', 'xla'],
  [17, 26],
  'Ana quer ver apenas audiências pendentes sem alterar o que Bruno está consultando. Uma *Exibição de Planilha* permite classificar e filtrar em uma visão própria do mesmo arquivo.',
  'Ana filtrou a coluna B por Pendente. A linha 2 desapareceu da tela dela, mas continua na de Bruno. A linha 3 não mudou de número.',
  [
    'Em uma planilha compatível no OneDrive ou SharePoint:',
    'No Excel, abra ~Exibir~, escolha ~Modo de Exibição de Planilha~ e crie uma exibição nova. Em algumas versões, ao filtrar, aparece a escolha de aplicar só para você.',
    'Aplique o filtro ou a classificação. Salve a exibição com um nome se quiser reutilizá-la.',
  ],
  'O filtro muda o que Ana vê. Se ela editar a célula B1 e trocar Pendente por Confirmada, muda o dado do arquivo. Bruno verá a correção e a linha poderá deixar de atender ao filtro de Ana.',
  '^Filtro pessoal não é proteção de dados^. Os colegas com acesso continuam podendo consultar as outras linhas e até selecionar uma exibição que Ana salvou. O filtro apenas evita alterar a visão atual deles.',
);

add(
  'powerpoint',
  'tinta',
  'Laser, caneta e controle no PowerPoint Live',
  ['laser', 'live', 'rr', 'lim'],
  [7, 28],
  'Na coautoria de um arquivo ~.pptx~, os autores alteram os slides. Em uma apresentação pelo *PowerPoint Live*, o apresentador tem recursos próprios para dirigir a atenção do público sem abrir o editor de slides.',
  'O ponteiro destaca a coluna de sexta. O painel de notas fica com a apresentadora. A barra de tinta atua no slide exibido.',
  'O ~laser~ chama a atenção com uma marca temporária. A ~caneta~ desenha um traço opaco. O ~marca-texto~ permite ler o que ficou por baixo. A borracha apaga a tinta. Apontar a coluna de sexta-feira ^não muda o valor do gráfico^.',
  'Bruno pode rever outro slide em particular se essa navegação estiver liberada. Para escolher o slide exibido a todos, ele precisa de uma função que permita assumir a apresentação, como a de apresentador.',
  'O limite de arquivo do PowerPoint apresentado na reunião é de ~2 GB~. Assim, uma apresentação de 3 GB pode caber na biblioteca do SharePoint e ainda ultrapassar o limite da apresentação pelo Teams.',
);

add(
  'onenote',
  'bloco',
  'Compartilhar um caderno e localizar uma página',
  ['one', 'notes', 'tab', 'files'],
  [29],
  'Para organizar um plantão, Ana criou um caderno do *OneNote* chamado Rotinas. Em uma página, o grupo pode combinar texto, caixas de seleção, imagens, links e anotações manuscritas. Cada colega autorizado pode atualizar o mesmo roteiro.',
  'Bloco Rotinas, seção Audiências, página Antes da sessão. Bruno marcou o teste de áudio. Carla incluiu o link da pauta.',
  'Ao criar um bloco para a equipe no SharePoint, os colegas autorizados podem editar suas páginas juntos. Ao adicionar um bloco já existente, confira onde ele está salvo e se os participantes do canal têm acesso.',
  'Para acrescentar “Depois da sessão”, use ~Adicionar página~ na seção Audiências. Para um novo assunto, como Mandados, crie outra seção. Para guardar uma observação sobre o teste de áudio, escreva na página já aberta.',
  'Se Ana remover a guia do canal, o atalho desaparece. ^O caderno não é apagado da origem por essa ação^. Quem tem permissão ainda pode encontrá-lo no site em que foi salvo ou pelo OneNote.',
);

add(
  'ligar',
  'atender',
  'Atender por áudio, por vídeo ou recusar',
  ['phone', 'calladd', 'keys', 'logs'],
  [33],
  'Na notificação de uma chamada, a câmera atende *com vídeo*, o telefone atende *por áudio* e o botão vermelho recusa. Receber um convite de vídeo ^não obriga a pessoa a transmitir a própria imagem^.',
  'Bruno liga por vídeo. Ana escolhe o telefone para atender sem mostrar a imagem. Pode ligar a câmera depois, na mesma chamada.',
  'No aplicativo para Windows, ~Ctrl + Shift + A~ aceita vídeo e ~Ctrl + Shift + S~ aceita áudio. ~Ctrl + Shift + D~ recusa a chamada que está tocando. ~Ctrl + Shift + H~ encerra a chamada já atendida. Para começar outra ligação de áudio, use ~Alt + Shift + A~.',
  'Para conversar com Bruno e Carla ao mesmo tempo, abra ~Pessoas~, procure Carla e chame-a. Quando ela entrar, a ligação passará a ser em grupo. Ana continuará na conversa.',
  'Em ~Chamadas~, consulte o histórico e use Ligar de volta quando disponível. Discagem rápida e correio de voz dependem do serviço. Remover um registro da sua visualização não apaga a chamada do histórico de Bruno.',
);

add(
  'ligar',
  'espera',
  'Silenciar, colocar em espera ou transferir',
  ['hold', 'transfer', 'keys'],
  [25, 42],
  'Bruno liga para Ana. Se Ana usar o *mudo*, Bruno deixa de ouvir a voz dela, mas ela ainda o ouve. Se colocar a ligação *em espera*, os dois deixam de se ouvir. Se concluir uma *transferência*, outra pessoa assume o atendimento.',
  'No aplicativo de computador, Ana escolhe Consultar primeiro e pergunta se Carla pode atender. A consulta por si só ainda não transfere a chamada.',
  'Selecione ~Em espera~. Os envolvidos recebem um aviso. A comunicação por áudio e vídeo e o compartilhamento ficam suspensos. ~Retomar~ restabelece a ligação. ^A opção Em espera não aparece em uma reunião agendada do Teams^.',
  'No computador, a ajuda admite até três chamadas em espera e uma ativa. Para adicionar alguém à chamada original, retome-a primeiro. Silenciar o chat afeta apenas as notificações.',
  '~Transferir~ permite passar a chamada diretamente. Com ~Consultar~, confirme antes se a pessoa pode atender e conclua a transferência. Os comandos dependem da plataforma e da telefonia disponível.',
);

add(
  'ligar',
  'dispositivos',
  'Escolher a entrada, a saída e o plano de fundo',
  ['aud', 'bg', 'personalKeys', 'kben'],
  [33, 35],
  'Separar entrada e saída resolve dúvidas de áudio. *Entrada* é o som que seu microfone envia. *Saída* é o que seu fone ou alto-falante reproduz. A câmera controla a imagem.',
  'Ana ouve pelos fones e fala pelo microfone USB. As barras verdes indicam atividade do microfone. O efeito de fundo altera o cenário atrás de Ana.',
  'Antes de entrar, escolha o áudio do computador ou uma alternativa oferecida, como áudio do telefone. Se duas pessoas na mesma sala entrarem com som ligado em dois computadores, o microfone de um pode captar o alto-falante do outro e produzir eco.',
  'Se Ana ouve Bruno, mas ele não a ouve, confira o mudo e o microfone selecionado. Se só Ana não ouve, verifique os fones, o volume e a saída de som. Para usar outro aparelho apenas como tela, entre nele sem áudio, se disponível.',
  'Em ~Efeitos de vídeo~, escolha desfoque ou uma imagem de fundo. ^Desfocar não desliga a câmera^ nem oculta uma janela compartilhada. A Microsoft lista ~Ctrl + Shift + P~ para desfoque no Teams pessoal no Windows. Na conta corporativa, confira a lista de atalhos do aplicativo.',
);

add(
  'barra',
  'ouvir',
  'Quem consegue ouvir quem fala',
  ['aud', 'mute', 'mt'],
  [35, 25],
  'Na prova da PC-SP, a resposta dependia de comparar a barra de uma pessoa com a lista de participantes. Verifique primeiro quem está *transmitindo a voz*. Depois, identifique quem já entrou com áudio e consegue ouvir.',
  'Ana fala com o microfone aberto. Bruno e Carla estão conectados e com a saída de som habilitada. Diego ainda não entrou.',
  'Bruno silenciou o microfone dele. Assim, ele ouve Ana, mas ela não recebe a voz dele. Carla também ouve Ana. Diego só recebeu o convite, portanto ^não ouve a fala ao vivo^.',
  'Se Ana silenciar o próprio microfone e não houver outra fonte de áudio, ninguém receberá a voz dela. Bruno e Carla ainda poderão acompanhar o vídeo, o chat ou a apresentação, se permitidos.',
  'Não confunda entrar em mudo com entrar sem áudio. No primeiro caso, o participante pode ouvir pelo aparelho. No segundo, precisará conectar o áudio ou usar outro dispositivo para ouvir.',
);

add(
  'barra',
  'ingresso',
  'Chamar alguém durante a reunião e usar reações',
  ['invites', 'mt', 'hands', 'lobby'],
  [33, 44],
  'Para localizar quem ainda não entrou, abra *Pessoas*. O painel pode reunir participantes presentes, pessoas convidadas e quem aguarda no lobby. Estar na lista de convidados não significa estar ouvindo a reunião.',
  'Ana e Carla já entraram. Bruno aguarda no lobby. Elisa foi convidada, mas ainda não tentou entrar. Compare os botões ao lado de cada nome.',
  '~Admitir~ permite que Bruno saia da espera e entre na reunião. ~Solicitar para ingressar~ chama Elisa. Ela ainda pode recusar ou não atender. Se preferir, envie o link de ingresso. O link não afasta as regras do lobby.',
  'O botão ~Reagir~ permite manifestar aprovação com um aplauso, por exemplo. ~Levantar a mão~ sinaliza que alguém deseja falar e pode indicar a posição na fila. Uma reação breve não reserva a vez de falar.',
  '^O pedido não obriga a pessoa a participar^. Ver o nome de Elisa em Outros convidados também não comprova que ela ouviu algo. Confira em qual parte do painel o nome aparece.',
);

add(
  'mao',
  'atalhosSala',
  'Atalhos durante o encontro no Windows',
  ['keys', 'kben', 'mute'],
  [7, 24],
  'Um atalho que *alterna* um recurso inverte o estado atual. Se a câmera está desligada, ~Ctrl + Shift + O~ liga o vídeo. Ao pressionar a mesma combinação de novo, você o desliga. A letra é O, não o número zero.',
  'Localize primeiro a ação. Para admitir pelo atalho, é preciso que apareça o aviso de alguém na sala de espera.',
  '~Ctrl + Shift + M~ alterna o mudo. Se o microfone estiver em mudo, mantiver permissão de uso e o atalho estiver habilitado em Privacidade, mantenha ~Ctrl + Barra de espaço~ pressionado para falar. Ao soltar, volta ao mudo.',
  '~Ctrl + Shift + E~ abre ou fecha a bandeja de compartilhamento. ^Só abrir a bandeja não mostra automaticamente um documento^. Falta escolher a tela, a janela ou outro conteúdo.',
  '~Ctrl + Shift + Y~ admite a partir da notificação do lobby, se você tiver essa permissão. ~F11~ alterna a tela inteira. Para consultar a lista de teclas, use ~Ctrl + ponto~.',
);

add(
  'galeria',
  'visoes',
  'Galeria grande, locutor, modo conjunto e foco',
  ['view', 'videos', 'mt'],
  [12, 34],
  '~Galeria~ organiza as pessoas em uma grade. ~Locutor~ dá mais espaço a quem fala. O *modo conjunto* coloca as pessoas em um cenário comum. O *foco no conteúdo* privilegia o documento apresentado. A VUNESP já comparou essas opções.',
  'A primeira imagem mostra quatro quadros. Na segunda, Ana fala e aparece maior. Na terceira, os colegas ocupam o mesmo cenário. Na quarta, o gráfico ocupa a tela.',
  'Para a ~Galeria grande~, a Microsoft indica pelo menos dez câmeras ligadas e até 49 vídeos por página. Com mais participantes, use a paginação. Dez pessoas presentes com só três câmeras ligadas não atendem à primeira condição.',
  'A interface pode chamar o modo conjunto de ~Modo Conferência~. Os nomes podem variar, por isso observe se a imagem destaca o orador, reúne as pessoas em um auditório ou amplia o conteúdo.',
  'Para aproximar os vídeos da webcam, use a opção de mostrar a galeria na parte superior. ^Tela inteira não é compartilhar tela^. A primeira altera sua visualização e a segunda transmite conteúdo.',
);

add(
  'tela',
  'suceder',
  'Quando outro apresentador compartilha a tela',
  ['share', 'rr', 'mt'],
  [36, 30],
  'A Unicamp descreveu duas pessoas autorizadas a apresentar em uma reunião regular. Ana já está transmitindo uma planilha. Bruno inicia o compartilhamento da janela do Word. Observe qual ação ele concluiu.',
  'Na situação da prova, às 9h o público via a planilha de Ana. Às 9h12, passou a ver o Word porque Bruno começou outra transmissão.',
  'Na situação padrão cobrada em 2024, o novo compartilhamento substitui o anterior. O Teams ^não monta automaticamente um mosaico das duas telas^. Isso se refere a duas apresentações de tela e não ao número de câmeras da galeria.',
  'Se Bruno só abrir o painel de compartilhamento e desistir, nada muda. Se escolher ~Solicitar controle~ e Ana aceitar, ele poderá agir na planilha que Ana já exibia. A fonte da apresentação continuará sendo o computador dela.',
  'Para ambos corrigirem o arquivo pelos próprios aplicativos, é preciso *coautoria*. Cada um deve ter permissão de edição sobre o mesmo original. ^Iniciar uma apresentação não concede essa permissão^.',
);

add(
  'controle',
  'posicao',
  'Modos de apresentador e anotações na tela',
  ['shslides', 'annotate', 'board', 'share'],
  [7, 30],
  'Os modos de apresentador combinam a câmera de quem fala com o conteúdo exibido. A Microsoft os documenta no aplicativo para *área de trabalho*. Os participantes pela Web ou pelo celular podem ver a apresentação.',
  'Em Destaque, a câmera recorta a pessoa sobre os slides. Em Lado a lado, há duas áreas. Em Repórter, o conteúdo fica acima do ombro.',
  'Em ~Compartilhar~, ligue a câmera e escolha o modo disponível. Em ~Destaque~, a pessoa aparece sobreposta. Em ~Lado a lado~, vídeo e conteúdo ocupam áreas separadas. Em ~Repórter~, o material fica como em um telejornal.',
  '^Destaque do apresentador e Destaque para todos têm efeitos diferentes^. O primeiro combina imagem e material compartilhado. O segundo coloca em evidência o vídeo de uma pessoa para o público da reunião.',
  'Para marcar uma região sem editar o arquivo, use as anotações colaborativas, quando disponíveis. Elas usam ferramentas do Whiteboard, ou seja, do quadro branco digital. Circular uma célula sobre a tela não muda o valor salvo no Excel.',
);

add(
  'agenda',
  'agora',
  'Iniciar uma reunião agora ou entrar em outra',
  ['now', 'chanmeet', 'sched', 'entrar'],
  [51, 33],
  'Para conversar neste instante sem preparar um convite para outra data, use *Reunir agora*. No calendário, confira o nome, escolha o áudio e o vídeo na tela de preparação e ingresse. Depois, compartilhe o link ou convide as pessoas.',
  'Para começar já, Ana usa Reunir agora. Para agendar, usa Novo evento. Se já recebeu o número e a senha de outro encontro, usa Ingressar com uma ID.',
  'No chat em grupo, ~Reunir agora~ permite que os colegas entrem pelo próprio chat. Ana pode avisá-los por mensagem. Já uma *chamada em grupo* tenta chamar os destinatários de imediato e pode fazer os aparelhos tocarem.',
  'No canal, o início do encontro aparece na conversa correspondente. Um membro pode localizar a publicação e entrar enquanto a reunião estiver em andamento.',
  'A ~ID~ é o número que identifica uma reunião existente. Informe esse número e a senha do convite. ^Mesmo com a senha^, Ana pode ter de aguardar no lobby, ou seja, na sala de espera.',
);

add(
  'agenda',
  'convite',
  'Preencher o convite e conferir o fuso horário',
  ['sched', 'invites', 'recur', 'keys'],
  [41, 55],
  'O *título* identifica a reunião. Inclua em ~Obrigatórios~ quem deve comparecer e em ~Opcionais~ quem pode decidir se vai. Ambos recebem o convite. Ser obrigatório ^não força o ingresso^ nem torna a pessoa apresentadora.',
  'Bruno, em Brasília, reserva das 14h às 14h45. Carla, em Manaus, reserva das 13h às 13h45. Mesmo com relógios diferentes, os dois participam dos mesmos 45 minutos.',
  'Na tela cobrada pelo TJM-SP, o campo de destinatários admitia nome, e-mail ou telefone. Confira a indicação da versão. Para alguém de outra organização, use o endereço de e-mail completo. A busca por telefone depende do tipo de conta e do recurso.',
  'Defina início, término, ~fuso horário~ e repetição. O fuso é a referência local usada para calcular a hora. Em Local, informe a sala física se houver. Na descrição, explique a pauta e acrescente as instruções.',
  'No calendário do Teams para Windows, ~Alt + N~ abre o agendamento. No formulário, ~Ctrl + Enter~ envia o convite. ^Confira onde está o cursor^ antes de usar o atalho. O chat tem comandos próprios.',
);

add(
  'agenda',
  'canalAgenda',
  'Publicar no canal e enviar convites pessoais',
  ['chanmeet', 'sched', 'mchat', 'prv'],
  [6, 41],
  'Uma *reunião de canal* fica associada ao espaço de trabalho escolhido. Na criação do evento, localize a equipe e o canal. Quando a reunião é publicada, os membros podem vê-la no canal e ingressar por ali.',
  'Ana selecionou Pautas e deixou desligado o envio pessoal ao canal. Carla está em Obrigatórios e recebe o convite. Diego, membro do canal, pode entrar pela postagem.',
  'Há duas escolhas. ~Adicionar canal~ publica o evento no espaço escolhido. Para enviar também convites de calendário, escreva os nomes desejados ou, se disponível, ative ~Enviar convites pessoais~ para o canal.',
  'Entrar por convite externo ^não concede acesso ao canal^. Um visitante pode acompanhar o áudio e ainda assim ficar sem a conversa reservada aos membros.',
  'Para mudar de canal depois do envio, crie outro convite. A ajuda de agendamento ainda exclui canais privados. Já a documentação desses canais prevê reuniões após a atualização. ^Confira a versão da prova^ e, no uso real, a disponibilidade na organização.',
);

add(
  'recorrente',
  'padroes',
  'Frequências prontas e repetição personalizada',
  ['sched', 'recur'],
  [6, 55, 57],
  '~Não se repete~ cria um compromisso avulso. Abra esse menu no calendário clássico para escolher uma *frequência*, ou seja, de quanto em quanto tempo o encontro volta a ocorrer. A banca pode pedir o nome que aparece no menu ou o resultado de uma configuração.',
  'Para repetir no dia 10 a cada três meses, Ana escolheu Personalizado e informou 3 meses. Depois de 10 de janeiro vêm 10 de abril e 10 de julho.',
  '~Diariamente~ inclui sábado e domingo. Na opção ~Todos os dias da semana (seg. a sex.)~, depois de sexta vem segunda, ^mesmo que seja feriado^. Para pular aquela data, altere ou cancele só a ocorrência.',
  '~Semanalmente~, ~Mensalmente~ e ~Anualmente~ repetem em unidades diferentes. Para encontros bimestrais ou trimestrais, use Personalizado e ajuste a repetição mensal a cada dois ou três meses.',
  '“De hora em hora” e “um final de semana por mês” ^não são rótulos prontos desse menu^. Quando se deseja conservar um mesmo link para os encontros, crie uma série. Eventos avulsos com títulos iguais não formam uma série.',
);

add(
  'recorrente',
  'vencimento',
  'Validade do link e duração de uma reunião',
  ['lim', 'sched', 'expiration'],
  [57],
  'Uma reunião do Teams corporativo pode durar até *30 horas*, conforme o plano. Já o link pode continuar válido por dias. A Microsoft classifica as regras de expiração dos novos links como ~versão prévia~, ou seja, ainda podem mudar.',
  'Se a série termina dia 15, mas o último encontro foi transferido para o dia 18, conte os 60 dias a partir do dia 18. O prazo para rever a gravação é outro.',
  'Na reunião avulsa agendada, conte 60 dias a partir do horário marcado, ^não da data de envio do convite^. Em ~Reunir agora~ pelo calendário ou canal, conte 60 dias desde a criação do link.',
  'Na série com término definido, use a data mais tardia entre o fim da série e a última ocorrência. Na série sem término, conte um ano desde o último acesso, ingresso ou atualização.',
  'Ingressar na reunião ou atualizá-la antes do vencimento pode estender o prazo em 60 dias. A extensão ^não se aplica a Reunir agora^. Depois de expirado, o link não permite ingressar.',
);

add(
  'papeis',
  'matriz',
  'Permissões de quem conduz a reunião',
  ['rr', 'coorg', 'mute', 'rec'],
  [25],
  'Há um *organizador* e até ~dez coorganizadores~. Inclua-os entre os participantes obrigatórios e selecione-os nas opções da reunião. A conta deve pertencer à organização do organizador. Pode ser uma conta de convidado nela, ^não basta usar a conta externa^.',
  'Leia cada linha como uma ação. Bruno pode encerrar o encontro para todos. Entre as quatro funções mostradas, só Ana pode editar o convite e enviar a atualização.',
  'O coorganizador pode admitir pessoas e alterar opções. ^Não pode remover o organizador^. Para mudar opções de reunião de canal, precisa de convite. Para gerenciar salas simultâneas, deve ser da organização do organizador.',
  'Um apresentador pode, em regra, compartilhar conteúdo, silenciar outras pessoas, remover participantes e mudar funções. Há restrições. Um anônimo promovido no aplicativo de computador, por exemplo, não ganha todos os controles de moderação.',
  'Diego pode levantar a mão e usar o chat, se disponíveis. Para compartilhar, precisa mudar de função. Mesmo promovido, só grava se também atender às regras de conta, licença e permissão.',
);

add(
  'papeis',
  'salas',
  'Separar a reunião em salas simultâneas',
  ['sala', 'lim', 'coorg'],
  [],
  'As *salas simultâneas* separam os participantes em grupos dentro do encontro. Cada sala tem áudio e chat próprios. No computador, é possível criar até ~50 salas~ em reuniões compatíveis com até ~1.000 pessoas~ no total, respeitada a licença.',
  'Bruno e Carla discutem na sala 1, sem ouvir Diego e Elisa na sala 2. Ana usa Enviar comunicado para avisar os dois grupos de que faltam dois minutos.',
  [
    'Para organizar a atividade:',
    'Abra ~Salas~, escolha a quantidade e distribua as pessoas automaticamente ou selecione os nomes de cada grupo.',
    'Abra as salas. Durante a discussão, envie um comunicado geral ou entre em uma sala para acompanhar o trabalho.',
    'Feche as salas e reúna os participantes novamente. Também é possível configurar um limite de tempo.',
  ],
  'O organizador pode contar com coorganizadores habilitados ou designar um apresentador da organização para gerenciar as salas. ^Só ser apresentador não basta^. Fechar as salas reúne o grupo de novo, sem criar equipes ou canais.',
);

add(
  'lobby',
  'tiposlobby',
  'Convite encaminhado, link copiado e sala de espera',
  ['lobby', 'rr'],
  [5, 23],
  'A opção marcada usa a *relação entre organizações*. Já ~Pessoas que foram convidadas~ considera o convite. Quem recebe o convite encaminhado na conta do Teams pode entrar direto. Colar o link em um chat ^não equivale a encaminhar o convite^.',
  'A quinta linha libera a entrada de pessoas da própria instituição, de organizações confiáveis e de convidados cadastrados. A última é mais ampla.',
  'Na segunda linha, os membros de um canal contam como convidados para a reunião daquele canal. Quem não tem conta do Teams aguarda. Para evitar novos convites encaminhados, desative ~Permitir encaminhamento~.',
  'Compare a terceira e a quarta linhas. A quarta inclui também quem tem conta de convidado. Para abranger a conta de origem de um parceiro de instituição confiável, use a quinta.',
  'Com ~Todos~, um anônimo que chega primeiro ainda pode esperar alguém autorizado iniciar a reunião. Existe um controle separado para quem liga por telefone. ^O link não garante entrada direta em toda reunião^.',
);

add(
  'chatserie',
  'fora',
  'Conta externa, convidado e anônimo no chat',
  ['mchat', 'lobby', 'ext', 'guest'],
  [2, 37],
  '“Convidado” pode ter dois sentidos. Receber o *convite da agenda* é uma ação. Usar uma *conta de convidado* significa entrar com o acesso cadastrado na organização que recebe a pessoa. Um fato não implica o outro.',
  'Os três entraram na mesma reunião única, sem canal e com chat liberado. Saíram às 11h. Só Elisa, no cenário ilustrado, pode continuar a ler a conversa.',
  'Elisa usa sua conta de outra instituição com relação de confiança e recebeu o convite diretamente. Pode ter acesso permanente. Se precisar aguardar no lobby, o acesso começa quando for admitida.',
  'Diego usa a conta de convidado da organização anfitriã. Ele e quem entra sem se identificar, ou seja, de forma anônima, têm acesso do ingresso até a saída. ^Não conservam o chat após sair^.',
  'Quem é de fora não recebe o histórico anterior. Assim, conservar o acesso após sair não dá a Elisa o que foi escrito antes de ela ter acesso. Se o organizador limitar o chat à reunião, essa restrição também vale.',
);

add(
  'chatserie',
  'capChat',
  'Capacidade do chat antes, durante e depois',
  ['mchat', 'lim'],
  [2],
  'O número de pessoas que podem ler o *chat da reunião* muda conforme o momento e a recorrência. Os valores da figura são tetos técnicos para a conversa. A licença da reunião pode impor uma lotação menor.',
  'Antes da reunião, ambas as colunas mostram 750. Durante, chegam a 1.000. Depois, só a série volta a 750, pois os 250 acessos adicionais são temporários.',
  'Na reunião avulsa, as vagas adicionais permitem acolher, por exemplo, quem entrou pelo link. O teto posterior é de 1.000. Isso ^não garante a permanência de todos^. O modo de ingresso e a conta continuam relevantes.',
  'Se o convite foi enviado a uma ~lista interna com mais de 150 pessoas~, a regra específica da Microsoft distingue os casos. Na reunião única, os integrantes adquirem acesso permanente ao entrar. Na série, só têm acesso enquanto participam. Para garantir acesso individual, convide a pessoa pelo nome.',
  '^Não some as colunas^. São momentos e formatos distintos. O teto de 250 pessoas do chat comum em grupo é outra regra.',
);

add(
  'eventos',
  'escala',
  'Inscrição, perguntas e capacidade dos eventos',
  ['packagecap', 'comparison', 'ev'],
  [31],
  'No *webinar*, o organizador pode registrar as inscrições e controlar a participação. Na *assembleia*, o público acompanha a transmissão. Se habilitado, o painel ~P e R~, ou seja, perguntas e respostas, permite enviar uma pergunta por escrito.',
  'Leia cada linha como um cenário diferente. Enviar uma pergunta num evento de 10 mil espectadores não dá a cada pessoa o direito de falar ou ligar a câmera.',
  'A Microsoft indica até 1.000 participantes no webinar. Para eventos compatíveis do Teams Enterprise, há dois cenários. Até 3.000 pessoas podem usar recursos como reações e enquetes. Até 10.000 podem assistir no modo somente exibição com perguntas e respostas.',
  'Com pacotes adicionais de capacidade, eventos elegíveis podem alcançar 100.000 pessoas. Licenças Teams Premium adquiridas antes de 1º de abril de 2026 podem conservar os recursos anteriores até vencerem.',
  'Esses valores ^não são cumulativos^ nem indicam a lotação de uma reunião comum. Se todos precisarem falar e compartilhar arquivos, verifique a modalidade, o plano e o limite de interação.',
);

add(
  'eventos',
  'lista',
  'Conferir quem realmente compareceu',
  ['attend', 'mt', 'lobby'],
  [],
  'O convite indica quem foi chamado. O *relatório de presença*, quando habilitado, registra quem entrou, quando saiu e quanto tempo permaneceu. A mesma pessoa pode entrar duas vezes. Para somar o tempo, conte apenas os períodos conectados.',
  'Bruno ficou 17 minutos e depois mais 33, totalizando 50. Os 3 minutos de atraso e os 7 fora da sala não entram. Carla só aguardou no lobby e não consta do relatório.',
  'No computador, abra o chat da reunião encerrada e a guia ~Presença~. O relatório costuma aparecer em cerca de cinco minutos. Cada ocorrência de uma série gera o seu.',
  'Organizadores e coorganizadores autorizados podem consultar e baixar os dados. Para o coorganizador, o evento deve ter sido agendado no Teams, ^não no Outlook^. Ele também não acessa relatórios de reuniões de canal.',
  '^Não há relatório para a reunião instantânea de canal^. Estar conectado não prova que alguém falou ou prestou atenção. Já o indicador de presença do perfil mostra a disponibilidade atual.',
);

add(
  'gravar',
  'politica',
  'Quem pode gravar e o que fica fora do vídeo',
  ['rec', 'rr', 'tran', 'consent'],
  [56],
  'Bruno é apresentador da mesma organização de Ana. Para gravar, ele e a organizadora precisam de licença compatível e gravação autorizada. Se as opções permitirem, Bruno pode iniciar mesmo com Ana ausente. ^Ser apresentador, por si só, não basta^.',
  'Carla vê o slide, as notas e o quadro. Compare com o vídeo à direita. A gravação mostra o slide e até quatro câmeras, sem as notas nem o quadro.',
  'O aviso é automático. Se a instituição exigir *consentimento explícito*, ao tentar falar, abrir a câmera ou compartilhar a tela, Carla precisa aceitar. Se recusar, fica em modo de exibição. Ninguém inicia outra gravação comum em paralelo.',
  'Ainda que Carla veja nove colegas na galeria, a gravação captura até quatro câmeras por vez. Com ~Somente áudio~, o arquivo registra o som, sem imagens.',
  'Guarde à parte o quadro branco, as anotações e as notas compartilhadas. A gravação comum ^não inclui vídeos ou animações incorporados ao PowerPoint Live^. Transcrever as falas também não recupera os desenhos.',
);

add(
  'fim',
  'segmentos',
  'O limite de cada arquivo de gravação',
  ['lim', 'rec', 'rst'],
  [27, 56],
  'Cada trecho de uma gravação comum tem dois limites. O de tempo é *4 horas*. O de tamanho é *1,5 GB*, ou seja, um gigabyte e meio de dados. Vale o primeiro atingido. A reunião pode continuar depois disso.',
  'Das 9h às 11h, o primeiro arquivo atingiu o limite de tamanho. Das 11h ao meio-dia, a conversa ficou no segundo. Uma única reunião gerou dois arquivos.',
  'Ao atingir 1,5 GB às 11h, o Teams conclui o primeiro trecho e reinicia a gravação automaticamente. Ninguém precisa sair, entrar outra vez ou receber um novo link.',
  'Mude só o tamanho do arquivo. Se o encontro continuasse e o vídeo ainda tivesse menos de 1,5 GB às 13h, o primeiro trecho terminaria às 13h, quatro horas após o início.',
  'Quando todos saem ao meio-dia, o trecho em andamento termina ali. O arquivo ^não precisa atingir um dos limites^ para ser concluído.',
);

add(
  'destino',
  'recuperar',
  'Localizar um vídeo quando o envio falha',
  ['rst', 'lim', 'rec'],
  [56],
  'Quando o vídeo fica pronto, procure *Gravações* ou ~Recordings~ no OneDrive do organizador de uma reunião sem canal. Na reunião de canal, procure a biblioteca do SharePoint correspondente. O reprodutor apenas abre o vídeo.',
  'Ana não tem OneDrive neste exemplo. Se o primeiro coorganizador tiver, o vídeo vai para lá. O serviço só chega a Bruno, que gravou, se nenhum coorganizador tiver OneDrive.',
  'A ordem dos coorganizadores é a das opções da reunião. Separe a falta de conta da falta de espaço. Se a conta de destino estiver cheia, o envio pode falhar em vez de procurar a próxima.',
  'Se o envio falhar por falta de conta ou de espaço, o organizador deve baixar a cópia temporária em até ~21 dias~. ^Depois ela é excluída^. Não há nova tentativa automática. Após resolver o problema, ele pode enviá-la manualmente.',
  'Os 21 dias ^não são o prazo do vídeo salvo normalmente^. Em provas antigas, observe a referência ao Stream clássico. Hoje, identifique onde está o arquivo mesmo que ele abra em outro aplicativo.',
);

add(
  'validade',
  'pessoal',
  'Expiração no trabalho e em conta pessoal',
  ['frec', 'expiration', 'subs', 'rec'],
  [9, 56],
  'Em conta de trabalho com expiração automática ativa, o padrão para gravações e transcrições de reunião é de *120 dias*. A organização pode ajustar esse prazo. Na licença educacional A1, o prazo padrão pode ser de ^no máximo 30 dias^.',
  'O número 30 aparece duas vezes por motivos diferentes. Em A1, limita o padrão que a instituição pode configurar. Na conta pessoal elegível, é o prazo do vídeo salvo.',
  'Um arquivo corporativo expirado pode ir para a lixeira do OneDrive ou do SharePoint. O prazo de recuperação segue a política aplicável e é contado separadamente. Abrir o vídeo antes do vencimento não prolonga sua validade.',
  'No Teams pessoal, a Microsoft oferece gravação aos assinantes Microsoft 365 Personal, Family ou Premium. Nessa modalidade, qualquer participante com assinatura elegível pode iniciar e parar. ^Só quem iniciou pode excluir^ a gravação.',
  'Na reunião pessoal, o arquivo fica disponível por 30 dias após o salvamento. Para conservá-lo, baixe-o antes, se tiver autorização. ^Não aplique esse prazo automaticamente às reuniões do tribunal^.',
);
