import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
});
after(() => vite.close());
const read = (s) => vite.ssrLoadModule('/src/' + s + '.ts');
const { lessons, chapters } = await read('data/msTeamsDocument');
const { questions } = await read('data/questions');
const { sources, exams, skillsByExam } = await read('data/sources');
const { illustrated, originals } = await read('utils/svgVisuals');
const { plain } = await read('types/studyMaterial');
const ids = lessons.map((l) => l.id);

test('Uma cena de estudo própria por aula e referências válidas', () => {
  assert.equal(new Set(ids).size, ids.length);
  const scenes = new Set();
  for (const l of lessons) {
    assert.ok(l.refs.length > 0);
    l.refs.forEach((id) => assert.match(sources[id].url, /^https:\/\//));
    l.exams.forEach((id) => assert.match(exams[id].url, /^https:\/\//));
    const svg = decodeURIComponent(illustrated(l)[0].url);
    assert.match(svg, /<svg .*viewBox="0 0 1000 430"/);
    assert.doesNotMatch(svg, /NaN|undefined|<script/);
    scenes.add(svg);
    l.body.filter(Array.isArray).forEach((b) => assert.ok(b[0].endsWith(':')));
    for (const s of [l.title, l.lead, l.caption, ...l.body.flat()])
      assert.doesNotMatch(plain(s), /[~*^\u2014]/);
  }
  assert.equal(scenes.size, ids.length);
  assert.deepEqual(new Set(lessons.flatMap((l) => l.exams)), new Set(Object.keys(exams).map(Number)));
  assert.equal(chapters.length, 9);
});
test('Os dez itens originais continuam na ordem de treino', () => {
  assert.deepEqual(
    questions.map((q) => q.id),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  );
  assert.equal(questions.map((q) => q.answer).join(''), 'ACEAEBDBEB');
  for (const q of questions) {
    assert.equal(q.options.length, 5);
    assert.ok(ids.includes(q.lesson));
    assert.ok(exams[q.id] && q.explanation.length > 70);
  }
});
test('As capturas têm arquivos locais, página de ajuda e atribuição', async () => {
  assert.equal(new Set(originals.map((f) => f.name)).size, originals.length);
  for (const f of originals) {
    assert.ok(ids.includes(f.lesson));
    const key = f.name.replace(/[0-9]+[.].*$/, '');
    assert.ok(sources[key]);
    assert.match(f.source, /^https:\/\/support\.microsoft\.com\//);
    assert.ok(f.width > 0 && f.height > 0 && f.caption.length > 0);
    const bytes = await readFile(new URL('../src/assets/microsoft/' + f.name, import.meta.url));
    assert.ok(bytes.byteLength > 500);
  }
});

test('Todas as aulas têm endereço próprio, distinto das abas de navegação e das questões', () => {
  const routes = ['aulas', 'questoes', 'capturas', 'fontes', ...questions.map((q) => 'q' + q.id), ...ids];
  assert.equal(new Set(routes).size, routes.length);
  assert.equal(ids.length, 107);
  assert.equal(originals.length, 67);
  assert.equal(Object.keys(exams).length, 57);
});

test('As referências explicam a cobrança e os acréscimos preservam o curso anterior', async () => {
  assert.deepEqual(Object.keys(skillsByExam), Object.keys(exams));
  for (const s of Object.values(skillsByExam)) assert.ok(s.length > 30);
  const { additions } = await read('data/deepen');
  const extra = Object.values(additions).flat();
  assert.equal(extra.length, 57);
  const previous = lessons.filter((l) => !extra.some((e) => e.id === l.id));
  assert.equal(previous.length, 50);
  for (const [target, added] of Object.entries(additions)) {
    assert.ok(previous.some((l) => l.id === target));
    const n = ids.indexOf(target);
    assert.deepEqual(
      ids.slice(n + 1, n + 1 + added.length),
      added.map((l) => l.id),
    );
  }
  const { depthCases } = await read('data/depthCases');
  for (const [id, c] of Object.entries(depthCases)) {
    assert.ok(ids.includes(id));
    assert.equal(c.columns.length, c.widths.length);
    c.rows.forEach((row) => assert.equal(row.length, c.columns.length));
  }
});

test('Os assuntos do programa levam às aulas e aos cinco aplicativos do edital', async () => {
  const { program } = await read('data/program');
  assert.equal(program.length, 6);
  const links = program.flatMap((t) => t.links);
  for (const { id, label } of links) {
    assert.ok(ids.includes(id));
    assert.equal(Number(label.split(' ')[0]), ids.indexOf(id) + 1);
  }
  for (const id of [
    'word',
    'excel',
    'powerpoint',
    'biblioteca',
    'onenote',
    'grupo',
    'gravar',
    'agenda',
    'ligar',
  ])
    assert.ok(links.some((l) => l.id === id));
});

test('Os atalhos de comparação apontam para outras aulas e têm volta', async () => {
  const { compareWith } = await read('data/program');
  for (const id of ids) {
    for (const link of compareWith(id)) {
      assert.notEqual(link.id, id);
      assert.ok(ids.includes(link.id));
      assert.equal(Number(link.label.split(' ')[0]), ids.indexOf(link.id) + 1);
      assert.ok(compareWith(link.id).some((entry) => entry.id === id));
    }
  }
  for (const [from, to] of [
    ['privado', 'compartilhado'],
    ['chatunico', 'chatserie'],
    ['vencimento', 'validade'],
  ])
    assert.ok(compareWith(from).some(({ id }) => id === to));
});

test('As figuras respeitam a lista de membros, a sala de espera e o menu do chat', () => {
  const labels = (id) => {
    const svg = decodeURIComponent(illustrated(lessons.find((l) => l.id === id))[0].url);
    return Array.from(svg.matchAll(/<text [^>]*>([^<]+)<\/text>/g), (m) => m[1]);
  };
  for (const id of ['funcoes', 'padrao']) {
    assert.ok(labels(id).includes('Bruno Silva'));
    assert.equal(labels(id).filter((s) => s === 'Proprietário').length, 2);
  }
  assert.ok(!labels('privado').includes('Bruno Silva'));
  assert.ok(labels('privado').includes('Elisa Martins'));
  const lobby = labels('ingresso');
  assert.equal(lobby.filter((s) => s === 'Bruno Silva').length, 1);
  assert.ok(lobby.indexOf('No lobby') >= 0 && lobby.indexOf('No lobby') < lobby.indexOf('Bruno Silva'));
  assert.ok(lobby.includes('Admitir') && lobby.includes('Solicitar para ingressar'));
  assert.ok(!labels('fixar').some((label) => label.includes('Salvar mensagem')));
  assert.ok(labels('controle').includes('Retomar'));
});

test('Legendas e comentários não mostram marcas de formatação nem pontuação duplicada', () => {
  for (const l of lessons) {
    assert.doesNotMatch(l.caption, /[~*^]/);
    for (const value of [l.lead, l.caption, ...l.body.flat()]) {
      assert.doesNotMatch(plain(value), /[?!]\.|[–—]|;/);
    }
  }
  for (const q of questions) {
    assert.ok(lessons.find((l) => l.id === q.lesson).exams.includes(q.id));
    for (const value of [q.prompt, ...q.options, q.explanation])
      assert.doesNotMatch(plain(value), /[~*^]|[?!]\.|[–—]|;/);
  }
});
