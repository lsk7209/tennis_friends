// Rule-based summary of counts the player recorded themselves.
// Every threshold below is a TennisFriends editorial reference value, not an
// official ITF/ATP/WTA standard and not a measure of a player's real level.
// Metrics whose attempt count is 0 are marked unavailable and are left out of
// the score, the grade and every strength/weakness line.

export const MATCH_SUMMARY_MODEL_VERSION = 'tf-match-summary-rules-v3-20261225';

/**
 * TennisFriends 자체 기준: 한 항목의 시도(분모)가 이 수보다 적으면 결과 화면에
 * '표본이 적다'는 안내를 붙입니다. 통계적 기준이 아닌 편집 기준입니다.
 */
export const MATCH_SMALL_SAMPLE_ATTEMPTS = 10;

export type MatchExclusionReason = 'no-attempts' | 'no-errors';

export interface MatchAnalysisInput {
  matchType: 'singles' | 'doubles';
  duration: number; // 분 (요약 계산에는 쓰지 않음)
  sets: number; // 요약 계산에는 쓰지 않음
  games: number[]; // 요약 계산에는 쓰지 않음
  points: {
    won: number;
    lost: number;
  };
  serves: {
    firstServeIn: number;
    firstServeTotal: number;
    secondServeIn: number;
    secondServeTotal: number;
    aces: number;
    doubleFaults: number;
  };
  returns: {
    firstServeReturnWon: number;
    firstServeReturnTotal: number;
    secondServeReturnWon: number;
    secondServeReturnTotal: number;
  };
  winners: {
    forehand: number;
    backhand: number;
    volley: number;
    overhead: number;
  };
  errors: {
    forehand: number;
    backhand: number;
    volley: number;
    overhead: number;
  };
  netPlay: {
    approaches: number;
    volleysWon: number;
    volleysLost: number;
  };
  mental: {
    breakPointsWon: number;
    breakPointsFaced: number; // 내가 얻은 브레이크 기회(상대 서브 게임) 수
    tiebreakWon: number;
    tiebreakLost: number;
  };
}

export type MatchMetricKey =
  | 'servePercentage'
  | 'returnPercentage'
  | 'winnerErrorRatio'
  | 'netPlaySuccess'
  | 'breakPointConversion';

export interface MatchAnalysisResult {
  modelVersion: string;
  overallScore: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  /** Metrics that had at least one recorded attempt. */
  availableMetrics: MatchMetricKey[];
  /** Why each left-out metric was left out. */
  excludedMetrics: { key: MatchMetricKey; reason: MatchExclusionReason }[];
  /** Attempts (the denominator, or winners + errors for the ratio) behind each metric. */
  attempts: Record<MatchMetricKey, number>;
  /** Recorded metrics resting on fewer than MATCH_SMALL_SAMPLE_ATTEMPTS attempts. */
  smallSampleMetrics: MatchMetricKey[];
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  statistics: Record<MatchMetricKey, number>;
  recommendations: {
    technical: string[];
    tactical: string[];
  };
  nextMatchGoals: string[];
}

type MatchStatistics = MatchAnalysisResult['statistics'];
type Availability = Record<MatchMetricKey, boolean>;

export const MATCH_METRIC_ORDER: readonly MatchMetricKey[] = [
  'servePercentage',
  'returnPercentage',
  'winnerErrorRatio',
  'netPlaySuccess',
  'breakPointConversion',
];

// Points per metric and the editorial bands that award them.
export const MATCH_SCORE_BANDS: Record<MatchMetricKey, { max: number; bands: ReadonlyArray<readonly [number, number]>; floor: number }> = {
  servePercentage: { max: 25, bands: [[70, 25], [60, 20], [50, 15], [40, 10]], floor: 5 },
  returnPercentage: { max: 25, bands: [[50, 25], [40, 20], [30, 15], [20, 10]], floor: 5 },
  winnerErrorRatio: { max: 25, bands: [[1.5, 25], [1.0, 20], [0.7, 15], [0.5, 10]], floor: 5 },
  netPlaySuccess: { max: 15, bands: [[80, 15], [70, 12], [60, 9], [50, 6]], floor: 3 },
  breakPointConversion: { max: 10, bands: [[60, 10], [50, 8], [40, 6], [30, 4]], floor: 2 },
};

/**
 * One threshold set for every list on the result page, taken from the score bands above:
 * - strength: the full-points band (e.g. first serve 70%), the level an A needs;
 * - target: the band worth 80% of the points (e.g. first serve 60%), the level a B needs.
 * Below the target a metric is listed as '기준에 못 미친 항목' and gets a practice topic and a goal.
 */
export const MATCH_THRESHOLDS: Record<MatchMetricKey, { strength: number; target: number }> = Object.fromEntries(
  (Object.keys(MATCH_SCORE_BANDS) as MatchMetricKey[]).map((key) => [
    key,
    { strength: MATCH_SCORE_BANDS[key].bands[0][0], target: MATCH_SCORE_BANDS[key].bands[1][0] },
  ]),
) as Record<MatchMetricKey, { strength: number; target: number }>;

const T = MATCH_THRESHOLDS;
const fmt = (key: MatchMetricKey, value: number) => (key === 'winnerErrorRatio' ? value.toFixed(1) : `${value}%`);

export function analyzeMatch(input: MatchAnalysisInput): MatchAnalysisResult {
  validateMatchInput(input);
  const { stats, availability, attempts, totalWinners } = calculateStatistics(input);
  const availableMetrics = MATCH_METRIC_ORDER.filter((key) => availability[key]);
  if (availableMetrics.length === 0) {
    throw new RangeError(
      totalWinners > 0
        ? 'winners without errors: the winner/error ratio needs at least one error'
        : 'at least one metric needs a recorded attempt',
    );
  }
  const excludedMetrics = MATCH_METRIC_ORDER.filter((key) => !availability[key]).map((key) => ({
    key,
    reason: (key === 'winnerErrorRatio' && totalWinners > 0 ? 'no-errors' : 'no-attempts') as MatchExclusionReason,
  }));
  const smallSampleMetrics = availableMetrics.filter((key) => attempts[key] < MATCH_SMALL_SAMPLE_ATTEMPTS);
  const score = calculateOverallScore(stats, availableMetrics);

  return {
    modelVersion: MATCH_SUMMARY_MODEL_VERSION,
    overallScore: score,
    grade: getGrade(score),
    availableMetrics,
    excludedMetrics,
    attempts,
    smallSampleMetrics,
    strengths: getStrengths(stats, availability),
    weaknesses: getWeaknesses(stats, availability),
    improvements: getImprovements(stats, availability),
    statistics: stats,
    recommendations: getRecommendations(stats, availability),
    nextMatchGoals: getNextMatchGoals(stats, availability),
  };
}

function validateMatchInput(input: MatchAnalysisInput) {
  const numericValues = [
    input.duration,
    input.sets,
    ...input.games,
    input.points.won,
    input.points.lost,
    ...Object.values(input.serves),
    ...Object.values(input.returns),
    ...Object.values(input.winners),
    ...Object.values(input.errors),
    ...Object.values(input.netPlay),
    ...Object.values(input.mental),
  ];
  if (numericValues.some((value) => typeof value !== 'number' || !Number.isFinite(value) || value < 0)) {
    throw new RangeError('match counts must be finite non-negative values');
  }
  const inconsistent =
    input.serves.firstServeIn > input.serves.firstServeTotal ||
    input.serves.secondServeIn > input.serves.secondServeTotal ||
    input.returns.firstServeReturnWon > input.returns.firstServeReturnTotal ||
    input.returns.secondServeReturnWon > input.returns.secondServeReturnTotal ||
    input.netPlay.volleysWon + input.netPlay.volleysLost > input.netPlay.approaches ||
    input.mental.breakPointsWon > input.mental.breakPointsFaced;
  if (inconsistent) throw new RangeError('successful counts cannot exceed attempts');
}

function calculateStatistics(input: MatchAnalysisInput): {
  stats: MatchStatistics;
  availability: Availability;
  attempts: Record<MatchMetricKey, number>;
  totalWinners: number;
} {
  const returnTotal = input.returns.firstServeReturnTotal + input.returns.secondServeReturnTotal;
  const returnWon = input.returns.firstServeReturnWon + input.returns.secondServeReturnWon;
  const totalWinners = Object.values(input.winners).reduce((sum, val) => sum + val, 0);
  const totalErrors = Object.values(input.errors).reduce((sum, val) => sum + val, 0);
  const netTotal = input.netPlay.volleysWon + input.netPlay.volleysLost;

  const availability: Availability = {
    servePercentage: input.serves.firstServeTotal > 0,
    returnPercentage: returnTotal > 0,
    // A ratio needs at least one error; with zero errors it is not defined.
    winnerErrorRatio: totalErrors > 0,
    netPlaySuccess: netTotal > 0,
    breakPointConversion: input.mental.breakPointsFaced > 0,
  };

  const stats: MatchStatistics = {
    servePercentage: availability.servePercentage ? (input.serves.firstServeIn / input.serves.firstServeTotal) * 100 : 0,
    returnPercentage: availability.returnPercentage ? (returnWon / returnTotal) * 100 : 0,
    winnerErrorRatio: availability.winnerErrorRatio ? totalWinners / totalErrors : 0,
    netPlaySuccess: availability.netPlaySuccess ? (input.netPlay.volleysWon / netTotal) * 100 : 0,
    breakPointConversion: availability.breakPointConversion
      ? (input.mental.breakPointsWon / input.mental.breakPointsFaced) * 100
      : 0,
  };
  const attempts: Record<MatchMetricKey, number> = {
    servePercentage: input.serves.firstServeTotal,
    returnPercentage: returnTotal,
    winnerErrorRatio: totalWinners + totalErrors,
    netPlaySuccess: netTotal,
    breakPointConversion: input.mental.breakPointsFaced,
  };
  return { stats, availability, attempts, totalWinners };
}

export function matchMetricPoints(key: MatchMetricKey, value: number): number {
  const config = MATCH_SCORE_BANDS[key];
  return config.bands.find(([threshold]) => value >= threshold)?.[1] ?? config.floor;
}

/** Points earned on the recorded metrics, scaled to 0–100 over their maximum. */
function calculateOverallScore(stats: MatchStatistics, available: MatchMetricKey[]): number {
  const earned = available.reduce((sum, key) => sum + matchMetricPoints(key, stats[key]), 0);
  const possible = available.reduce((sum, key) => sum + MATCH_SCORE_BANDS[key].max, 0);
  return Math.round((earned / possible) * 100);
}

function getGrade(score: number): 'A' | 'B' | 'C' | 'D' | 'F' {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

function getStrengths(stats: MatchStatistics, has: Availability): string[] {
  const strengths: string[] = [];
  if (has.servePercentage && stats.servePercentage >= T.servePercentage.strength) strengths.push(`첫 서브 성공률이 편집 기준 만점 구간(${fmt('servePercentage', T.servePercentage.strength)}) 이상`);
  if (has.returnPercentage && stats.returnPercentage >= T.returnPercentage.strength) strengths.push(`리턴 포인트 승률이 편집 기준 만점 구간(${fmt('returnPercentage', T.returnPercentage.strength)}) 이상`);
  if (has.winnerErrorRatio && stats.winnerErrorRatio >= T.winnerErrorRatio.strength) strengths.push(`위너 ÷ 에러 비율이 편집 기준 만점 구간(${fmt('winnerErrorRatio', T.winnerErrorRatio.strength)}) 이상`);
  if (has.netPlaySuccess && stats.netPlaySuccess >= T.netPlaySuccess.strength) strengths.push(`네트 포인트 승률이 편집 기준 만점 구간(${fmt('netPlaySuccess', T.netPlaySuccess.strength)}) 이상`);
  if (has.breakPointConversion && stats.breakPointConversion >= T.breakPointConversion.strength) strengths.push(`브레이크 기회 성공률이 편집 기준 만점 구간(${fmt('breakPointConversion', T.breakPointConversion.strength)}) 이상`);
  return strengths;
}

const below = (stats: MatchStatistics, has: Availability, key: MatchMetricKey) => has[key] && stats[key] < T[key].target;

function getWeaknesses(stats: MatchStatistics, has: Availability): string[] {
  const weaknesses: string[] = [];
  if (below(stats, has, 'servePercentage')) weaknesses.push(`첫 서브 성공률이 편집 기준(${fmt('servePercentage', T.servePercentage.target)}) 미만`);
  if (below(stats, has, 'returnPercentage')) weaknesses.push(`리턴 포인트 승률이 편집 기준(${fmt('returnPercentage', T.returnPercentage.target)}) 미만`);
  if (below(stats, has, 'winnerErrorRatio')) weaknesses.push(`위너 ÷ 에러 비율이 편집 기준(${fmt('winnerErrorRatio', T.winnerErrorRatio.target)}) 미만`);
  if (below(stats, has, 'netPlaySuccess')) weaknesses.push(`네트 포인트 승률이 편집 기준(${fmt('netPlaySuccess', T.netPlaySuccess.target)}) 미만`);
  if (below(stats, has, 'breakPointConversion')) weaknesses.push(`브레이크 기회 성공률이 편집 기준(${fmt('breakPointConversion', T.breakPointConversion.target)}) 미만`);
  return weaknesses;
}

function getImprovements(stats: MatchStatistics, has: Availability): string[] {
  const improvements: string[] = [];
  if (below(stats, has, 'servePercentage')) improvements.push('첫 서브: 속도를 조금 줄이고 같은 토스로 넣는 연습');
  if (below(stats, has, 'returnPercentage')) improvements.push('리턴: 상대 코트 깊숙이 돌려놓는 리턴부터 연습');
  if (below(stats, has, 'winnerErrorRatio')) improvements.push('스트로크: 에러가 많았던 쪽(포핸드·백핸드) 랠리 연습');
  if (below(stats, has, 'netPlaySuccess')) improvements.push('네트: 어프로치 뒤 첫 발리 위치 연습');
  if (below(stats, has, 'breakPointConversion')) improvements.push('브레이크 기회: 그 포인트에서 쓸 플레이 하나를 미리 정하기');
  return improvements;
}

function getRecommendations(stats: MatchStatistics, has: Availability): MatchAnalysisResult['recommendations'] {
  const technical: string[] = [];
  const tactical: string[] = [];
  if (below(stats, has, 'servePercentage')) technical.push('서브 토스 위치를 일정하게 맞추는 연습');
  if (below(stats, has, 'returnPercentage')) technical.push('리턴 준비 위치와 스플릿 스텝 타이밍 점검');
  if (below(stats, has, 'winnerErrorRatio')) technical.push('네트 위로 여유 있게 넘기는 랠리 연습');
  if (below(stats, has, 'netPlaySuccess')) tactical.push('짧은 공이 왔을 때만 네트로 나가는 기준 세우기');
  if (below(stats, has, 'breakPointConversion')) tactical.push('브레이크 기회에서 리턴 방향을 미리 정하기');
  return { technical, tactical };
}

function getNextMatchGoals(stats: MatchStatistics, has: Availability): string[] {
  const goals: string[] = [];
  if (below(stats, has, 'servePercentage')) goals.push(`첫 서브 성공률 ${fmt('servePercentage', T.servePercentage.target)}(편집 기준) 넘기기`);
  if (below(stats, has, 'returnPercentage')) goals.push(`리턴 포인트 승률 ${fmt('returnPercentage', T.returnPercentage.target)}(편집 기준) 넘기기`);
  if (below(stats, has, 'winnerErrorRatio')) goals.push(`위너 ÷ 에러 비율 ${fmt('winnerErrorRatio', T.winnerErrorRatio.target)}(편집 기준) 넘기기`);
  if (below(stats, has, 'netPlaySuccess')) goals.push(`네트 포인트 승률 ${fmt('netPlaySuccess', T.netPlaySuccess.target)}(편집 기준) 넘기기`);
  if (below(stats, has, 'breakPointConversion')) goals.push(`브레이크 기회 성공률 ${fmt('breakPointConversion', T.breakPointConversion.target)}(편집 기준) 넘기기`);
  return goals;
}

/**
 * Explains, before analyzeMatch is called, why a record cannot be summarised.
 * null means the record has at least one metric to compute.
 */
export function getMatchCountsIssue(counts: MatchCounts): 'nothing-recorded' | 'winners-without-errors' | 'success-exceeds-attempts' | null {
  try {
    analyzeMatch(matchCountsToInput(counts));
    return null;
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (message.startsWith('winners without errors')) return 'winners-without-errors';
    if (message.startsWith('at least one')) return 'nothing-recorded';
    return 'success-exceeds-attempts';
  }
}

/** Compact, count-only URL contract between the test and result pages. */
export const MATCH_COUNT_PARAMS = [
  'fsIn', 'fsTotal',
  'r1Won', 'r1Total', 'r2Won', 'r2Total',
  'wFh', 'wBh', 'wVo', 'wOh',
  'eFh', 'eBh', 'eVo', 'eOh',
  'netWon', 'netLost',
  'bpWon', 'bpChances',
] as const;
export type MatchCountParam = (typeof MATCH_COUNT_PARAMS)[number];
export type MatchCounts = Record<MatchCountParam, number>;
export const MAX_MATCH_COUNT = 999;

export function emptyMatchCounts(): MatchCounts {
  return Object.fromEntries(MATCH_COUNT_PARAMS.map((key) => [key, 0])) as MatchCounts;
}

export function matchCountsToInput(counts: MatchCounts): MatchAnalysisInput {
  return {
    matchType: 'singles',
    duration: 0,
    sets: 0,
    games: [],
    points: { won: 0, lost: 0 },
    serves: { firstServeIn: counts.fsIn, firstServeTotal: counts.fsTotal, secondServeIn: 0, secondServeTotal: 0, aces: 0, doubleFaults: 0 },
    returns: {
      firstServeReturnWon: counts.r1Won,
      firstServeReturnTotal: counts.r1Total,
      secondServeReturnWon: counts.r2Won,
      secondServeReturnTotal: counts.r2Total,
    },
    winners: { forehand: counts.wFh, backhand: counts.wBh, volley: counts.wVo, overhead: counts.wOh },
    errors: { forehand: counts.eFh, backhand: counts.eBh, volley: counts.eVo, overhead: counts.eOh },
    netPlay: { approaches: counts.netWon + counts.netLost, volleysWon: counts.netWon, volleysLost: counts.netLost },
    mental: { breakPointsWon: counts.bpWon, breakPointsFaced: counts.bpChances, tiebreakWon: 0, tiebreakLost: 0 },
  };
}

export function buildMatchCountQuery(counts: MatchCounts): string {
  const params = new URLSearchParams();
  for (const key of MATCH_COUNT_PARAMS) params.set(key, String(counts[key]));
  return params.toString();
}

/** Returns null unless every count is a plain integer from 0 to MAX_MATCH_COUNT. */
export function parseMatchCountQuery(params: URLSearchParams): MatchCounts | null {
  const counts = emptyMatchCounts();
  for (const key of MATCH_COUNT_PARAMS) {
    const raw = params.get(key);
    if (raw === null || !/^\d{1,3}$/.test(raw)) return null;
    counts[key] = Number(raw);
  }
  return counts;
}
