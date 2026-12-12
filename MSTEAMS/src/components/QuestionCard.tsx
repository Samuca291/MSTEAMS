import { useState } from 'react';
import { BookOpen, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { RichText } from './RichText';
import { VisualCard } from './VisualCard';
import { lessons, pad } from '../data/msTeamsDocument';
import { exams } from '../data/sources';
import { questions } from '../data/questions';

export type Answers = Record<number, string>;

export function Practice({
  go,
  answers,
  update,
  term,
}: {
  go: (s: string) => void;
  answers: Answers;
  update: (a: Answers) => void;
  term: string;
}) {
  const [reveal, setReveal] = useState(false);
  const [ask, reset] = useState(false);
  const answered = questions.filter((q) => answers[q.id]);
  const score = answered.filter((q) => answers[q.id] === q.answer).length;
  return (
    <div className="study quiz">
      <h1>
        <span>Questões comentadas</span>
      </h1>
      <p>
        As {questions.length} questões da versão inicial foram adaptadas para o treino. A ordem das
        alternativas pode variar entre cadernos. O comentário aparece após a sua resposta.
      </p>
      <div className="tools quiztools">
        <span aria-live="polite">
          {answered.length} de {questions.length} respondidas · {score} acertos
        </span>
        <button className="pill" onClick={() => setReveal(!reveal)}>
          {reveal ? <EyeOff /> : <Eye />}
          {reveal ? 'Ocultar gabaritos' : 'Ver gabaritos'}
        </button>
        {!!answered.length && (
          <button className="pill" onClick={() => reset(!ask)}>
            <RotateCcw />
            Reiniciar
          </button>
        )}
        {ask && (
          <button
            className="pill"
            onClick={() => {
              update({});
              reset(false);
              setReveal(false);
            }}
          >
            Apagar respostas
          </button>
        )}
      </div>
      {questions.map((q) => {
        const chosen = answers[q.id],
          show = !!chosen || reveal,
          ref = exams[q.id];
        const lesson = lessons.find((l) => l.id === q.lesson)!;
        return (
          <section key={q.id} id={'q' + q.id} className="exercise">
            <h2>
              <span>Questão {pad(q.id)}</span>
            </h2>
            <a className="ref" href={ref.url} target="_blank" rel="noreferrer">
              VUNESP · {ref.label}
            </a>
            <p>
              <RichText value={q.prompt} term={term} />
            </p>
            {q.options.map((value, i) => {
              const letter = String.fromCharCode(65 + i),
                correct = letter === q.answer;
              return (
                <button
                  key={letter}
                  disabled={!!chosen || reveal}
                  aria-pressed={chosen === letter}
                  className={'option ' + (show && correct ? 'right' : chosen === letter ? 'wrong' : '')}
                  onClick={() => update({ ...answers, [q.id]: letter })}
                >
                  <b>{letter}</b>
                  <span>
                    <RichText value={value} term={term} />
                  </span>
                </button>
              );
            })}
            {show && (
              <div aria-live="polite">
                <p>
                  <RichText
                    value={
                      (chosen
                        ? chosen === q.answer
                          ? '*Você acertou.* '
                          : '^Você marcou ' + chosen + '.^ '
                        : '') +
                      '*Resposta ' +
                      q.answer +
                      '.* ' +
                      q.explanation
                    }
                    term={term}
                  />
                </p>
                <div className="tools">
                  <button className="pill" onClick={() => go(q.lesson)}>
                    <BookOpen />
                    Rever aula
                  </button>
                  {chosen && !reveal && (
                    <button
                      className="pill"
                      onClick={() => {
                        const next = { ...answers };
                        delete next[q.id];
                        update(next);
                      }}
                    >
                      <RotateCcw />
                      Refazer
                    </button>
                  )}
                </div>
                <VisualCard lesson={lesson} />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
