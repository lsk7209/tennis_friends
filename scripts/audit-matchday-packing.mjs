import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  MATCHDAY_BASE_ITEMS,
  MATCHDAY_DOUBLES_ITEMS,
  MATCHDAY_WEATHER_ITEMS,
  buildMatchdayChecklist,
  countCheckedOnList,
  matchdayCompletionPercent,
  toggleMatchdayItem,
} from "../src/lib/matchday-packing.ts";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

// The list is the base items plus only the picked weather and match-type items.
const base = buildMatchdayChecklist("normal", "singles");
assert.deepEqual(base, [...MATCHDAY_BASE_ITEMS]);
assert.equal(base.length, 6, "utility card says 기본 6개 항목");
for (const weather of ["normal", "hot", "cold", "rain"]) {
  for (const matchType of ["singles", "doubles"]) {
    const list = buildMatchdayChecklist(weather, matchType);
    const expected = MATCHDAY_BASE_ITEMS.length + MATCHDAY_WEATHER_ITEMS[weather].length + (matchType === "doubles" ? MATCHDAY_DOUBLES_ITEMS.length : 0);
    assert.equal(list.length, expected, `${weather}/${matchType} list length`);
    assert.equal(new Set(list).size, list.length, `${weather}/${matchType} has no duplicates`);
    for (const other of ["hot", "cold", "rain"].filter((w) => w !== weather)) {
      for (const item of MATCHDAY_WEATHER_ITEMS[other]) assert.ok(!list.includes(item), `${weather} list must not include ${other} item ${item}`);
    }
    if (matchType === "singles") for (const item of MATCHDAY_DOUBLES_ITEMS) assert.ok(!list.includes(item));
  }
}

// Completion counts only ticks on the visible list and never exceeds 100%.
const hot = buildMatchdayChecklist("hot", "singles");
let checked = [];
for (const item of hot) checked = toggleMatchdayItem(checked, item, true);
assert.equal(matchdayCompletionPercent(hot, checked), 100);
const normal = buildMatchdayChecklist("normal", "singles");
assert.equal(countCheckedOnList(normal, checked), normal.length, "hot-only ticks are not counted on the normal list");
assert.equal(matchdayCompletionPercent(normal, checked), 100);
assert.equal(matchdayCompletionPercent(hot, checked.slice(0, 5)), Math.round((5 / hot.length) * 100));
assert.equal(matchdayCompletionPercent([], checked), 0);
assert.equal(countCheckedOnList(normal, [normal[0], normal[0]]), 1, "duplicate ticks count once");

// Radix "indeterminate" must not tick an item; toggling is idempotent.
assert.deepEqual(toggleMatchdayItem([], "수건", "indeterminate"), []);
assert.deepEqual(toggleMatchdayItem(["수건"], "수건", "indeterminate"), []);
assert.deepEqual(toggleMatchdayItem(["수건"], "수건", true), ["수건"]);
assert.deepEqual(toggleMatchdayItem(["수건", "모자"], "수건", false), ["모자"]);

// Hot-day items and notes stay tied to the KDCA heat rules; the page claims no storage.
const client = read("src/app/utility/matchday-packing-checklist/MatchdayPackingChecklistClient.tsx");
assert.match(client, /kdca\.go\.kr\/bbs\/kdca\/42\/214900\/artclView\.do/);
assert.match(client, /의식이 없으면 신속히 119에 신고/);
assert.match(client, /aria-pressed=\{selected\}/);
assert.doesNotMatch(client, /localStorage|sessionStorage/);
assert.doesNotMatch(client, /자동으로 추천|전해질/);
console.log("Matchday packing checklist audit passed.");
