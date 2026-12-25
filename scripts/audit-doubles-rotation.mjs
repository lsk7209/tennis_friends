import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { formatRotationText, generateRotation, parsePlayerNames } from "../src/lib/doubles-rotation.ts";

const names = (count) => Array.from({ length: count }, (_, index) => `P${index + 1}`);

function assertValidSchedule(result, playerCount, courts) {
  assert.ok(!("error" in result), result.error);
  for (const round of result.rounds) {
    const seen = [...round.matches.flatMap((match) => [...match.teamA, ...match.teamB]), ...round.resting];
    assert.equal(seen.length, playerCount, `round ${round.round} must place every player exactly once`);
    assert.equal(new Set(seen).size, playerCount, `round ${round.round} has a duplicated player`);
    assert.equal(round.matches.length, courts);
  }
}

// 8 players, 2 courts, 7 rounds: a perfect partner round-robin exists.
const full = generateRotation({ names: names(8), courts: 2, rounds: 7, seed: 1 });
assertValidSchedule(full, 8, 2);
assert.ok(full.players.every((player) => player.games === 7 && player.rests === 0));
assert.ok(full.repeatedPartnerPairs <= 2, `8-player round-robin repeated ${full.repeatedPartnerPairs} partner pairs`);

// 10 players, 2 courts: sit-outs must be spread evenly (difference at most 1).
const uneven = generateRotation({ names: names(10), courts: 2, rounds: 5, seed: 7 });
assertValidSchedule(uneven, 10, 2);
const rests = uneven.players.map((player) => player.rests);
assert.ok(Math.max(...rests) - Math.min(...rests) <= 1, `uneven rests ${rests}`);
assert.equal(rests.reduce((sum, value) => sum + value, 0), 2 * 5);

// Requested courts beyond player capacity are capped.
const capped = generateRotation({ names: names(6), courts: 3, rounds: 2, seed: 3 });
assertValidSchedule(capped, 6, 1);
assert.equal(capped.courtsUsed, 1);

// Same seed is reproducible; different seed may differ.
assert.deepEqual(generateRotation({ names: names(9), courts: 2, rounds: 4, seed: 42 }), generateRotation({ names: names(9), courts: 2, rounds: 4, seed: 42 }));

// Validation.
assert.match(generateRotation({ names: names(3), courts: 1, rounds: 1, seed: 1 }).error, /최소 4명/);
assert.match(generateRotation({ names: names(25), courts: 1, rounds: 1, seed: 1 }).error, /최대 24명/);
assert.match(generateRotation({ names: ["A", "B", "C", "A"], courts: 1, rounds: 1, seed: 1 }).error, /같은 이름/);
assert.match(generateRotation({ names: names(8), courts: 0, rounds: 1, seed: 1 }).error, /코트 수/);
assert.match(generateRotation({ names: names(8), courts: 2, rounds: 1.5, seed: 1 }).error, /라운드 수/);

// Parsing: newline/comma separated, trimmed, empty dropped, long names clipped.
assert.deepEqual(parsePlayerNames(" 김민수, 이서연\n\n박지훈 ,"), ["김민수", "이서연", "박지훈"]);
assert.equal(parsePlayerNames("가".repeat(40))[0].length, 20);

assert.match(formatRotationText(uneven), /\[1라운드\]\n코트 1: .+ vs .+/);

// The search is heuristic (a fixed number of random tries per round), so a partner
// repeat it reports is not proof that the repeat was unavoidable: 5 players, 2 courts
// (1 used), 4 rounds keeps 1 repeat with the page's first seed, but other seeds reach 0.
const PAGE_FIRST_SEED = 20260929;
const fivePlayerRepeats = Array.from({ length: 30 }, (_, offset) =>
  generateRotation({ names: names(5), courts: 2, rounds: 4, seed: PAGE_FIRST_SEED + offset }).repeatedPartnerPairs);
assert.equal(fivePlayerRepeats[0], 1, "first seed example for 5 players / 4 rounds");
assert.ok(fivePlayerRepeats.includes(0), "another seed avoids the repeat, so the page must not call it unavoidable");

// Games per player differ by at most 1 when someone has to sit out.
for (const [count, courts, rounds] of [[5, 2, 4], [9, 2, 6], [13, 3, 8], [7, 1, 10], [11, 2, 9], [24, 6, 12]]) {
  for (let seed = PAGE_FIRST_SEED; seed < PAGE_FIRST_SEED + 10; seed += 1) {
    const result = generateRotation({ names: names(count), courts, rounds, seed });
    const games = result.players.map((player) => player.games);
    assert.ok(Math.max(...games) - Math.min(...games) <= 1, `${count}/${courts}/${rounds} seed ${seed}: games ${games}`);
  }
}

// Page copy must not present the repeat count as forced by the player/round count.
const client = readFileSync(new URL("../src/app/utility/doubles-rotation-generator/DoublesRotationClient.tsx", import.meta.url), "utf8");
assert.doesNotMatch(client, /조건상 파트너 반복|인원과 라운드 수에 따라 반복이 남으면/u, "repeat count is described as unavoidable");
assert.match(client, /다시 섞기로 줄어들 수 있음/u, "summary points to reshuffling");
assert.match(client, /보장하지는 않으며/u, "header says repeats are not guaranteed to be removed");
assert.match(client, /경기 수가 사람마다 1회 차이/u, "explains the one-game difference");

console.log("Doubles rotation audit passed: round-robin, even rests, court cap, reproducibility, validation, parsing, heuristic repeat wording, games spread.");
