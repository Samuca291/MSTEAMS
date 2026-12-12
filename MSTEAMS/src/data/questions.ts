import type { Question } from '../types/studyMaterial';

// The ten items from the initial project, in the same order and with the same answer keys.
// Text and distractors are adapted. The board can permute alternatives across test booklets.
export const questions: Question[] = [
  {
    id: 1,
    lesson: 'mencao',
    prompt: 'No chat do Teams, como começar a escrever uma menção para selecionar Bruno e avisá-lo?',
    options: ['@bruno', '!bruno', '&bruno', '#bruno', '#bruno#'],
    answer: 'A',
    explanation:
      'Digite a *arroba*, comece a escrever o nome, selecione a pessoa na lista e envie. Se houver dois colegas com o mesmo nome, confira a conta escolhida. Só digitar o nome como texto comum não garante o aviso. A exclamação, o símbolo & e as duas formas com # não criam uma menção pessoal. Na figura, Diego leu a mensagem mesmo sem ter sido mencionado.',
  },
  {
    id: 2,
    lesson: 'chatunico',
    prompt:
      'João convidou Paula e Ricardo individualmente para uma reunião única sem canal. Paula entrou e Ricardo faltou. João chamou Pedro às 10h10 e enviou a pauta no chat às 10h15. Todos são da mesma organização. Com o chat liberado antes, durante e depois, quem mantém acesso à pauta após o fim?',
    options: [
      'João, Paula e Pedro.',
      'João e Paula.',
      'João, Paula, Pedro e Ricardo.',
      'Apenas João.',
      'Toda a organização.',
    ],
    answer: 'C',
    explanation:
      'O *convite original* inclui Ricardo, mesmo ausente. O acesso de Pedro começou às 10h10, antes da pauta. A opção A exclui Ricardo e a B deixa Pedro de fora também. A alternativa D ignora os demais convidados e a E inclui quem nem foi chamado. A alternativa C inclui exatamente as quatro pessoas. Se fosse só uma ocorrência de uma série, o acesso de Pedro poderia terminar com ela.',
  },
  {
    id: 3,
    lesson: 'temas',
    prompt:
      'Na seção de aparência e acessibilidade considerada pela VUNESP em 2024, qual afirmação correspondia à tela da prova?',
    options: [
      'Suave era uma opção de tema.',
      'Privacidade era uma opção de aparência.',
      'Suave e Alto contraste eram densidades.',
      'Duração era opção de aparência.',
      'O tema podia acompanhar o sistema operacional.',
    ],
    answer: 'E',
    explanation:
      'Escolher ~Seguir o sistema operacional~ faz o Teams acompanhar o tema do Windows. Suave não era um tema daquela tela. Alto contraste altera a aparência, enquanto a *densidade* muda o espaço entre mensagens, como nos modos confortável e compacto. Privacidade tem área própria. Duração define por quanto tempo manter um status, como Ocupado.',
  },
  {
    id: 4,
    lesson: 'privado',
    prompt:
      'Na comparação de setembro de 2024, que regra de inclusão de pessoas caracteriza o canal privado?',
    options: [
      'Limitar o acesso a pessoas selecionadas que já integram a equipe.',
      'Compartilhar o canal diretamente com outra equipe.',
      'Incluir externos por conexão direta entre organizações.',
      'Oferecer, como regra, todos os bots e conectores.',
      'Permitir agendamento em qualquer ambiente.',
    ],
    answer: 'A',
    explanation:
      'No *canal privado*, é preciso pertencer à equipe e ser incluído no canal. Ser da equipe, sozinho, não basta. B e C descrevem o compartilhado, que pode admitir pessoas sem associação à equipe. D generaliza a disponibilidade de aplicativos e conectores. E ignora a versão. O suporte atual a reuniões não muda a regra de inclusão.',
  },
  {
    id: 5,
    lesson: 'tiposlobby',
    prompt:
      'Ana quer permitir que parceiros de uma instituição confiável entrem diretamente, sem liberar a entrada de toda pessoa que receber o link. Qual alternativa descreve uma regra de acesso que atende a esse objetivo?',
    options: [
      'Todos sempre esperam, exceto o organizador.',
      'Externos sempre aguardam e internos sempre entram.',
      'Só o organizador e o coorganizador podem admitir, sem exceção.',
      'Apenas apresentadores passam diretamente.',
      'Pessoas da organização, de organizações confiáveis e convidados podem ser liberados para entrar direto.',
    ],
    answer: 'E',
    explanation:
      'A quinta linha da figura inclui os parceiros de instituições confiáveis. As opções A e B fariam esses parceiros esperar. A opção D exigiria que fossem apresentadores. A alternativa C trata de outra decisão. *Ignorar o lobby* é entrar sem esperar. ~Admitir~ é deixar quem espera entrar. Um apresentador já admitido também pode ter esse poder.',
  },
  {
    id: 6,
    lesson: 'padroes',
    prompt:
      'No menu de repetição considerado na prova de 2023, qual par reunia apenas frequências prontas, sem recorrer à repetição personalizada?',
    options: [
      'A cada hora e anualmente.',
      'Diariamente e semanalmente.',
      'Trimestralmente e semanalmente.',
      'Bimestralmente e em dias úteis.',
      'Um fim de semana por mês e diariamente.',
    ],
    answer: 'B',
    explanation:
      '*Diariamente* e *semanalmente* aparecem no menu. A opção A inclui uma repetição por hora e a opção E, um fim de semana por mês. Esses nomes não aparecem na lista. Em C e D, os intervalos trimestral e bimestral exigem personalização. À direita, o intervalo de 3 meses gera a repetição trimestral. Para a bimestral, informe 2. A prova pediu as opções prontas à esquerda.',
  },
  {
    id: 7,
    lesson: 'barra',
    prompt:
      'Um apresentador quer mostrar um documento aberto no computador durante uma reunião. Qual controle da barra permite escolher o que transmitir?',
    options: ['Pessoas.', 'Exibição.', 'Chat.', 'Compartilhar.', 'Reagir.'],
    answer: 'D',
    explanation:
      'O botão *Compartilhar*, com seta para cima, abre as opções de conteúdo. Para mostrar só o documento, escolha a janela correspondente. Pessoas abre a lista de presentes. Exibição muda a organização da tela. Chat abre a conversa e Reagir envia uma reação. Mostrar a janela ^não concede permissão de edição^ do arquivo.',
  },
  {
    id: 8,
    lesson: 'guias',
    prompt:
      'Na interface de 2023, quais duas guias do canal Geral davam acesso, respectivamente, às publicações da equipe e aos documentos do canal?',
    options: [
      'Word e Excel.',
      'Postagens e Arquivos.',
      'Postagens e Membros.',
      'Arquivos e Membros.',
      'Wiki e Arquivos.',
    ],
    answer: 'B',
    explanation:
      '*Postagens* reunia as publicações e *Arquivos* abria os documentos. Word e Excel são aplicativos. Membros pertence ao gerenciamento da equipe. Wiki era um espaço para páginas de conteúdo e não substituía Postagens. Em telas atuais, procure também ~Conversas~ e ~Compartilhado~. A ordem das letras pode variar entre cadernos.',
  },
  {
    id: 9,
    lesson: 'planos',
    prompt:
      'Na comparação entre planos do Teams, qual afirmação descreve corretamente a oferta gratuita para uso pessoal?',
    options: [
      'O chat aceita no máximo 50 mensagens.',
      'Uma reunião paga nunca supera seis horas.',
      'No gratuito, reuniões em grupo duram até duas horas.',
      'Todos os planos pagos têm limite de 500 pessoas.',
      'A reunião gratuita comporta até 100 participantes.',
    ],
    answer: 'E',
    explanation:
      'Na reunião em grupo do Teams Gratuito, separe *100 participantes* de *60 minutos*. O primeiro limite é de pessoas. O segundo é de tempo, o que afasta as duas horas de C. O chat não para em 50 mensagens. Há planos pagos com reuniões de até 30 horas e capacidades diferentes, como 300 e 1.000 pessoas. Isso elimina B e D. Hoje, Teams Premium é uma licença adicional.',
  },
  {
    id: 10,
    lesson: 'criar',
    prompt:
      'Identifique, na ordem, o espaço de trabalho que reúne pessoas e ferramentas, suas subdivisões padrão, privadas ou compartilhadas e os grupos de trabalho que podem ser públicos dentro da organização.',
    options: [
      'Canais, canais e equipes.',
      'Equipes, canais e equipes.',
      'Equipes, grupos e canais.',
      'Canais, equipes e chats.',
      'Chats, equipes e canais.',
    ],
    answer: 'B',
    explanation:
      'Na figura, Cartório Central é a *equipe*. Avisos é o primeiro *canal* dessa equipe. Pautas e Minutas podem ser outros canais. Por isso, a primeira posição pede equipe e a segunda pede canal, o que deixa apenas B. A terceira confirma o resultado. A equipe pode ser pública ou privada. Pública, nesse caso, ^não significa aberta a qualquer internauta^.',
  },
];
