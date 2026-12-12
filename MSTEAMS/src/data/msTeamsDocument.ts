import { additions } from './deepen';
import { review } from './review';
import { msTeamsPart1 } from './msTeamsPart1';
import { msTeamsPart2 } from './msTeamsPart2';
import { msTeamsPart3 } from './msTeamsPart3';

export const chapters = [...msTeamsPart1, ...msTeamsPart2, ...msTeamsPart3, review].map((c) => ({
  ...c,
  lessons: c.lessons.flatMap((l) => [l, ...(additions[l.id] ?? [])]),
}));
export const lessons = chapters.flatMap((chapter, group) =>
  chapter.lessons.map((lesson, index) => ({ ...lesson, group, index })),
);
export const reviewDate = '12/12/2026';
export const pad = (n: number) => String(n).padStart(2, '0');
export const title = 'Microsoft Teams para Escrevente';
export const filename = 'Microsoft_Teams_TJSP_2026_Ampliado.docx';
