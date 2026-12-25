import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  SHOT_MAX_SCORE,
  SHOT_MIN_SCORE,
  SHOT_POINT_LABELS,
  SHOT_SITUATIONS,
  countRiskyAnswers,
  countSuggestedMatches,
  getShotSelectionSummary,
  pointsForChoice,
  scoreShotAnswers,
  suggestedChoiceIndex,
} from "../src/lib/shot-selection.ts";
import {
  buildReviewText,
  countChecked,
  createCategories,
  parseCount,
  summarizeServeCounts,
} from "../src/lib/match-video-review.ts";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const ITF_PDF = /2026-rules-of-tennis-english\.pdf/;

// --- Shot selection quiz: editorial 3/2/1 points, scoring and wording. ---
assert.equal(SHOT_SITUATIONS.length, 8);
assert.equal(SHOT_MAX_SCORE, 24);
assert.equal(SHOT_MIN_SCORE, 8);
assert.equal(new Set(SHOT_SITUATIONS.map((s) => s.id)).size, 8);
SHOT_SITUATIONS.forEach((situation, index) => {
  const label = `Q${situation.id}`;
  assert.deepEqual([...situation.points].sort(), [1, 2, 3], `${label}: points must be one each of 3/2/1`);
  assert.equal(new Set(situation.choices).size, 3, `${label}: choices must differ`);
  situation.points.forEach((pts, choice) => {
    assert.ok(situation.feedback[choice].startsWith(SHOT_POINT_LABELS[pts]), `${label}: feedback ${choice} must start with "${SHOT_POINT_LABELS[pts]}"`);
    assert.equal(pointsForChoice(index, choice), pts);
  });
  assert.equal(situation.points[suggestedChoiceIndex(index)], 3);
  assert.doesNotMatch(situation.scene + situation.detail + situation.feedback.join(""), /최적|프로급|성공률이 (?:높|낮)|미스 확률/u, `${label}: overstated wording`);
});
const best = SHOT_SITUATIONS.map((_, i) => suggestedChoiceIndex(i));
const worst = SHOT_SITUATIONS.map((s) => s.points.indexOf(1));
assert.equal(scoreShotAnswers(best), 24);
assert.equal(scoreShotAnswers(worst), 8);
assert.equal(countSuggestedMatches(best), 8);
assert.equal(countSuggestedMatches(worst), 0);
// Old bug: every non-best pick scored 1 and was called "차선". Now the 2-point option scores 2.
const middle = SHOT_SITUATIONS.map((s) => s.points.indexOf(2));
assert.equal(scoreShotAnswers(middle), 16);
assert.throws(() => scoreShotAnswers(best.slice(1)), RangeError);
assert.throws(() => pointsForChoice(0, 3), RangeError);
assert.throws(() => pointsForChoice(8, 0), RangeError);
// The summary is chosen from the match count, not the total score.
assert.throws(() => getShotSelectionSummary(best.slice(1)), RangeError);
assert.throws(() => getShotSelectionSummary([...best.slice(1), 3]), RangeError);
// Old bug: eight 2-point answers (16 points, 0/8 matches) were told "절반 이상이 권하는 선택과 같았습니다"
// and "1점을 받은 상황부터" although no answer scored 1.
const middleSummary = getShotSelectionSummary(middle);
assert.equal(countSuggestedMatches(middle), 0);
assert.equal(countRiskyAnswers(middle), 0);
assert.doesNotMatch(middleSummary, /절반/u, "0/8 matches must not be called half or more");
assert.doesNotMatch(middleSummary, /1점을 받은|1점\)을 한/u, "no 1-point answers, so no 1-point advice");
assert.match(middleSummary, /같은 답은 없었습니다/u);
assert.doesNotMatch(getShotSelectionSummary(best), /다른 선택을 한|1점\)을 한/u, "8/8 must not point to differing answers");
assert.match(getShotSelectionSummary(best), /모두/u);
assert.match(getShotSelectionSummary(worst), /1점\)을 한 8가지 상황/u);
// Exhaustive check over all 3^8 answer sets: the summary must agree with the match and 1-point counts.
const situationCount = SHOT_SITUATIONS.length;
let combos = 0;
for (let code = 0; code < 3 ** situationCount; code += 1) {
  const answers = [];
  for (let i = 0, rest = code; i < situationCount; i += 1, rest = Math.floor(rest / 3)) answers.push(rest % 3);
  const matches = countSuggestedMatches(answers);
  const risky = countRiskyAnswers(answers);
  const summary = getShotSelectionSummary(answers);
  const where = `answers ${answers.join("")} (score ${scoreShotAnswers(answers)}, matches ${matches}, risky ${risky})`;
  assert.doesNotMatch(summary, /절반 이상|대부분|프로|마스터|초보|등급|NaN|undefined/u, where);
  assert.equal(/절반을 넘었/u.test(summary), matches * 2 > situationCount && matches < situationCount, `${where}: "절반을 넘었" iff more than half matched`);
  assert.equal(/꼭 절반/u.test(summary), matches * 2 === situationCount, `${where}: "꼭 절반" iff exactly half matched`);
  assert.equal(/모두 이 도구가 권하는 선택과 같았/u.test(summary), matches === situationCount, `${where}: "모두" iff 8/8`);
  assert.equal(/같은 답은 없었/u.test(summary), matches === 0, `${where}: "없었" iff 0 matches`);
  if (matches > 0 && matches < situationCount) assert.match(summary, new RegExp(`${situationCount}가지 중 ${matches}가지`, "u"), `${where}: must state the match count`);
  assert.equal(/1점\)을 한 \d가지/u.test(summary), risky > 0 && matches < situationCount, `${where}: 1-point advice iff a 1-point answer exists`);
  if (risky > 0) assert.match(summary, new RegExp(`1점\\)을 한 ${risky}가지 상황`, "u"), `${where}: 1-point count`);
  assert.equal(/1점\)은 없었/u.test(summary), risky === 0 && matches < situationCount, `${where}: "1점은 없었" iff no 1-point answer`);
  combos += 1;
}
assert.equal(combos, 6561);
const shotPage = read("src/app/utility/shot-selection-trainer/page.tsx");
const shotLib = read("src/lib/shot-selection.ts");
assert.match(shotPage, /from "@\/lib\/shot-selection"/);
assert.match(shotLib, ITF_PDF);
assert.match(shotPage, /ITF_RULES_URL/);
assert.match(shotPage, /getShotSelectionSummary\(answers\)/, "summary must be built from the answers, not the score");
assert.match(shotPage, /ref=\{nextButtonRef\}/, "focus must move to the next button after an answer");
assert.match(shotPage, /nextButtonRef\.current\?\.focus\(\)/);
assert.doesNotMatch(shotPage, /프로급|체스 마스터|전략 초보|Shot IQ|최적/u);
assert.doesNotMatch(shotPage, /from-red-500|to-orange-500|text-yellow-400/u, "white text on red-500/orange-500 is below 4.5:1");
const shotLayout = read("src/app/utility/shot-selection-trainer/layout.tsx");
assert.doesNotMatch(shotLayout, /최적/u);

// --- Match video review: 20 checkpoints, user-entered serve counts only. ---
const categories = createCategories();
assert.equal(categories.length, 4);
assert.equal(countChecked(categories).total, 20);
assert.equal(new Set(categories.flatMap((c) => c.checkpoints.map((cp) => cp.id))).size, 20);
for (const cp of categories.flatMap((c) => c.checkpoints)) assert.doesNotMatch(cp.label, /\d+\s*%/u, `${cp.id}: no invented threshold`);
assert.deepEqual(parseCount(""), { ok: true, value: null });
assert.deepEqual(parseCount(" 12 "), { ok: true, value: 12 });
for (const bad of ["-1", "1.5", "abc", "1000", "1e2"]) assert.equal(parseCount(bad).ok, false, bad);
assert.deepEqual(summarizeServeCounts({ firstServeAttempts: "", firstServesIn: "", doubleFaults: "" }), { status: "empty" });
const serve = summarizeServeCounts({ firstServeAttempts: "40", firstServesIn: "24", doubleFaults: "3" });
assert.equal(serve.status, "ok");
assert.equal(serve.firstServeInPercent, 60);
assert.equal(summarizeServeCounts({ firstServeAttempts: "3", firstServesIn: "2", doubleFaults: "" }).firstServeInPercent, 67);
assert.equal(summarizeServeCounts({ firstServeAttempts: "0", firstServesIn: "0", doubleFaults: "" }).firstServeInPercent, null, "0/0 must not become NaN%");
assert.equal(summarizeServeCounts({ firstServeAttempts: "10", firstServesIn: "", doubleFaults: "" }).firstServeInPercent, null);
assert.equal(summarizeServeCounts({ firstServeAttempts: "10", firstServesIn: "11", doubleFaults: "" }).status, "invalid");
assert.equal(summarizeServeCounts({ firstServeAttempts: "x", firstServesIn: "1", doubleFaults: "" }).status, "invalid");
const info = { opponent: "  김OO ", date: "2026-12-20", score: "", court: "하드" };
categories[0].checkpoints[1].checked = true;
categories[2].checkpoints[0].note = " 2세트 3게임 ";
const text = buildReviewText(info, categories, serve);
assert.match(text, /상대: 김OO\n/);
assert.match(text, /스코어: 미입력/);
assert.match(text, /체크한 항목: 1\/20/);
assert.match(text, /첫 서브: 40번 중 24번 들어감 \(60%\)/);
assert.match(text, /더블 폴트: 3번/);
assert.match(text, /✓ 세컨드 서브 뒤/);
assert.match(text, /- 짧은 공이 왔을 때 앞으로 들어갔다: 2세트 3게임\n/);
assert.doesNotMatch(text, /종합 점수|null|undefined|NaN/u);
const emptyText = buildReviewText(info, createCategories(), { status: "empty" });
assert.doesNotMatch(emptyText, /첫 서브:|더블 폴트:/u, "no serve line when nothing was entered");
const videoPage = read("src/app/utility/match-video-review-template/page.tsx");
assert.match(videoPage, /from "@\/lib\/match-video-review"/);
assert.match(videoPage, /ok = document\.execCommand\("copy"\)/, "copy fallback must check execCommand's result");
assert.match(videoPage, /copyState === "failed"/, "copy failure must be shown, not reported as success");
assert.match(videoPage, /type="checkbox"/);
assert.match(read("src/lib/match-video-review.ts"), ITF_PDF);
assert.match(videoPage, /href=\{ITF_RULES_URL\}/);
assert.match(videoPage, /href=\{LTA_STATS_URL\}/);
assert.doesNotMatch(videoPage, /종합 점수|50% 이상|리뷰 저장/u);
assert.doesNotMatch(videoPage, /from-fuchsia-500 to-pink-500 text-white|bg-gradient-to-r from-fuchsia-500/u, "white text on fuchsia-500/pink-500 is below 4.5:1");

// --- Static guides: sources, honest scope, routine length. ---
const wallPage = read("src/app/utility/practice-wall-drill-planner/page.tsx");
const minutes = [...wallPage.matchAll(/title: "\d구간 · (\d+)분/gu)].map((m) => Number(m[1]));
assert.deepEqual(minutes, [5, 10, 5, 5]);
assert.equal(minutes.reduce((a, b) => a + b, 0), 25, "routine must add up to the 25 minutes the card promises");
assert.match(wallPage, ITF_PDF);
assert.match(wallPage, /0\.914m/);
const rallyPage = read("src/app/utility/rally-consistency-tracker/page.tsx");
assert.match(rallyPage, ITF_PDF);
assert.match(rallyPage, /규칙 12/);
const errorPage = read("src/app/utility/unforced-error-audit/page.tsx");
assert.match(errorPage, /lta\.org\.uk\/fan-zone\/tennis-stats-explained/);
assert.match(errorPage, /작업 기준/u, "error types must be labelled as the site's working definitions");
for (const page of [wallPage, rallyPage, errorPage]) {
  assert.match(page, /입력·계산·저장 기능은 없/u, "static guides must say they store nothing");
  assert.doesNotMatch(page, /실시간|AI 분석|자동 추적/u);
}
for (const slug of ["match-video-review-template", "practice-wall-drill-planner", "rally-consistency-tracker", "shot-selection-trainer", "unforced-error-audit"]) {
  const layout = read(`src/app/utility/${slug}/layout.tsx`);
  assert.match(layout, /title: "[^"]*[가-힣][^"]*"/u, `${slug} layout title must be Korean`);
  assert.doesNotMatch(layout, /TennisFriends에서 제공하는 테니스 동호인 전용 도구입니다/u, `${slug} layout description is boilerplate`);
}

// --- Reading guides (court surface, weekly time, adult beginner): readable in dark mode. ---
// globals.css re-colours .dark text only inside @layer base, so text-gray-900/700/600 utilities stay dark.
// Dark text must sit on a light card (a bg-* class on its section), or carry its own dark: text colour.
for (const slug of ["court-surface-advisor", "tennis-time-availability-planner", "adult-beginner-roadmap"]) {
  const page = read(`src/app/utility/${slug}/page.tsx`);
  for (const match of page.matchAll(/<section\b[^>]*>/gu)) {
    const tag = match[0];
    const sectionStart = match.index;
    const nextSection = page.indexOf("<section", sectionStart + 1);
    const body = page.slice(sectionStart, nextSection === -1 ? undefined : nextSection);
    const hasCard = /className="[^"]*\bbg-(?:white|gray-50|amber-50|gradient-to-[a-z]+)\b/u.test(tag);
    const heading = body.match(/<h2\b[^>]*>([^<]*)/u)?.[1]?.trim() ?? "(no h2)";
    if (!hasCard) {
      // Text inside a child card (article/aside with its own light background) is fine.
      const bare = body.replace(/<(article|aside)\b[^>]*className="[^"]*\bbg-(?:white|gray-50)\b[^"]*"[^>]*>[\s\S]*?<\/\1>/gu, "");
      for (const cls of bare.matchAll(/className="([^"]*\btext-gray-(?:900|800|700|600)\b[^"]*)"/gu)) {
        assert.match(cls[1], /\bdark:text-/u, `${slug} "${heading}": dark text outside a card needs a dark: text colour`);
      }
    }
  }
  assert.doesNotMatch(page, /uppercase tracking-\[0\.18em\][^>]*>(?:Strategy|Planning Utility|Beginner Utility)</u, `${slug}: hero label must be Korean`);
}
const surfacePage = read("src/app/utility/court-surface-advisor/page.tsx");
assert.doesNotMatch(surfacePage, /대부분 이런 측정을 받은 기록이 없/u, "unsourced claim about local courts");
assert.doesNotMatch(surfacePage, /www\.itftennis\.com\/en\/about-us\/tennis-tech\/classified-surfaces/u, "use the world.tennis address, not the redirecting one");
const timePage = read("src/app/utility/tennis-time-availability-planner/page.tsx");
assert.ok((timePage.match(/TennisFriends 편집 제안/gu) ?? []).length >= 3, "plan examples, steps and checklist must each be labelled as editorial");
assert.match(timePage, /섞어서 채워도 됩니다/u);
const beginnerPage = read("src/app/utility/adult-beginner-roadmap/page.tsx");
assert.doesNotMatch(beginnerPage, /처음부터 함께 다룹니다|피로해질 수 있습니다/u, "unsourced beginner claims");
assert.match(beginnerPage, /2021년 지역 사례/u);

// --- Index cards must match what the tools do. ---
const indexPage = read("src/app/utility/page.tsx");
const card = (id) => indexPage.slice(indexPage.indexOf(`id: "${id}"`), indexPage.indexOf("category:", indexPage.indexOf(`id: "${id}"`)));
assert.match(card("shot-selection-trainer"), new RegExp(`${SHOT_MAX_SCORE}점 만점`));
assert.match(card("shot-selection-trainer"), new RegExp(`${SHOT_SITUATIONS.length}가지 상황`));
assert.match(card("match-video-review-template"), /20개 항목/);
assert.match(card("practice-wall-drill-planner"), /총 25분/);

console.log("Analysis tools audit passed: shot selection 3/2/1 scoring and match-count summary, reading-guide dark-mode surfaces, video review serve counts and copy text, static guide sources and routine length.");
