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

export interface InjuryRiskResult {
  /** 가산점 합계를 최댓값(215) 대비 0~100으로 환산한 참고 점수 */
  riskScore: number;
  /** 편집 가산점 단순 합계(0~215) */
  rawScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'very-high';
  riskFactors: string[];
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

  // 나이 기반 위험도
  if (input.age < 18) {
    riskScore += 10;
    riskFactors.push('18세 미만 입력(편집 가산 항목)');
  } else if (input.age >= 50) {
    riskScore += 35;
    riskFactors.push('50세 이상 입력(편집 가산 항목)');
  } else if (input.age >= 40) {
    riskScore += 25;
    riskFactors.push('40대 입력(편집 가산 항목)');
  }

  // 성별은 점수에 반영하지 않습니다(근거를 확인한 가중치가 없음).

  // 플레이 빈도 기반 위험도
  switch (input.playingFrequency) {
    case 'daily':
      riskScore += 30;
      riskFactors.push('매일 플레이');
      preventionTips.push('쉬는 날을 일정에 넣어 두기');
      break;
    case 'weekly3':
      riskScore += 15;
      break;
    case 'weekly2':
      riskScore += 5;
      break;
    case 'weekly1':
      riskScore += 0;
      break;
    case 'monthly':
      riskScore += 10;
      riskFactors.push('월 1-2회 플레이(띄엄띄엄 치는 일정)');
      preventionTips.push('경기 사이에도 평소 몸을 움직이는 습관 유지');
      break;
  }

  // 플레이 시간 기반 위험도
  switch (input.playingDuration) {
    case 'under1h':
      riskScore += 5;
      break;
    case '1-2h':
      riskScore += 0;
      break;
    case '2-3h':
      riskScore += 15;
      riskFactors.push('한 번에 2-3시간 플레이');
      preventionTips.push('중간에 쉬는 시간과 물 마시는 시간 정해 두기');
      break;
    case 'over3h':
      riskScore += 25;
      riskFactors.push('한 번에 3시간 이상 플레이');
      preventionTips.push('긴 일정은 중간 휴식을 넣고 피곤하면 일찍 마치기');
      break;
  }

  // 경험 수준 기반 위험도
  switch (input.experience) {
    case 'beginner':
      riskScore += 20;
      riskFactors.push('구력 1년 미만 입력');
      preventionTips.push('레슨이나 코치에게 기본 동작 점검받기');
      trainingAdjustments.push('기본 스트로크 연습 우선');
      break;
    case 'intermediate':
      riskScore += 10;
      break;
    case 'advanced':
      riskScore += 5;
      break;
    case 'expert':
      riskScore += 15;
      riskFactors.push('구력 5년 이상 입력(편집 가산 항목)');
      preventionTips.push('경기 사이 회복 시간 확보');
      break;
  }

  // 이전 부상 이력 기반 위험도
  if (input.previousInjuries.includes('tennis-elbow')) {
    riskScore += 25;
    riskFactors.push('테니스 엘보우 이력');
    preventionTips.push('팔꿈치 통증이 다시 생기면 플레이를 멈추고 진료 받기');
    equipmentRecommendations.push('그립 크기와 스트링 텐션을 코치나 매장과 상의');
  }
  if (input.previousInjuries.includes('shoulder')) {
    riskScore += 20;
    riskFactors.push('어깨 부상 이력');
    preventionTips.push('어깨 운동은 물리치료사나 전문가와 상의');
    trainingAdjustments.push('서브 동작 점진적 강화');
  }
  if (input.previousInjuries.includes('knee')) {
    riskScore += 20;
    riskFactors.push('무릎 부상 이력');
    preventionTips.push('무릎 통증이 있으면 보호대 사용 여부를 전문가와 상의');
    equipmentRecommendations.push('무릎 보호대(전문가와 상의 후)');
  }
  if (input.previousInjuries.includes('ankle')) {
    riskScore += 15;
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
      riskScore += 20;
      riskFactors.push('워밍업 부족');
      preventionTips.push('경기 전 5~10분 이상 워밍업(AHA 안내)');
      trainingAdjustments.push('동적 스트레칭 포함 워밍업');
      break;
    case 'basic':
      riskScore += 10;
      break;
    case 'comprehensive':
      riskScore += 0;
      break;
  }

  // 쿨다운 루틴 기반 위험도
  switch (input.coolDownRoutine) {
    case 'none':
      riskScore += 15;
      riskFactors.push('쿨다운 부족');
      preventionTips.push('경기 후 5~10분 천천히 걷고 반동 없이 스트레칭(AHA 안내)');
      trainingAdjustments.push('정적 스트레칭 포함 쿨다운');
      break;
    case 'basic':
      riskScore += 5;
      break;
    case 'comprehensive':
      riskScore += 0;
      break;
  }

  // 장비 노화 기반 위험도
  switch (input.equipmentAge) {
    case 'new':
      riskScore += 0;
      break;
    case '1year':
      riskScore += 5;
      break;
    case '2years':
      riskScore += 10;
      riskFactors.push('라켓 2-3년 사용');
      equipmentRecommendations.push('스트링 상태 점검');
      break;
    case 'over3years':
      riskScore += 20;
      riskFactors.push('라켓 3년 이상 사용');
      equipmentRecommendations.push('라켓과 스트링 상태 점검');
      break;
  }

  // 코트 타입 기반 위험도
  switch (input.courtType) {
    case 'hard':
      riskScore += 15;
      riskFactors.push('주로 하드코트');
      preventionTips.push('코트에 맞는 테니스화 신기');
      equipmentRecommendations.push('밑창이 닳지 않은 테니스화');
      break;
    case 'clay':
      riskScore += 5;
      break;
    case 'grass':
      riskScore += 10;
      riskFactors.push('주로 그래스코트');
      preventionTips.push('코트에 맞는 밑창의 테니스화 신기');
      break;
    case 'mixed':
      riskScore += 10;
      break;
  }

  // 날씨 조건 기반 위험도
  if (input.weatherCondition === 'outdoor') {
    riskScore += 10;
    riskFactors.push('주로 야외 코트');
    preventionTips.push('더운 날에는 물을 자주 마시고 그늘에서 쉬기');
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
