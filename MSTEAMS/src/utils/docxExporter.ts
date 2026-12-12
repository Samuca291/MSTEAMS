import { compareWith, program } from '../data/program';
import {
  AlignmentType,
  Bookmark,
  Document,
  ExternalHyperlink,
  Footer,
  HeadingLevel,
  ImageRun,
  InternalHyperlink,
  LevelFormat,
  Packer,
  PageNumber,
  Paragraph,
  TextRun,
  UnderlineType,
  type IParagraphOptions,
  type ParagraphChild,
} from 'docx';
import { gallery, illustrated, originals, raster, type Illustration } from './svgVisuals';
import { chapters, lessons, pad, filename, reviewDate, title } from '../data/msTeamsDocument';
import { exams, sources, skillsByExam } from '../data/sources';
import { questions } from '../data/questions';
import { runs, type Lesson } from '../types/studyMaterial';

const base = { font: 'Calibri', size: 32, color: 'auto', language: { value: 'pt-BR' } };
const colors = { green: '007137', red: 'B21729', blue: '154AA2', normal: 'auto' };
const normal = (text: string) => new TextRun({ ...base, text });
const rich = (s: string) =>
  runs(s).map(
    ({ text, tone }) => new TextRun({ ...base, text, bold: tone !== 'normal', color: colors[tone] }),
  );
const linkRun = (text: string) => new TextRun({ ...base, text, underline: { type: UnderlineType.SINGLE } });
const outside = (label: string, url: string) =>
  new ExternalHyperlink({ link: url, children: [linkRun(label)] });
const inside = (label: string, anchor: string) =>
  new InternalHyperlink({ anchor, children: [linkRun(label)] });
const para = (children: ParagraphChild[], after = 115, extra: IParagraphOptions = {}) =>
  new Paragraph({ children, spacing: { line: 248, after }, widowControl: true, ...extra });
const body = (s: string, after = 115) => para(rich(s), after);
const middle = AlignmentType.CENTER;
function heading(label: string, sub = false, anchor?: string, pageBreakBefore = false, level = false) {
  const run = new TextRun({
    ...base,
    color: '171923',
    text: label.toUpperCase(),
    bold: true,
    shading: { fill: sub ? 'FFB3D7' : '63E7E3' },
  });
  return new Paragraph({
    heading: level ? (sub ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_1) : undefined,
    spacing: { before: 0, after: 130, line: 252 },
    alignment: sub ? AlignmentType.LEFT : middle,
    keepNext: true,
    pageBreakBefore,
    children: anchor ? [new Bookmark({ id: anchor, children: [run] })] : [run],
  });
}

const separated = (nodes: ParagraphChild[]) =>
  nodes.flatMap((node, i) => (i ? [normal('   /   '), node] : [node]));
const origin = (q: number) => outside(exams[q].label, exams[q].url);
function references(l: Lesson) {
  const related = compareWith(l.id).map(({ id, label }) => inside(label, id));
  const sourcesList: ParagraphChild[] = l.refs.map((k) => outside(sources[k].label, sources[k].url));
  const galleryIndex = gallery.findIndex((a) => a.figures.some((f) => f.lesson === l.id));
  if (galleryIndex >= 0) sourcesList.push(inside('Capturas', 'album' + galleryIndex));
  return [
    ...(related.length ? [para([normal('Compare   '), ...separated(related)], 55)] : []),
    para([normal('Consulta   '), ...separated(sourcesList)], 55),
    ...(l.exams.length ? [para([normal('VUNESP   '), ...separated(l.exams.map(origin))], 35)] : []),
  ];
}
export async function createDocument(progress: (n: number) => void = () => {}) {
  const blocks: Paragraph[] = [];
  const cache = new Map<string, Awaited<ReturnType<typeof raster>>>();
  async function picture(f: Illustration, maxHeight = 280, maxWidth = 660, keepNext = true) {
    let data = cache.get(f.url);
    if (!data) {
      data = await raster(f);
      cache.set(f.url, data);
      progress(Math.round((cache.size / (lessons.length + originals.length)) * 92));
    }
    const scale = Math.min(maxWidth / f.width, maxHeight / f.height, f.source ? 1.28 : 1);
    const image = new ImageRun({
      ...data,
      transformation: { width: Math.round(f.width * scale), height: Math.round(f.height * scale) },
      altText: { title: f.caption, description: f.caption, name: 'Exemplo visual' },
    });
    return new Paragraph({
      children: [image],
      alignment: middle,
      keepNext,
      spacing: { before: 50, after: 100, line: 240 },
    });
  }
  blocks.push(
    heading(title, false, 'inicio', false, true),
    para([normal('TJSP    /    VUNESP    /    Edital nº 02/2026    /    ' + reviewDate)], 160, {
      alignment: middle,
    }),
    body(
      'Use o sumário ou o painel de navegação do Word. A referência é o Teams de trabalho no Windows. Em cada caso, confira a conta, a ação e quem tem acesso. Os nomes fictícios se repetem em situações diferentes.',
    ),
    heading('Sumário de Informática', true),
    para([inside('Roteiro por assunto do edital', 'programa')], 70),
  );
  chapters.forEach((c, i) => blocks.push(para([inside(pad(i + 1) + '   ' + c.title, c.lessons[0].id)], 70)));
  blocks.push(
    para([inside('10   Questões comentadas', 'exercicio1')], 70),
    para([inside('11   Capturas da Microsoft', 'album0')], 70),
    para([inside('12   O que a VUNESP cobrou', 'provas0')], 125),
    heading('Como usar este guia', true),
    body(
      'Leia os termos em *verde* como conceitos centrais, os de apoio e atalhos em ~azul~ e as ^exceções em vermelho^.',
    ),
    body(
      `As ${lessons.length} cenas das aulas são reconstruções e esquemas didáticos. As ${originals.length} imagens da galeria vêm da documentação da Microsoft. Os nomes e menus podem variar conforme versão, idioma e licença.`,
    ),
    body(
      `A análise de ${Object.keys(exams).length} itens de diferentes cargos, de 2021 a 2026, orientou as explicações. Os ${questions.length} exercícios são adaptações. As letras valem para esta edição. A amostra não mede a frequência de cobrança.`,
    ),
    para([
      outside('Página oficial do concurso', sources.vu.url),
      normal('   /   '),
      outside('Programa do TJSP', sources.fullEd.url),
    ]),
  );
  blocks.push(
    heading('Do edital às aulas', false, 'programa', true, true),
    body(
      'O número ao lado de cada assunto é o da aula. Clique no nome para abrir a explicação e o exemplo visual.',
    ),
  );
  for (const topic of program) {
    const entries = topic.links.map((link) => inside(link.label.replace(/ /g, '\u00a0'), link.id));
    const half = Math.ceil(entries.length / 2);
    blocks.push(
      heading(topic.title, true),
      para(separated(entries.slice(0, half)), 45, { keepNext: true }),
      para(separated(entries.slice(half)), 215),
    );
  }
  blocks.push(
    para([
      outside('Consultar o programa de Informática', sources.fullEd.url),
      normal('   /   '),
      inside('Mapa das provas', 'provas0'),
    ]),
  );
  const numberings: string[] = [];
  for (const [i, l] of lessons.entries()) {
    const header = pad(l.group + 1) + '   ' + chapters[l.group].title;
    blocks.push(
      heading(header, false, l.id, true, l.index === 0),
      heading(pad(i + 1) + '. ' + l.title, true, undefined, false, true),
      body(l.lead),
      await picture(illustrated(l)[0], 276),
      para([normal(l.caption)], 145),
    );
    for (const b of l.body) {
      if (typeof b === 'string') {
        blocks.push(body(b));
        continue;
      }
      const reference = 'passos' + l.id;
      numberings.push(reference);
      blocks.push(para(rich(b[0]), 65, { keepNext: true }));
      b.slice(1).forEach((item, j) =>
        blocks.push(para(rich(item), j === b.length - 2 ? 110 : 50, { numbering: { reference, level: 0 } })),
      );
    }
    blocks.push(...references(l));
  }
  for (const q of questions) {
    const lesson = lessons.find((l) => l.id === q.lesson)!;
    blocks.push(
      heading('10   Questões comentadas', false, 'exercicio' + q.id, true, q.id === 1),
      heading('Questão ' + pad(q.id) + '   /   Adaptação', true, undefined, false, true),
      para([normal('VUNESP   '), origin(q.id)], 155),
      body(q.prompt, 150),
    );
    q.options.forEach((option, i) =>
      blocks.push(para([...rich('~' + String.fromCharCode(65 + i) + ')~ '), normal(option)], 75)),
    );
    blocks.push(
      heading('Comentário da alternativa ' + q.answer, true),
      body(q.explanation),
      await picture(illustrated(lesson)[0], 242),
      para([inside('Rever a aula   /   ' + lesson.title, lesson.id)], 30),
    );
  }
  for (const [i, a] of gallery.entries()) {
    blocks.push(
      heading('11   Capturas da Microsoft', false, 'album' + i, true, !i),
      heading(pad(i + 1) + '. ' + a.title, true, undefined, false, true),
    );
    for (const f of a.figures) {
      const l = lessons.find((x) => x.id === f.lesson)!;
      const ref = f.name.replace(/[0-9]+[.].*$/, '') as keyof typeof sources;
      const maxHeight = a.figures.length === 2 ? 292 : f.name === 'mt55.png' ? 356 : 205;
      blocks.push(
        await picture(f, maxHeight),
        para([normal(f.caption)], 70, { keepNext: true }),
        para(
          [
            inside('Voltar à aula', l.id),
            normal('   /   '),
            outside('Imagem da Microsoft', f.source),
            normal('   /   '),
            outside('Ajuda', sources[ref].url),
          ],
          185,
        ),
      );
    }
  }
  const itemIds = Object.keys(exams).map(Number);
  // Keep related citations and backlinks on the same page, with balanced groups.
  const pageCount = Math.ceil(itemIds.length / 6);
  for (let i = 0; i < pageCount; i++) {
    const start = Math.floor((i * itemIds.length) / pageCount);
    const chunk = itemIds.slice(start, Math.floor(((i + 1) * itemIds.length) / pageCount));
    blocks.push(heading('12   O que a VUNESP cobrou', false, 'provas' + i, true, !i));
    blocks.push(heading('Mapa das provas   /   ' + (i + 1) + ' de ' + pageCount, true));
    if (i === 0)
      blocks.push(
        body(
          'Clique na referência para abrir a prova ou o registro do item. Os números das aulas levam às explicações. Itens repetidos contam uma vez. O levantamento se limita às fontes públicas localizadas.',
        ),
      );
    for (const number of chunk) {
      const links = lessons.flatMap((l, index) =>
        l.exams.includes(number) ? [inside('Aula ' + pad(index + 1), l.id)] : [],
      );
      blocks.push(
        para([origin(number)], 38, { keepNext: true }),
        para([normal(skillsByExam[number])], 40, { keepNext: true }),
        para(separated(links), 196),
      );
    }
  }
  const doc = new Document({
    title,
    creator: 'Guia de Informática para Escrevente',
    description: 'Teams, TJSP e VUNESP. Revisão de ' + reviewDate,
    styles: {
      default: {
        document: { run: base, paragraph: { spacing: { after: 115, line: 248 } } },
        heading1: { run: base, paragraph: { spacing: { before: 0, after: 130 } } },
        heading2: { run: base, paragraph: { spacing: { before: 0, after: 130 } } },
      },
    },
    numbering: {
      config: numberings.map((reference) => ({
        reference,
        levels: [
          {
            level: 0,
            format: LevelFormat.DECIMAL,
            text: '%1.',
            alignment: AlignmentType.LEFT,
            start: 1,
            style: { paragraph: { indent: { left: 480, hanging: 440 } }, run: base },
          },
        ],
      })),
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { left: 900, right: 900, top: 830, bottom: 950, footer: 360, header: 300 },
          },
        },
        footers: {
          default: new Footer({
            children: [
              para(
                [
                  inside('Sumário', 'inicio'),
                  normal('     '),
                  inside('Edital e aulas', 'programa'),
                  normal('     '),
                  inside('Provas', 'provas0'),
                  normal('      '),
                  new TextRun({ ...base, children: [PageNumber.CURRENT] }),
                ],
                0,
                { alignment: middle },
              ),
            ],
          }),
        },
        children: blocks,
      },
    ],
  });
  progress(96);
  return Packer.toBlob(doc);
}
export async function download(progress: (n: number) => void) {
  const blob = await createDocument(progress);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  progress(100);
}
