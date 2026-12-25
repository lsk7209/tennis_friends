// Match recorder keeps records in localStorage only. These checks cover the
// save / load / delete helpers, including browsers that block storage.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import ts from "typescript";

const root = process.cwd();
const transpile = (file) =>
  ts.transpileModule(fs.readFileSync(path.join(root, file), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  }).outputText;
const toDataUrl = (code) => `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`;
const safeStorageUrl = toDataUrl(transpile("src/lib/safe-storage.ts"));
const lib = await import(toDataUrl(transpile("src/lib/match-records.ts").replace("@/lib/safe-storage", safeStorageUrl)));

const sample = {
  date: "2026-12-14", opponent: "김현우", courtType: "hard", matchType: "singles",
  sets: [{ setNumber: 1, myScore: 6, opponentScore: 4 }], result: "win",
  duration: "1시간", weather: "sunny", notes: "세컨드 서브 안정", improvementPoints: ["리턴 기술"],
};

function useMemoryStorage() {
  const memory = new Map();
  const storage = { getItem: (k) => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, String(v)) };
  globalThis.window = { localStorage: storage, sessionStorage: storage, addEventListener() {}, removeEventListener() {} };
  return memory;
}

test("saved records come back newest first and survive a reload", () => {
  const memory = useMemoryStorage();
  lib.saveMatchRecord(sample, new Date("2026-12-14T10:00:00Z"));
  lib.saveMatchRecord({ ...sample, opponent: "박지훈", result: "loss" }, new Date("2026-12-14T11:00:00Z"));
  const records = lib.loadMatchRecords();
  assert.deepEqual(records.map((r) => r.opponent), ["박지훈", "김현우"]);
  assert.ok(memory.get(lib.MATCH_RECORDS_KEY).includes("세컨드 서브 안정"));
});

test("delete removes only that record and notifies subscribers", () => {
  useMemoryStorage();
  const [first] = lib.saveMatchRecord(sample);
  lib.saveMatchRecord({ ...sample, opponent: "이도윤" });
  let calls = 0;
  const unsubscribe = lib.subscribeMatchRecords(() => { calls += 1; });
  const next = lib.deleteMatchRecord(first.id);
  unsubscribe();
  assert.deepEqual(next.map((r) => r.opponent), ["이도윤"]);
  assert.equal(calls, 1);
});

test("blocked or full storage reports unsaved instead of throwing", () => {
  globalThis.window = {};
  Object.defineProperty(globalThis.window, "localStorage", { get() { throw new Error("SecurityError"); } });
  assert.equal(lib.saveMatchRecord(sample), null);
  assert.deepEqual(lib.loadMatchRecords(), []);
  const full = { getItem: () => null, setItem: () => { throw new Error("QuotaExceededError"); } };
  globalThis.window = { localStorage: full, sessionStorage: full };
  assert.equal(lib.saveMatchRecord(sample), null);
});

test("corrupt or foreign data is ignored", () => {
  assert.deepEqual(lib.parseMatchRecords("not json"), []);
  assert.deepEqual(lib.parseMatchRecords('{"a":1}'), []);
  assert.deepEqual(lib.parseMatchRecords(JSON.stringify([{ id: "x" }, { ...sample, id: "ok", savedAt: "t" }])).map((r) => r.id), ["ok"]);
});

test("the list is capped", () => {
  useMemoryStorage();
  for (let i = 0; i < lib.MATCH_RECORDS_LIMIT + 5; i += 1) lib.saveMatchRecord(sample);
  assert.equal(lib.loadMatchRecords().length, lib.MATCH_RECORDS_LIMIT);
});

test("an even set count is a draw, not a loss, and a stored draw survives a reload", () => {
  const set = (my, opp) => ({ setNumber: 1, myScore: my, opponentScore: opp });
  assert.equal(lib.matchResultFromSets([set(6, 4), set(3, 6)]), "draw");
  assert.equal(lib.matchResultFromSets([set(6, 4), set(3, 6), set(10, 8)]), "win");
  assert.equal(lib.matchResultFromSets([set(4, 6)]), "loss");
  assert.equal(lib.matchResultFromSets([]), "draw");
  useMemoryStorage();
  lib.saveMatchRecord({ ...sample, result: "draw" });
  assert.equal(lib.loadMatchRecords()[0].result, "draw");
});
