import type { SourceId } from '../data/sources';

export type StepList = [string, ...string[]];
export type Body = string | StepList;
export interface Lesson {
  id: string;
  title: string;
  refs: SourceId[];
  exams: number[];
  lead: string;
  caption: string;
  body: Body[];
}
export const lesson = (
  id: string,
  title: string,
  refs: SourceId[],
  exams: number[],
  lead: string,
  caption: string,
  ...body: Body[]
): Lesson => ({ id, title, refs, exams, lead, caption, body });

export interface Chapter {
  title: string;
  lessons: Lesson[];
}
export type Tone = 'normal' | 'green' | 'blue' | 'red';
const styles = { '*': 'green', '~': 'blue', '^': 'red' } as const;
export function runs(text: string): { text: string; tone: Tone }[] {
  return text
    .split(/(\*[^*]+\*|~[^~]+~|\^[^^]+\^)/g)
    .filter(Boolean)
    .map((part) => {
      const tone = styles[part[0] as keyof typeof styles];
      return tone
        ? { text: part.slice(1, -1).toLocaleUpperCase('pt-BR'), tone }
        : { text: part, tone: 'normal' };
    });
}
export const plain = (s: string) =>
  runs(s)
    .map((r) => r.text)
    .join('');
export type Question = {
  id: number;
  lesson: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
};
