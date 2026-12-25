// 점수에 쓰이는 입력만 남겼습니다(2026-12-25). 예산·헤드 크기·무게·그립·스트링 종류·코트 질문은
// 점수에 반영되지 않아 테스트 화면에서 뺐습니다.
export interface EquipmentInput {
  skillLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  playStyle: 'control' | 'power' | 'spin' | 'all-round';
  age: number;
  previousInjuries: string[];
}

export interface RacketRecommendation {
  id: string;
  name: string;
  brand: string;
  power: number;
  control: number;
  spin: number;
  comfort: number;
  durability: number;
  description: string;
  pros: string[];
  cons: string[];
  bestFor: string[];
  matchScore: number;
  // 이 후보에 실제로 적용된 가점 규칙(화면에 그대로 표시)
  reasons: string[];
}

export interface StringRecommendation {
  id: string;
  name: string;
  brand: string;
  power: number;
  control: number;
  spin: number;
  comfort: number;
  durability: number;
  description: string;
  pros: string[];
  cons: string[];
  bestFor: string[];
  matchScore: number;
  // 이 후보에 실제로 적용된 가점 규칙(화면에 그대로 표시)
  reasons: string[];
}

export interface EquipmentResult {
  rackets: RacketRecommendation[];
  strings: StringRecommendation[];
  accessories: {
    grip: string[];
    overgrip: string[];
    dampener: string[];
    bag: string[];
  };
  // 가격 데이터를 두지 않으므로 항상 0입니다. 화면과 결과 주소에는 쓰지 않으며,
  // 기존 점검 스크립트(scripts/audit-utility-boundaries.mjs)와의 호환을 위해서만 남겨 둡니다.
  totalBudget: {
    min: number;
    max: number;
    recommended: number;
  };
}

// 라켓 목록(2026-12-25): 모델명과 TennisFriends 편집 점수만 둡니다. 가격·가격대·무게·밸런스·헤드 크기 같은
// 제조사 사양은 확인한 출처가 없어 데이터에서 뺐습니다. 점수(10점 만점)는 측정치가 아닌 편집 분류값입니다.
const rackets: RacketRecommendation[] = [
  {
    id: 'wilson-pro-staff',
    name: 'Wilson Pro Staff 97',
    brand: 'Wilson',
    power: 3,
    control: 9,
    spin: 7,
    comfort: 8,
    durability: 8,
    description: '편집팀이 컨트롤 성향으로 분류한 라켓 예시',
    pros: ['컨트롤 점수 높음', '편안함 점수 높음'],
    cons: ['파워 점수 낮음'],
    bestFor: ['고급자', '컨트롤 플레이어'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'babolat-pure-drive',
    name: 'Babolat Pure Drive',
    brand: 'Babolat',
    power: 8,
    control: 6,
    spin: 7,
    comfort: 6,
    durability: 7,
    description: '편집팀이 파워·스핀 성향으로 분류한 라켓 예시',
    pros: ['파워 점수 높음', '스핀 점수 높음'],
    cons: ['편안함 점수 보통'],
    bestFor: ['중급자', '파워 플레이어'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'head-speed-pro',
    name: 'Head Speed Pro',
    brand: 'Head',
    power: 6,
    control: 8,
    spin: 7,
    comfort: 7,
    durability: 8,
    description: '편집팀이 균형형으로 분류한 라켓 예시',
    pros: ['컨트롤 점수 높음', '내구성 점수 높음'],
    cons: ['파워 점수 보통'],
    bestFor: ['중급자', '올라운더'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'yonex-ezone-98',
    name: 'Yonex EZONE 98',
    brand: 'Yonex',
    power: 6,
    control: 8,
    spin: 8,
    comfort: 8,
    durability: 7,
    description: '편집팀이 스핀·컨트롤 성향으로 분류한 라켓 예시',
    pros: ['스핀 점수 높음', '컨트롤 점수 높음'],
    cons: ['파워 점수 보통'],
    bestFor: ['중급자', '스핀 플레이어'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'wilson-clash-100',
    name: 'Wilson Clash 100',
    brand: 'Wilson',
    power: 7,
    control: 7,
    spin: 7,
    comfort: 9,
    durability: 6,
    description: '편집팀이 편안함 점수를 높게 매긴 라켓 예시',
    pros: ['편안함 점수 높음', '파워·컨트롤 점수 균형'],
    cons: ['내구성 점수 낮음'],
    bestFor: ['초급자', '편안함 중시'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'babolat-pure-aero',
    name: 'Babolat Pure Aero',
    brand: 'Babolat',
    power: 8,
    control: 5,
    spin: 9,
    comfort: 5,
    durability: 8,
    description: '편집팀이 스핀 성향으로 분류한 라켓 예시',
    pros: ['스핀 점수 높음', '파워 점수 높음'],
    cons: ['컨트롤 점수 낮음', '편안함 점수 낮음'],
    bestFor: ['고급자', '스핀 플레이어'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'head-radical-mp',
    name: 'Head Radical MP',
    brand: 'Head',
    power: 6,
    control: 8,
    spin: 6,
    comfort: 7,
    durability: 8,
    description: '편집팀이 컨트롤 성향으로 분류한 라켓 예시',
    pros: ['컨트롤 점수 높음', '내구성 점수 높음'],
    cons: ['파워 점수 보통'],
    bestFor: ['중급자', '컨트롤 플레이어'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'yonex-vcore-100',
    name: 'Yonex VCORE 100',
    brand: 'Yonex',
    power: 7,
    control: 6,
    spin: 7,
    comfort: 7,
    durability: 7,
    description: '편집팀이 올라운드형으로 분류한 라켓 예시',
    pros: ['파워·스핀·편안함 점수 7로 고른 편'],
    cons: ['컨트롤 점수 보통'],
    bestFor: ['초급자', '중급자'],
    matchScore: 0,
    reasons: []
  }
];

// 스트링 목록(2026-12-25): 모델명과 TennisFriends 편집 점수만 둡니다. 가격·소재·게이지·텐션은
// 확인한 제조사 출처가 없어 데이터에서 뺐습니다.
const strings: StringRecommendation[] = [
  {
    id: 'luxilon-alu-power',
    name: 'Luxilon ALU Power',
    brand: 'Luxilon',
    power: 6,
    control: 8,
    spin: 8,
    comfort: 4,
    durability: 9,
    description: '편집팀이 컨트롤·스핀 성향으로 분류한 스트링 예시',
    pros: ['컨트롤 점수 높음', '스핀 점수 높음'],
    cons: ['편안함 점수 낮음'],
    bestFor: ['고급자', '스핀 플레이어'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'babolat-rpm-blast',
    name: 'Babolat RPM Blast',
    brand: 'Babolat',
    power: 7,
    control: 7,
    spin: 9,
    comfort: 5,
    durability: 8,
    description: '편집팀이 스핀 성향으로 분류한 스트링 예시',
    pros: ['스핀 점수 높음', '내구성 점수 높음'],
    cons: ['편안함 점수 낮음'],
    bestFor: ['고급자', '스핀 플레이어'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'wilson-nxt',
    name: 'Wilson NXT',
    brand: 'Wilson',
    power: 7,
    control: 6,
    spin: 6,
    comfort: 9,
    durability: 6,
    description: '편집팀이 편안함 성향으로 분류한 스트링 예시',
    pros: ['편안함 점수 높음', '파워 점수 높음'],
    cons: ['내구성 점수 낮음'],
    bestFor: ['초급자', '편안함 추구자'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'head-sonic-pro',
    name: 'Head Sonic Pro',
    brand: 'Head',
    power: 6,
    control: 8,
    spin: 7,
    comfort: 6,
    durability: 8,
    description: '편집팀이 컨트롤 성향으로 분류한 스트링 예시',
    pros: ['컨트롤 점수 높음', '내구성 점수 높음'],
    cons: ['편안함 점수 보통'],
    bestFor: ['중급자', '컨트롤 플레이어'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'yonex-poly-tour-pro',
    name: 'Yonex POLY TOUR PRO',
    brand: 'Yonex',
    power: 6,
    control: 8,
    spin: 8,
    comfort: 7,
    durability: 8,
    description: '편집팀이 균형형으로 분류한 스트링 예시',
    pros: ['컨트롤·스핀 점수 높음', '편안함 점수 높음'],
    cons: ['파워 점수 보통'],
    bestFor: ['중급자', '고급자'],
    matchScore: 0,
    reasons: []
  },
  {
    id: 'prince-synthetic-gut',
    name: 'Prince Synthetic Gut',
    brand: 'Prince',
    power: 7,
    control: 6,
    spin: 6,
    comfort: 8,
    durability: 5,
    description: '편집팀이 편안함 성향으로 분류한 스트링 예시',
    pros: ['편안함 점수 높음', '파워 점수 높음'],
    cons: ['내구성 점수 낮음'],
    bestFor: ['초급자', '편안함 중시'],
    matchScore: 0,
    reasons: []
  }
];

const SKILL_LABELS: Record<EquipmentInput['skillLevel'], string> = {
  beginner: '1년 미만',
  intermediate: '1~3년',
  advanced: '3~5년',
  expert: '5년 이상',
};

const STYLE_LABELS: Record<EquipmentInput['playStyle'], string> = {
  control: '컨트롤',
  power: '파워',
  spin: '스핀',
  'all-round': '올라운더',
};

// 친 기간별로 가점을 주는 편집 분류(bestFor에 적힌 '초급자'·'중급자'·'고급자').
const SKILL_TARGET_TAGS: Record<EquipmentInput['skillLevel'], string[]> = {
  beginner: ['초급자'],
  intermediate: ['중급자'],
  advanced: ['중급자', '고급자'],
  expert: ['고급자'],
};

const LEVEL_TAGS = ['초급자', '중급자', '고급자'];

// 적용된 규칙과 점수는 결과 주소에 담지 않고, 답한 브라우저 탭의 sessionStorage에만 이 키로 잠시 둡니다.
export const EQUIPMENT_REASONS_STORAGE_KEY = 'tf-equipment-recommendation-reasons';

export const STYLE_MULTIPLIER = 6;
export const SKILL_MATCH_POINTS = 15;
export const BEGINNER_ADVANCED_ONLY_PENALTY = -15;
export const COMFORT_THRESHOLD = 7;
export const INJURY_COMFORT_POINTS = 25;
export const AGE_COMFORT_POINTS = 15;

type ScoredItem = Pick<RacketRecommendation, 'power' | 'control' | 'spin' | 'comfort' | 'bestFor'>;

// 가점 규칙(2026-12-25 2차). 소개 화면의 '점수 규칙'과 같은 내용이어야 합니다.
// 1) 성향: 고른 성향의 편집 점수 × 6 (올라운더는 파워·컨트롤·스핀 합 × 2 = 평균 × 6)
// 2) 친 기간: 그 기간에 맞게 분류된 후보 +15, 1년 미만은 '고급자'로만 분류된 후보 −15
// 3) 엘보·어깨 선택: 편안함 점수 7 이상 +25
// 4) 40세 이상: 편안함 점수 7 이상 +15
// reasons[]의 점수를 모두 더하면 matchScore가 됩니다. 점수가 같으면 목록 순서를 유지합니다(안정 정렬).
function scoreItem(item: ScoredItem, input: EquipmentInput, hasComfortInjury: boolean) {
  const reasons: string[] = [];
  let score = 0;

  const styleLabel = STYLE_LABELS[input.playStyle];
  if (input.playStyle === 'all-round') {
    const sum = item.power + item.control + item.spin;
    const points = sum * 2;
    score += points;
    reasons.push(`성향(${styleLabel}): 파워·컨트롤·스핀 합 ${sum} × 2 = +${points}`);
  } else {
    const value = item[input.playStyle];
    const points = value * STYLE_MULTIPLIER;
    score += points;
    reasons.push(`성향(${styleLabel}): ${styleLabel} 점수 ${value} × ${STYLE_MULTIPLIER} = +${points}`);
  }

  const skillLabel = SKILL_LABELS[input.skillLevel];
  const targets = SKILL_TARGET_TAGS[input.skillLevel];
  if (item.bestFor.some(tag => targets.includes(tag))) {
    score += SKILL_MATCH_POINTS;
    reasons.push(`친 기간(${skillLabel}): ${targets.join('·')} 분류 후보 +${SKILL_MATCH_POINTS}`);
  }
  const levelTags = item.bestFor.filter(tag => LEVEL_TAGS.includes(tag));
  if (input.skillLevel === 'beginner' && levelTags.length > 0 && levelTags.every(tag => tag === '고급자')) {
    score += BEGINNER_ADVANCED_ONLY_PENALTY;
    reasons.push(`친 기간(${skillLabel}): 고급자로만 분류된 후보 ${BEGINNER_ADVANCED_ONLY_PENALTY}`);
  }

  if (hasComfortInjury && item.comfort >= COMFORT_THRESHOLD) {
    score += INJURY_COMFORT_POINTS;
    reasons.push(`엘보·어깨 선택: 편안함 점수 ${COMFORT_THRESHOLD} 이상 +${INJURY_COMFORT_POINTS}`);
  }

  if (input.age >= 40 && item.comfort >= COMFORT_THRESHOLD) {
    score += AGE_COMFORT_POINTS;
    reasons.push(`40세 이상: 편안함 점수 ${COMFORT_THRESHOLD} 이상 +${AGE_COMFORT_POINTS}`);
  }

  return { score, reasons };
}

// 답변과 관계없이 같은 액세서리 예시(일반 명칭). 결과 주소에는 담지 않습니다.
export const ACCESSORY_EXAMPLES: EquipmentResult['accessories'] = {
  grip: [],
  overgrip: ['오버그립'],
  dampener: ['진동 흡수 댐퍼'],
  bag: ['라켓백'],
};

// 결과 화면은 주소에 담긴 후보 id만으로 목록에서 후보를 다시 찾습니다(답변은 주소에 담지 않음).
export function getRacketsByIds(ids: string[]): RacketRecommendation[] {
  return ids
    .map(id => rackets.find(racket => racket.id === id))
    .filter((racket): racket is RacketRecommendation => Boolean(racket))
    .map(racket => ({ ...racket, matchScore: 0, reasons: [] }));
}

export function getStringsByIds(ids: string[]): StringRecommendation[] {
  return ids
    .map(id => strings.find(string => string.id === id))
    .filter((string): string is StringRecommendation => Boolean(string))
    .map(string => ({ ...string, matchScore: 0, reasons: [] }));
}

export function calculateEquipmentRecommendations(input: EquipmentInput): EquipmentResult {
  if (!Number.isFinite(input.age) || input.age < 5 || input.age > 100) {
    throw new RangeError('age must be a finite value between 5 and 100');
  }
  const injuries = Array.isArray(input.previousInjuries) ? input.previousInjuries : [];
  const hasComfortInjury = injuries.includes('tennis-elbow') || injuries.includes('shoulder');

  const recommendedRackets = rackets.map(sourceRacket => {
    const { score, reasons } = scoreItem(sourceRacket, input, hasComfortInjury);
    return { ...sourceRacket, matchScore: score, reasons };
  }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);

  const recommendedStrings = strings.map(sourceString => {
    const { score, reasons } = scoreItem(sourceString, input, hasComfortInjury);
    return { ...sourceString, matchScore: score, reasons };
  }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);

  // 가격 데이터가 없으므로 항상 0(화면·결과 주소에 쓰지 않음)
  const totalBudget = { min: 0, max: 0, recommended: 0 };

  return {
    rackets: recommendedRackets,
    strings: recommendedStrings,
    accessories: {
      grip: [...ACCESSORY_EXAMPLES.grip],
      overgrip: [...ACCESSORY_EXAMPLES.overgrip],
      dampener: [...ACCESSORY_EXAMPLES.dampener],
      bag: [...ACCESSORY_EXAMPLES.bag],
    },
    totalBudget
  };
}
