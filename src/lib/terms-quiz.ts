import type { TennisTerm } from "@/data/tennis-terms";

/**
 * Terms quiz generated from the tennis dictionary: show a definition, pick the
 * term. Deterministic per seed so a round can be replayed and tested.
 */
export const TERMS_QUIZ_VERSION = "tf-terms-quiz-v3-20261226";
export const TERMS_PER_ROUND = 10;
const OPTION_COUNT = 4;
const MASK = "○○";

export type TermQuestion = {
  termId: string;
  prompt: string;
  options: string[];
  answer: string;
  example: string | null;
  difficulty: TennisTerm["difficulty"];
};

function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

export function getTermNames(term: TennisTerm): string[] {
  const korean = term.term.split(" (")[0].trim();
  const english = term.term.match(/\(([^)]+)\)/)?.[1]?.trim();
  const names = [korean, korean.replace(/\s+/g, "")];
  if (english) names.push(english);
  return [...new Set(names.filter((name) => name.length > 0))];
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Hides the term's own name so the definition does not reveal the answer. */
export function maskTermName(text: string, term: TennisTerm): string {
  return getTermNames(term)
    .sort((a, b) => b.length - a.length)
    .reduce((masked, name) => masked.replace(new RegExp(escapeRegExp(name), "gi"), MASK), text);
}

function pickDistractors(terms: readonly TennisTerm[], term: TennisTerm, random: () => number): string[] {
  const others = terms.filter((candidate) => candidate.id !== term.id);
  const sameCategory = shuffle(others.filter((candidate) => candidate.category === term.category), random);
  const rest = shuffle(others.filter((candidate) => candidate.category !== term.category), random);
  return [...sameCategory, ...rest].slice(0, OPTION_COUNT - 1).map((candidate) => candidate.term);
}

/**
 * Builds one round. Terms listed in excludeIds (for example the previous
 * round's terms) are only used when there are not enough other terms left, so
 * with 47 terms and 10 per round a new set never repeats the previous set.
 */
export function buildTermsRound(
  terms: readonly TennisTerm[],
  seed: number,
  count: number = TERMS_PER_ROUND,
  excludeIds: readonly string[] = [],
): TermQuestion[] {
  const random = createRandom(seed);
  const excluded = new Set(excludeIds);
  const shuffled = shuffle(terms, random);
  const fresh = shuffled.filter((term) => !excluded.has(term.id));
  const reused = shuffled.filter((term) => excluded.has(term.id));
  return [...fresh, ...reused]
    .slice(0, Math.min(count, terms.length))
    .map((term) => {
      const example = term.examples[0] ? maskTermName(term.examples[0], term) : null;
      return {
        termId: term.id,
        prompt: maskTermName(term.definition, term),
        options: shuffle([term.term, ...pickDistractors(terms, term, random)], random),
        answer: term.term,
        example,
        difficulty: term.difficulty,
      };
    });
}

export function gradeTermsRound(questions: TermQuestion[], answers: (string | null)[]): { correct: number; total: number } {
  return {
    correct: questions.filter((question, index) => answers[index] === question.answer).length,
    total: questions.length,
  };
}
