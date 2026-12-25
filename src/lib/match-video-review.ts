/**
 * Match video review checklist and the summary text it copies.
 *
 * The 20 checkpoints are this site's editorial prompts, not an official
 * standard. The only number the tool shows besides check counts is the first
 * serve in-rate, computed from counts the user enters: first serves in divided
 * by first serves attempted (as the LTA "tennis stats explained" page
 * describes serve percentage). A double fault is two consecutive service
 * faults (ITF Rules of Tennis 2026, Rules 19, 20 and 24(a)).
 */
export const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";
export const LTA_STATS_URL = "https://www.lta.org.uk/fan-zone/tennis-stats-explained/";

export const COURT_TYPES = ["하드", "클레이", "잔디", "카펫"] as const;
export type CourtType = (typeof COURT_TYPES)[number];

export interface Checkpoint {
  id: string;
  label: string;
  checked: boolean;
  note: string;
}

export interface ReviewCategory {
  title: string;
  checkpoints: Checkpoint[];
}

export interface MatchInfo {
  opponent: string;
  date: string;
  score: string;
  court: CourtType | null;
}

export interface ServeCounts {
  firstServeAttempts: string;
  firstServesIn: string;
  doubleFaults: string;
}

const CHECKPOINT_LABELS: ReadonlyArray<{ title: string; items: ReadonlyArray<[string, string]> }> = [
  {
    title: "서브 & 리턴",
    items: [
      ["s1", "첫 서브가 흔들린 게임에서 넣는 쪽으로 바꿔 봤다"],
      ["s2", "세컨드 서브 뒤 첫 공을 내가 원하는 쪽으로 보냈다"],
      ["s3", "서브 방향을 의도적으로 나눠 넣었다"],
      ["s4", "리턴할 때 서는 위치를 상대 서브에 맞춰 바꿨다"],
      ["s5", "중요한 포인트에서 연습해 본 서브를 골랐다"],
      ["s6", "더블 폴트(연속 두 번의 서브 폴트)가 난 장면을 모두 찾아봤다"],
    ],
  },
  {
    title: "랠리 전개",
    items: [
      ["r1", "먼저 공격할 공을 기다렸다가 골라 쳤다"],
      ["r2", "같은 실수가 반복되는 장면을 찾아 표시했다"],
      ["r3", "상대가 불편해한 쪽으로 공을 더 보냈다"],
      ["r4", "긴 랠리에서 서두르지 않고 깊이를 유지했다"],
      ["r5", "끝내는 샷을 칠 때 자세가 안정돼 있었다"],
    ],
  },
  {
    title: "네트 플레이",
    items: [
      ["n1", "짧은 공이 왔을 때 앞으로 들어갔다"],
      ["n2", "발리를 칠 때 라켓 면이 흔들리지 않았다"],
      ["n3", "로브가 올라왔을 때 바로 뒤로 움직였다"],
      ["n4", "네트 앞에서 공이 오는 쪽으로 자리를 옮겼다"],
    ],
  },
  {
    title: "멘탈 & 루틴",
    items: [
      ["m1", "실점 뒤 다음 포인트 준비가 빨랐다"],
      ["m2", "포인트 사이 루틴을 비슷하게 유지했다"],
      ["m3", "점수가 몰릴 때도 평소 하던 선택을 했다"],
      ["m4", "세트 후반까지 발이 멈추지 않았다"],
      ["m5", "판정이나 실수에 화를 내는 장면이 없었다"],
    ],
  },
];

export function createCategories(): ReviewCategory[] {
  return CHECKPOINT_LABELS.map((category) => ({
    title: category.title,
    checkpoints: category.items.map(([id, label]) => ({ id, label, checked: false, note: "" })),
  }));
}

export type CountParse = { ok: true; value: number | null } | { ok: false; message: string };

/** Empty input is allowed (null). Otherwise a whole number from 0 to 999. */
export function parseCount(raw: string): CountParse {
  const text = raw.trim();
  if (text === "") return { ok: true, value: null };
  if (!/^\d{1,3}$/.test(text)) return { ok: false, message: "0~999 사이의 정수로 적어 주세요." };
  return { ok: true, value: Number(text) };
}

export type ServeSummary =
  | { status: "empty" }
  | { status: "invalid"; message: string }
  | { status: "ok"; firstServeAttempts: number | null; firstServesIn: number | null; firstServeInPercent: number | null; doubleFaults: number | null };

/** First serve in-rate from the user's own counts; never invents a value. */
export function summarizeServeCounts(counts: ServeCounts): ServeSummary {
  const attempts = parseCount(counts.firstServeAttempts);
  const made = parseCount(counts.firstServesIn);
  const doubles = parseCount(counts.doubleFaults);
  for (const parsed of [attempts, made, doubles]) {
    if (!parsed.ok) return { status: "invalid", message: parsed.message };
  }
  const a = (attempts as { ok: true; value: number | null }).value;
  const m = (made as { ok: true; value: number | null }).value;
  const d = (doubles as { ok: true; value: number | null }).value;
  if (a === null && m === null && d === null) return { status: "empty" };
  if (a !== null && m !== null && m > a) {
    return { status: "invalid", message: "들어간 첫 서브 수가 시도한 수보다 많을 수 없습니다." };
  }
  const percent = a !== null && m !== null && a > 0 ? Math.round((m / a) * 100) : null;
  return { status: "ok", firstServeAttempts: a, firstServesIn: m, firstServeInPercent: percent, doubleFaults: d };
}

export function countChecked(categories: readonly ReviewCategory[]): { checked: number; total: number } {
  let checked = 0;
  let total = 0;
  for (const category of categories) {
    total += category.checkpoints.length;
    checked += category.checkpoints.filter((checkpoint) => checkpoint.checked).length;
  }
  return { checked, total };
}

export function serveSummaryLines(summary: ServeSummary): string[] {
  if (summary.status !== "ok") return [];
  const lines: string[] = [];
  if (summary.firstServeAttempts !== null || summary.firstServesIn !== null) {
    const attempts = summary.firstServeAttempts ?? "?";
    const made = summary.firstServesIn ?? "?";
    const percent = summary.firstServeInPercent === null ? "" : ` (${summary.firstServeInPercent}%)`;
    lines.push(`첫 서브: ${attempts}번 중 ${made}번 들어감${percent}`);
  }
  if (summary.doubleFaults !== null) lines.push(`더블 폴트: ${summary.doubleFaults}번`);
  return lines;
}

/** Plain text the user copies; contains only what they entered or checked. */
export function buildReviewText(info: MatchInfo, categories: readonly ReviewCategory[], serve: ServeSummary): string {
  const { checked, total } = countChecked(categories);
  const lines: string[] = [
    "=== 경기 영상 복기 ===",
    "",
    `상대: ${info.opponent.trim()}`,
    `날짜: ${info.date}`,
    `스코어: ${info.score.trim() || "미입력"}`,
    `코트: ${info.court ?? "미입력"}`,
    `체크한 항목: ${checked}/${total}`,
    ...serveSummaryLines(serve),
    "",
  ];
  for (const category of categories) {
    const done = category.checkpoints.filter((checkpoint) => checkpoint.checked);
    lines.push(`[${category.title}] ${done.length}/${category.checkpoints.length}`);
    for (const checkpoint of done) lines.push(`  ✓ ${checkpoint.label}`);
    const notes = category.checkpoints.filter((checkpoint) => checkpoint.note.trim() !== "");
    if (notes.length > 0) {
      lines.push("  메모:");
      for (const checkpoint of notes) lines.push(`  - ${checkpoint.label}: ${checkpoint.note.trim()}`);
    }
    lines.push("");
  }
  return lines.join("\n").trimEnd() + "\n";
}
