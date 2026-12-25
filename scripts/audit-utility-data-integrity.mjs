#!/usr/bin/env node

import assert from "node:assert/strict";
import fs from "node:fs";

const read = (relativePath) => fs.readFileSync(relativePath, "utf8");
const weather = read("src/app/utility/weather-check/page.tsx");
const court = read("src/app/utility/court-conditions/page.tsx");
const price = read("src/app/utility/price-comparison/page.tsx");
const contracts = read("src/lib/utility-contracts.ts");
const injuryResult = read("src/app/utility/injury-risk/result/page.tsx");
const tensionResult = read("src/app/utility/string-tension/result/page.tsx");
const delayedResultPages = [
  "equipment-recommendation",
  "training-planner",
  "match-analyzer",
].map((id) => [id, read(`src/app/utility/${id}/result/page.tsx`)]);

for (const [name, source] of [
  ["weather", weather],
  ["court", court],
]) {
  assert.match(source, /로컬 규칙/iu, `${name} must disclose local rules`);
  assert.match(source, /조회하지 않습니다/iu, `${name} must deny live lookup`);
  assert.match(source, /저장 기능 미제공/iu, `${name} must not imply persistence`);
  assert.doesNotMatch(source, /fetch\s*\(/u, `${name} unexpectedly performs a fetch`);
}

assert.match(price, /쇼핑몰 가격을 불러오지 않으며/iu, "price calculator must deny live store data");
assert.match(price, /모두 직접 입력한 값/iu, "price calculator must disclose user-entered data");
assert.match(price, /새로고침하면 사라집니다/iu, "price calculator must not imply persistence");
assert.doesNotMatch(price, /fetch\s*\(/u, "price calculator unexpectedly performs a fetch");
assert.doesNotMatch(price, /rating|reviews|in-?stock/iu, "price calculator must not show invented ratings or stock");
assert.doesNotMatch(
  contracts,
  /"price-comparison"/u,
  "price comparison now computes user inputs and must not be registered as static reference data",
);
assert.doesNotMatch(injuryResult, /setTimeout\s*\(/u, "injury result uses fake loading delay");
assert.match(injuryResult, /Number\.isFinite\(riskScore\)/u);
assert.match(injuryResult, /결과를 불러올 수 없습니다/u);
// Experience (lowest answer 3-5 years) and court type (lowest answer clay) never score 0,
// so the result page must not say every listed answer can drop to 0 points.
assert.doesNotMatch(injuryResult, /0점인 답으로 바꾸면/u, "not every question has a 0-point answer");
assert.match(injuryResult, /가산점이 가장 낮은 답으로 바꾸면/u);
assert.match(injuryResult, /구력\(가장 낮은 답 &lsquo;3-5년&rsquo;\)과 코트 종류\(가장 낮은 답 &lsquo;클레이코트&rsquo;\)는 가장 낮은 답도 5점/u);
assert.match(tensionResult, /계산 기준과 한계/u);
assert.match(tensionResult, /TENSION_MODEL_VERSION/u);
for (const [id, source] of delayedResultPages) {
  assert.doesNotMatch(source, /setTimeout\s*\(/u, `${id} retains an artificial delay`);
  assert.match(source, /useMemo/u, `${id} must derive URL results synchronously`);
  assert.match(source, /return null/u, `${id} lacks an invalid-result boundary`);
}

console.log(
  JSON.stringify({
    status: "ok",
    checked: ["weather-check", "court-conditions", "price-comparison", "injury-risk-result", "string-tension-result", ...delayedResultPages.map(([id]) => `${id}-result`)],
    states: ["local-rules", "no-live-fetch", "no-persistence", "user-input-only", "invalid-result", "formula-disclosure", "no-artificial-delay"],
  }),
);

// Heatstroke signs on /utility/injury-risk/result follow the full NHS "Call 999" list (2026-12-26).
{
  const injuryResultSource = fs.readFileSync(new URL("../src/app/utility/injury-risk/result/page.tsx", import.meta.url), "utf8");
  for (const sign of ["30분이 지나서도 나아지지 않음", "몹시 높은 체온", "땀이 나지 않고", "빠른 심장 박동", "빠른 호흡이나 숨참", "몸을 잘 가누지 못함", "발작(온몸 경련)", "의식 잃음", "직접 운전해 응급실에 가지 말라", "붉어 보일 수", "회복 자세", "심폐소생술"]) {
    if (!injuryResultSource.includes(sign)) throw new Error(`injury-risk result heatstroke line is missing: ${sign}`);
  }
  if (injuryResultSource.includes("뜨겁고 붉은 피부")) throw new Error("heatstroke skin sign must not require red skin");
}
