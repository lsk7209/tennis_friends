import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  TIEBREAK_MAX_SCORE,
  TIEBREAK_SCENARIOS,
  endsChangedBeforePoint,
  getTiebreakGradeLabel,
  tiebreakPointState,
  tiebreakServerForPoint,
} from "../src/lib/tiebreak-pressure.ts";
import {
  RETURN_SPEED_OFFSETS,
  RETURN_SPIN_OFFSETS,
  RETURN_STYLE_OFFSETS,
  RETURN_SURFACE_OFFSETS,
  computeReturnPosition,
} from "../src/lib/return-position.ts";
import {
  CHEMISTRY_MAX_SCORE,
  CHEMISTRY_MIN_SCORE,
  CHEMISTRY_QUESTIONS,
  chemistryFocusItems,
  getChemistryGradeLabel,
  isCompleteChemistryAnswers,
  scoreChemistryAnswers,
} from "../src/lib/doubles-chemistry.ts";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

// --- Tiebreak serve order: ITF Rules of Tennis 2026, Rule 5(b) and Rule 10. ---
const expectedServers = ["you", "opponent", "opponent", "you", "you", "opponent", "opponent", "you", "you", "opponent", "opponent", "you", "you", "opponent"];
expectedServers.forEach((server, pointsPlayed) => {
  assert.equal(tiebreakServerForPoint(pointsPlayed), server, `point ${pointsPlayed + 1} server`);
});
assert.equal(tiebreakServerForPoint(0, "opponent"), "opponent");
assert.equal(tiebreakServerForPoint(1, "opponent"), "you");
assert.throws(() => tiebreakServerForPoint(-1), RangeError);
assert.throws(() => tiebreakServerForPoint(1.5), RangeError);
assert.deepEqual([0, 5, 6, 7, 12].map(endsChangedBeforePoint), [false, false, true, false, true]);
assert.equal(tiebreakPointState(6, 5), "you-set-point");
assert.equal(tiebreakPointState(6, 6), "open", "6-6 is not a set point: two clear points are needed");
assert.equal(tiebreakPointState(5, 6), "opponent-set-point");
assert.equal(tiebreakPointState(6, 7), "opponent-set-point");
assert.equal(tiebreakPointState(4, 5), "open");

assert.equal(TIEBREAK_SCENARIOS.length, 7);
assert.equal(TIEBREAK_MAX_SCORE, 21);
for (const scenario of TIEBREAK_SCENARIOS) {
  const label = `${scenario.you}-${scenario.opponent}`;
  assert.equal(scenario.server, tiebreakServerForPoint(scenario.you + scenario.opponent), `${label}: server contradicts Rule 5(b)`);
  assert.deepEqual([...scenario.points].sort(), [1, 2, 3], `${label}: points must be one each of 3/2/1`);
  assert.equal(scenario.feedback[scenario.points.indexOf(3)].startsWith("이 도구가 권하는 선택"), true, `${label}: suggested pick feedback`);
  const state = tiebreakPointState(scenario.you, scenario.opponent);
  if (/내 세트포인트/.test(scenario.situation)) assert.equal(state, "you-set-point", label);
  if (/상대 세트포인트/.test(scenario.situation)) assert.equal(state, "opponent-set-point", label);
  if (/내 서브/.test(scenario.situation)) assert.equal(scenario.server, "you", label);
  if (/상대 서브/.test(scenario.situation)) assert.equal(scenario.server, "opponent", label);
  assert.doesNotMatch(scenario.description + scenario.feedback.join(""), /최적|더블폴트|매치포인트!/u, `${label}: overstated or wrong wording`);
}
assert.deepEqual([21, 19, 18, 15, 14, 11, 10, 7].map(getTiebreakGradeLabel), ["S", "S", "A", "A", "B", "B", "C", "C"]);
const tiebreakPage = read("src/app/utility/tiebreak-pressure-simulator/page.tsx");
assert.match(tiebreakPage, /from "@\/lib\/tiebreak-pressure"/);
assert.match(tiebreakPage, /2026-rules-of-tennis-english\.pdf/);
assert.doesNotMatch(tiebreakPage, /멘탈 분석|타이브레이크 마스터/u);

// --- Return position: every combination, rounding, no -0, monotonic rules. ---
const combos = [];
for (const serveSpeed of Object.keys(RETURN_SPEED_OFFSETS))
  for (const serveSpin of Object.keys(RETURN_SPIN_OFFSETS))
    for (const surface of Object.keys(RETURN_SURFACE_OFFSETS))
      for (const returnStyle of Object.keys(RETURN_STYLE_OFFSETS)) combos.push({ serveSpeed, serveSpin, surface, returnStyle });
assert.equal(combos.length, 81);
for (const input of combos) {
  const result = computeReturnPosition(input);
  const label = JSON.stringify(input);
  assert.ok(Number.isFinite(result.rawMeters), label);
  assert.ok(!Object.is(result.roundedMeters, -0), `${label}: -0 would render as "0.0m 안쪽"`);
  assert.equal(result.roundedMeters * 2, Math.round(result.roundedMeters * 2), `${label}: must round to 0.5 m`);
  assert.ok(Math.abs(result.roundedMeters - result.rawMeters) <= 0.25 + 1e-9, label);
  assert.equal(result.zone, result.roundedMeters < 0 ? "inside" : result.roundedMeters === 0 ? "near" : "behind", label);
  if (result.zone === "near") assert.equal(result.headline, "베이스라인 근처", label);
  assert.doesNotMatch(result.headline, /0\.0m/, label);
  const sum = Number(result.contributions.reduce((total, item) => total + item.meters, 0).toFixed(1));
  assert.equal(sum, result.rawMeters, `${label}: shown breakdown must add up to the result`);
  assert.equal(result.contributions.length, 5);
}
const at = (input) => computeReturnPosition({ serveSpeed: "medium", serveSpin: "flat", surface: "hard", returnStyle: "neutral", ...input }).rawMeters;
assert.equal(at({}), 1.1);
assert.ok(at({ serveSpeed: "slow" }) < at({}) && at({}) < at({ serveSpeed: "fast" }), "faster serve never moves the start closer");
assert.ok(at({ returnStyle: "aggressive" }) < at({}) && at({}) < at({ returnStyle: "block" }));
assert.ok(at({ surface: "grass" }) < at({}) && at({}) < at({ surface: "clay" }));
// Raw -0.1 rounds to the line (0 m): shown as "베이스라인 근처", never "0.0m 안쪽".
const nearLine = computeReturnPosition({ serveSpeed: "slow", serveSpin: "slice", surface: "hard", returnStyle: "neutral" });
assert.equal(nearLine.rawMeters, -0.1);
assert.equal(nearLine.zone, "near");
assert.throws(() => computeReturnPosition({ serveSpeed: "warp", serveSpin: "flat", surface: "hard", returnStyle: "neutral" }), RangeError);
const returnClient = read("src/app/utility/return-position-calculator/ReturnPositionCalculatorClient.tsx");
assert.match(returnClient, /from "@\/lib\/return-position"/);
assert.match(returnClient, /computeReturnPosition/);

// --- Doubles chemistry self-check. ---
assert.equal(CHEMISTRY_QUESTIONS.length, 10);
assert.equal(new Set(CHEMISTRY_QUESTIONS.map((question) => question.id)).size, 10);
assert.equal(CHEMISTRY_MIN_SCORE, 10);
assert.equal(CHEMISTRY_MAX_SCORE, 30);
assert.deepEqual([30, 26, 25, 20, 19, 14, 13, 10].map(getChemistryGradeLabel), ["S", "S", "A", "A", "B", "B", "C", "C"]);
assert.equal(scoreChemistryAnswers(Array(10).fill(3)), 30);
assert.equal(scoreChemistryAnswers(Array(10).fill(1)), 10);
assert.throws(() => scoreChemistryAnswers(Array(9).fill(3)), RangeError);
assert.throws(() => scoreChemistryAnswers([...Array(9).fill(3), 4]), RangeError);
assert.equal(isCompleteChemistryAnswers([...Array(9).fill(2), 0]), false);
const focus = chemistryFocusItems([3, 2, 1, 3, 3, 2, 3, 1, 3, 3]);
assert.deepEqual(focus.map((item) => item.id), ["serve-roles", "tempo", "after-error"], "lowest answers first, then question order");
assert.deepEqual(chemistryFocusItems(Array(10).fill(3)), []);
assert.deepEqual(chemistryFocusItems([3, 3]), []);
const chemistryPage = read("src/app/utility/doubles-chemistry-test/page.tsx");
assert.match(chemistryPage, /from "@\/lib\/doubles-chemistry"/);
assert.match(chemistryPage, /이전 질문/);
assert.doesNotMatch(chemistryPage, /환상의 파트너|대회 출전도 적극 추천/u);

// --- Static guides: wording and rule citations. ---
const servePage = read("src/app/utility/serve-placement-mapper/page.tsx");
assert.doesNotMatch(servePage, /디유스/u);
assert.match(servePage, /2026-rules-of-tennis-english\.pdf/);
const positioningPage = read("src/app/utility/doubles-positioning-simulator/page.tsx");
assert.doesNotMatch(positioningPage, /성공률이 올라간다/u);
assert.match(positioningPage, /2026-rules-of-tennis-english\.pdf/);
const partnerPage = read("src/app/utility/partner-compatibility-check/page.tsx");
assert.match(partnerPage, /2026-rules-of-tennis-english\.pdf/);
const rotationClient = read("src/app/utility/doubles-rotation-generator/DoublesRotationClient.tsx");
assert.doesNotMatch(rotationClient, /같은 파트너가 반복되지 않게/u, "rotation copy must not promise zero partner repeats");
for (const slug of ["return-position-calculator", "serve-placement-mapper", "doubles-positioning-simulator", "partner-compatibility-check"]) {
  const layout = read(`src/app/utility/${slug}/layout.tsx`);
  assert.match(layout, /title: "[^"]*[가-힣][^"]*"/u, `${slug} layout title must be Korean`);
  assert.doesNotMatch(layout, /TennisFriends에서 제공하는 테니스 동호인 전용 도구입니다/u, `${slug} layout description is boilerplate`);
}

console.log("Tactics tools audit passed: tiebreak serve order (ITF Rule 5b), return position rounding, doubles chemistry scoring, static guide wording.");
