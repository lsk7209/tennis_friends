import type { PlayerData } from "@/types/player";

type PlayerSeed = {
  slug: string;
  name: string;
  nameEn: string;
  country: string;
  countryFlag: string;
  gender: "male" | "female";
  plays: "Right-handed" | "Left-handed";
  backhand: "One-handed" | "Two-handed";
  identity: string;
  strength: string;
  growth: string;
  matchUse: string;
  weakness: string;
  signatureMatch?: NonNullable<NonNullable<PlayerData["detailedProfile"]>["signatureMatch"]>;
};

const playerSeeds: PlayerSeed[] = [
  {
    slug: "learner-tien",
    name: "러너 티엔",
    nameEn: "Learner Tien",
    country: "United States",
    countryFlag: "🇺🇸",
    gender: "male",
    plays: "Left-handed",
    backhand: "Two-handed",
    identity: "왼손 각도와 빠른 판단으로 랠리 리듬을 흔드는 미국 신예",
    strength:
      "낮은 자세의 리턴, 빠른 코스 전환, 상대 백핸드 쪽으로 여는 왼손 크로스",
    growth:
      "주니어와 챌린저 무대에서 긴 랠리 감각을 키우며 성인 투어 적응력을 높이고 있습니다.",
    matchUse:
      "첫 리턴을 깊게 넣은 뒤 포핸드 쪽 빈 공간을 빠르게 공략하는 패턴이 좋습니다.",
    weakness:
      "체격이 큰 빅서버를 상대로는 첫 두 포인트에서 밀리지 않는 리턴 깊이가 중요합니다.",
  },
  {
    slug: "juncheng-shang",
    name: "상쥔청",
    nameEn: "Juncheng Shang",
    country: "China",
    countryFlag: "🇨🇳",
    gender: "male",
    plays: "Left-handed",
    backhand: "Two-handed",
    identity: "중국 남자 테니스의 공격적인 왼손 베이스라이너",
    strength:
      "빠른 준비 동작, 날카로운 포핸드 크로스, 짧은 공을 놓치지 않는 전진성",
    growth:
      "어린 시절부터 국제 무대를 경험하며 하드코트 랠리와 공격 전환 능력을 다듬었습니다.",
    matchUse:
      "리턴 게임에서 상대 두 번째 서브를 빠르게 잡아 코트 안쪽에서 공격합니다.",
    weakness:
      "경기 흐름이 빨라질수록 무리한 다운더라인 선택을 줄이는 것이 과제입니다.",
  },
  {
    slug: "yunchaokete-bu",
    name: "부윈차오커터",
    nameEn: "Yunchaokete Bu",
    country: "China",
    countryFlag: "🇨🇳",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    identity: "묵직한 베이스라인 랠리와 인내심으로 포인트를 쌓는 중국 선수",
    strength:
      "긴 랠리에서 버티는 하체, 안정적인 백핸드, 무리하지 않는 코스 선택",
    growth: "챌린저 무대 경험을 바탕으로 투어급 공 속도에 적응하는 단계입니다.",
    matchUse:
      "상대가 먼저 무리하게 만들도록 깊은 크로스 랠리를 반복하는 운영이 어울립니다.",
    weakness: "짧은 공을 받았을 때 포인트를 끝내는 전환 속도가 더 필요합니다.",
  },
  {
    slug: "ethan-quinn",
    name: "이선 퀸",
    nameEn: "Ethan Quinn",
    country: "United States",
    countryFlag: "🇺🇸",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    identity: "미국 대학 테니스 기반의 강한 서브와 포핸드 조합형 선수",
    strength:
      "큰 첫 서브, 공격적인 포핸드 첫 타, 코트 안쪽에서 빠르게 끝내는 마무리",
    growth: "대학 무대의 압박 경기 경험을 프로 무대 패턴으로 옮기는 중입니다.",
    matchUse:
      "서브 플러스 원 패턴으로 짧은 공을 만들고 포핸드로 마무리하는 흐름이 핵심입니다.",
    weakness:
      "수비 랠리가 길어질 때 샷 선택을 차분하게 유지하는 것이 필요합니다.",
  },
  {
    slug: "alexander-blockx",
    name: "알렉산더 블록스",
    nameEn: "Alexander Blockx",
    country: "Belgium",
    countryFlag: "🇧🇪",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    identity: "주니어 무대에서 주목받은 벨기에의 균형형 베이스라이너",
    strength: "안정적인 양손 백핸드, 코스 선택, 랠리 중 템포 조절",
    growth: "주니어 성과를 바탕으로 성인 투어의 무거운 공에 적응하고 있습니다.",
    matchUse:
      "상대의 속도를 그대로 이용해 크로스 랠리를 길게 끌고 가는 방식이 좋습니다.",
    weakness: "공격 전환 타이밍을 늦추면 포인트를 길게 끌려갈 수 있습니다.",
  },
  {
    slug: "henrique-rocha",
    name: "엔히크 호샤",
    nameEn: "Henrique Rocha",
    country: "Portugal",
    countryFlag: "🇵🇹",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    identity: "포르투갈의 탄탄한 하드코트형 베이스라이너",
    strength: "묵직한 포핸드, 안정적인 서비스 게임, 코트 뒤에서 버티는 체력",
    growth:
      "챌린저 투어에서 경기 수를 쌓으며 투어 레벨의 리듬을 익히고 있습니다.",
    matchUse: "첫 서브 후 포핸드 방향을 넓게 열어 상대 수비 범위를 늘립니다.",
    weakness:
      "빠른 네트 전환과 짧은 공 처리의 다양성이 더해지면 경쟁력이 커집니다.",
  },
  {
    slug: "tseng-chun-hsin",
    name: "쩡춘신",
    nameEn: "Tseng Chun-hsin",
    country: "Chinese Taipei",
    countryFlag: "🇹🇼",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    identity: "민첩한 수비와 탄탄한 기본기로 알려진 대만 베이스라이너",
    strength: "빠른 발, 낮은 실수율, 리턴 게임에서의 끈질긴 수비",
    growth:
      "주니어 정상급 경험 이후 성인 투어에서 피지컬과 공격력을 보강해왔습니다.",
    matchUse:
      "상대 공격을 한 번 더 돌려보내며 무리한 선택을 유도하는 전술이 강점입니다.",
    weakness: "짧은 찬스볼에서 한 번에 끝내는 파워가 경기 흐름을 좌우합니다.",
  },
  {
    slug: "terence-atmane",
    name: "테랑스 아트만",
    nameEn: "Terence Atmane",
    country: "France",
    countryFlag: "🇫🇷",
    gender: "male",
    plays: "Left-handed",
    backhand: "Two-handed",
    identity: "강한 왼손 스트로크와 감정 에너지가 뚜렷한 프랑스 선수",
    strength: "왼손 서브 각도, 포핸드 가속, 상대 타이밍을 밀어내는 공격성",
    growth: "챌린저와 투어 예선을 오가며 경기 운영의 안정성을 쌓고 있습니다.",
    matchUse: "와이드 서브 뒤 열린 코트로 포핸드를 넣는 패턴이 위협적입니다.",
    weakness: "감정 기복이 커질 때 범실을 줄이는 루틴이 중요합니다.",
  },
  {
    slug: "emilio-nava",
    name: "에밀리오 나바",
    nameEn: "Emilio Nava",
    country: "United States",
    countryFlag: "🇺🇸",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    identity: "미국식 공격 템포와 탄탄한 기본기를 함께 가진 선수",
    strength: "서브 후 첫 포핸드, 빠른 발, 공격적인 베이스라인 진입",
    growth:
      "주니어 그랜드슬램 결승 경험을 바탕으로 프로 무대에서 꾸준히 경쟁하고 있습니다.",
    matchUse: "상대 두 번째 서브를 코트 안에서 받아 빠르게 주도권을 잡습니다.",
    weakness: "긴 랠리에서 공격과 안정의 균형을 맞추는 것이 관건입니다.",
  },
  {
    slug: "federico-cina",
    name: "페데리코 치나",
    nameEn: "Federico Cina",
    country: "Italy",
    countryFlag: "🇮🇹",
    gender: "male",
    plays: "Right-handed",
    backhand: "Two-handed",
    identity: "이탈리아 테니스의 차세대 기술형 베이스라이너",
    strength: "깔끔한 양손 백핸드, 빠른 준비 동작, 코트 안쪽 진입",
    growth:
      "유럽 주니어와 프로 전환 무대를 거치며 경기 체력과 파워를 키우고 있습니다.",
    matchUse: "백핸드 크로스로 랠리를 안정시킨 뒤 포핸드 전환으로 공격합니다.",
    weakness:
      "성인 무대의 무거운 서브를 상대로 리턴 깊이를 유지하는 것이 중요합니다.",
  },
  {
    slug: "elina-avanesyan",
    name: "엘리나 아바네샨",
    nameEn: "Elina Avanesyan",
    country: "Armenia",
    countryFlag: "🇦🇲",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    identity: "끈질긴 수비와 안정적인 랠리 운영이 돋보이는 아르메니아 선수",
    strength: "낮은 실수율, 방향 전환, 상대 공격을 한 번 더 받아내는 수비력",
    growth: "그랜드슬램 본선 경험을 통해 큰 경기에서의 대응력을 키워왔습니다.",
    matchUse: "상대가 조급해질 때까지 깊은 랠리를 유지하며 범실을 유도합니다.",
    weakness: "공격 전환이 늦어지면 강한 파워형 선수에게 밀릴 수 있습니다.",
  },
];

const buildPlayer = (seed: PlayerSeed): PlayerData => ({
  name: seed.name,
  nameEn: seed.nameEn,
  country: seed.country,
  countryFlag: seed.countryFlag,
  gender: seed.gender,
  plays: seed.plays,
  backhand: seed.backhand,
  longBio: `${seed.identity}입니다. ${seed.growth} 강점은 ${seed.strength}이며, 경기에서는 ${seed.matchUse} 약점 보완 포인트는 ${seed.weakness}`,
  detailedProfile: {
    oneLineSummary: seed.identity,
    whyNotable: `${seed.identity}. ${seed.growth}`,
    playStyle: `<p>${seed.name}의 플레이는 <strong>${seed.strength}</strong>로 요약됩니다. 경기에서는 ${seed.matchUse}</p><p>보완 과제는 ${seed.weakness}</p>`,
    growthStory: seed.growth,
    signatureMatch: seed.signatureMatch ?? {
      title: `${seed.name}의 경기 운영 포인트`,
      description: seed.matchUse,
    },
    fanAppeal: `${seed.identity}라는 점에서 성장 과정을 지켜보기 좋은 선수입니다.`,
    faq: [
      {
        question: `${seed.name}의 가장 큰 강점은 무엇인가요?`,
        answer: seed.strength,
      },
      {
        question: `${seed.name}의 플레이에서 주목할 패턴은 무엇인가요?`,
        answer: seed.matchUse,
      },
      {
        question: `이 선수가 보완해야 할 점은 무엇인가요?`,
        answer: seed.weakness,
      },
    ],
  },
});

export const SCHEDULED_20_PLAYERS: Record<string, PlayerData> =
  Object.fromEntries(
    playerSeeds.map((seed) => [seed.slug, buildPlayer(seed)]),
  ) as Record<string, PlayerData>;
