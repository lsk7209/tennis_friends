export interface InjuryRiskInput {
  age: number;
  gender?: 'male' | 'female';
  playingFrequency: 'daily' | 'weekly3' | 'weekly2' | 'weekly1' | 'monthly';
  playingDuration: 'under1h' | '1-2h' | '2-3h' | 'over3h';
  experience: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  previousInjuries: string[];
  warmupRoutine: 'none' | 'basic' | 'comprehensive';
  coolDownRoutine: 'none' | 'basic' | 'comprehensive';
  equipmentAge: 'new' | '1year' | '2years' | 'over3years';
  courtType: 'hard' | 'clay' | 'grass' | 'mixed';
  weatherCondition: 'indoor' | 'outdoor';
}

// 10개 질문에서 고를 수 있는 답(부상 이력은 하나)으로 나오는 가산점 합계의 최댓값:
// 나이 35 + 빈도 30 + 시간 25 + 구력 20 + 부상 이력 25 + 워밍업 20 + 쿨다운 15 + 라켓 20 + 코트 15 + 야외 10 = 215
export const INJURY_RISK_MAX_RAW_SCORE = 215;

// NHS "Heatwave: how to cope in hot weather" 안내를 옮긴 문장입니다(2026년 12월 확인).
export const NHS_HEATWAVE_URL = 'https://www.nhs.uk/live-well/seasonal-health/heatwave-how-to-cope-in-hot-weather/';
export const INJURY_RISK_HEAT_TIP =
  '폭염 때: NHS는 술·카페인·뜨거운 음료는 피하면서 음료를 평소보다 더 마시고, 몸을 더 덥게 만드는 운동이나 활동은 피하며, 밖에 있어야 한다면 특히 오전 11시~오후 3시에는 그늘에 있으라고 안내합니다(NHS 폭염 안내)';

export interface InjuryRiskScoredAnswer {
  /** 점검 화면 선택지와 같은 말로 쓴 답 */
  label: string;
  points: number;
}

export interface InjuryRiskResult {
  /** 가산점 합계를 최댓값(215) 대비 0~100으로 환산한 참고 점수 */
  riskScore: number;
  /** 편집 가산점 단순 합계(0~215) */
  rawScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'very-high';
  riskFactors: string[];
  /** 가산점이 0보다 큰 모든 답과 그 점수. 점수를 모두 더하면 rawScore와 같습니다. */
  scoredAnswers: InjuryRiskScoredAnswer[];
  preventionTips: string[];
  equipmentRecommendations: string[];
  trainingAdjustments: string[];
  warningSigns: string[];
}

export function calculateInjuryRisk(input: InjuryRiskInput): InjuryRiskResult {
  if (!Number.isFinite(input.age) || input.age < 5 || input.age > 100) {
    throw new RangeError("age must be a finite value between 5 and 100");
  }
  let riskScore = 0;
  const riskFactors: string[] = [];
  const preventionTips: string[] = [];
  const equipmentRecommendations: string[] = [];
  const trainingAdjustments: string[] = [];
  const warningSigns: string[] = [];
  const scoredAnswers: InjuryRiskScoredAnswer[] = [];
  // 가산점을 더할 때는 항상 이 함수를 거쳐, 결과 화면의 항목별 목록과 합계가 어긋나지 않게 합니다.
  const addPoints = (label: string, points: number) => {
    if (points <= 0) return;
    riskScore += points;
    scoredAnswers.push({ label, points });
  };

  // 나이 기반 위험도
  if (input.age < 18) {
    addPoints('나이 16-17세', 10);
    riskFactors.push('18세 미만 입력(편집 가산 항목)');
  } else if (input.age >= 50) {
    addPoints('나이 50세 이상', 35);
    riskFactors.push('50세 이상 입력(편집 가산 항목)');
  } else if (input.age >= 40) {
    addPoints('나이 40대', 25);
    riskFactors.push('40대 입력(편집 가산 항목)');
  }

  // 성별은 점수에 반영하지 않습니다(근거를 확인한 가중치가 없음).

  // 플레이 빈도 기반 위험도
  switch (input.playingFrequency) {
    case 'daily':
      addPoints('매일 플레이', 30);
      riskFactors.push('매일 플레이');
      preventionTips.push('쉬는 날을 일정에 넣어 두기');
      break;
    case 'weekly3':
      addPoints('주 3회 플레이', 15);
      break;
    case 'weekly2':
      addPoints('주 2회 플레이', 5);
      break;
    case 'weekly1':
      addPoints('주 1회 플레이', 0);
      break;
    case 'monthly':
      addPoints('월 1-2회 플레이', 10);
      riskFactors.push('월 1-2회 플레이(띄엄띄엄 치는 일정)');
      preventionTips.push('경기 사이에도 평소 몸을 움직이는 습관 유지');
      break;
  }

  // 플레이 시간 기반 위험도
  switch (input.playingDuration) {
    case 'under1h':
      addPoints('한 번에 1시간 미만 플레이', 5);
      break;
    case '1-2h':
      addPoints('한 번에 1-2시간 플레이', 0);
      break;
    case '2-3h':
      addPoints('한 번에 2-3시간 플레이', 15);
      riskFactors.push('한 번에 2-3시간 플레이');
      preventionTips.push('중간에 쉬는 시간과 물 마시는 시간 정해 두기');
      break;
    case 'over3h':
      addPoints('한 번에 3시간 이상 플레이', 25);
      riskFactors.push('한 번에 3시간 이상 플레이');
      preventionTips.push('긴 일정은 중간 휴식을 넣고 피곤하면 일찍 마치기');
      break;
  }

  // 경험 수준 기반 위험도
  switch (input.experience) {
    case 'beginner':
      addPoints('구력 1년 미만', 20);
      riskFactors.push('구력 1년 미만 입력');
      preventionTips.push('레슨이나 코치에게 기본 동작 점검받기');
      trainingAdjustments.push('기본 스트로크 연습 우선');
      break;
    case 'intermediate':
      addPoints('구력 1-3년', 10);
      break;
    case 'advanced':
      addPoints('구력 3-5년', 5);
      break;
    case 'expert':
      addPoints('구력 5년 이상', 15);
      riskFactors.push('구력 5년 이상 입력(편집 가산 항목)');
      preventionTips.push('경기 사이 회복 시간 확보');
      break;
  }

  // 이전 부상 이력 기반 위험도
  if (input.previousInjuries.includes('tennis-elbow')) {
    addPoints('테니스 엘보우 이력', 25);
    riskFactors.push('테니스 엘보우 이력');
    preventionTips.push('팔꿈치 통증이 다시 생기면 플레이를 멈추고 진료 받기');
    equipmentRecommendations.push('그립 크기와 스트링 텐션을 코치나 매장과 상의');
  }
  if (input.previousInjuries.includes('shoulder')) {
    addPoints('어깨 부상 이력', 20);
    riskFactors.push('어깨 부상 이력');
    preventionTips.push('어깨 운동은 물리치료사나 전문가와 상의');
    trainingAdjustments.push('서브 동작 점진적 강화');
  }
  if (input.previousInjuries.includes('knee')) {
    addPoints('무릎 부상 이력', 20);
    riskFactors.push('무릎 부상 이력');
    preventionTips.push('무릎 통증이 있으면 보호대 사용 여부를 전문가와 상의');
    equipmentRecommendations.push('무릎 보호대(전문가와 상의 후)');
  }
  if (input.previousInjuries.includes('ankle')) {
    addPoints('발목 부상 이력', 15);
    riskFactors.push('발목 부상 이력');
    preventionTips.push('발목 운동은 물리치료사나 전문가와 상의');
    equipmentRecommendations.push('발목 보호대(전문가와 상의 후)');
  }
  if (input.previousInjuries.includes('back')) {
    // 허리 부상 이력은 근거를 확인한 가산 규칙이 없어 점수에 더하지 않습니다.
    riskFactors.push('허리 부상 이력(점수에는 반영하지 않음)');
    preventionTips.push('허리 통증이 다시 생기면 그날은 플레이를 멈추고 진료 받기');
  }

  // 워밍업 루틴 기반 위험도
  switch (input.warmupRoutine) {
    case 'none':
      addPoints('워밍업 하지 않음', 20);
      riskFactors.push('워밍업 부족');
      preventionTips.push('경기 전 5~10분 워밍업(AHA 안내)');
      trainingAdjustments.push('동적 스트레칭 포함 워밍업');
      break;
    case 'basic':
      addPoints('워밍업: 기본적인 스트레칭', 10);
      break;
    case 'comprehensive':
      addPoints('체계적인 워밍업', 0);
      break;
  }

  // 쿨다운 루틴 기반 위험도
  switch (input.coolDownRoutine) {
    case 'none':
      addPoints('쿨다운 하지 않음', 15);
      riskFactors.push('쿨다운 부족');
      preventionTips.push('경기 후 5~10분 천천히 걷고 반동 없이 스트레칭(AHA 안내)');
      trainingAdjustments.push('정적 스트레칭 포함 쿨다운');
      break;
    case 'basic':
      addPoints('쿨다운: 기본적인 스트레칭', 5);
      break;
    case 'comprehensive':
      addPoints('체계적인 쿨다운', 0);
      break;
  }

  // 장비 노화 기반 위험도
  switch (input.equipmentAge) {
    case 'new':
      addPoints('라켓 1년 미만 사용', 0);
      break;
    case '1year':
      addPoints('라켓 1-2년 사용', 5);
      break;
    case '2years':
      addPoints('라켓 2-3년 사용', 10);
      riskFactors.push('라켓 2-3년 사용');
      equipmentRecommendations.push('스트링 상태 점검');
      break;
    case 'over3years':
      addPoints('라켓 3년 이상 사용', 20);
      riskFactors.push('라켓 3년 이상 사용');
      equipmentRecommendations.push('라켓과 스트링 상태 점검');
      break;
  }

  // 코트 타입 기반 위험도
  switch (input.courtType) {
    case 'hard':
      addPoints('주로 하드코트', 15);
      riskFactors.push('주로 하드코트');
      preventionTips.push('코트에 맞는 테니스화 신기');
      equipmentRecommendations.push('밑창이 닳지 않은 테니스화');
      break;
    case 'clay':
      addPoints('주로 클레이코트', 5);
      break;
    case 'grass':
      addPoints('주로 그래스코트', 10);
      riskFactors.push('주로 그래스코트');
      preventionTips.push('코트에 맞는 밑창의 테니스화 신기');
      break;
    case 'mixed':
      addPoints('여러 코트(혼합)', 10);
      break;
  }

  // 날씨 조건 기반 위험도
  if (input.weatherCondition === 'outdoor') {
    addPoints('주로 야외 코트', 10);
    riskFactors.push('주로 야외 코트');
    preventionTips.push(INJURY_RISK_HEAT_TIP);
  }

  // 가산점 합계(0~215)를 0~100 참고 점수로 환산합니다. 결과 페이지는 0~100만 받습니다.
  const rawScore = riskScore;
  const normalizedScore = Math.min(100, Math.max(0, Math.round((rawScore / INJURY_RISK_MAX_RAW_SCORE) * 100)));

  // 위험도 레벨 결정(100점 환산 점수 기준, 편집 구간)
  let riskLevel: 'low' | 'medium' | 'high' | 'very-high';
  if (normalizedScore <= 25) {
    riskLevel = 'low';
  } else if (normalizedScore <= 50) {
    riskLevel = 'medium';
  } else if (normalizedScore <= 75) {
    riskLevel = 'high';
  } else {
    riskLevel = 'very-high';
  }

  // 점수와 상관없이 항상 보여주는 안내
  warningSigns.push('플레이 중 통증이 생기면 점수와 상관없이 그날은 플레이를 멈추기');

  return {
    riskScore: normalizedScore,
    rawScore,
    riskLevel,
    riskFactors,
    scoredAnswers,
    preventionTips,
    equipmentRecommendations,
    trainingAdjustments,
    warningSigns
  };
}

export function getRiskLevelInfo(level: string) {
  const levelInfo = {
    'low': { 
      label: '낮음', 
      color: 'bg-green-100 text-green-800',
      description: '입력한 항목의 참고 점수가 낮게 나왔습니다. 이 결과만으로 운동의 안전을 판단할 수 없습니다.'
    },
    'medium': { 
      label: '보통', 
      color: 'bg-yellow-100 text-yellow-800',
      description: '입력한 항목의 참고 점수가 보통 범위입니다. 현재 증상과 개인 상태는 이 점수에 반영되지 않을 수 있습니다.'
    },
    'high': { 
      label: '높음', 
      color: 'bg-orange-100 text-orange-800',
      description: '입력한 항목의 참고 점수가 높게 나왔습니다. 통증이나 이상이 있으면 전문가와 상담하세요.'
    },
    'very-high': { 
      label: '매우 높음', 
      color: 'bg-red-100 text-red-800',
      description: '입력한 항목의 참고 점수가 매우 높게 나왔습니다. 이 점수는 진단이 아니며 전문가 상담이 필요할 수 있습니다.'
    }
  };
  
  return levelInfo[level as keyof typeof levelInfo] || levelInfo.medium;
}

// 결과 페이지는 계산된 문구를 URL로 받지 않고, 고른 답만 받아 같은 규칙으로 다시 계산합니다.
// 아래 값 목록은 점검 화면의 선택지와 같아야 합니다.
export const INJURY_RISK_AGE_OPTIONS = [16, 25, 35, 45, 55, 65] as const;
export const INJURY_RISK_ALLOWED = {
  playingFrequency: ['daily', 'weekly3', 'weekly2', 'weekly1', 'monthly'],
  playingDuration: ['under1h', '1-2h', '2-3h', 'over3h'],
  experience: ['beginner', 'intermediate', 'advanced', 'expert'],
  previousInjury: ['tennis-elbow', 'shoulder', 'knee', 'ankle', 'back', 'none'],
  warmupRoutine: ['none', 'basic', 'comprehensive'],
  coolDownRoutine: ['none', 'basic', 'comprehensive'],
  equipmentAge: ['new', '1year', '2years', 'over3years'],
  courtType: ['hard', 'clay', 'grass', 'mixed'],
  weatherCondition: ['indoor', 'outdoor'],
} as const;

type ParamReader = { get(name: string): string | null };

function pick<T extends readonly string[]>(allowed: T, value: string | null): T[number] | null {
  return value !== null && (allowed as readonly string[]).includes(value) ? (value as T[number]) : null;
}

/** 점검 답을 결과 페이지 주소의 쿼리 문자열로 바꿉니다. */
export function injuryRiskInputToParams(input: InjuryRiskInput): URLSearchParams {
  const params = new URLSearchParams();
  params.set('age', String(input.age));
  params.set('playingFrequency', input.playingFrequency);
  params.set('playingDuration', input.playingDuration);
  params.set('experience', input.experience);
  params.set('previousInjury', input.previousInjuries[0] ?? 'none');
  params.set('warmupRoutine', input.warmupRoutine);
  params.set('coolDownRoutine', input.coolDownRoutine);
  params.set('equipmentAge', input.equipmentAge);
  params.set('courtType', input.courtType);
  params.set('weatherCondition', input.weatherCondition);
  return params;
}

/** 주소의 답이 모두 점검 선택지 안에 있을 때만 입력값을 돌려주고, 아니면 null입니다. */
export function parseInjuryRiskParams(params: ParamReader): InjuryRiskInput | null {
  const age = Number(params.get('age'));
  if (!(INJURY_RISK_AGE_OPTIONS as readonly number[]).includes(age)) return null;
  const playingFrequency = pick(INJURY_RISK_ALLOWED.playingFrequency, params.get('playingFrequency'));
  const playingDuration = pick(INJURY_RISK_ALLOWED.playingDuration, params.get('playingDuration'));
  const experience = pick(INJURY_RISK_ALLOWED.experience, params.get('experience'));
  const previousInjury = pick(INJURY_RISK_ALLOWED.previousInjury, params.get('previousInjury'));
  const warmupRoutine = pick(INJURY_RISK_ALLOWED.warmupRoutine, params.get('warmupRoutine'));
  const coolDownRoutine = pick(INJURY_RISK_ALLOWED.coolDownRoutine, params.get('coolDownRoutine'));
  const equipmentAge = pick(INJURY_RISK_ALLOWED.equipmentAge, params.get('equipmentAge'));
  const courtType = pick(INJURY_RISK_ALLOWED.courtType, params.get('courtType'));
  const weatherCondition = pick(INJURY_RISK_ALLOWED.weatherCondition, params.get('weatherCondition'));
  if (
    !playingFrequency || !playingDuration || !experience || !previousInjury || !warmupRoutine ||
    !coolDownRoutine || !equipmentAge || !courtType || !weatherCondition
  ) {
    return null;
  }
  return {
    age,
    playingFrequency,
    playingDuration,
    experience,
    previousInjuries: previousInjury === 'none' ? [] : [previousInjury],
    warmupRoutine,
    coolDownRoutine,
    equipmentAge,
    courtType,
    weatherCondition,
  };
}
