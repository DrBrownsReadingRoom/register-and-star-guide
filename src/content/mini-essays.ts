export interface MiniEssay {
  no: string;
  title: string;
  dateLabel: string;
  body: string;
}

export const MINI_ESSAYS_INTRO = "Bigger than a quark, smaller than an essay. Kept here so they don’t vanish.";

/** David's short standalone pieces, in the order of his collection. */
export const MINI_ESSAYS: MiniEssay[] = [
  {
    no: "001",
    title: "Lifestyle Choices on Old Earth",
    dateLabel: "December 12, 2026",
    body: `In the early days of Old Earth there were only two lifestyle choices:

Men, Option #1 bring home dinner and sire offspring. Option #2 get clubbed by somebody who will.

Women, Option #1 prepare dinner and have offspring. Option #2 gets replaced by somebody who will and starve.

Luckily for us, Options #1 were generally preferred!`,
  },
  {
    no: "002",
    title: "One Story",
    dateLabel: "December 13, 2026",
    body: `The Universe is a single phenomenon, bookended by singularities. One story, one set of laws with endless applications.`,
  },
];
