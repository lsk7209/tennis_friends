import { safeStorageGet, safeStorageSet } from "@/lib/safe-storage";

/**
 * Match records are kept only in this browser's localStorage. Nothing is sent
 * to a server, so the copy on the page must say that clearing browser data or
 * switching devices loses them.
 */
export const MATCH_RECORDS_KEY = "tennisfriends:match-records:v1";
export const MATCH_RECORDS_LIMIT = 200;

export type MatchResult = "win" | "loss" | "draw";

export interface MatchSet {
  setNumber: number;
  myScore: number;
  opponentScore: number;
}

export interface MatchRecord {
  id: string;
  savedAt: string;
  date: string;
  opponent: string;
  courtType: string;
  matchType: string;
  sets: MatchSet[];
  result: MatchResult;
  duration: string;
  weather: string;
  notes: string;
  improvementPoints: string[];
}

const isString = (value: unknown): value is string => typeof value === "string";

function isMatchSet(value: unknown): value is MatchSet {
  if (!value || typeof value !== "object") return false;
  const set = value as Record<string, unknown>;
  return [set.setNumber, set.myScore, set.opponentScore].every((n) => typeof n === "number" && Number.isFinite(n));
}

function isMatchRecord(value: unknown): value is MatchRecord {
  if (!value || typeof value !== "object") return false;
  const r = value as Record<string, unknown>;
  return (
    [r.id, r.savedAt, r.date, r.opponent, r.courtType, r.matchType, r.duration, r.weather, r.notes].every(isString) &&
    (r.result === "win" || r.result === "loss" || r.result === "draw") &&
    Array.isArray(r.sets) && r.sets.every(isMatchSet) &&
    Array.isArray(r.improvementPoints) && r.improvementPoints.every(isString)
  );
}

/**
 * Result from set counts only: more sets won is "win", fewer is "loss", and an
 * equal count (for example 1-1 when play stopped, or no completed set yet) is
 * "draw", shown as "승패 미정". A set with equal games counts for nobody.
 */
export function matchResultFromSets(sets: MatchSet[]): MatchResult {
  const won = sets.filter((set) => set.myScore > set.opponentScore).length;
  const lost = sets.filter((set) => set.myScore < set.opponentScore).length;
  if (won > lost) return "win";
  if (won < lost) return "loss";
  return "draw";
}

/** Parses stored JSON, dropping anything that is not a valid record. Never throws. */
export function parseMatchRecords(raw: string | null): MatchRecord[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isMatchRecord) : [];
  } catch {
    return [];
  }
}

export function loadMatchRecords(): MatchRecord[] {
  return parseMatchRecords(readMatchRecordsRaw());
}

/** Raw stored JSON, for useSyncExternalStore (a string snapshot stays stable between reads). */
export function readMatchRecordsRaw(): string | null {
  return safeStorageGet(MATCH_RECORDS_KEY);
}

const listeners = new Set<() => void>();

export function subscribeMatchRecords(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === MATCH_RECORDS_KEY) listener();
  };
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

function writeMatchRecords(records: MatchRecord[]): boolean {
  const ok = safeStorageSet(MATCH_RECORDS_KEY, JSON.stringify(records));
  if (ok) listeners.forEach((listener) => listener());
  return ok;
}

/** Adds a record at the front. Returns the new list, or null when the browser refused to store it. */
export function saveMatchRecord(record: Omit<MatchRecord, "id" | "savedAt">, now: Date = new Date()): MatchRecord[] | null {
  const entry: MatchRecord = {
    ...record,
    id: `${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    savedAt: now.toISOString(),
  };
  const next = [entry, ...loadMatchRecords()].slice(0, MATCH_RECORDS_LIMIT);
  return writeMatchRecords(next) ? next : null;
}

/** Removes one record. Returns the new list, or null when the browser refused the write. */
export function deleteMatchRecord(id: string): MatchRecord[] | null {
  const next = loadMatchRecords().filter((record) => record.id !== id);
  return writeMatchRecords(next) ? next : null;
}
