import { depthCases } from '../data/depthCases';
import { useState } from 'react';
import { comparisons } from '../data/review';

export function Comparison({ id }: { id: string }) {
  const [current, select] = useState(0);
  const data = comparisons[id] ?? depthCases[id];
  if (!data) return null;
  return (
    <div className="compare">
      <div className="switches" role="group" aria-label={'Comparar por ' + data.columns[0]}>
        {data.rows.map((r, i) => (
          <button key={i} aria-pressed={current === i} onClick={() => select(i)}>
            {r[0]}
          </button>
        ))}
      </div>
      <dl aria-live="polite">
        {data.columns.slice(1).map((column, i) => (
          <div key={i}>
            <dt>{column}</dt>
            <dd>{data.rows[current][i + 1]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
