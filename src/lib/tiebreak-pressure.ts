/**
 * Tiebreak decision quiz data and the serve-order rule it relies on.
 *
 * Serve order follows ITF Rules of Tennis 2026, Rule 5(b): the player whose
 * turn it is serves the first point, the opponent serves the next two points,
 * and after that each side serves two consecutive points. Ends change after
 * every six points (Rule 10). The quiz assumes "you" serve the first point of
 * a 7-point set tiebreak.
 *
 * The 3/2/1 points per option are this site's editorial picks for club play,
 * not an official or measured standard.
 */
export type TiebreakSide = "you" | "opponent";

export function tiebreakServerForPoint(pointsPlayed: number, firstServer: TiebreakSide = "you"): TiebreakSide {
  if (!Number.isInteger(pointsPlayed) || pointsPlayed < 0) {
    throw new RangeError("pointsPlayed must be a non-negative integer");
  }
  const firstServerServes = pointsPlayed === 0 || Math.floor((pointsPlayed - 1) / 2) % 2 === 1;
  if (firstServerServes) return firstServer;
  return firstServer === "you" ? "opponent" : "you";
}

/** True when the players have just changed ends before this point (after every 6 points). */
export function endsChangedBeforePoint(pointsPlayed: number): boolean {
  return pointsPlayed > 0 && pointsPlayed % 6 === 0;
}

export type TiebreakPointState = "you-set-point" | "opponent-set-point" | "open";

/** Set point = winning the next point ends a 7-point tiebreak (first to 7, two clear). */
export function tiebreakPointState(you: number, opponent: number): TiebreakPointState {
  if (you + 1 >= 7 && you + 1 - opponent >= 2) return "you-set-point";
  if (opponent + 1 >= 7 && opponent + 1 - you >= 2) return "opponent-set-point";
  return "open";
}

export interface TiebreakScenario {
  you: number;
  opponent: number;
  server: TiebreakSide;
  situation: string;
  description: string;
  options: [string, string, string];
  /** Editorial points per option: 3 = this tool's suggested pick, 2 = workable, 1 = higher risk. */
  points: [number, number, number];
  feedback: [string, string, string];
}

export const TIEBREAK_SCENARIOS: TiebreakScenario[] = [
  {
    you: 0,
    opponent: 0,
    server: "you",
    situation: "첫 포인트, 내 서브",
    description:
      "타이브레이크 첫 포인트입니다. 규칙상 내가 이 한 포인트만 서브하고, 다음 두 포인트는 상대가 서브합니다. 어떤 서브로 시작할까요?",
    options: ["와이드 서브로 코트를 열기", "바디 쪽으로 넣어 리턴 각을 줄이기", "속도를 크게 줄인 넣기만 하는 서브"],
    points: [2, 3, 1],
    feedback: [
      "와이드 서브는 통하면 코트가 열리지만, 라인 가까이 겨눌수록 폴트 부담이 커집니다. 첫 포인트에서는 넣을 자신이 있을 때 고르세요.",
      "이 도구가 권하는 선택입니다. 몸 쪽 서브는 리턴 각을 좁히고 목표 범위가 넓어, 긴장된 첫 포인트에서 넣기 쉬운 편입니다.",
      "넣는 것은 중요하지만 속도와 깊이를 너무 줄이면 상대가 리턴부터 공격하기 쉬워집니다.",
    ],
  },
  {
    you: 0,
    opponent: 1,
    server: "opponent",
    situation: "1점 뒤짐, 상대 서브 리턴",
    description:
      "0-1입니다. 이제 상대가 두 포인트를 연속으로 서브합니다. 첫 리턴을 어떻게 할까요?",
    options: ["강하게 쳐서 바로 주도권 잡기", "깊고 안전하게 넣어 랠리 시작", "칩 리턴 뒤 바로 네트로 붙기"],
    points: [2, 3, 1],
    feedback: [
      "강한 리턴은 들어가면 좋지만, 1점 뒤졌다는 조급함에 무리하기 쉽습니다. 평소 성공률이 높은 리턴인지가 기준입니다.",
      "이 도구가 권하는 선택입니다. 깊게 넣어 랠리를 시작하면 상대에게 쉬운 3구 공격을 덜 줍니다.",
      "칩 앤 차지는 의외성이 있지만 평소 연습하지 않은 패턴이면 타이브레이크에서 실수로 이어지기 쉽습니다.",
    ],
  },
  {
    you: 4,
    opponent: 4,
    server: "you",
    situation: "중반 동점, 내 서브",
    description:
      "4-4 동점이고 내 서브입니다. 여기서 서브 포인트를 내주면(미니브레이크) 상대가 앞서 나갑니다.",
    options: ["에이스를 노리는 가장 빠른 첫 서브", "평소 잘 안 쓰던 코스로 바꾸기", "첫 서브 성공률을 우선한 서브"],
    points: [1, 2, 3],
    feedback: [
      "에이스를 노리면 첫 서브 폴트가 늘고, 세컨드 서브로 포인트를 시작할 가능성이 커집니다.",
      "코스 변화는 좋은 전략이지만 익숙하지 않은 코스는 긴장 속에서 정확도가 떨어지기 쉽습니다.",
      "이 도구가 권하는 선택입니다. 첫 서브를 넣으면 세컨드 서브 부담 없이 포인트를 시작할 수 있습니다.",
    ],
  },
  {
    you: 4,
    opponent: 5,
    server: "opponent",
    situation: "1점 뒤짐, 상대 서브 리턴",
    description:
      "4-5로 뒤지고 상대 서브입니다. 이 포인트를 잃으면 4-6이 되어 상대가 세트포인트 두 개를 잡습니다.",
    options: ["모든 것을 건 강한 리턴", "랠리로 끌고 가는 중립 리턴", "리턴 뒤 기습 드롭샷"],
    points: [1, 3, 2],
    feedback: [
      "모든 것을 건 리턴은 들어가면 크지만, 실수하면 바로 4-6이 됩니다. 압박을 스스로 키우는 선택이 되기 쉽습니다.",
      "이 도구가 권하는 선택입니다. 일단 랠리가 시작되면 앞서 있는 상대도 포인트를 끝내야 하는 부담을 함께 집니다.",
      "드롭샷은 창의적이지만 상대 위치와 공 높이가 맞지 않으면 쉬운 기회를 내주게 됩니다.",
    ],
  },
  {
    you: 6,
    opponent: 6,
    server: "you",
    situation: "6-6 동점, 내 서브",
    description:
      "6-6입니다. 타이브레이크는 7점에 먼저 닿아도 2점 차가 나야 끝나므로 아직 승부가 나지 않았습니다. 방금 6포인트마다 하는 코트 교대도 했습니다. 이 포인트를 따면 7-6 세트포인트를 잡습니다.",
    options: ["가장 자신 있는 서브 패턴 반복", "상대가 예상하지 못할 새 패턴 시도", "평소보다 세게 쳐서 밀어붙이기"],
    points: [3, 1, 2],
    feedback: [
      "이 도구가 권하는 선택입니다. 많이 연습한 패턴일수록 긴장한 상황에서도 동작이 흔들리는 폭이 작습니다.",
      "처음 써 보는 패턴은 의외성보다 실행 실수가 먼저 나오기 쉽습니다.",
      "세게만 치면 첫 서브가 빗나가 세컨드 서브로 이 포인트를 시작할 수 있습니다. 자신 있는 패턴이 더 안정적입니다.",
    ],
  },
  {
    you: 6,
    opponent: 5,
    server: "you",
    situation: "내 세트포인트, 내 서브",
    description:
      "6-5로 앞서고 내 서브입니다. 이 포인트를 따면 세트를 가져갑니다(마지막 세트라면 매치포인트입니다). 어떤 서브를 고를까요?",
    options: ["가장 자신 있는 서브 패턴", "상대 백핸드 쪽을 정확히 노리기", "넣기만 하는 아주 느린 서브"],
    points: [3, 2, 1],
    feedback: [
      "이 도구가 권하는 선택입니다. 중요한 포인트일수록 가장 많이 성공해 본 패턴을 쓰는 편이 실수를 줄입니다.",
      "약점 공략은 좋은 계획이지만, 라인 가까이 정확히 겨눠야 한다면 폴트 위험이 함께 커집니다.",
      "너무 느린 서브는 상대가 리턴부터 공격할 기회를 줍니다.",
    ],
  },
  {
    you: 6,
    opponent: 7,
    server: "opponent",
    situation: "상대 세트포인트, 상대 서브 리턴",
    description:
      "6-7, 상대 세트포인트이고 상대 서브입니다. 이 포인트를 지키면 7-7로 다시 이어집니다. 리턴을 어떻게 할까요?",
    options: ["일단 리턴을 확실히 코트에 넣기", "강한 리턴으로 바로 반격", "높은 로브로 시간 벌기"],
    points: [3, 2, 1],
    feedback: [
      "이 도구가 권하는 선택입니다. 리턴이 들어가야 포인트가 이어지고, 포인트를 끝내야 하는 부담은 서브하는 상대에게도 있습니다.",
      "강한 리턴이 들어가면 흐름을 바꿀 수 있지만 실수하면 그대로 세트를 내줍니다.",
      "서브 리턴을 높은 로브로 띄우면 상대 전위나 서버에게 쉬운 스매시 기회를 주기 쉽습니다.",
    ],
  },
];

export const TIEBREAK_MAX_SCORE = TIEBREAK_SCENARIOS.length * 3;

export type TiebreakGradeLabel = "S" | "A" | "B" | "C";

/** Editorial bands on the 7–21 total: how often the picks matched this tool's suggested picks. */
export function getTiebreakGradeLabel(score: number): TiebreakGradeLabel {
  if (score >= 19) return "S";
  if (score >= 15) return "A";
  if (score >= 11) return "B";
  return "C";
}
