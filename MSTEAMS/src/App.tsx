import { compareWith, program } from './data/program';
import iconsLicense from '../licenses/Fluent-System-Icons.txt?raw';
import fontLicense from '../licenses/Carlito.txt?raw';
import { Comparison } from './components/Comparison';
import { useState, useEffect, useRef, type ReactNode } from 'react';
import {
  BookOpen,
  Bookmark,
  Check,
  CircleCheck,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ClipboardList,
  Download,
  ExternalLink,
  Images,
  LoaderCircle,
  Menu,
  Search,
  X,
  Info,
  FileText,
  Library,
  ArrowRight,
  ArrowLeft,
  List,
  Maximize2,
} from 'lucide-react';
import { chapters, lessons, pad, reviewDate } from './data/msTeamsDocument';
import { questions } from './data/questions';
import { sources, exams, skillsByExam } from './data/sources';
import { plain } from './types/studyMaterial';
import { gallery, originals, illustrated } from './utils/svgVisuals';
import { download } from './utils/docxExporter';
import { normalize, Paragraph, RichText } from './components/RichText';
import { VisualCard, Modal, Zoom } from './components/VisualCard';
import { Practice, type Answers } from './components/QuestionCard';

function useStored<T>(key: string, initial: T) {
  const id = 'tjsp-teams-v2-' + key;
  const [data, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(id) ?? 'null') ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(id, JSON.stringify(data));
    } catch {
      /* Browsers may disable storage on local pages. */
    }
  }, [data, id]);
  return [data, set] as const;
}
const index = lessons
  .map((l) => ({
    heading: l.title,
    id: l.id,
    category: chapters[l.group].title,
    body: [
      l.lead,
      l.caption,
      ...l.body.flat(),
      ...l.exams.flatMap((q) => [exams[q].label, skillsByExam[q]]),
      ...illustrated(l)
        .slice(1)
        .map((f) => f.caption),
    ]
      .map(plain)
      .join(' '),
  }))
  .concat(
    questions.map((q) => ({
      heading: 'Questão ' + pad(q.id),
      category: exams[q.id].label,
      id: 'q' + q.id,
      body: [q.prompt, ...q.options, plain(q.explanation)].join(' '),
    })),
  );
type Go = (s: string) => void;
const tabs = [
  { label: 'Aulas', id: 'aulas', icon: BookOpen },
  { label: 'Questões', id: 'questoes', icon: ClipboardList },
  { label: 'Galeria', id: 'capturas', icon: Images },
  { label: 'Fontes', id: 'fontes', icon: Library },
];
const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((k) => k !== id) : [...list, id];
const fromHash = () => location.hash.slice(1) || 'mapa';
const quizId = (id: string) => /^q([1-9]|10)$/.test(id);

function Brand() {
  return (
    <svg width="47" height="44" viewBox="0 0 54 49" aria-hidden="true">
      <defs>
        <linearGradient id="t" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#8586ff" />
          <stop offset="1" stopColor="#4141a6" />
        </linearGradient>
      </defs>
      <circle cx="44" cy="13" r="6.2" fill="#a6a8ff" />
      <rect x="34" y="21" width="19" height="20" rx="8" fill="#8486e9" />
      <circle cx="28" cy="9" r="8.3" fill="#cacaff" />
      <path d="M14 23Q14 19 18 19H38Q42 19 42 23V32A14 14 0 0 1 14 32Z" fill="#b1b4ff" />
      <rect x="7" y="16" width="26" height="27" rx="5" fill="#25246d" opacity=".4" />
      <rect x="1" y="13" width="29" height="28" rx="5" fill="url(#t)" />
      <path d="M8 19H23V22H17V35H14V22H8Z" fill="white" />
    </svg>
  );
}
function SearchBox({ go, close }: { go: (s: string, t: string) => void; close: () => void }) {
  const [text, set] = useState(''),
    [cursor, select] = useState(0);
  const key = normalize(text.trim());
  const results = index
    .filter((r) => normalize([r.heading, r.category, r.body].join(' ')).includes(key))
    .sort((a, b) => Number(normalize(b.heading).includes(key)) - Number(normalize(a.heading).includes(key)));
  return (
    <Modal label="Pesquisar no material" close={close} classes="searchbox">
      <div className="tools">
        <Search />
        <input
          autoFocus
          placeholder="Canal privado, gravação, Ctrl + F"
          aria-label="Pesquisar"
          value={text}
          onChange={(e) => {
            set(e.target.value);
            select(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[cursor]) go(results[cursor].id, text.trim());
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              const next = Math.max(
                0,
                Math.min(results.length - 1, cursor + (e.key === 'ArrowDown' ? 1 : -1)),
              );
              select(next);
              document.getElementById('result-' + next)?.scrollIntoView({ block: 'nearest' });
            }
          }}
        />
        <button onClick={close} aria-label="Fechar busca">
          <X />
        </button>
      </div>
      <div className="searchnote" aria-live="polite">
        {key ? results.length + ' resultados' : 'Todas as aulas e questões'}
      </div>
      <div className="results">
        {results.map((r, i) => {
          const hit = normalize(r.body).indexOf(key);
          return (
            <button
              className={cursor === i ? 'selected' : ''}
              id={'result-' + i}
              key={r.id}
              onClick={() => go(r.id, text.trim())}
            >
              <small>{r.category}</small>
              <strong>
                <RichText value={r.heading} term={key} />
              </strong>
              {key && hit >= 0 && (
                <span>
                  <RichText
                    value={
                      (hit > 44 ? '…' : '') +
                      r.body.slice(Math.max(0, hit - 44), hit + 75) +
                      (hit + 75 < r.body.length ? '…' : '')
                    }
                    term={key}
                  />
                </span>
              )}
            </button>
          );
        })}
        {!results.length && <p>Tente outra palavra ou uma expressão mais curta.</p>}
      </div>
    </Modal>
  );
}
const SourceLink = ({ source }: { source: { url: string; label: string } }) => (
  <a className="ref" href={source.url} target="_blank" rel="noreferrer">
    {source.label}
    <ExternalLink size={14} />
  </a>
);
function IndexPanel({
  go,
  current,
  done,
  saved,
  close,
}: {
  go: Go;
  current: string;
  done: string[];
  saved: string[];
  close?: () => void;
}) {
  const [group, expand] = useState(lessons.find((l) => l.id === current)?.group ?? 0);
  const [only, filter] = useState(false);
  useEffect(() => {
    const l = lessons.find((v) => v.id === current);
    if (l) {
      expand(l.group);
      filter(false);
    }
  }, [current]);
  const item = (id: string, title: string) => (
    <button
      key={id}
      aria-current={current === id ? 'page' : undefined}
      className="item"
      onClick={() => go(id)}
    >
      {done.includes(id) ? (
        <CircleCheck size={16} color="#07785a" />
      ) : saved.includes(id) ? (
        <Bookmark size={16} />
      ) : (
        <span className="bullet" />
      )}
      <span>{title}</span>
    </button>
  );
  return (
    <div className="sideContent">
      <div className="summary">
        <div className="tools">
          <strong>Seu progresso</strong>
          <span className="spacer" />
          {close && (
            <button aria-label="Fechar sumário" onClick={close}>
              <X />
            </button>
          )}
        </div>
        <progress value={done.length} max={lessons.length} aria-label="Aulas concluídas" />
        <div className="tools">
          {done.length} de {lessons.length} aulas concluídas
          <span className="spacer" />
          {Math.round((100 * done.length) / lessons.length)}%
        </div>
      </div>
      <div className="segments">
        <button aria-pressed={!only} onClick={() => filter(false)}>
          <List />
          Sumário
        </button>
        <button aria-pressed={only} onClick={() => filter(true)}>
          <Bookmark />
          Salvas ({saved.length})
        </button>
      </div>
      <nav aria-label="Índice de aulas">
        {only ? (
          saved.length ? (
            lessons.filter((l) => saved.includes(l.id)).map((l) => item(l.id, l.title))
          ) : (
            <p>Use o marcador da aula para salvá-la aqui.</p>
          )
        ) : (
          chapters.map((c, i) => (
            <section className={i === group ? 'open' : ''} key={i}>
              <button
                className="chapter"
                onClick={() => expand(i === group ? -1 : i)}
                aria-expanded={i === group}
              >
                <span className="num">{pad(i + 1)}</span>
                <span>{c.title}</span>
                {group === i ? <ChevronDown /> : <ChevronRight />}
              </button>
              {group === i && c.lessons.map((l) => item(l.id, l.title))}
            </section>
          ))
        )}
      </nav>
      <div className="smalltools">
        <button onClick={() => go('questoes')}>
          <ClipboardList />
          Questões comentadas <b>{questions.length}</b>
        </button>
        <button onClick={() => go('capturas')}>
          <Images />
          Galeria da Microsoft <b>{originals.length}</b>
        </button>
        <button onClick={() => go('fontes')}>
          <Library />
          Fontes e provas
        </button>
      </div>
      <p className="date">Revisado em {reviewDate}</p>
    </div>
  );
}
function Gallery({ go }: { go: Go }) {
  const [start, set] = useState(-1);
  return (
    <div className="study">
      <h1>
        <span>Galeria da Microsoft</span>
      </h1>
      <p>
        Estas {originals.length} capturas vêm da documentação da Microsoft. Algumas têm rótulos de outras
        versões ou idiomas. Abra uma imagem para ampliá-la ou acesse a aula correspondente.
      </p>
      {gallery.map((a) => (
        <section key={a.title}>
          <h2>
            <span>{a.title}</span>
          </h2>
          <div className="photos">
            {a.figures.map((f) => (
              <div key={f.name}>
                <button className="photo" onClick={() => set(originals.indexOf(f))}>
                  <img src={f.url} alt={f.caption} loading="lazy" />
                  <Maximize2 />
                </button>
                <p>{f.caption}</p>
                <button className="pill" onClick={() => go(f.lesson)}>
                  Ver aula <ArrowRight />
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}
      {start >= 0 && <Zoom images={originals} start={start} close={() => set(-1)} />}
    </div>
  );
}
function Syllabus({ go }: { go: Go }) {
  return (
    <details className="syllabus">
      <summary>Localizar cada assunto do edital</summary>
      <p>Os números identificam as aulas. Escolha uma delas para abrir diretamente o exemplo.</p>
      {program.map((topic) => (
        <section key={topic.title}>
          <h2>
            <span>{topic.title}</span>
          </h2>
          <div className="topics">
            {topic.links.map(({ id, label }) => (
              <button key={id} onClick={() => go(id)}>
                {label}
              </button>
            ))}
          </div>
        </section>
      ))}
      <SourceLink source={sources.fullEd} />
    </details>
  );
}
function Research({ go }: { go: Go }) {
  const [query, setQuery] = useState('');
  const filter = normalize(query.trim());
  const matches = Object.entries(exams)
    .map(([id, ex]) => ({
      id: +id,
      ex,
      items: lessons.filter((l) => l.exams.includes(+id)),
    }))
    .filter(({ id, ex, items }) =>
      normalize([ex.label, skillsByExam[id], ...items.map((l) => l.title)].join(' ')).includes(filter),
    );
  return (
    <div className="study">
      <h1>
        <span>Fontes e provas consultadas</span>
      </h1>
      <p>
        Revisão de {reviewDate} para o edital nº 02/2026 de Escrevente Técnico Judiciário do TJSP. A
        referência é o Teams de trabalho no Windows, salvo indicação de outra plataforma.
      </p>
      <div className="links">
        <SourceLink source={sources.ed} />
        <SourceLink source={sources.fullEd} />
        <SourceLink source={sources.vu} />
        <SourceLink source={sources.proof} />
      </div>
      <Syllabus go={go} />
      <h2>
        <span>Como a banca foi estudada</span>
      </h2>
      <p>
        Foram analisados {Object.keys(exams).length} itens distintos da VUNESP, de 2021 a 2026. Os{' '}
        {questions.length} exercícios foram adaptados. A amostra orienta os exemplos e não estima
        probabilidades. As provas de setembro e da reaplicação de novembro de 2024 estão identificadas
        separadamente.
      </p>
      <p>
        O levantamento inclui cadernos e itens públicos de diferentes cargos nas bases Gran, Qconcursos e
        Magna. Itens repetidos em várias provas contam uma vez. A lista pode não abranger todo o acervo da
        banca. Alguns links abrem uma lista. Use o código ou número indicado para localizar o item.
      </p>
      <label className="ref-filter">
        Localizar prova ou assunto
        <input
          type="search"
          value={query}
          placeholder="Ex. Marília, menção ou Q3009681"
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="ref-status" role="status">
        {matches.length} de {Object.keys(exams).length} referências
        {query && <button onClick={() => setQuery('')}>Limpar filtro</button>}
      </div>
      {matches.map(({ id, ex, items }) => (
        <div className="source-row" key={id}>
          <SourceLink source={ex} />
          <p>{skillsByExam[id]}</p>
          {items.map((l) => (
            <button key={l.id} onClick={() => go(l.id)}>
              {l.title}
              <ChevronRight />
            </button>
          ))}
        </div>
      ))}
      <h2>
        <span>Documentação da Microsoft</span>
      </h2>
      <p>
        As aulas distinguem o que a imagem de prova mostrava e o que a documentação descreve atualmente.
        Menus, licenças e políticas podem mudar após a revisão.
      </p>
      <div className="links">
        {Object.values(sources)
          .filter(
            (s, i, list) => s.url.includes('microsoft.com') && list.findIndex((x) => x.url === s.url) === i,
          )
          .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'))
          .map((s) => (
            <SourceLink key={s.url} source={s} />
          ))}
      </div>
    </div>
  );
}
function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="notice" role="status">
      {children}
    </div>
  );
}

export function App() {
  const [route, setRoute] = useState(fromHash);
  const [search, find] = useState(false),
    [term, highlight] = useState('');
  const [menu, open] = useState(false),
    [info, legend] = useState(false);
  const [done, complete] = useStored<string[]>('done', []);
  const [saved, save] = useStored<string[]>('saved', []);
  const [answers, answer] = useStored<Answers>('answers', {});
  const [progress, report] = useState<number | null>(null);
  const [error, onError] = useState(false);
  const [continuous, toggleFlow] = useStored<boolean>('flow', false);
  const lastLesson = useRef(lessons[0].id);
  const at = Math.max(
    0,
    lessons.findIndex((l) => l.id === route),
  );
  const l = lessons[at];
  const page = quizId(route) ? 'questoes' : tabs.some((t) => t.id === route) ? route : 'aulas';
  useEffect(() => {
    if (page === 'aulas') lastLesson.current = l.id;
  }, [page, l.id]);
  const working = progress !== null && progress < 100;
  const go = (id: string, pattern = '') => {
    if (location.hash !== '#' + id) location.hash = id;
    else scroll(id);
    setRoute(id);
    find(false);
    open(false);
    highlight(pattern);
  };
  function scroll(id: string) {
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (quizId(id) || el?.classList.contains('flow')) el?.scrollIntoView({ block: 'start' });
      else window.scrollTo(0, 0);
    });
  }
  useEffect(() => {
    const hash = () => {
      setRoute(fromHash());
      open(false);
      scroll(fromHash());
    };
    const keys = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!document.querySelector('dialog[open]')) find(true);
      }
    };
    window.addEventListener('hashchange', hash);
    window.addEventListener('keydown', keys);
    hash();
    return () => {
      window.removeEventListener('hashchange', hash);
      window.removeEventListener('keydown', keys);
    };
  }, []);
  async function exportWord() {
    if (working) return;
    report(0);
    onError(false);
    try {
      await download(report);
      setTimeout(() => report(null), 4500);
    } catch (e) {
      console.error(e);
      report(null);
      onError(true);
    }
  }
  const side = { go, done, saved, current: page === 'aulas' ? l.id : '' };
  function lessonPage(v: typeof l, i: number) {
    const related = compareWith(v.id),
      read = done.includes(v.id),
      bookmarked = saved.includes(v.id);
    return (
      <article className={'study lesson' + (continuous ? ' flow' : '')} key={v.id} id={v.id}>
        <div className="tools lesson-nav">
          <span className="count">
            Aula {pad(i + 1)} <span>de {lessons.length}</span>
          </span>
          <button aria-label="Aula anterior" onClick={() => go(lessons[i - 1].id)} disabled={i === 0}>
            <ChevronLeft />
          </button>
          <button
            aria-label="Próxima aula"
            onClick={() => go(lessons[i + 1].id)}
            disabled={i === lessons.length - 1}
          >
            <ChevronRight />
          </button>
          <span className="spacer" />
          <button
            className="book"
            aria-label={bookmarked ? 'Remover dos salvos' : 'Salvar aula'}
            aria-pressed={bookmarked}
            onClick={() => save(toggle(saved, v.id))}
          >
            <Bookmark fill={bookmarked ? 'currentColor' : 'none'} />
            <span>{bookmarked ? 'Salva' : 'Salvar'}</span>
          </button>
          <button className="book finish" aria-pressed={read} onClick={() => complete(toggle(done, v.id))}>
            {read ? <Check /> : <CircleCheck />}
            {read ? 'Concluída' : 'Concluir'}
          </button>
        </div>
        <h1>
          <span>{chapters[v.group].title}</span>
        </h1>
        <h2>
          <span>
            <RichText value={v.title} term={term} />
          </span>
        </h2>
        {v.id === 'mapa' && <Syllabus go={go} />}
        <Paragraph value={v.lead} term={term} />
        <VisualCard lesson={v} />
        <Comparison id={v.id} />
        {v.body.map((b, i) => (
          <Paragraph value={b} key={i} term={term} />
        ))}
        <div className="references">
          {related.length > 0 && (
            <div className="links">
              <b>Compare</b>
              {related.map(({ id, label }) => (
                <button key={id} className="ref" onClick={() => go(id)}>
                  {label}
                </button>
              ))}
            </div>
          )}
          <div className="links">
            <b>Consultar</b>
            {v.refs.map((ref) => (
              <SourceLink key={ref} source={sources[ref]} />
            ))}
          </div>
          {v.exams.length > 0 && (
            <div className="links">
              <b>VUNESP</b>
              {v.exams.map((id) => (
                <SourceLink key={id} source={exams[id]} />
              ))}
            </div>
          )}
        </div>
        <div className="tools move">
          {i > 0 && (
            <button className="pill" onClick={() => go(lessons[i - 1].id)}>
              <ArrowLeft />
              Anterior
            </button>
          )}
          <span className="spacer" />
          <button className="primary" onClick={() => go(lessons[i + 1]?.id ?? 'questoes')}>
            {i === lessons.length - 1 ? 'Ir às questões' : 'Próxima aula'}
            <ArrowRight />
          </button>
        </div>
      </article>
    );
  }
  return (
    <>
      <header>
        <div className="topnav">
          <button className="mobile" aria-label="Abrir sumário" onClick={() => open(true)}>
            <Menu />
          </button>
          <button className="brand" onClick={() => go('mapa')}>
            <Brand />
            <span>
              Microsoft Teams<small>TJSP · VUNESP</small>
            </span>
          </button>
          <nav className="tabs">
            {tabs.map((t) => (
              <button
                aria-current={page === t.id ? 'page' : undefined}
                key={t.id}
                onClick={() => go(t.id === 'aulas' ? lastLesson.current : t.id)}
              >
                <t.icon />
                {t.label}
              </button>
            ))}
          </nav>
          <span className="spacer" />
          <button className="search" aria-label="Buscar no material" onClick={() => find(true)}>
            <Search />
            <span>Buscar</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button className="download" disabled={working} onClick={exportWord}>
            {working ? <LoaderCircle className="spin" /> : <Download />}
            <span>{working ? progress + '%' : 'Baixar DOCX'}</span>
          </button>
        </div>
      </header>
      <div className="layout">
        <aside>
          <IndexPanel {...side} />
        </aside>
        <main>
          <div className="tools crumb">
            <span>Escrevente Técnico Judiciário</span>
            <ChevronRight />
            <strong>Informática</strong>
            <span className="spacer" />
            {page === 'aulas' && (
              <button
                className="view-mode"
                title="Alternar entre aula individual e leitura contínua"
                onClick={() => {
                  toggleFlow(!continuous);
                  scroll(l.id);
                }}
              >
                <FileText />
                {continuous ? 'Aula individual' : 'Leitura contínua'}
              </button>
            )}
            <button
              aria-label="Legenda e orientações"
              title="Legenda e orientações"
              onClick={() => legend(true)}
            >
              <Info />
            </button>
          </div>
          {term && (
            <Notice>
              Busca por “{term}” <button onClick={() => find(true)}>Resultados</button>
              <button aria-label="Limpar busca" onClick={() => highlight('')}>
                <X />
              </button>
            </Notice>
          )}
          {page === 'aulas' ? (
            continuous ? (
              lessons.map(lessonPage)
            ) : (
              lessonPage(l, at)
            )
          ) : page === 'questoes' ? (
            <Practice go={go} answers={answers} update={answer} term={term} />
          ) : page === 'capturas' ? (
            <Gallery go={go} />
          ) : (
            <Research go={go} />
          )}
        </main>
      </div>
      {menu && (
        <Modal label="Sumário" classes="drawer" close={() => open(false)}>
          <IndexPanel {...side} close={() => open(false)} />
        </Modal>
      )}
      {search && <SearchBox go={go} close={() => find(false)} />}
      {info && (
        <Modal label="Sobre o guia" classes="help" close={() => legend(false)}>
          <div className="tools">
            <strong>Como estudar</strong>
            <span className="spacer" />
            <button aria-label="Fechar" onClick={() => legend(false)}>
              <X />
            </button>
          </div>
          <p>
            O edital nº 02/2026 orienta as {lessons.length} aulas. Cada exemplo visual é uma reconstrução ou
            um esquema. A galeria traz {originals.length} capturas da Microsoft. Os exemplos usam nomes
            fictícios. Confira a função, o tipo de conta e as permissões em cada situação.
          </p>
          <p>
            <RichText value="Use *verde* para conceitos essenciais, ~azul~ para atalhos e termos de apoio e ^vermelho^ para negativas ou exceções." />
          </p>
          <p>
            O progresso e os favoritos ficam neste navegador quando o armazenamento local está disponível. O
            Word inclui todas as aulas, os exercícios comentados, a galeria e o mapa das provas.
          </p>
          <p>Revisão em {reviewDate}.</p>
          <details className="credits">
            <summary>Créditos e licenças</summary>
            <p>
              As capturas da Microsoft têm atribuição e links nas aulas. As ilustrações didáticas usam nomes e
              situações fictícios.
            </p>
            <strong>Fluent System Icons</strong>
            <pre>{iconsLicense}</pre>
            <strong>Carlito</strong>
            <pre>{fontLicense}</pre>
          </details>
        </Modal>
      )}
      {(working || progress === 100 || error) && (
        <div className="toast">
          <Notice>
            {error
              ? 'Falha ao gerar o arquivo. Tente novamente.'
              : working
                ? 'Preparando o Word… ' + progress + '%'
                : 'DOCX pronto. Download solicitado.'}
            {error && (
              <button onClick={() => onError(false)}>
                <X />
              </button>
            )}
          </Notice>
        </div>
      )}
    </>
  );
}
export default App;
