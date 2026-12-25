import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildTermsRound, getTermNames, gradeTermsRound, maskTermName, TERMS_PER_ROUND } from "../src/lib/terms-quiz.ts";
import { tennisTerms } from "../src/data/tennis-terms.ts";

const build = (seed) => buildTermsRound(tennisTerms, seed);
// Every definition, once masked, must not reveal its own term.
for (const term of tennisTerms) {
  const masked = maskTermName(`${term.definition} ${term.examples.join(" ")}`, term).toLowerCase();
  for (const name of getTermNames(term)) {
    assert.ok(!masked.includes(name.toLowerCase()), `${term.id} still reveals "${name}"`);
  }
}

const positions = new Set();
for (const seed of [1, 2, 3, 42, 20260929]) {
  const round = build(seed);
  assert.equal(round.length, TERMS_PER_ROUND);
  assert.equal(new Set(round.map((question) => question.termId)).size, round.length, "duplicate term in a round");
  for (const question of round) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4, `${question.termId} has duplicate options`);
    assert.ok(question.options.includes(question.answer));
    assert.ok(!question.prompt.includes(question.answer.split(" (")[0]), `${question.termId} prompt leaks the answer`);
    positions.add(question.options.indexOf(question.answer));
  }
}
assert.equal(positions.size, 4, "correct answer should appear in every option position across rounds");
assert.deepEqual(build(7), build(7), "same seed must reproduce the round");
assert.notDeepEqual(build(7).map((q) => q.termId), build(8).map((q) => q.termId));

const round = build(5);
assert.deepEqual(gradeTermsRound(round, round.map((question) => question.answer)), { correct: TERMS_PER_ROUND, total: TERMS_PER_ROUND });
assert.equal(gradeTermsRound(round, round.map(() => null)).correct, 0);

// Rule terms must match the ITF 2026 Rules of Tennis (checked 2026-12-25).
const termById = Object.fromEntries(tennisTerms.map((term) => [term.id, term]));
assert.match(termById.let.definition, /\uD3F4\uD2B8\uB294 \uC9C0\uC6CC\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4/u, "service let keeps an earlier fault (Rule 22)");
assert.doesNotMatch(termById.let.definition, /\uD69F\uC218 \uC81C\uD55C/u, "no unsourced let-count claim");
assert.match(termById.alley.definition, /\uC11C\uBE0C\uAC00 \uC774\uACF3\uC5D0 \uB5A8\uC5B4\uC9C0\uBA74 \uD3F4\uD2B8/u, "doubles alley is out for serves (Rule 1)");
assert.match(termById.baseline.definition, /\uC120\uC5D0 \uB2FF\uC73C\uBA74 \uC778/u, "line ball is good (Rule 12)");
assert.match(termById["foot-fault"].definition, /\uC13C\uD130 \uB9C8\uD06C/u, "foot fault includes centre mark extension (Rule 18)");
assert.match(termById.fault.definition, /\uD5DB\uC2A4\uC719/u, "fault includes a missed toss swing (Rule 19)");
assert.match(termById.dampener.definition, /\uAD50\uCC28\uD558\uB294 \uBA74 \uBC14\uAE65/u, "dampener outside crossed strings (Rule 4)");
assert.ok(!/l'oeuf|\uB098\uB2EC|\uCD5C\uACE0\uAE09/u.test(JSON.stringify(tennisTerms)), "removed unsourced etymology, player and superlative claims");

// Rule citations corrected in batch 75 (ITF 2026 Rules of Tennis, checked 2026-12-26).
assert.match(termById["double-fault"].definition, /24\uC870 \(a\)/u, "double fault loses the point under Rule 24(a)");
assert.doesNotMatch(termById["double-fault"].definition, /\uC11C\uBC84\uAC00 \uD3EC\uC778\uD2B8\uB97C \uC783\uB294 \uAC83\(ITF \uADDC\uCE59 19\uC870\)/u, "Rule 19 only lists faults");
assert.doesNotMatch(termById["foot-fault"].definition, /\uB118\uC5B4 \uBC1F/u, "touching the centre-mark extension is already a foot fault (Rule 18 d)");
assert.match(termById["foot-fault"].definition, /\uC13C\uD130 \uB9C8\uD06C\uC758 \uAC00\uC0C1 \uC5F0\uC7A5\uC120\uC5D0 \uB2FF/u, "foot fault: touching the centre-mark extension (Rule 18 d)");
assert.match(termById.gut.definition, /\uBC14\uBCFC\uB78F/u, "natural gut history is attributed to the manufacturer that states it");

// A new set never repeats the previous set's terms (47 terms, 10 per round).
for (let seed = 1; seed <= 200; seed += 1) {
  const first = buildTermsRound(tennisTerms, seed);
  const next = buildTermsRound(tennisTerms, seed + 1, TERMS_PER_ROUND, first.map((question) => question.termId));
  assert.equal(next.length, TERMS_PER_ROUND);
  const overlap = next.filter((question) => first.some((previous) => previous.termId === question.termId));
  assert.equal(overlap.length, 0, `seed ${seed}: new set repeats ${overlap.map((question) => question.termId)}`);
}
// When too few terms remain, excluded terms fill the round instead of shrinking it.
const tiny = tennisTerms.slice(0, 12);
const tinyFirst = buildTermsRound(tiny, 3);
const tinyNext = buildTermsRound(tiny, 4, TERMS_PER_ROUND, tinyFirst.map((question) => question.termId));
assert.equal(tinyNext.length, TERMS_PER_ROUND);
assert.equal(new Set(tinyNext.map((question) => question.termId)).size, TERMS_PER_ROUND);

// Page copy must match that behaviour: the first set is fixed, a new set skips the previous set.
const readSource = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const quizClient = readSource("src/app/utility/tennis-terms-quiz/TermsQuizClient.tsx");
const quizLayout = readSource("src/app/utility/tennis-terms-quiz/layout.tsx");
const dictionaryPage = readSource("src/app/utility/tennis-dictionary/page.tsx");
assert.match(quizClient, /excludeIds: questions\.map/u, "new set excludes the previous set");
assert.match(quizClient, /\uCC98\uC74C \uC5F4\uBA74 \uB298 \uAC19\uC740 \uC138\uD2B8\uB85C \uC2DC\uC791/u, "quiz explains that the first set is fixed");
assert.match(quizClient, /\uC9C1\uC804 \uC138\uD2B8\uC5D0 \uC5C6\uB358 \uC6A9\uC5B4/u, "quiz explains that a new set skips the previous set");
for (const [name, source] of [["quiz client", quizClient], ["quiz layout", quizLayout], ["dictionary", dictionaryPage]]) {
  assert.doesNotMatch(source, /(\uD480 \uB54C\uB9C8\uB2E4 \uB2E4\uB978 \uC6A9\uC5B4|\uB9E4\uBC88 \uC0C8\uB85C \uB098\uC635\uB2C8\uB2E4|\uC911 \uB2E4\uB978 \{total\}\uAC1C\uAC00 \uBB34\uC791\uC704)/u, `${name} must not promise different terms every time`);
}
assert.doesNotMatch(dictionaryPage, /\uD69F\uC218 \uC81C\uD55C \uC5C6\uC774/u, "Rule 22 has no let-count wording");
assert.match(dictionaryPage, /\uC55E\uC758 \uD3F4\uD2B8\uB294 \uC9C0\uC6CC\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4\(\uADDC\uCE59 22\)/u, "Rule 22: a service let does not cancel a previous fault");
assert.match(dictionaryPage, /aria-label="\uC6A9\uC5B4 \uB610\uB294 \uC124\uBA85 \uAC80\uC0C9"/u, "dictionary search input has a label");
assert.match(dictionaryPage, /aria-pressed=\{category === item\}/u, "category buttons expose their pressed state");

console.log(`Terms quiz audit passed: ${tennisTerms.length} terms masked, 5 seeds, answer positions ${positions.size}, reproducible, graded, new sets skip the previous set, rule citations and page copy checked.`);
