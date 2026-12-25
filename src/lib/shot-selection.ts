/**
 * Shot selection quiz data and scoring.
 *
 * The 3/2/1 points per option are this site's editorial picks for amateur
 * club singles, not an official or measured standard. The only rule-based
 * facts used in the explanations are court and net dimensions from the
 * ITF Rules of Tennis 2026, Rule 1: court 23.77 m long, singles 8.23 m wide,
 * net 0.914 m at the centre and 1.07 m at the posts.
 */
export const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";

export interface ShotSituation {
  id: number;
  scene: string;
  detail: string;
  choices: [string, string, string];
  /** Editorial points per choice: 3 = this tool's suggested pick, 2 = workable, 1 = higher risk. */
  points: [number, number, number];
  feedback: [string, string, string];
}

export const SHOT_POINT_LABELS: Readonly<Record<number, string>> = {
  3: "이 도구가 권하는 선택",
  2: "상황에 따라 쓸 만한 선택",
  1: "위험이 큰 선택",
};

export const SHOT_SITUATIONS: ShotSituation[] = [
  {
    id: 1,
    scene: "상대가 깊은 크로스코트를 보냄",
    detail: "베이스라인 뒤에서 공을 기다리고 있고, 상대는 반대편 베이스라인 중앙 근처에 있습니다.",
    choices: ["크로스로 다시 길게 랠리", "다운더라인으로 방향 바꾸기", "드롭샷"],
    points: [3, 2, 1],
    feedback: [
      "이 도구가 권하는 선택입니다. 크로스로 치는 공은 네트 중앙 쪽을 지나는 경우가 많은데, ITF 규칙 1에 따르면 네트는 중앙이 0.914m로 기둥 쪽 1.07m보다 낮습니다. 대각선 방향은 코트 길이(23.77m)보다 거리도 길어 깊이 여유가 생깁니다.",
      "상황에 따라 쓸 만한 선택입니다. 상대가 크로스 쪽으로 많이 치우쳐 있거나 다운더라인 쪽에서 받는 샷이 약하다면 방향을 바꿔 상대를 움직일 수 있습니다. 다만 사이드라인 쪽은 네트가 더 높고 거리가 짧아 깊은 공을 뒤에서 받을 때는 여유가 줄어듭니다.",
      "위험이 큰 선택입니다. 베이스라인 뒤에서 친 드롭샷은 공이 오래 날아가 상대가 따라올 시간이 생기기 쉽습니다.",
    ],
  },
  {
    id: 2,
    scene: "짧은 공이 서비스라인 근처에 떨어짐",
    detail: "상대는 베이스라인에 있고, 내가 앞으로 들어갈 시간이 충분합니다.",
    choices: ["깊은 어프로치샷 후 네트로", "강하게 쳐서 끝내기", "로브"],
    points: [3, 2, 1],
    feedback: [
      "이 도구가 권하는 선택입니다. 짧은 공은 앞으로 들어갈 기회입니다. 깊게 보내고 네트로 따라 들어가면 상대가 낮은 자세에서 패싱샷을 만들어야 합니다.",
      "상황에 따라 쓸 만한 선택입니다. 자세가 안정됐다면 바로 끝낼 수도 있지만, 실수가 나면 쉽게 얻은 기회를 잃습니다.",
      "위험이 큰 선택입니다. 상대가 베이스라인에 있는데 로브를 띄우면 공격 기회를 상대에게 넘기는 셈이 됩니다.",
    ],
  },
  {
    id: 3,
    scene: "상대는 네트 앞, 나는 베이스라인 뒤 깊은 곳",
    detail: "베이스라인 뒤 1m쯤에서 수비 자세로 공을 받습니다.",
    choices: ["패싱샷", "높은 로브", "상대 몸쪽으로 치기"],
    points: [2, 3, 1],
    feedback: [
      "상황에 따라 쓸 만한 선택입니다. 깊은 곳에서는 패싱 각도를 만들기 어렵지만, 상대가 한쪽으로 치우쳐 있다면 빈 곳을 노릴 수 있습니다.",
      "이 도구가 권하는 선택입니다. 깊은 수비 위치에서는 높고 깊은 로브로 시간을 벌고 자리를 되찾는 편이 안전합니다.",
      "위험이 큰 선택입니다. 먼 거리에서 몸쪽으로 친 공은 속도가 줄어 네트 앞 상대에게 쉬운 발리가 되기 쉽습니다.",
    ],
  },
  {
    id: 4,
    scene: "듀스(40-40), 내 첫 서브",
    detail: "어드밴티지 방식 경기라면 이 포인트를 잡을 때 어드밴티지(게임 포인트)가 됩니다. 첫 서브를 어디로 넣을까요?",
    choices: ["연습 기록에서 가장 잘 들어간 코스", "오늘 처음 써 보는 코스", "넣기만 하려고 속도를 크게 줄인 서브"],
    points: [3, 1, 2],
    feedback: [
      "이 도구가 권하는 선택입니다. 중요한 포인트에서는 이미 여러 번 넣어 본 코스와 구질을 먼저 고릅니다. 어떤 코스가 맞는지는 상대의 리턴 습관에 따라 달라서 정답 코스는 따로 없습니다.",
      "위험이 큰 선택입니다. 연습에서 넣어 보지 않은 코스는 중요한 순간에 실수 가능성이 커집니다.",
      "상황에 따라 쓸 만한 선택입니다. 첫 서브가 계속 빗나가는 날이라면 넣는 것이 먼저지만, 너무 약하면 상대가 리턴으로 먼저 공격합니다.",
    ],
  },
  {
    id: 5,
    scene: "상대 공이 깊고 높게 튀어 오름",
    detail: "허리 위, 어깨 가까이 튀어 오르는 공을 베이스라인에서 받아야 합니다.",
    choices: ["톱스핀을 걸어 크로스로 깊게", "플랫으로 다운더라인", "슬라이스로 낮게"],
    points: [3, 1, 2],
    feedback: [
      "이 도구가 권하는 선택입니다. 높은 공을 크로스로 깊게 돌려보내면 상대도 뒤에서 쳐야 하고, 크로스 방향은 네트가 낮은 중앙 쪽을 지나는 경우가 많아 여유가 있습니다.",
      "위험이 큰 선택입니다. 어깨 높이에서 플랫으로 방향까지 바꾸려면 타이밍이 정확해야 하고, 사이드라인 쪽은 거리도 짧습니다.",
      "상황에 따라 쓸 만한 선택입니다. 뒤로 밀려 자세가 무너졌거나 상대가 낮은 공을 다루기 어려워한다면 슬라이스로 시간을 벌 수 있습니다. 다만 높은 공에서 친 슬라이스는 뜨기 쉬워 상대에게 공격 기회를 줄 수 있습니다.",
    ],
  },
  {
    id: 6,
    scene: "네트 앞 발리 기회, 상대는 베이스라인 중앙",
    detail: "서비스라인 안쪽에서 편한 높이의 포핸드 발리를 칠 수 있습니다.",
    choices: ["앵글 발리", "드롭 발리", "깊게 가운데로 발리"],
    points: [3, 2, 1],
    feedback: [
      "이 도구가 권하는 선택입니다. 상대가 중앙에 있으면 짧은 각도로 코트 밖으로 빠져나가는 공이 가장 먼 거리를 뛰게 만듭니다.",
      "상황에 따라 쓸 만한 선택입니다. 상대가 베이스라인 뒤에 깊이 서 있다면 통할 수 있지만, 공이 길어지면 상대가 달려와 처리합니다.",
      "위험이 큰 선택입니다. 중앙에 있는 상대에게 가운데로 보내면 상대가 거의 움직이지 않고 제자리에서 패싱샷이나 로브로 받아칠 수 있습니다. 네트 앞에 붙어 있는 나는 반응할 시간이 짧아, 편한 발리 기회가 오히려 역습을 당할 위험으로 바뀝니다.",
    ],
  },
  {
    id: 7,
    scene: "상대의 약한 세컨드 서브",
    detail: "바운드가 높지 않고 느린 세컨드 서브가 서비스 박스 가운데로 왔습니다.",
    choices: ["깊고 강하게 공격적인 리턴", "가운데로 안전하게 넘기는 리턴", "드롭 리턴"],
    points: [3, 2, 1],
    feedback: [
      "이 도구가 권하는 선택입니다. 느린 세컨드 서브는 먼저 공격할 기회입니다. 라인 가까이보다 깊게, 안쪽으로 여유를 두고 칩니다.",
      "상황에 따라 쓸 만한 선택입니다. 리턴 실수가 많은 날이라면 안전하게 넘기는 것도 방법이지만, 기회를 상대에게 돌려주게 됩니다.",
      "위험이 큰 선택입니다. 드롭 리턴은 서브를 받자마자 네트 바로 너머에 짧고 낮게 떨어뜨려야 해서 네트에 걸리거나 길어지기 쉽습니다. 조금만 길거나 뜨면 상대가 앞으로 나와 쉽게 공격하므로, 먼저 공격할 기회를 실수 위험이 큰 샷으로 바꾸는 셈입니다.",
    ],
  },
  {
    id: 8,
    scene: "긴 랠리 끝에 상대가 사이드라인 밖으로 밀려남",
    detail: "상대가 사이드라인 바깥에 있고, 반대쪽 코트가 크게 비어 있습니다.",
    choices: ["빈 코트로 마무리", "같은 쪽으로 한 번 더 밀기", "드롭샷"],
    points: [3, 2, 1],
    feedback: [
      "이 도구가 권하는 선택입니다. 빈 곳이 확실히 열렸다면 라인에 붙이기보다 빈 코트 안쪽으로 여유 있게 보내 마무리합니다.",
      "상황에 따라 쓸 만한 선택입니다. 내 자세가 불안하다면 한 번 더 밀어도 되지만, 상대가 자리로 돌아올 시간을 줍니다.",
      "위험이 큰 선택입니다. 드롭샷은 짧은 거리만 남겨 두므로, 이미 열린 빈 코트보다 실수 여지가 큽니다.",
    ],
  },
];

export const SHOT_MAX_SCORE = SHOT_SITUATIONS.length * 3;
export const SHOT_MIN_SCORE = SHOT_SITUATIONS.length * 1;

/** Points for one answer; throws on an unknown situation or choice index. */
export function pointsForChoice(situationIndex: number, choiceIndex: number): number {
  const situation = SHOT_SITUATIONS[situationIndex];
  if (!situation) throw new RangeError("unknown situation");
  if (!Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex > 2) throw new RangeError("choice must be 0, 1 or 2");
  return situation.points[choiceIndex];
}

/** Index of this tool's suggested pick (the 3-point choice). */
export function suggestedChoiceIndex(situationIndex: number): number {
  const situation = SHOT_SITUATIONS[situationIndex];
  if (!situation) throw new RangeError("unknown situation");
  return situation.points.indexOf(3);
}

/** Total of the user's answers; answers holds one choice index per situation, in order. */
export function scoreShotAnswers(answers: readonly number[]): number {
  if (answers.length !== SHOT_SITUATIONS.length) throw new RangeError("one answer per situation is required");
  return answers.reduce((total, choice, index) => total + pointsForChoice(index, choice), 0);
}

/** How many answers matched this tool's suggested pick. */
export function countSuggestedMatches(answers: readonly number[]): number {
  return answers.filter((choice, index) => index < SHOT_SITUATIONS.length && choice === suggestedChoiceIndex(index)).length;
}

/** How many answers got the higher-risk (1-point) choice. */
export function countRiskyAnswers(answers: readonly number[]): number {
  return answers.filter((choice, index) => index < SHOT_SITUATIONS.length && pointsForChoice(index, choice) === 1).length;
}

/**
 * Plain summary of the result, chosen from how many answers matched this
 * tool's suggested pick (not from the total score, which can hide that: eight
 * 2-point answers give 16 points with zero matches). It describes agreement
 * with this tool's editorial picks, not playing level.
 */
export function getShotSelectionSummary(answers: readonly number[]): string {
  scoreShotAnswers(answers); // validates length and every choice index
  const total = SHOT_SITUATIONS.length;
  const matches = countSuggestedMatches(answers);
  const risky = countRiskyAnswers(answers);

  let head: string;
  if (matches === total) head = `${total}가지 상황 모두 이 도구가 권하는 선택과 같았습니다.`;
  else if (matches * 2 > total) head = `${total}가지 중 ${matches}가지가 이 도구가 권하는 선택과 같아 절반을 넘었습니다.`;
  else if (matches * 2 === total) head = `${total}가지 중 ${matches}가지가 이 도구가 권하는 선택과 같아 꼭 절반이었습니다.`;
  else if (matches === 0) head = "이 도구가 권하는 선택과 같은 답은 없었습니다.";
  else head = `${total}가지 중 ${matches}가지만 이 도구가 권하는 선택과 같았습니다.`;

  let tail: string;
  if (matches === total) tail = "같은 상황이라도 상대에 따라 2점 선택이 나을 때가 있으니, 다시 풀며 다른 선택의 해설도 읽어 보세요.";
  else if (risky > 0) tail = `위험이 큰 선택(1점)을 한 ${risky}가지 상황부터 아래 문제별 결과에서 권하는 선택과 비교해 보세요.`;
  else tail = "위험이 큰 선택(1점)은 없었습니다. 2점을 받은 상황은 아래 문제별 결과에서 권하는 선택과 비교해 보세요.";

  return `${head} ${tail}`;
}
