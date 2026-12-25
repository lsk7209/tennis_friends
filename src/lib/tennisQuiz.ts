/**
 * Tennis rules quiz. Every answer and explanation follows the ITF 2026 Rules of
 * Tennis (rule and case numbers are stored on each question), checked against
 * the PDF on 2026-12-25. No-Ad scoring and the match tie-break are alternative
 * procedures in Appendix VI, so the quiz says so instead of presenting them as
 * the only way to play. Scoring-only questions live in /utility/tennis-scoring-quiz
 * (src/lib/scoring-quiz.ts); the two banks must not contradict each other.
 */
export const RULES_QUIZ_VERSION = "tf-rules-quiz-v2-20261225";
export const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";
export const QUIZ_LENGTH = 12;

export interface Question {
  id: string;
  q: string;
  options: string[];
  a: number;
  exp: string;
  rule: string;
  cat: string;
  diff: 1 | 2 | 3;
}

export interface QuizAnswer {
  id: string;
  correct: boolean;
  cat: string;
  diff: number;
  selectedAnswer: number;
  timeSpent: number;
}

export interface QuizResult {
  score: number;
  total: number;
  grade: string;
  wrongByCat: Record<string, number>;
  timeSpent: number;
  answers: QuizAnswer[];
}

export const QUESTION_BANK: Question[] = [
  {
    id: "Q1",
    cat: "Serve",
    diff: 1,
    q: "서브하려고 공을 토스했는데 마음에 들지 않아 치지 않고 손으로 잡았다. 판정은?",
    options: ["폴트", "페널티 없이 다시 서브할 수 있다", "렛이므로 첫 서브부터 다시", "리시버의 포인트"],
    a: 1,
    rule: "ITF 규칙 19조 사례 1, 19조 b",
    exp: "토스한 공을 치지 않기로 했다면 손이나 라켓으로 잡거나 바닥에 떨어뜨려도 폴트가 아닙니다. 반대로 치려고 휘둘렀다가 헛치면 19조 b에 따라 폴트입니다.",
  },
  {
    id: "Q2",
    cat: "Footfault",
    diff: 1,
    q: "서브 동작 중 앞발이 베이스라인을 밟은 상태에서 공을 쳤다. 판정은?",
    options: ["풋폴트(폴트)", "문제없음", "경고만 준다", "렛"],
    a: 0,
    rule: "ITF 규칙 18조 b, 19조 a",
    exp: "서브 동작 중에는 어느 발로도 베이스라인이나 코트 안을 밟으면 안 됩니다(18조 b). 이를 어기면 19조 a에 따라 폴트이므로, 첫 서브였다면 세컨드 서브를 넣습니다.",
  },
  {
    id: "Q3",
    cat: "Doubles",
    diff: 1,
    q: "복식 랠리 중 공이 단식 사이드라인과 복식 사이드라인 사이(앨리)에 떨어졌다. 판정은?",
    options: ["아웃", "인(복식 코트 안)", "렛", "첫 세트에서만 인"],
    a: 1,
    rule: "ITF 규칙 1조, 12조",
    exp: "복식 경기 코트는 폭 10.97m로 바깥쪽 복식 사이드라인까지입니다(단식은 8.23m). 라인에 닿은 공도 그 라인이 둘러싼 코트에 닿은 것으로 봅니다(12조). 단, 서비스 라인은 단식 사이드라인 사이에 그어져 있으므로 서브는 복식에서도 서비스 박스 안에 들어가야 합니다.",
  },
  {
    id: "Q4",
    cat: "Let/Net",
    diff: 1,
    q: "랠리 중 내가 친 공이 네트 상단(코드)을 맞고 넘어가 상대 코트 안에 떨어졌다. 판정은?",
    options: ["인플레이", "아웃", "렛", "두 번 바운드해야 유효"],
    a: 0,
    rule: "ITF 규칙 25조 a",
    exp: "서브가 아닌 랠리 공은 네트, 네트 포스트, 코드, 스트랩이나 밴드에 맞아도 그 위로 넘어가 올바른 코트 안에 떨어지면 정상 리턴(인플레이)입니다. 네트에 맞은 서브는 다른 규칙(22조 렛)을 따릅니다.",
  },
  {
    id: "Q5",
    cat: "Doubles",
    diff: 2,
    q: "복식에서 서브가 네트에 닿지 않고 날아와, 바운드되기 전에 리시버 파트너의 몸에 맞았다. 판정은?",
    options: ["플레이 계속", "렛", "서브를 다시 넣는다", "서버 팀의 포인트"],
    a: 3,
    rule: "ITF 규칙 24조 사례 7, 22조 a",
    exp: "서브된 공이 땅에 닿기 전에 리시버나 복식의 리시버 파트너에게 맞으면, 서비스 렛이 아닌 한 서버가 포인트를 얻습니다. 서브가 네트를 맞고 들어오다가 맞았다면 22조 a에 따라 렛입니다.",
  },
  {
    id: "Q6",
    cat: "Tiebreak",
    diff: 2,
    q: "타이브레이크 점수가 5-1이 됐다. 다음 포인트 전에 해야 할 일은?",
    options: ["바로 다음 포인트를 시작한다", "코트(엔드)를 바꾼다", "첫 서버가 다시 서브한다", "타이브레이크를 끝낸다"],
    a: 1,
    rule: "ITF 규칙 10조, 5조 b",
    exp: "타이브레이크에서는 6포인트마다 코트를 바꿉니다(10조). 5-1은 합계 6포인트이므로 바꿀 차례입니다. 서브는 첫 포인트 뒤 두 포인트씩 번갈아 넣고, 7포인트를 먼저 따되 두 포인트 차이가 나야 이깁니다(5조 b).",
  },
  {
    id: "Q7",
    cat: "Let/Net",
    diff: 2,
    q: "서브가 네트 포스트(기둥)를 맞고 상대 서비스 박스 안에 떨어졌다. 판정은?",
    options: ["인플레이", "폴트", "렛으로 다시 서브", "서버가 선택"],
    a: 1,
    rule: "ITF 규칙 19조 c",
    exp: "서브된 공이 땅에 닿기 전에 고정물, 싱글스 스틱, 네트 포스트에 맞으면 폴트입니다. 네트 상단·스트랩·밴드에 맞고 서비스 박스에 들어간 서브는 렛(22조 a)이고, 랠리 공이 포스트를 맞고 들어가면 정상 리턴(25조 a)이라는 점과 구분하세요.",
  },
  {
    id: "Q8",
    cat: "Hindrance",
    diff: 2,
    q: "리시버가 아직 준비되지 않았다고 분명히 표시했고 리턴도 시도하지 않았는데 서버가 서브를 넣었다. 판정은?",
    options: ["서버의 포인트", "서비스 렛 — 그 서브를 다시 넣는다", "리시버의 포인트", "폴트"],
    a: 1,
    rule: "ITF 규칙 21조, 22조 b",
    exp: "서버는 리시버가 준비될 때까지 서브하면 안 되고, 리시버가 준비되지 않았을 때 넣은 서브는 렛입니다(22조 b). 다만 리턴을 시도한 리시버는 준비된 것으로 보고, 리시버도 서버의 합리적인 속도에 맞춰 준비해야 합니다(21조).",
  },
  {
    id: "Q9",
    cat: "BallInPlay",
    diff: 2,
    q: "상대가 친 공이 내 코트에 바운드하지 않고 곧장 뒤쪽 펜스를 맞았다. 판정은?",
    options: ["인플레이", "공을 친 상대가 포인트를 잃는다", "렛", "내가 포인트를 잃는다"],
    a: 1,
    rule: "ITF 규칙 13조",
    exp: "인플레이 공이 땅에 닿기 전에 펜스 같은 고정물에 맞으면 친 선수가 포인트를 잃습니다. 반대로 올바른 코트에 먼저 바운드한 뒤 고정물에 맞으면 친 선수가 포인트를 얻습니다.",
  },
  {
    id: "Q10",
    cat: "Doubles",
    diff: 2,
    q: "복식에서 듀스 코트·애드 코트 리시브 위치를 파트너와 바꾸고 싶다. 언제 바꿀 수 있나?",
    options: ["포인트마다 언제든", "다음 리시브 게임 시작 전", "세트 중이라도 상대가 동의하면", "새 세트를 시작할 때"],
    a: 3,
    rule: "ITF 규칙 15조",
    exp: "각 세트에서 처음 리시브하는 게임 전에 누가 첫 포인트를 받을지 정하고, 이 순서는 그 게임과 세트가 끝날 때까지 이어집니다. 그래서 위치를 바꾸려면 다음 세트를 기다려야 합니다. 리턴한 뒤의 랠리에서는 두 선수 누구나 공을 칠 수 있습니다.",
  },
  {
    id: "Q11",
    cat: "Return",
    diff: 1,
    q: "리시버가 서브를 바운드되기 전에 발리로 받아 넘겼다. 판정은?",
    options: ["인플레이", "렛", "리시버가 포인트를 잃는다", "서브를 다시 넣는다"],
    a: 2,
    rule: "ITF 규칙 24조 e",
    exp: "리시버가 서브를 바운드되기 전에 리턴하면 리시버가 포인트를 잃습니다. 서브 리턴은 반드시 한 번 바운드된 뒤에 쳐야 합니다.",
  },
  {
    id: "Q12",
    cat: "Hindrance",
    diff: 3,
    q: "내가 공을 치려는 순간 상대가 일부러 큰 소리를 질러 방해했다. 규칙상 처리는?",
    options: ["그대로 플레이 계속", "상대는 무조건 실격", "고의 방해이므로 방해받은 내가 포인트를 얻는다", "친선경기라 처리 방법이 없다"],
    a: 2,
    rule: "ITF 규칙 26조",
    exp: "상대의 고의적인 행동으로 방해받으면 방해받은 선수가 포인트를 얻습니다. 상대의 고의가 아닌 행동이나 선수가 통제할 수 없는 일(고정물 제외)로 방해받았다면 포인트를 다시 합니다.",
  },
  {
    id: "Q13",
    cat: "Scoring",
    diff: 3,
    q: "노애드(No-Ad) 방식에서 40-40 디사이딩 포인트를 할 때, 어느 쪽 코트에서 서브를 받을지는 누가 정하나?",
    options: ["서버", "리시버(복식은 리시브하는 팀)", "항상 오른쪽(듀스) 코트", "동전 던지기"],
    a: 1,
    rule: "ITF 규칙 부록 VI(노애드)",
    exp: "노애드는 ITF 규칙 부록 VI의 대체 방식입니다. 40-40이 되면 디사이딩 포인트 하나로 게임을 끝내고, 리시버(복식은 리시브하는 팀)가 오른쪽·왼쪽 중 서브를 받을 쪽을 고릅니다. 대회나 모임마다 쓰는지가 다르니 경기 전에 정해 두세요.",
  },
  {
    id: "Q14",
    cat: "BallInPlay",
    diff: 3,
    q: "스윙 중 라켓이 손에서 빠져 날아가며 공을 맞혔고, 공이 상대 코트에 들어갔다. 판정은?",
    options: ["정상 리턴", "렛", "라켓을 놓친 선수가 포인트를 잃는다", "상대가 선택"],
    a: 2,
    rule: "ITF 규칙 24조 j",
    exp: "인플레이 공이 선수가 들고 있지 않은 라켓에 맞으면 그 선수가 포인트를 잃습니다. 라켓을 쥔 채로 친 공만 정상 타구입니다.",
  },
  {
    id: "Q15",
    cat: "Footfault",
    diff: 2,
    q: "서브 동작 중 한 발이 센터마크의 가상 연장선을 밟았다. 판정은?",
    options: ["문제없음", "풋폴트(폴트)", "경고만 준다", "상대가 선택"],
    a: 1,
    rule: "ITF 규칙 18조 c·d, 16조",
    exp: "서브 동작 중에는 센터마크의 가상 연장선을 밟거나 사이드라인 가상 연장선 바깥을 밟으면 안 됩니다(18조 c·d). 서브 직전에는 두 발을 베이스라인 뒤, 센터마크와 사이드라인의 가상 연장선 사이에 두고 멈춰 서야 합니다(16조). 걷거나 뛰어 위치를 바꾸는 것도 풋폴트이며, 발을 살짝 움직이는 것은 허용됩니다(18조 a).",
  },
  {
    id: "Q16",
    cat: "Tiebreak",
    diff: 3,
    q: "마지막 세트 대신 하는 10포인트 매치 타이브레이크에서 점수가 10-9가 됐다. 경기는?",
    options: ["10포인트를 먼저 땄으니 끝난다", "두 포인트 차이가 나야 하므로 계속한다", "매치 타이브레이크를 처음부터 다시 한다", "서버가 끝낼지 정한다"],
    a: 1,
    rule: "ITF 규칙 부록 VI 4항",
    exp: "부록 VI의 10포인트 매치 타이브레이크는 마지막 세트를 대신하며, 10포인트를 먼저 따되 두 포인트 차이가 나야 이깁니다. 10-9라면 11-9, 12-10처럼 두 포인트 차가 날 때까지 이어집니다. 같은 부록에 7포인트 방식도 있으니 경기 전에 정하세요.",
  },
  {
    id: "Q17",
    cat: "Doubles",
    diff: 2,
    q: "복식에서 첫 서브가 네트 앞에 서 있던 서버 파트너의 몸에 맞았다. 판정은?",
    options: ["렛", "폴트 — 세컨드 서브를 넣는다", "리시브 팀의 포인트", "인플레이"],
    a: 1,
    rule: "ITF 규칙 19조 d",
    exp: "서브된 공이 서버나 서버 파트너, 또는 그들이 입거나 들고 있는 것에 맞으면 폴트입니다. 첫 서브였으므로 세컨드 서브를 넣고, 세컨드 서브에서 같은 일이 생기면 더블폴트가 됩니다.",
  },
  {
    id: "Q18",
    cat: "Let/Net",
    diff: 2,
    q: "서브가 네트 상단을 스치고 넘어간 뒤, 바운드되기 전에 리시버의 몸에 맞았다. 판정은?",
    options: ["서버의 포인트", "렛 — 그 서브를 다시 넣는다", "폴트", "리시버의 포인트"],
    a: 1,
    rule: "ITF 규칙 22조 a",
    exp: "서브가 네트, 스트랩, 밴드에 맞은 뒤 땅에 닿기 전에 리시버나 리시버 파트너(또는 그들이 입거나 든 것)에 맞으면 서비스 렛입니다. 네트에 닿지 않은 서브가 리시버에게 맞았다면 서버의 포인트입니다(24조 사례 7).",
  },
  {
    id: "Q19",
    cat: "Serve",
    diff: 2,
    q: "첫 서브는 폴트였다. 세컨드 서브가 네트를 맞고 올바른 서비스 박스에 들어갔다. 다음은?",
    options: ["첫 서브부터 다시 넣는다", "세컨드 서브를 다시 넣는다", "더블폴트로 리시버 포인트", "그대로 인플레이"],
    a: 1,
    rule: "ITF 규칙 22조",
    exp: "서비스 렛이면 그 서브만 다시 넣고, 렛이 앞서 나온 폴트를 지우지는 않습니다. 그래서 세컨드 서브에서 렛이 나오면 다시 세컨드 서브를 넣습니다.",
  },
  {
    id: "Q20",
    cat: "Hindrance",
    diff: 2,
    q: "세컨드 서브로 시작한 랠리 중 옆 코트 공이 굴러 들어와 렛이 선언됐다. 어떻게 다시 하나?",
    options: ["그대로 진행해야 한다", "포인트 전체를 첫 서브부터 다시 한다", "세컨드 서브부터 다시 한다", "서버의 포인트"],
    a: 1,
    rule: "ITF 규칙 26조, 23조 사례 1",
    exp: "선수가 통제할 수 없는 일로 방해받으면 포인트를 다시 하고(26조), 랠리 중 렛이 선언되면 포인트 전체를 다시 하므로 첫 서브부터 넣습니다(23조 사례 1). 다만 포인트를 시작할 때 이미 자기 코트에 놓여 있던 공은 방해로 보지 않습니다(26조 사례 4).",
  },
  {
    id: "Q21",
    cat: "Scoring",
    diff: 2,
    q: "일반 게임 도중, 원래 상대가 서브할 차례였다는 사실을 발견했다. 어떻게 정정하나?",
    options: ["그 게임의 포인트를 모두 지우고 처음부터 한다", "발견 즉시 원래 서버가 서브하고, 이미 한 포인트는 그대로 인정한다", "게임이 끝날 때까지 그대로 진행한다", "심판이 없으면 정정할 수 없다"],
    a: 1,
    rule: "ITF 규칙 27조 c",
    exp: "규칙 적용의 실수가 발견되면 원칙적으로 이미 한 포인트는 모두 인정됩니다. 서브 차례가 틀렸다면 발견 즉시 원래 서버가 서브하고, 게임이 끝난 뒤에야 발견했다면 바뀐 서브 순서를 그대로 이어 갑니다.",
  },
  {
    id: "Q22",
    cat: "Doubles",
    diff: 3,
    q: "복식 랠리에서 가운데로 온 공을 두 선수가 함께 쳐서 공이 두 라켓에 모두 닿은 채 넘어갔다. 판정은?",
    options: ["넘어갔으니 인플레이", "렛", "그 팀이 포인트를 잃는다", "상대가 선택"],
    a: 2,
    rule: "ITF 규칙 24조 l",
    exp: "복식에서 리턴할 때 같은 팀 두 선수가 모두 공에 닿으면 그 팀이 포인트를 잃습니다. 가운데 공은 미리 누가 칠지 정해 두는 편이 안전합니다.",
  },
  {
    id: "Q23",
    cat: "Return",
    diff: 2,
    q: "리시버가 서브를 받기 위해 코트 라인 바깥, 베이스라인 훨씬 뒤에 섰다. 허용되나?",
    options: ["허용되지 않는다", "허용된다 — 네트 자기 쪽이라면 라인 안팎 어디든 설 수 있다", "첫 서브 때만 허용된다", "복식에서만 허용된다"],
    a: 1,
    rule: "ITF 규칙 8조 사례 1, 21조",
    exp: "리시버는 네트 자기 쪽이라면 라인 안팎 어디에나 설 수 있습니다. 다만 서버의 합리적인 속도에 맞춰 준비해야 하고(21조), 복식에서 위치를 이용해 상대를 방해하면 방해 규칙(26조 사례 5)이 적용됩니다.",
  },
  {
    id: "Q24",
    cat: "BallInPlay",
    diff: 3,
    q: "한 번의 스윙에서 공이 라켓에 두 번 닿았지만 고의가 아니었다. 판정은?",
    options: ["무조건 포인트를 잃는다", "렛", "고의가 아니면 실점이 아니다", "경고"],
    a: 2,
    rule: "ITF 규칙 24조 f, 26조 사례 1",
    exp: "24조 f는 공을 라켓으로 일부러 두 번 이상 건드리거나 라켓에 실어 나르거나 잡은 경우에 포인트를 잃게 합니다. 고의가 아닌 더블히트는 이 조항에 해당하지 않고 방해도 아닙니다(26조 사례 1).",
  },
];

export const CATEGORY_COLORS: Record<string, string> = {
  Serve: "emerald",
  Return: "sky",
  Scoring: "amber",
  Tiebreak: "indigo",
  "Let/Net": "teal",
  Footfault: "rose",
  Doubles: "violet",
  Hindrance: "orange",
  BallInPlay: "cyan",
};

export const CATEGORY_LABELS: Record<string, string> = {
  Serve: "서브",
  Return: "리턴",
  Scoring: "스코어·정정",
  Tiebreak: "타이브레이크",
  "Let/Net": "렛/네트",
  Footfault: "풋폴트",
  Doubles: "복식",
  Hindrance: "방해",
  BallInPlay: "인플레이",
};

export const CATEGORY_REVIEW_TIPS: Record<string, string> = {
  Serve: "토스한 공을 잡는 경우(19조 사례 1)와 서비스 렛이 앞선 폴트를 지우지 않는다는 점(22조)을 다시 보세요.",
  Return: "서브는 한 번 바운드된 뒤 리턴해야 하고(24조 e), 리시버는 라인 안팎 어디든 설 수 있습니다(8조 사례 1).",
  Scoring: "규칙 실수가 발견돼도 이미 한 포인트는 인정되는 원칙(27조)과 노애드 진행 방식(부록 VI)을 확인하세요.",
  Tiebreak: "타이브레이크는 6포인트마다 코트를 바꾸고(10조), 매치 타이브레이크도 두 포인트 차가 필요합니다(부록 VI).",
  "Let/Net": "랠리 공이 네트에 맞는 경우(25조 a), 서브가 네트에 맞는 경우(22조), 서브가 포스트에 맞는 경우(19조 c)를 나눠 기억하세요.",
  Footfault: "서브 동작 중 밟으면 안 되는 곳: 베이스라인·코트 안, 사이드라인 가상 연장선 바깥, 센터마크 가상 연장선(18조).",
  Doubles: "복식 코트 폭(1조), 리시브 순서는 세트 단위(15조), 두 선수가 함께 친 공(24조 l)을 다시 보세요.",
  Hindrance: "고의 방해는 방해받은 선수의 포인트, 고의가 아니거나 외부 요인이면 포인트를 다시 합니다(26조).",
  BallInPlay: "바운드 전 고정물(13조), 손에서 빠진 라켓(24조 j), 고의 더블히트(24조 f)를 구분하세요.",
};

export interface DisplayOption {
  label: string;
  originalIndex: number;
}

/** Rotates option order by quiz position so the correct answer is not always in the same slot. */
export function getDisplayOptions(question: Question, position: number): DisplayOption[] {
  const length = question.options.length;
  if (length === 0) return [];
  const offset = (position * 3 + 1) % length;
  return question.options.map((_, slot) => {
    const originalIndex = (slot + offset) % length;
    return { label: question.options[originalIndex], originalIndex };
  });
}

export function pickQuestions(bank: Question[], random: () => number = Math.random): Question[] {
  const categories = [...new Set(bank.map((q) => q.cat))];
  const selectedQuestions: Question[] = [];
  const usedIds = new Set<string>();

  categories.forEach((cat) => {
    const categoryQuestions = bank.filter((q) => q.cat === cat && !usedIds.has(q.id));
    if (categoryQuestions.length > 0 && selectedQuestions.length < QUIZ_LENGTH) {
      const randomIndex = Math.floor(random() * categoryQuestions.length);
      selectedQuestions.push(categoryQuestions[randomIndex]);
      usedIds.add(categoryQuestions[randomIndex].id);
    }
  });

  const remainingSlots = Math.max(0, QUIZ_LENGTH - selectedQuestions.length);
  const remainingQuestions = bank.filter((q) => !usedIds.has(q.id));
  const byDifficulty: Record<1 | 2 | 3, Question[]> = {
    1: remainingQuestions.filter((q) => q.diff === 1),
    2: remainingQuestions.filter((q) => q.diff === 2),
    3: remainingQuestions.filter((q) => q.diff === 3),
  };

  let currentDiffSum = selectedQuestions.reduce((sum, q) => sum + q.diff, 0);
  const targetDiffSum = 24;

  for (let i = 0; i < remainingSlots; i += 1) {
    const neededDiff = Math.round((targetDiffSum - currentDiffSum) / (remainingSlots - i));
    const targetDiff = Math.max(1, Math.min(3, neededDiff)) as 1 | 2 | 3;
    let availableQuestions = byDifficulty[targetDiff];

    if (availableQuestions.length === 0) {
      availableQuestions = [...byDifficulty[1], ...byDifficulty[2], ...byDifficulty[3]];
    }

    if (availableQuestions.length === 0) break;

    const randomIndex = Math.floor(random() * availableQuestions.length);
    const selected = availableQuestions[randomIndex];
    selectedQuestions.push(selected);
    usedIds.add(selected.id);
    currentDiffSum += selected.diff;
    byDifficulty[selected.diff] = byDifficulty[selected.diff].filter((q) => q.id !== selected.id);
  }

  // Fisher-Yates shuffle (sort with a random comparator is biased).
  const shuffled = [...selectedQuestions];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getGradeKey(score: number, total: number): string {
  if (total <= 0) return "Beginner";
  const ratio = score / total;
  if (ratio >= 10 / 12) return "Rules Pro";
  if (ratio >= 7 / 12) return "Match Ready";
  if (ratio >= 4 / 12) return "Learning";
  return "Beginner";
}

/** One answer per question id; a later answer to the same id replaces the earlier one. */
export function gradeQuiz(answers: QuizAnswer[], total: number = QUIZ_LENGTH): QuizResult {
  const latestById = new Map<string, QuizAnswer>();
  answers.forEach((answer) => latestById.set(answer.id, answer));
  const unique = [...latestById.values()];

  const score = unique.filter((a) => a.correct).length;
  const wrongByCat: Record<string, number> = {};
  const timeSpent = unique.reduce((sum, a) => sum + (Number.isFinite(a.timeSpent) ? a.timeSpent : 0), 0);

  unique.forEach((a) => {
    if (!a.correct) {
      wrongByCat[a.cat] = (wrongByCat[a.cat] || 0) + 1;
    }
  });

  const safeTotal = Math.max(total, unique.length);
  return { score, total: safeTotal, grade: getGradeKey(score, safeTotal), wrongByCat, timeSpent, answers: unique };
}

/**
 * Rebuilds a result from question ids and selected option indexes (as passed in
 * the result URL). Unknown ids, repeated ids and out-of-range selections are
 * dropped, so a hand-edited URL cannot raise the score.
 */
export function rebuildResult(
  ids: string[],
  selections: number[],
  timeSpent: number,
): { result: QuizResult; questions: Question[] } {
  const questions: Question[] = [];
  const answers: QuizAnswer[] = [];
  const seen = new Set<string>();

  ids.forEach((id, index) => {
    const question = QUESTION_BANK.find((item) => item.id === id);
    const selected = selections[index];
    if (!question || seen.has(id)) return;
    if (!Number.isInteger(selected) || selected < 0 || selected >= question.options.length) return;
    seen.add(id);
    questions.push(question);
    answers.push({
      id,
      correct: selected === question.a,
      cat: question.cat,
      diff: question.diff,
      selectedAnswer: selected,
      timeSpent: 0,
    });
  });

  const result = gradeQuiz(answers, answers.length);
  result.timeSpent = Number.isFinite(timeSpent) && timeSpent > 0 ? Math.floor(timeSpent) : 0;
  return { result, questions };
}

export function getTopWeakAreas(wrongByCat: Record<string, number>): string[] {
  return Object.entries(wrongByCat)
    .filter(([, count]) => count > 0)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([cat]) => cat);
}

export function getGradeInfo(grade: string) {
  const gradeInfo = {
    "Rules Pro": {
      label: "규칙 이해 우수",
      color: "bg-purple-100 text-purple-800",
      description: "이 퀴즈의 경기 상황 대부분을 ITF 규칙대로 판단했습니다. 틀린 문항의 조항만 다시 확인해 보세요.",
    },
    "Match Ready": {
      label: "경기 준비 완료",
      color: "bg-green-100 text-green-800",
      description: "자주 나오는 판정은 대부분 알고 있습니다. 틀린 영역의 조항을 한 번 더 읽어 두세요.",
    },
    Learning: {
      label: "학습 중",
      color: "bg-yellow-100 text-yellow-800",
      description: "기본 규칙은 알지만 렛·폴트·방해처럼 비슷해 보이는 상황의 구분이 아직 헷갈립니다.",
    },
    Beginner: {
      label: "입문 단계",
      color: "bg-red-100 text-red-800",
      description: "서브, 풋폴트, 인플레이 같은 기본 규칙부터 해설을 읽고 다시 풀어 보세요.",
    },
  };

  return gradeInfo[grade as keyof typeof gradeInfo] || gradeInfo.Beginner;
}
