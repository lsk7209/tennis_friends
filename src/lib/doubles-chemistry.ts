/**
 * Doubles partner self-check: 10 questions, 3/2/1 points per answer.
 *
 * The questions, points and grade bands are this site's own editorial
 * grouping for club doubles. They are not a validated test and do not
 * measure or predict match results.
 */
export interface ChemistryQuestion {
  id: string;
  question: string;
  /** Answer texts worth 3, 2 and 1 points, in that order. */
  options: [string, string, string];
  /** One concrete thing to agree on when this answer scored below 3. */
  action: string;
}

export const CHEMISTRY_QUESTIONS: ChemistryQuestion[] = [
  {
    id: "poach-signal",
    question: "파트너와 포칭 신호를 주고받나요?",
    options: ["항상 주고받는다", "가끔 주고받는다", "거의 안 한다"],
    action: "서브 전에 전위가 손 신호로 '움직임/그대로' 두 가지만 알려 주기로 정해 보세요.",
  },
  {
    id: "after-error",
    question: "실점 후 파트너에게 어떻게 반응하나요?",
    options: ["격려한다", "특별한 반응 없다", "불만을 표시한다"],
    action: "실점 뒤에는 '괜찮아, 다음'처럼 짧은 말 한마디만 하기로 약속해 보세요.",
  },
  {
    id: "serve-roles",
    question: "서브 게임에서 역할 분담이 명확한가요?",
    options: ["매우 명확하다", "대충 정해져 있다", "불분명하다"],
    action: "서브 게임마다 서브 방향과 전위의 첫 움직임을 한 문장으로 정해 보세요.",
  },
  {
    id: "lob-cover",
    question: "로브 대처 시 누가 올라갈지 정해져 있나요?",
    options: ["항상 정해져 있다", "그때그때 다르다", "자주 혼란스럽다"],
    action: "머리 위로 넘어간 로브는 누가 쫓고 누가 자리를 바꿀지, '내 거/바꿔' 같은 짧은 콜을 정해 보세요.",
  },
  {
    id: "tactics-talk",
    question: "경기 중 전술 논의를 하나요?",
    options: ["체인지오버마다 한다", "가끔 한다", "거의 안 한다"],
    action: "코트를 바꿀 때마다 '잘 되는 것 하나, 바꿀 것 하나'만 말해 보세요.",
  },
  {
    id: "cover-weakness",
    question: "파트너의 약점을 커버해주나요?",
    options: ["적극적으로 커버한다", "노력 중이다", "각자 알아서 한다"],
    action: "서로 가장 자신 없는 샷 하나씩을 말하고, 그 공이 올 때 누가 도울지 정해 보세요.",
  },
  {
    id: "return-position",
    question: "서브 리턴 시 포지셔닝이 조화로운가요?",
    options: ["잘 맞는다", "보통이다", "자주 겹친다"],
    action: "리턴하는 사람의 파트너가 서비스 라인 근처에서 시작할지, 둘 다 뒤에서 시작할지 미리 정해 보세요.",
  },
  {
    id: "tempo",
    question: "파트너와 플레이 템포가 맞나요?",
    options: ["완벽히 맞는다", "대체로 맞는다", "맞지 않는다"],
    action: "포인트 사이에 서로 준비됐는지 눈을 맞추고 서브를 시작하는 습관을 들여 보세요.",
  },
  {
    id: "momentum",
    question: "위기 상황에서 분위기 전환을 하나요?",
    options: ["둘 다 잘한다", "한 명만 한다", "둘 다 못한다"],
    action: "연속 실점 때 둘이 함께 할 짧은 루틴(라켓 줄 정리, 심호흡 한 번)을 정해 보세요.",
  },
  {
    id: "feedback",
    question: "경기 후 피드백을 주고받나요?",
    options: ["항상 주고받는다", "가끔 주고받는다", "거의 안 한다"],
    action: "경기 뒤 5분 안에 좋았던 장면 하나, 다음에 바꿀 장면 하나를 서로 말해 보세요.",
  },
];

export const CHEMISTRY_MAX_SCORE = CHEMISTRY_QUESTIONS.length * 3;
export const CHEMISTRY_MIN_SCORE = CHEMISTRY_QUESTIONS.length;

export function isCompleteChemistryAnswers(answers: readonly number[]): boolean {
  return (
    answers.length === CHEMISTRY_QUESTIONS.length &&
    answers.every((value) => value === 1 || value === 2 || value === 3)
  );
}

export function scoreChemistryAnswers(answers: readonly number[]): number {
  if (!isCompleteChemistryAnswers(answers)) {
    throw new RangeError("chemistry answers must be 10 values of 1, 2 or 3");
  }
  return answers.reduce((sum, value) => sum + value, 0);
}

export type ChemistryGradeLabel = "S" | "A" | "B" | "C";

export function getChemistryGradeLabel(score: number): ChemistryGradeLabel {
  if (score >= 26) return "S";
  if (score >= 20) return "A";
  if (score >= 14) return "B";
  return "C";
}

/** Questions answered below 3 points, lowest first (ties keep question order), at most `limit`. */
export function chemistryFocusItems(answers: readonly number[], limit = 3): ChemistryQuestion[] {
  if (!isCompleteChemistryAnswers(answers)) return [];
  return CHEMISTRY_QUESTIONS.map((question, index) => ({ question, points: answers[index], index }))
    .filter((item) => item.points < 3)
    .sort((a, b) => a.points - b.points || a.index - b.index)
    .slice(0, limit)
    .map((item) => item.question);
}
