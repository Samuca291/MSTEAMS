import { depth } from '../figures/depth';
import albums from '../data/gallery.json';
import { svg } from '../figures/kit';
import { part1 } from './visualsPart1';
import { part2 } from './visualsPart2';
import { part3 } from './visualsPart3';
import type { Lesson } from '../types/studyMaterial';

export type Illustration = {
  url: string;
  caption: string;
  source?: string;
  width: number;
  height: number;
};
const assets = import.meta.glob<string>('../assets/microsoft/*.{jpg,png}', {
  eager: true,
  query: '?inline',
  import: 'default',
});
const screens = { ...part1, ...part2, ...part3, ...depth };
export const gallery = albums.map((a) => ({
  ...a,
  figures: a.figures.map((f) => ({ ...f, url: assets['../assets/microsoft/' + f.name] })),
}));
export const originals = gallery.flatMap((a) => a.figures);

export function illustrated(lesson: Lesson): Illustration[] {
  if (!screens[lesson.id]) throw Error('Sem figura para ' + lesson.title);
  const scene = svg(screens[lesson.id]);
  return [
    {
      url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(scene),
      width: 1000,
      height: 430,
      caption: lesson.caption,
    },
    ...originals.filter((s) => s.lesson === lesson.id),
  ];
}

export async function raster(figure: Illustration) {
  if (figure.source) {
    const bytes = atob(figure.url.split(',')[1]);
    return {
      data: Uint8Array.from(bytes, (c) => c.charCodeAt(0)),
      type: figure.url.includes('image/jpeg') ? ('jpg' as const) : ('png' as const),
    };
  }
  const img = new Image();
  img.src = figure.url;
  await img.decode();
  const canvas = document.createElement('canvas');
  canvas.width = figure.width * 2;
  canvas.height = figure.height * 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas indisponível');
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob>((ok, fail) =>
    canvas.toBlob((b) => (b ? ok(b) : fail(new Error('Erro na imagem'))), 'image/png'),
  );
  canvas.width = canvas.height = 0;
  return { data: new Uint8Array(await blob.arrayBuffer()), type: 'png' as const };
}
