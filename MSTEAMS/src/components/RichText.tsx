import { runs, type Body } from '../types/studyMaterial';

export const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR');
function highlighted(s: string, term: string) {
  if (!term) return s;
  const result = [];
  let start = 0,
    idx;
  while ((idx = normalize(s).indexOf(normalize(term), start)) >= 0) {
    result.push(s.slice(start, idx), <mark key={idx}>{s.slice(idx, idx + term.length)}</mark>);
    start = idx + term.length;
  }
  return [...result, s.slice(start)];
}
export function RichText({ value, term = '' }: { value: string; term?: string }) {
  return (
    <>
      {runs(value).map(({ text, tone }, i) => (
        <span key={i} className={tone}>
          {highlighted(text, term)}
        </span>
      ))}
    </>
  );
}
export function Paragraph({ value, term = '' }: { value: Body; term?: string }) {
  if (typeof value === 'string')
    return (
      <p>
        <RichText value={value} term={term} />
      </p>
    );
  return (
    <>
      <p>
        <RichText value={value[0]} term={term} />
      </p>
      <ol>
        {value.slice(1).map((v, i) => (
          <li key={i}>
            <RichText value={v} term={term} />
          </li>
        ))}
      </ol>
    </>
  );
}
