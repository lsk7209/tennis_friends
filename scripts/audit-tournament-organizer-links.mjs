import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const dir = read("src/app/utility/page.tsx");
const layout = read("src/app/utility/tournament-schedule/layout.tsx");
const page = read("src/app/utility/tournament-schedule/page.tsx");
const board = read("src/app/utility/tournament-schedule/TournamentScheduleClient.tsx");
const contracts = read("src/lib/utility-contracts.ts");

const card = dir.slice(dir.indexOf('id: "tournament-schedule"'), dir.indexOf('id: "ranking-calculator"'));
assert.match(card, /테니스 대회 공식 일정·참가 안내/);
assert.doesNotMatch(card, /참가 신청|필터 검색/);
assert.match(contracts, /STATIC_REFERENCE_TOOLS\s*=\s*new Set\(\[[^\]]*"tournament-schedule"/);
assert.match(page, /path:\s*"\/utility\/tournament-schedule"/);
assert.match(layout, /canonical:\s*"https:\/\/tennisfrens\.com\/utility\/tournament-schedule"/);

const organizers = [...board.matchAll(/href:\s*"([^"]+)"/g)].map((match) => match[1]);
assert.deepEqual(organizers, [
  "https://join.kortennis.or.kr/sportsForAll/sportsForAllRellyInfo.do?_code=10079",
  "https://kato.kr/openList",
  "https://kata-tennis.com/tournaments",
]);
assert.match(board, /href=\{organizer\.href\}/);
assert.match(board, /참가 신청을 받지 않습니다/);
assert.match(board, /베이스라인 앱/);
assert.doesNotMatch(board, /\b20\d{2}-\d{2}-\d{2}\b|<form\b|tournament\.fee/);
const officialLinks = board.indexOf('aria-label="주최 단체 공식 일정"');
assert.ok(officialLinks >= 0 && officialLinks < board.indexOf("대회 준비 도구"));
for (const path of ["/utility/training-planner", "/utility/tournament-budget-calculator"]) {
  assert.ok(board.includes('href="' + path + '"'), "missing " + path);
}
console.log("Tournament organizer links and public scope passed");
