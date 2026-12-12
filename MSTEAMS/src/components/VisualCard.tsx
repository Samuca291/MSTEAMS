import { useRef, useState, useEffect, type ReactNode } from 'react';
import {
  Maximize2,
  Minus,
  Plus,
  X,
  ExternalLink,
  Image as Photo,
  ZoomIn,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { illustrated, type Illustration } from '../utils/svgVisuals';
import type { Lesson } from '../types/studyMaterial';

export function Modal({
  close,
  label,
  children,
  classes = '',
}: {
  close: () => void;
  label: string;
  children: ReactNode;
  classes?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={classes}
      aria-label={label}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div>{children}</div>
    </dialog>
  );
}

type Props = { images: Illustration[]; start?: number; close: () => void };
export function Zoom({ images, start = 0, close }: Props) {
  const [index, set] = useState(start),
    [scale, zoom] = useState(1);
  const pic = images[index];
  function cycle(step: number) {
    set((index + images.length + step) % images.length);
    zoom(1);
  }
  return (
    <Modal close={close} label="Imagem ampliada" classes="viewer">
      <div className="tools">
        {images.length > 1 && (
          <>
            <button onClick={() => cycle(-1)} aria-label="Imagem anterior">
              <ChevronLeft />
            </button>
            <span>
              {index + 1} / {images.length}
            </span>
            <button aria-label="Imagem seguinte" onClick={() => cycle(1)}>
              <ChevronRight />
            </button>
          </>
        )}
        <span className="spacer" />
        <button aria-label="Reduzir" disabled={scale <= 1} onClick={() => zoom(scale - 0.5)}>
          <Minus />
        </button>
        <button title="Restaurar tamanho" onClick={() => zoom(1)}>
          {Math.round(scale * 100)}%
        </button>
        <button aria-label="Aumentar" disabled={scale >= 4} onClick={() => zoom(scale + 0.5)}>
          <Plus />
        </button>
        <button aria-label="Fechar imagem" onClick={close}>
          <X />
        </button>
      </div>
      <div className="view-scroll" key={index}>
        <img
          style={{
            width: 'max(' + scale * 100 + '%, ' + Math.min(pic.width, 740) * scale + 'px)',
            maxHeight: scale === 1 ? '70dvh' : 'none',
          }}
          src={pic.url}
          alt={pic.caption}
        />
      </div>
      <div className="view-caption">
        {pic.caption}{' '}
        {pic.source && (
          <a href={pic.source} target="_blank" rel="noreferrer">
            Imagem da Microsoft
          </a>
        )}
      </div>
    </Modal>
  );
}

export function VisualCard({ lesson }: { lesson: Lesson }) {
  const [current, set] = useState(0),
    [zoom, show] = useState(false);
  const figures = illustrated(lesson);
  const fig = figures[current];
  return (
    <figure>
      <div className="frame">
        <button className="canvas" aria-label="Ampliar exemplo visual" onClick={() => show(true)}>
          <img
            src={fig.url}
            className={fig.source ? 'capture' : ''}
            width={fig.width}
            height={fig.height}
            alt={fig.caption}
          />
          <span className="glass">
            <Maximize2 size={17} />
          </span>
        </button>
        <div className="toolbar">
          {figures.map((_, i) => (
            <button
              key={i}
              disabled={figures.length === 1}
              aria-pressed={i === current}
              onClick={() => set(i)}
            >
              {i === 0 ? (
                <>
                  <Photo />
                  Exemplo visual
                </>
              ) : (
                <>Tela da Microsoft{figures.length > 2 ? ' ' + i : ''}</>
              )}
            </button>
          ))}
          <span className="spacer" />
          {fig.source && (
            <a href={fig.source} target="_blank" rel="noreferrer" aria-label="Fonte da imagem">
              <ExternalLink />
            </a>
          )}
          <button className="enlarge" onClick={() => show(true)}>
            <ZoomIn />
            Ampliar
          </button>
        </div>
      </div>
      <figcaption>
        <span className="captionType">{fig.source ? 'Microsoft' : 'Ilustração'}</span> {fig.caption}
      </figcaption>
      {zoom && <Zoom images={figures} start={current} close={() => show(false)} />}
    </figure>
  );
}
