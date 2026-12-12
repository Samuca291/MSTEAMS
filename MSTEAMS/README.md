# Microsoft Teams para Escrevente do TJSP

Guia em português do Brasil para o edital nº 02/2026, [concurso TJSP2607](https://www.vunesp.com.br/TJSP2607). A revisão de 12/12/2026 usa como referência o Teams de trabalho no Windows. As aulas sinalizam quando tratam da Web, do plano pessoal ou de uma interface mostrada em prova anterior.

## Estudar

Abra o HTML gerado no navegador. A leitura, as figuras, a pesquisa, os exercícios e o botão **Baixar DOCX** funcionam sem conexão. A consulta aos endereços das fontes exige internet. O navegador salva o progresso, as marcações e as respostas localmente quando permite armazenamento.

- Use **Ctrl + K** para pesquisar sem precisar digitar acentos. A busca inclui os termos das aulas e as referências de prova.
- Clique na figura para ampliar. Nas aulas com imagens oficiais, alterne entre o exemplo didático e a tela da Microsoft.
- Nas 17 comparações interativas, mude o cenário e observe quem tem acesso, qual arquivo pode ser editado ou o que continua na reunião.
- Em **Fontes**, cada item pesquisado leva às aulas relacionadas. A amostra de 57 itens de 2021 a 2026 orienta as explicações. Os 10 exercícios adaptados mantêm a ordem e as letras do projeto inicial. Os cadernos podem permutar as alternativas.
- O Word reúne o sumário navegável, as 107 aulas ilustradas, os exercícios comentados e a galeria de 67 imagens da Microsoft. No rodapé, os links abrem o sumário, o roteiro do edital e o mapa das provas. As comparações ficam impressas por inteiro.

## Cobertura do edital e da VUNESP

Os links **Compare** levam de uma explicação a outra, por exemplo, de um canal privado para um compartilhado ou do chat de reunião única para o de uma série. A primeira aula e a aba **Fontes** oferecem atalhos por assunto. A busca das provas aceita parte do nome do órgão, ano, código ou tema. A seção 12 do Word organiza os mesmos itens com links para as aulas. Os enunciados pesquisados servem para identificar a operação cobrada e suas possíveis confusões. As dez adaptações mantêm a ordem e os gabaritos. Os enunciados e comentários foram revistos para identificar as condições de cada caso e explicar as demais alternativas.

O levantamento inclui itens públicos em cadernos e nas bases Gran, Qconcursos e Magna. Itens repetidos em diferentes cargos foram contados uma vez. Inclui duas referências de comparação de ferramentas de comunicação. A cobertura não pressupõe acesso a bancos fechados ou a todas as questões da VUNESP. A edição mantém diferenças de versão e registra condições de conta, plataforma, licença e política de uso.

## Executar e verificar

Use Node.js 22.12 ou mais recente e npm. Na raiz do projeto, instale as dependências e execute o servidor local.

```sh
npm ci
npm run dev
```

Para conferir o conteúdo, validar o TypeScript e gerar a versão portátil, execute os comandos abaixo.

```sh
npm test
npm run build
```

O resultado é `dist/index.html`. A página incorpora as imagens e a fonte alternativa. No teste manual, abra esse arquivo sem conexão, troque de aula, confira a busca e a ampliação, responda a um exercício e use **Baixar DOCX**. Verifique o sumário, as quebras de página e os links de retorno do Word após editar os textos.

## Atualizar o guia

A revisão é editorial. Ao conferir uma mudança do Teams, compare a imagem da questão com a documentação recente, identifique a plataforma e registre as condições de licença ou de configuração. Preserve a referência histórica da questão. Só depois atualize a data da revisão.

- `src/data/sources.ts` reúne os endereços das fontes e os identificadores de prova com a habilidade cobrada em cada item. `src/data/msTeamsPart1.ts`, `msTeamsPart2.ts` e `msTeamsPart3.ts` contêm as aulas, seus exemplos e os vínculos com as fontes.
- `src/data/deepen.ts` intercala as aulas complementares sem mudar o endereço das aulas existentes. `src/data/program.ts` relaciona assuntos a aulas.
- `src/data/review.ts` e `src/data/depthCases.ts` alimentam os controles de comparação e os respectivos quadros. `src/data/questions.ts` contém o treino. `src/data/msTeamsDocument.ts` define a ordem e a data.
- Nos textos das aulas, use `*termo*` para o essencial, `~termo~` para apoio e atalhos e `^termo^` para negativas ou exceções. Uma lista contém a frase de abertura terminada em dois-pontos e os passos, um por elemento.
- `src/utils/visualsPart*.ts` e `src/figures` compõem as reconstruções vetoriais e os esquemas. A chave de cada figura acompanha o identificador da aula. `src/data/gallery.json` vincula cada captura em `src/assets/microsoft` à página da Microsoft e à aula.
- `src/utils/docxExporter.ts` cria o documento A4 com texto editável em Calibri 16 pt, links, marcadores, numeração e figuras incorporadas. As ilustrações são convertidas para PNG com o dobro da resolução no navegador.

## Créditos

As capturas originais pertencem à Microsoft e são apresentadas com fonte e legenda para estudo. Os demais exemplos usam nomes e situações fictícios. O guia é independente. Os ícones Fluent System Icons usam a licença MIT. A fonte alternativa Carlito usa a SIL Open Font License. As duas licenças estão em `licenses`.
