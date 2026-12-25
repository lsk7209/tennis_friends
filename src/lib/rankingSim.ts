/**
 * 랭킹 흐름 시뮬레이터(편집 모델). ATP·WTA·협회 랭킹 산식이 아닙니다.
 * 승리는 포인트를 더하고 패배는 포인트를 빼는 단순한 연습용 규칙이며,
 * 숫자(기본 30·10점, 등급 배수, 3점=1칸)는 모두 TennisFriends 편집 값입니다.
 */
export const RANKING_SIM_VERSION = "tf-ranking-sim-v2-20261225";

export type RankingResult = "win" | "loss";
export type RankingLevel = "local" | "regional" | "national";

export interface RankingMatch {
  opponentRank: number;
  result: RankingResult;
  level: RankingLevel;
}

export const RANK_MIN = 1;
export const RANK_MAX = 100000;
export const POINTS_MAX = 1000000;

export const LEVEL_MULTIPLIER: Readonly<Record<RankingLevel, number>> = { local: 1, regional: 1.5, national: 2 };
export const LEVEL_LABEL: Readonly<Record<RankingLevel, string>> = { local: "지역 대회", regional: "광역 대회", national: "전국 대회" };

/** 승리 기본 30점, 패배 기본 10점. 순위 차 50위마다 1점씩, 최대 ±10점까지 조정합니다(편집 규칙). */
export const WIN_BASE = 30;
export const LOSS_BASE = 10;
export const GAP_STEP = 50;
export const GAP_CAP = 10;
/** 포인트 3점을 예상 순위 1칸으로 바꿉니다(편집 규칙). */
export const POINTS_PER_RANK = 3;
/** 다음 목표로 보여 줄 순위 구간. */
export const TARGET_TIERS = [1000, 500, 300, 200, 100, 50, 10, 1] as const;

export function isValidRank(value: number): boolean {
  return Number.isInteger(value) && value >= RANK_MIN && value <= RANK_MAX;
}

export function isValidPoints(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= POINTS_MAX;
}

function gapAdjustment(currentRank: number, opponentRank: number): number {
  // 양수면 상대가 나보다 순위가 높습니다(숫자가 작음).
  const gap = currentRank - opponentRank;
  const steps = Math.trunc(gap / GAP_STEP);
  return Math.max(-GAP_CAP, Math.min(GAP_CAP, steps));
}

/**
 * 한 경기의 포인트 변화. 높은 순위 상대에게 이기면 더 얻고, 낮은 순위 상대에게 지면 더 잃습니다.
 * 승리는 최소 1점 이상 더하고, 패배는 최소 1점 이상 뺍니다.
 */
export function matchPointDelta(currentRank: number, match: RankingMatch): number {
  if (!isValidRank(currentRank) || !isValidRank(match.opponentRank)) throw new RangeError("rank out of range");
  const multiplier = LEVEL_MULTIPLIER[match.level];
  if (multiplier === undefined) throw new RangeError("unknown level");
  const adjust = gapAdjustment(currentRank, match.opponentRank);
  if (match.result === "win") return Math.max(1, Math.round((WIN_BASE + adjust) * multiplier));
  if (match.result === "loss") return -Math.max(1, Math.round((LOSS_BASE - adjust) * multiplier));
  throw new RangeError("unknown result");
}

export interface RankingSimulation {
  points: number;
  pointChange: number;
  predictedRank: number;
  winRate: number | null;
  wins: number;
  losses: number;
  targetRank: number | null;
  pointsToTarget: number;
  deltas: number[];
}

export function simulateRanking(currentRank: number, currentPoints: number, matches: readonly RankingMatch[]): RankingSimulation {
  if (!isValidRank(currentRank)) throw new RangeError("currentRank out of range");
  if (!isValidPoints(currentPoints)) throw new RangeError("currentPoints out of range");
  const deltas = matches.map((match) => matchPointDelta(currentRank, match));
  const rawPoints = currentPoints + deltas.reduce((sum, value) => sum + value, 0);
  // 포인트는 0 아래로 내려가지 않습니다.
  const points = Math.max(0, rawPoints);
  const pointChange = points - currentPoints;
  const predictedRank = Math.min(RANK_MAX, Math.max(RANK_MIN, Math.round(currentRank - pointChange / POINTS_PER_RANK)));
  const wins = matches.filter((match) => match.result === "win").length;
  const losses = matches.length - wins;
  const winRate = matches.length ? Math.round((wins / matches.length) * 100) : null;
  const targetRank = TARGET_TIERS.find((tier) => tier < predictedRank) ?? null;
  const pointsToTarget = targetRank === null ? 0 : (predictedRank - targetRank) * POINTS_PER_RANK;
  return { points, pointChange, predictedRank, winRate, wins, losses, targetRank, pointsToTarget, deltas };
}
