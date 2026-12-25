#!/usr/bin/env node

import assert from "node:assert/strict";
import { calculateInjuryRisk } from "../src/lib/injuryRiskCalc.ts";
import { calculateTension, getTensionComparison, isTensionInput, STRING_TYPE_RANGES, TENSION_MODEL_VERSION, WILSON_STYLE_BANDS } from "../src/lib/tensionCalc.ts";
import { analyzeMatch, buildMatchCountQuery, emptyMatchCounts, getMatchCountsIssue, MATCH_SMALL_SAMPLE_ATTEMPTS, MATCH_THRESHOLDS, matchCountsToInput, parseMatchCountQuery } from "../src/lib/matchAnalyzer.ts";
import { generateTrainingPlan, getSessionTypeRotation, getSessionsPerWeek, MIN_SESSION_HOURS, parseTrainingParams, trainingInputToParams } from "../src/lib/trainingPlanner.ts";
import { calculateEquipmentRecommendations } from "../src/lib/equipmentRecommendation.ts";
import { calculateCalories, calculateHydration, calculateServeVelocity, UTILITY_ESTIMATE_VERSION } from "../src/lib/utility-estimates.ts";

const baseRiskInput = {
  age: 40,
  gender: "male",
  playingFrequency: "weekly1",
  playingDuration: "1-2h",
  experience: "intermediate",
  previousInjuries: [],
  warmupRoutine: "comprehensive",
  coolDownRoutine: "comprehensive",
  equipmentAge: "new",
  courtType: "clay",
  weatherCondition: "indoor",
};

assert.throws(() => calculateInjuryRisk({ ...baseRiskInput, age: Number.NaN }), RangeError);
assert.throws(() => calculateInjuryRisk({ ...baseRiskInput, age: Infinity }), RangeError);
assert.throws(() => calculateInjuryRisk({ ...baseRiskInput, age: -1 }), RangeError);
assert.throws(() => calculateInjuryRisk({ ...baseRiskInput, age: 101 }), RangeError);
const age40 = calculateInjuryRisk(baseRiskInput);
const age50 = calculateInjuryRisk({ ...baseRiskInput, age: 50 });
assert.ok(age50.riskScore > age40.riskScore, "the 50+ boundary must not be shadowed by the 40+ branch");
assert.ok([age40.riskScore, age50.riskScore].every(Number.isFinite));
// Every answer that adds points is listed with its points, and the list sums to the total (2026-12-25).
const landingExample = calculateInjuryRisk({
  age: 45,
  playingFrequency: "weekly3",
  playingDuration: "2-3h",
  experience: "intermediate",
  previousInjuries: [],
  warmupRoutine: "basic",
  coolDownRoutine: "basic",
  equipmentAge: "1year",
  courtType: "hard",
  weatherCondition: "outdoor",
});
assert.equal(landingExample.rawScore, 110, "landing worked example raw total");
assert.equal(landingExample.riskScore, 51, "landing worked example 0-100 score");
assert.equal(landingExample.riskLevel, "high", "landing worked example band");
assert.equal(landingExample.scoredAnswers.reduce((sum, item) => sum + item.points, 0), landingExample.rawScore, "scored answers must sum to the total shown");
assert.equal(landingExample.scoredAnswers.length, 9, "every positive-point answer is listed, not only the ones with a factor sentence");
assert.ok(landingExample.scoredAnswers.some((item) => item.label === "주 3회 플레이" && item.points === 15));
assert.ok(landingExample.scoredAnswers.every((item) => item.points > 0), "zero-point answers are not listed as score-raising");
assert.ok(landingExample.preventionTips.every((tip) => !/5~10분 이상/u.test(tip)), "AHA says 5 to 10 minutes, not 'or more'");
assert.ok(landingExample.preventionTips.some((tip) => tip.includes("NHS 폭염 안내")), "the hot-weather line names its source");
const lowestRisk = calculateInjuryRisk({ ...baseRiskInput, age: 25 });
assert.equal(lowestRisk.scoredAnswers.reduce((sum, item) => sum + item.points, 0), lowestRisk.rawScore);

const tensionInput = {
  headSize: "Mid",
  stringType: "Polyester",
  playStyle: "올라운더",
  environment: "실내",
  feelPreference: "적당히",
  ntrpLevel: "3.5",
};
const first = calculateTension(tensionInput);
const second = calculateTension(tensionInput);
assert.deepEqual(first, second, "the same inputs must reproduce the same result");
assert.ok(Number.isFinite(first.tensionLb) && Number.isFinite(first.tensionKg));
assert.equal(first.tensionLb, 49, "polyester all-rounder starts at the middle of Wilson's 44-54lb range (v4)");
assert.equal(first.range, "48–50 lb (21.8–22.7kg)");
assert.equal(first.clamp, null);
assert.equal(Number(first.tensionKg.toFixed(1)), first.tensionKg);
assert.match(TENSION_MODEL_VERSION, /^tf-tension-rules-v\d+-\d{8}$/);
assert.equal(isTensionInput({ ...tensionInput, playStyle: "invalid" }), false);
assert.equal(isTensionInput({ ...tensionInput, environment: "invalid" }), false, "an old environment value must still be one of the old choices");
assert.throws(
  () => calculateTension({ ...tensionInput, playStyle: "invalid" }),
  RangeError,
);
const power = calculateTension({ ...tensionInput, playStyle: "파워형" });
const control = calculateTension({ ...tensionInput, playStyle: "컨트롤형" });
assert.ok(power.tensionLb < control.tensionLb, "power/control adjustment direction is inverted");
assert.equal(power.tensionLb, 46, "polyester power starts in Wilson's 44-49lb power band");
assert.equal(control.tensionLb, 52, "polyester control starts in Wilson's 50-54lb control band");
assert.equal(power.tensionKg, Math.round(power.tensionLb * 0.453592 * 10) / 10);
// No season adjustment: the opened Wilson guide gives none (2026-12-25).
const noEnvironment = { ...tensionInput };
delete noEnvironment.environment;
for (const environment of [undefined, "실내", "실외(여름)", "실외(겨울)", "실외(봄/가을)"]) {
  assert.equal(calculateTension({ ...noEnvironment, environment }).tensionLb, first.tensionLb, `environment ${environment} must not change the result`);
}
// Exhaustive: power/control results stay inside Wilson's bands, others inside the material range;
// natural gut follows nylon; clamping is always disclosed with the limit actually applied.
const TENSION_CHOICES = {
  headSize: ["Small", "Mid", "Oversize"],
  stringType: ["Polyester", "Multifilament", "Natural Gut", "Hybrid"],
  playStyle: ["컨트롤형", "파워형", "스핀형", "올라운더"],
  feelPreference: ["부드럽게", "적당히", "단단하게"],
  ntrpLevel: [undefined, "2.5", "3.0", "3.5", "4.0", "4.5+"],
};
let tensionCombos = 0;
for (const headSize of TENSION_CHOICES.headSize) for (const stringType of TENSION_CHOICES.stringType) for (const playStyle of TENSION_CHOICES.playStyle) for (const feelPreference of TENSION_CHOICES.feelPreference) for (const ntrpLevel of TENSION_CHOICES.ntrpLevel) {
  const input = { headSize, stringType, playStyle, feelPreference, ntrpLevel };
  const result = calculateTension(input);
  tensionCombos += 1;
  const band = playStyle === "파워형" ? WILSON_STYLE_BANDS[stringType].power : playStyle === "컨트롤형" ? WILSON_STYLE_BANDS[stringType].control : STRING_TYPE_RANGES[stringType];
  assert.ok(result.tensionLb >= band.minLb && result.tensionLb <= band.maxLb, `${JSON.stringify(input)} left its band`);
  const total = result.adjustments.reduce((sum, item) => sum + item.lb, 0);
  assert.equal(result.unclampedLb, result.startLb + total);
  if (result.unclampedLb !== result.tensionLb) {
    assert.ok(result.clamp, `${JSON.stringify(input)} was clamped without saying so`);
    assert.equal(result.clamp.limitLb, result.tensionLb);
    assert.match(result.clamp.label, /(상한|하한) \d+lb에 맞춤$/u);
    assert.ok(result.summary.includes(`${result.clamp.limitLb}lb에 맞췄습니다`), "summary must state the clamp");
  } else {
    assert.equal(result.clamp, null);
  }
  if (stringType === "Natural Gut") {
    const nylon = calculateTension({ ...input, stringType: "Multifilament" });
    assert.equal(result.tensionLb, nylon.tensionLb, "natural gut follows Wilson's nylon range (no +2lb)");
  }
}
assert.equal(tensionCombos, 864);
// Clamped example from the landing page: gut control 58 + 5 = 63 -> 60.
const clampedTension = calculateTension({ headSize: "Small", stringType: "Natural Gut", playStyle: "컨트롤형", feelPreference: "단단하게", ntrpLevel: "4.5+" });
assert.equal(clampedTension.startLb, 58);
assert.equal(clampedTension.unclampedLb, 63);
assert.equal(clampedTension.tensionLb, 60);
assert.equal(clampedTension.range, "59–60 lb (26.8–27.2kg)");
assert.equal(clampedTension.clamp?.label, "Wilson 컨트롤 구간 상한 60lb에 맞춤");
// The comparison table shows the adjustment actually applied when a style hits its limit.
const clampedComparison = getTensionComparison({ headSize: "Small", stringType: "Polyester", playStyle: "올라운더", feelPreference: "단단하게", ntrpLevel: "4.0" });
const spinRow = clampedComparison.find((row) => row.style === "스핀형");
assert.ok(spinRow?.clamped, "spin row hits the polyester material limit");
assert.match(spinRow.description, /재질 범위 상한 54lb에 맞춤/u);
assert.match(spinRow.description, /실제 적용 \+4lb/u, "the table must show +4lb actually applied, not the nominal +5lb");
assert.ok(clampedComparison.filter((row) => !row.clamped).every((row) => !row.description.includes("맞춤")));

const matchInput = {
  matchType: "singles",
  duration: 60,
  sets: 2,
  games: [6, 4],
  points: { won: 50, lost: 40 },
  serves: { firstServeIn: 30, firstServeTotal: 50, secondServeIn: 15, secondServeTotal: 20, aces: 4, doubleFaults: 2 },
  returns: { firstServeReturnWon: 10, firstServeReturnTotal: 30, secondServeReturnWon: 8, secondServeReturnTotal: 15 },
  winners: { forehand: 10, backhand: 6, volley: 3, overhead: 1 },
  errors: { forehand: 8, backhand: 5, volley: 2, overhead: 1 },
  netPlay: { approaches: 12, volleysWon: 6, volleysLost: 4 },
  mental: { breakPointsWon: 3, breakPointsFaced: 7, tiebreakWon: 0, tiebreakLost: 0 },
};
const match = analyzeMatch(matchInput);
assert.ok(Number.isFinite(match.overallScore) && match.overallScore >= 0 && match.overallScore <= 100);
assert.ok(Object.values(match.statistics).every(Number.isFinite));
assert.throws(() => analyzeMatch({ ...matchInput, duration: Number.NaN }), RangeError);
assert.throws(() => analyzeMatch({ ...matchInput, serves: { ...matchInput.serves, firstServeIn: 51 } }), RangeError);
// Metrics with no recorded attempts are excluded, never scored as 0% or 100% (2026-12-24).
const serveOnly = analyzeMatch(matchCountsToInput({ ...emptyMatchCounts(), fsIn: 30, fsTotal: 50 }));
assert.deepEqual(serveOnly.availableMetrics, ["servePercentage"]);
assert.equal(serveOnly.overallScore, 80, "30/50 first serves (60%) = 20 of 25 points, scaled to 100");
assert.ok(serveOnly.weaknesses.every((line) => line.includes("첫 서브")), "no weakness for unrecorded metrics");
const netWinsOnly = analyzeMatch(matchCountsToInput({ ...emptyMatchCounts(), netWon: 4, netLost: 4 }));
assert.equal(netWinsOnly.statistics.netPlaySuccess, 50, "net losses must count toward net points");
assert.throws(() => analyzeMatch(matchCountsToInput(emptyMatchCounts())), RangeError, "an all-zero record has nothing to summarise");
assert.equal(match.availableMetrics.length, 5);
assert.equal(parseMatchCountQuery(new URLSearchParams("fsIn=1")), null, "every count parameter is required");
assert.equal(parseMatchCountQuery(new URLSearchParams(buildMatchCountQuery({ ...emptyMatchCounts(), fsIn: -1 }))), null);
assert.deepEqual(parseMatchCountQuery(new URLSearchParams(buildMatchCountQuery({ ...emptyMatchCounts(), fsIn: 3, fsTotal: 5 }))), { ...emptyMatchCounts(), fsIn: 3, fsTotal: 5 });
assert.ok(!("physical" in match.recommendations), "no generic physical or injury-prevention lines");
// Winners with zero errors: the ratio is undefined, and the reason given must say so (2026-12-25).
const winnersOnlyCounts = { ...emptyMatchCounts(), wFh: 10 };
assert.throws(() => analyzeMatch(matchCountsToInput(winnersOnlyCounts)), /winners without errors/u);
assert.equal(getMatchCountsIssue(winnersOnlyCounts), "winners-without-errors", "winners-only must not be reported as 'no attempts'");
assert.equal(getMatchCountsIssue(emptyMatchCounts()), "nothing-recorded");
assert.equal(getMatchCountsIssue({ ...emptyMatchCounts(), fsIn: 3 }), "success-exceeds-attempts");
assert.equal(getMatchCountsIssue({ ...emptyMatchCounts(), fsIn: 3, fsTotal: 5 }), null);
const winnersAndServe = analyzeMatch(matchCountsToInput({ ...winnersOnlyCounts, fsIn: 30, fsTotal: 50 }));
assert.deepEqual(winnersAndServe.availableMetrics, ["servePercentage"]);
assert.deepEqual(
  winnersAndServe.excludedMetrics.find((item) => item.key === "winnerErrorRatio"),
  { key: "winnerErrorRatio", reason: "no-errors" },
  "the ratio is excluded because errors are 0, not because attempts are 0",
);
assert.ok(winnersAndServe.excludedMetrics.filter((item) => item.key !== "winnerErrorRatio").every((item) => item.reason === "no-attempts"));
assert.equal(serveOnly.excludedMetrics.find((item) => item.key === "winnerErrorRatio")?.reason, "no-attempts", "no winners and no errors is a plain no-attempts exclusion");
// One threshold set: weakness, practice topic and goal all use the 80%-of-points band; strength uses the full-points band.
assert.deepEqual(MATCH_THRESHOLDS.servePercentage, { strength: 70, target: 60 });
const serve57 = analyzeMatch(matchCountsToInput({ ...emptyMatchCounts(), fsIn: 57, fsTotal: 100 }));
assert.equal(serve57.grade, "D");
assert.equal(serve57.weaknesses.length, 1, "a D on first serve alone must list first serve as below the cutoff");
assert.equal(serve57.nextMatchGoals.length, 1);
assert.equal(serve57.improvements.length, 1);
assert.equal(serveOnly.weaknesses.length, 0, "60% meets the 60% target");
assert.equal(serveOnly.nextMatchGoals.length, 0, "weakness and goal lists agree at the cutoff");
for (const sample of [match, serveOnly, serve57, winnersAndServe, netWinsOnly]) {
  assert.equal(sample.weaknesses.length, sample.nextMatchGoals.length, "every weakness has a goal and vice versa");
  assert.equal(sample.weaknesses.length, sample.improvements.length);
}
const serve72 = analyzeMatch(matchCountsToInput({ ...emptyMatchCounts(), fsIn: 72, fsTotal: 100 }));
assert.equal(serve72.grade, "A");
assert.equal(serve72.strengths.length, 1, "the full-points band is listed as a strength");
// Small-sample note: attempts below the site's own threshold are flagged.
assert.equal(MATCH_SMALL_SAMPLE_ATTEMPTS, 10);
const oneBreakPoint = analyzeMatch(matchCountsToInput({ ...emptyMatchCounts(), bpWon: 1, bpChances: 1 }));
assert.deepEqual(oneBreakPoint.smallSampleMetrics, ["breakPointConversion"]);
assert.equal(oneBreakPoint.attempts.breakPointConversion, 1);
assert.deepEqual(serve57.smallSampleMetrics, [], "100 first serves is not a small sample");
assert.equal(winnersAndServe.attempts.servePercentage, 50);

const trainingInput = {
  currentLevel: "intermediate",
  playStyle: "all-round",
  goals: ["consistency"],
  availableTime: { weekly: 4, sessionLength: 1 },
  focusAreas: ["serve"],
  physicalCondition: "good",
  experience: 3,
};
const training = generateTrainingPlan(trainingInput);
assert.ok(Number.isInteger(training.duration) && training.duration > 0);
assert.ok(training.weeklySchedule.every((week) => week.sessions.length === 4));
assert.throws(() => generateTrainingPlan({ ...trainingInput, availableTime: { weekly: 4, sessionLength: 0 } }), RangeError);
assert.throws(() => generateTrainingPlan({ ...trainingInput, experience: Infinity }), RangeError);

// Session-minutes rule: warm-up + practice items + leftover block + cool-down always add up to the session length.
assert.equal(MIN_SESSION_HOURS, 0.5);
assert.throws(() => generateTrainingPlan({ ...trainingInput, availableTime: { weekly: 4, sessionLength: 0.4 } }), RangeError, "sessions shorter than 30 minutes are rejected");
assert.equal(parseTrainingParams(new URLSearchParams("level=intermediate&style=all-round&condition=good&weekly=4&session=0.1&experience=1")), null, "a 6-minute session URL is rejected");
for (const currentLevel of ["beginner", "intermediate", "advanced", "expert"]) {
  for (const playStyle of ["aggressive", "all-round"]) {
    for (const sessionLength of [0.5, 0.55, 0.75, 1, 1.25, 1.5, 2, 3]) {
      for (const multiple of [1, 2, 3, 4, 5, 8]) {
        const plan = generateTrainingPlan({ ...trainingInput, currentLevel, playStyle, availableTime: { weekly: sessionLength * multiple, sessionLength } });
        const sessionMinutes = Math.round(sessionLength * 60);
        for (const week of plan.weeklySchedule) {
          assert.equal(week.sessions.length, Math.min(7, multiple));
          for (const session of week.sessions) {
            const kinds = session.exercises.map((exercise) => exercise.kind);
            assert.equal(kinds[0], "warmup");
            assert.equal(kinds.at(-1), "cooldown");
            assert.equal(session.exercises.reduce((sum, exercise) => sum + exercise.duration, 0), sessionMinutes, `${currentLevel} ${session.type} ${sessionMinutes}min items must fill the session`);
            assert.ok(session.exercises.every((exercise) => exercise.duration > 0));
            assert.ok(session.exercises.filter((exercise) => exercise.kind === "free").every((exercise) => exercise.duration >= 5), "leftover block is at least 5 minutes");
          }
        }
      }
    }
  }
}
const exampleSessions = generateTrainingPlan({ ...trainingInput, physicalCondition: "average", availableTime: { weekly: 4.5, sessionLength: 1.5 } }).weeklySchedule[0].sessions;
assert.deepEqual(exampleSessions.map((session) => session.day), ["월요일", "수요일", "토요일"]);
assert.deepEqual(exampleSessions.map((session) => session.intensity), ["medium", "medium", "medium"]);
assert.deepEqual(
  exampleSessions.map((session) => session.exercises.map((exercise) => `${exercise.name}:${exercise.duration}`)),
  [
    ["워밍업:10", "포핸드 방향·스핀 바꾸기 연습:25", "서브 연습:15", "자유 랠리·마무리:35", "쿨다운:5"],
    ["워밍업:10", "포지셔닝 연습:20", "자유 랠리·마무리:55", "쿨다운:5"],
    ["워밍업:10", "코트 이동 연습:15", "지구력 훈련:20", "자유 랠리·마무리:40", "쿨다운:5"],
  ],
  "landing example (intermediate, 4.5h, 1.5h sessions) matches the lib",
);
// Rotation rule as stated on the landing FAQ and the result page.
assert.equal(getSessionsPerWeek(10, 1), 7, "at most seven sessions a week");
assert.equal(getSessionsPerWeek(4, 1.5), 2);
const typesFor = (sessionsPerWeek, week) => generateTrainingPlan({ ...trainingInput, availableTime: { weekly: sessionsPerWeek, sessionLength: 1 } }).weeklySchedule[week - 1]?.sessions.map((session) => session.type);
for (let week = 1; week <= 8; week += 1) {
  assert.deepEqual(typesFor(1, week), ["technical"], "one session a week is always technical");
  assert.deepEqual(typesFor(2, week), ["technical", "tactical"], "two sessions a week never include physical");
  assert.deepEqual(typesFor(3, week), ["technical", "tactical", "physical"]);
  assert.equal(typesFor(4, week).includes("match"), week % 2 === 0, "match only in even weeks with 4+ sessions");
  assert.equal(typesFor(4, week).includes("recovery"), week === 3, "with 4 sessions recovery appears only in odd multiples of 3");
  assert.equal(typesFor(5, week).includes("recovery"), week % 3 === 0, "with 5+ sessions recovery appears every multiple of 3");
}
assert.deepEqual(getSessionTypeRotation(6), ["technical", "tactical", "physical", "match", "recovery"]);
const beginnerLong = generateTrainingPlan({ ...trainingInput, currentLevel: "beginner", availableTime: { weekly: 2, sessionLength: 1 } });
assert.equal(beginnerLong.duration, 18, "beginner under 3h a week runs 18 weeks");
assert.equal(beginnerLong.weeklySchedule[8].sessions.length, 2);
assert.ok(!generateTrainingPlan(trainingInput).weeklySchedule.some((week) => week.goals.includes("목표 달성")), "no outcome-claiming weekly badge");
assert.ok(!JSON.stringify(generateTrainingPlan(trainingInput)).includes("고급 포핸드"), "intermediate plan does not label drills as advanced");
assert.equal(
  parseTrainingParams(trainingInputToParams({ ...trainingInput, goals: ["기본기 향상"] }))?.goals[0],
  "기본기 향상",
  "chosen goals survive the URL so the result page can show them",
);

const equipmentInput = {
  skillLevel: "intermediate",
  playStyle: "all-round",
  budget: "medium",
  racketHeadSize: "mid-plus",
  weight: "medium",
  gripSize: "4-1/4",
  stringType: "hybrid",
  courtType: "hard",
  age: 35,
  previousInjuries: [],
};
const equipmentFirst = calculateEquipmentRecommendations(equipmentInput);
const equipmentSecond = calculateEquipmentRecommendations(equipmentInput);
assert.deepEqual(equipmentFirst, equipmentSecond, "equipment calculation mutated its catalog");
assert.ok(Object.values(equipmentFirst.totalBudget).every(Number.isFinite));
assert.throws(() => calculateEquipmentRecommendations({ ...equipmentInput, age: Infinity }), RangeError);

assert.equal(calculateCalories({ weightKg: 70, minutes: 60, mets: 7.3 }), 511);
assert.throws(() => calculateCalories({ weightKg: -70, minutes: 60, mets: 7.3 }), RangeError);
assert.throws(() => calculateCalories({ weightKg: 70, minutes: Infinity, mets: 7.3 }), RangeError);

const hydration = calculateHydration({ weightKg: 70, durationMinutes: 90, temperatureC: 24, intensityAdjustment: 120, sweatAdjustment: 120 });
assert.ok(Object.values(hydration).filter((value) => typeof value === "number").every(Number.isFinite));
assert.throws(() => calculateHydration({ weightKg: 0, durationMinutes: 90, temperatureC: 24, intensityAdjustment: 120, sweatAdjustment: 120 }), RangeError);

const serve = calculateServeVelocity({ distanceM: 18.5, timeSeconds: 0.62, contactHeightM: 2.6, launchAngleDegrees: 6 });
assert.ok(Object.values(serve).filter((value) => typeof value === "number").every(Number.isFinite));
assert.throws(() => calculateServeVelocity({ distanceM: -1, timeSeconds: 0.62, contactHeightM: 2.6, launchAngleDegrees: 6 }), RangeError);
assert.throws(() => calculateServeVelocity({ distanceM: 18.5, timeSeconds: 0, contactHeightM: 2.6, launchAngleDegrees: 6 }), RangeError);
assert.match(UTILITY_ESTIMATE_VERSION, /^tf-inline-estimates-v\d+-\d{8}$/);

// Ranking flow simulator (batch 75): editorial model, direction of gap fixed.
{
  const { simulateRanking, matchPointDelta, RANKING_SIM_VERSION } = await import("../src/lib/rankingSim.ts");
  assert.match(RANKING_SIM_VERSION, /^tf-ranking-sim-v\d+-\d{8}$/);
  // Beating a higher-ranked opponent (smaller number) earns more than beating a lower-ranked one.
  assert.equal(matchPointDelta(800, { opponentRank: 700, result: "win", level: "local" }), 32);
  assert.equal(matchPointDelta(800, { opponentRank: 900, result: "win", level: "local" }), 28);
  // Losing to a lower-ranked opponent costs more than losing to a higher-ranked one.
  assert.equal(matchPointDelta(800, { opponentRank: 700, result: "loss", level: "local" }), -8);
  assert.equal(matchPointDelta(800, { opponentRank: 900, result: "loss", level: "local" }), -12);
  assert.equal(matchPointDelta(800, { opponentRank: 700, result: "win", level: "national" }), 64);
  // Gap adjustment is capped, so huge rank inputs stay bounded.
  assert.equal(matchPointDelta(100000, { opponentRank: 1, result: "win", level: "national" }), 80);
  assert.equal(matchPointDelta(1, { opponentRank: 100000, result: "loss", level: "national" }), -40);
  assert.ok(matchPointDelta(1, { opponentRank: 100000, result: "win", level: "local" }) >= 1);
  assert.ok(matchPointDelta(100000, { opponentRank: 1, result: "loss", level: "local" }) <= -1);
  // No matches: predicted rank equals current rank, even for a top-50 rank (old floor of 50 removed).
  const none = simulateRanking(10, 500, []);
  assert.equal(none.predictedRank, 10);
  assert.equal(none.winRate, null);
  assert.equal(none.targetRank, 1);
  assert.equal(none.pointsToTarget, 27);
  assert.equal(simulateRanking(1, 0, []).targetRank, null);
  // Points never go below zero and predicted rank stays inside 1..100000.
  const losses = simulateRanking(1, 5, [{ opponentRank: 100000, result: "loss", level: "national" }, { opponentRank: 100000, result: "loss", level: "national" }]);
  assert.equal(losses.points, 0);
  assert.equal(losses.pointChange, -5);
  assert.equal(losses.predictedRank, 3);
  const run = simulateRanking(800, 250, [{ opponentRank: 700, result: "win", level: "local" }, { opponentRank: 900, result: "loss", level: "regional" }]);
  assert.deepEqual(run.deltas, [32, -18]);
  assert.equal(run.points, 264);
  assert.equal(run.predictedRank, 795);
  assert.equal(run.targetRank, 500);
  assert.equal(run.winRate, 50);
  assert.throws(() => simulateRanking(0, 10, []), RangeError);
  assert.throws(() => simulateRanking(10, -1, []), RangeError);
  assert.throws(() => simulateRanking(10, 10, [{ opponentRank: 1.5, result: "win", level: "local" }]), RangeError);
}

// Court booking flow demo (batch 75): no personal data in the URL, required choices checked.
{
  const demo = await import("../src/lib/court-booking-demo.ts");
  const today = "2026-12-25";
  const good = { court: "a", date: "2026-12-26", time: "18:30", duration: "1.5", players: "4" };
  assert.equal(demo.getCourtBookingDemoIssue(good, today), null);
  assert.match(demo.getCourtBookingDemoIssue({ ...good, time: "" }, today), /\uC2DC\uC791 \uC2DC\uAC04/u);
  assert.match(demo.getCourtBookingDemoIssue({ ...good, court: "" }, today), /\uC608\uC2DC \uCF54\uD2B8/u);
  assert.notEqual(demo.getCourtBookingDemoIssue({ ...good, date: "2026-12-24" }, today), null);
  assert.notEqual(demo.getCourtBookingDemoIssue({ ...good, date: "2026-02-30" }, today), null);
  assert.notEqual(demo.getCourtBookingDemoIssue({ ...good, duration: "3" }, today), null);
  assert.notEqual(demo.getCourtBookingDemoIssue({ ...good, players: "5" }, today), null);
  const query = demo.courtBookingDemoToParams(good);
  assert.deepEqual([...new URLSearchParams(query).keys()].sort(), ["court", "date", "duration", "players", "time"]);
  assert.deepEqual(demo.parseCourtBookingDemoParams(new URLSearchParams(query)), good);
  assert.equal(demo.parseCourtBookingDemoParams(new URLSearchParams("court=z&date=2026-12-26&time=18:30&duration=1&players=2")), null);
  assert.equal(demo.parseCourtBookingDemoParams(new URLSearchParams("")), null);
  assert.equal(demo.getDemoEndTime("18:30", "1.5"), "20:00");
  assert.equal(demo.getDemoEndTime("22:00", "2"), "\uB2E4\uC74C \uB0A0 00:00");
  // Local date, not the UTC date from toISOString (KST 08:00 on Dec 25 is still Dec 24 in UTC).
  assert.equal(demo.localDateString(new Date(2026, 11, 25, 8, 0)), "2026-12-25");
  assert.equal(demo.DEMO_TIMES[0], "06:00");
  assert.equal(demo.DEMO_TIMES.at(-1), "22:00");
  assert.ok(demo.DEMO_COURTS.every((court) => !/\d+,?\d*\uC6D0|\uC11C\uC6B8/u.test(JSON.stringify(court))), "demo courts carry no price or real location");
}

console.log("Utility boundary audit passed.");
