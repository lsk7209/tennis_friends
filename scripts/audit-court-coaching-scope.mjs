import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readCourtWeatherInput } from "../src/lib/court-weather-input.ts";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const card = (slug, nextSlug) => {
  const source = read("src/app/utility/page.tsx");
  const start = source.indexOf('id: "' + slug + '"');
  const end = source.indexOf('id: "' + nextSlug + '"', start);
  assert.ok(start >= 0 && end > start);
  return source.slice(start, end);
};

assert.match(card("court-conditions", "weather-check"), /실시간 조회는 제공하지 않습니다/);
assert.doesNotMatch(card("court-conditions", "weather-check"), /실시간 상태|예약 현황|시설 정보/);
const court = read("src/app/utility/court-conditions/page.tsx");
assert.match(court, /실제 코트나 기상 데이터를 조회하지 않습니다/);
assert.match(court, /참고 점수로 경기의 안전 여부를 판단하지 마세요/);
assert.match(court, /\{analysis \? \(/);
assert.match(court, /저장 기능 미제공/);
assert.doesNotMatch(court, /fetch\s*\(|저장 기능 미제공<\/Button>|무리가 크지 않습니다/);
assert.match(read("src/app/utility/court-conditions/layout.tsx"), /실시간 코트·날씨·예약 정보는 조회하지 않습니다/);

const windPage = readFileSync(new URL("../src/app/utility/court-conditions/page.tsx", import.meta.url), "utf8");
assert.match(windPage, /aria-describedby="wind-unit-help"/);
assert.match(windPage, /5 m\/s = 18 km\/h/);
const weather = { temperature: "0", humidity: "45", wind: "0" };
assert.deepEqual(readCourtWeatherInput(weather), { temperature: 0, humidity: 45, wind: 0 });
for (const next of [
  { temperature: "" }, { humidity: " " }, { wind: "Infinity" },
  { temperature: "-31" }, { humidity: "101" }, { wind: "-1" },
]) assert.equal(readCourtWeatherInput({ ...weather, ...next }), null);
assert.deepEqual(
  readCourtWeatherInput({ temperature: "-30", humidity: "100", wind: "100" }),
  { temperature: -30, humidity: 100, wind: 100 },
);

assert.match(card("coaching-match", "match-recorder"), /레슨 선택 체크리스트/);
assert.doesNotMatch(card("coaching-match", "match-recorder"), /코치 매칭|리뷰 시스템|예약 연동/);
const coach = read("src/app/utility/coaching-match/page.tsx");
assert.match(coach, /코치를 연결하거나 레슨 문의·예약을 받지 않습니다/);
assert.match(coach, /첫 달 총비용/);
assert.match(coach, /보강[·,]?\s*이월/);
assert.match(coach, /href="\/blog\/tennis-coach-selection-guide"/);
assert.doesNotMatch(coach, /pricePerHour|rating:|fetch\s*\(|<Button\b|<form\b/);
assert.match(read("src/app/utility/coaching-match/layout.tsx"), /실제 코치 연결이나 예약은 제공하지 않습니다/);
assert.ok(read("src/app/blog/tennis-coach-selection-guide/page.tsx").includes("테니스 코치 선택 가이드"));
console.log("Court input boundaries and honest coaching/court surfaces passed.");
