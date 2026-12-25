export type UtilityReleaseState = "available" | "planned";
export type UtilityDataOrigin = "local-rules" | "static-reference" | "simulation";
/**
 * Verification is separate from release: "완료" (released) only means the page
 * ships. "behavior-tested" requires an entry in VERIFIED_UTILITY_TESTS that
 * points at a repository audit exercising the tool's calculation logic.
 */
export type UtilityVerificationState = "behavior-tested" | "unverified" | "not-released";

export type UtilityContract = {
  purpose: string;
  releaseState: UtilityReleaseState;
  dataOrigin: UtilityDataOrigin;
  verificationState: UtilityVerificationState;
  verificationEvidence: string | null;
};

// Text-only guides and checklists with no input or calculation.
const STATIC_REFERENCE_TOOLS = new Set([
  "tennis-dictionary",
  "tournament-schedule",
  "practice-wall-drill-planner",
  "court-surface-advisor",
  "rally-consistency-tracker",
  "unforced-error-audit",
  "tennis-goal-streak-tracker",
  "overgrip-replacement-reminder",
  "string-replacement-reminder",
  "shoe-wear-tracker",
  "partner-compatibility-check",
  "adult-beginner-roadmap",
  "tennis-time-availability-planner",
  "junior-development-roadmap",
  "grip-size-checker",
  "travel-pack-planner",
  "nutrition-guide",
  "mental-training",
  "swing-analyzer",
  "doubles-positioning-simulator",
  "serve-placement-mapper",
  "recovery-routine-generator",
]);
// Example data or random output, not a calculation from the user's input.
const SIMULATION_TOOLS = new Set(["court-booking", "ranking-calculator"]);

// Tool id → npm audit that runs behavioral tests against its logic module.
// Add an entry only when such a test exists in scripts/.
export const VERIFIED_UTILITY_TESTS: Readonly<Record<string, string>> = {
  "ntrp-test": "audit:ntrp-storage, audit:ntrp-result-contract",
  "injury-risk": "audit:utility-boundaries",
  "string-tension": "audit:utility-boundaries",
  "match-analyzer": "audit:utility-boundaries",
  "training-planner": "audit:utility-boundaries",
  "equipment-recommendation": "audit:utility-boundaries",
  "calorie-calculator": "audit:utility-boundaries",
  "hydration-planner": "audit:utility-boundaries",
  "serve-velocity-calculator": "audit:utility-boundaries",
  "tennis-scoring-quiz": "audit:scoring-quiz",
  "tennis-terms-quiz": "audit:terms-quiz",
  "doubles-rotation-generator": "audit:doubles-rotation",
  "tiebreak-pressure-simulator": "audit:tactics-tools",
  "return-position-calculator": "audit:tactics-tools",
  "doubles-chemistry-test": "audit:tactics-tools",
};

export function getUtilityContract(input: {
  id: string;
  category: string;
  status: "완료" | "개발 예정";
}): UtilityContract {
  const releaseState = input.status === "완료" ? "available" : "planned";
  const dataOrigin = STATIC_REFERENCE_TOOLS.has(input.id)
    ? "static-reference"
    : SIMULATION_TOOLS.has(input.id)
      ? "simulation"
      : "local-rules";
  const evidence = releaseState === "available" ? VERIFIED_UTILITY_TESTS[input.id] ?? null : null;
  const verificationState: UtilityVerificationState = releaseState === "planned"
    ? "not-released"
    : evidence ? "behavior-tested" : "unverified";
  return { purpose: input.category, releaseState, dataOrigin, verificationState, verificationEvidence: evidence };
}

export const UTILITY_CONTRACT_LABELS = {
  available: "사용 가능",
  planned: "출시 예정",
  "local-rules": "기기 내 규칙 계산",
  "static-reference": "정적 참고자료",
  simulation: "예시 시뮬레이션",
  "behavior-tested": "계산 테스트 있음",
  unverified: "검증 기록 없음",
  "not-released": "미출시",
} as const;
