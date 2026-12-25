export interface TrainingPlanInput {
  currentLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  playStyle: 'aggressive' | 'defensive' | 'all-round' | 'serve-volley' | 'baseline';
  goals: string[];
  availableTime: {
    weekly: number; // 주당 시간
    sessionLength: number; // 세션당 시간
  };
  focusAreas: string[];
  physicalCondition: 'excellent' | 'good' | 'average' | 'poor';
  experience: number; // 년수
}

export interface TrainingPlanResult {
  planName: string;
  duration: number; // 주
  weeklySchedule: WeeklySchedule[];
  focusAreas: FocusArea[];
  progressMilestones: Milestone[];
  recommendations: {
    technical: string[];
    tactical: string[];
    physical: string[];
    mental: string[];
  };
  equipment: string[];
  nextSteps: string[];
}

export interface WeeklySchedule {
  week: number;
  sessions: TrainingSession[];
  focus: string;
  goals: string[];
}

export interface TrainingSession {
  day: string;
  duration: number;
  type: 'technical' | 'tactical' | 'physical' | 'match' | 'recovery';
  title: string;
  description: string;
  exercises: Exercise[];
  intensity: 'low' | 'medium' | 'high';
}

type TrainingSessionType = TrainingSession['type'];

export interface Exercise {
  name: string;
  duration: number;
  sets?: number;
  reps?: number;
  description: string;
  tips: string[];
  /** 'warmup' | 'main'(연습 항목) | 'free'(남는 시간을 채운 자유 랠리·마무리) | 'cooldown' */
  kind?: ExerciseKind;
}

export type ExerciseKind = 'warmup' | 'main' | 'free' | 'cooldown';

export interface FocusArea {
  area: string;
  priority: 'high' | 'medium' | 'low';
  exercises: string[];
  timeline: string;
}

export interface Milestone {
  week: number;
  title: string;
  description: string;
  criteria: string[];
}

export function generateTrainingPlan(input: TrainingPlanInput): TrainingPlanResult {
  if (
    !Number.isFinite(input.availableTime.weekly) ||
    input.availableTime.weekly <= 0 ||
    input.availableTime.weekly > 168 ||
    !Number.isFinite(input.availableTime.sessionLength) ||
    input.availableTime.sessionLength < MIN_SESSION_HOURS ||
    input.availableTime.sessionLength > input.availableTime.weekly ||
    !Number.isFinite(input.experience) ||
    input.experience < 0 ||
    input.experience > 100
  ) {
    throw new RangeError('training time and experience must be finite and internally consistent');
  }
  const planName = generatePlanName(input);
  const duration = calculateDuration(input);
  const weeklySchedule = generateWeeklySchedule(input, duration);
  const focusAreas = generateFocusAreas(input);
  const progressMilestones = generateMilestones(input, duration);
  const recommendations = generateRecommendations(input);
  const equipment = generateEquipmentList(input);
  const nextSteps = generateNextSteps(input);

  return {
    planName,
    duration,
    weeklySchedule,
    focusAreas,
    progressMilestones,
    recommendations,
    equipment,
    nextSteps
  };
}

function generatePlanName(input: TrainingPlanInput): string {
  const levelNames = {
    beginner: '초보자',
    intermediate: '중급자',
    advanced: '고급자',
    expert: '상급(경기 경험 많음)'
  };
  
  const styleNames = {
    aggressive: '공격형',
    defensive: '수비형',
    'all-round': '올라운드',
    'serve-volley': '서브-발리',
    baseline: '베이스라인'
  };

  return `${levelNames[input.currentLevel]} ${styleNames[input.playStyle]} 규칙 기반 훈련 예시`;
}

function calculateDuration(input: TrainingPlanInput): number {
  const baseDuration = {
    beginner: 12,
    intermediate: 8,
    advanced: 6,
    expert: 4
  };
  
  const timeAdjustment = input.availableTime.weekly < 3 ? 1.5 : 1;
  return Math.ceil(baseDuration[input.currentLevel] * timeAdjustment);
}

function generateWeeklySchedule(input: TrainingPlanInput, duration: number): WeeklySchedule[] {
  const schedules: WeeklySchedule[] = [];
  
  for (let week = 1; week <= duration; week++) {
    const sessions = generateSessionsForWeek(input, week);
    const focus = getWeeklyFocus(input, week);
    const goals = getWeeklyGoals(input, week);
    
    schedules.push({
      week,
      sessions,
      focus,
      goals
    });
  }
  
  return schedules;
}

function generateSessionsForWeek(input: TrainingPlanInput, week: number): TrainingSession[] {
  const sessions: TrainingSession[] = [];
  const weeklyHours = input.availableTime.weekly;
  const sessionLength = input.availableTime.sessionLength;
  const sessionsPerWeek = getSessionsPerWeek(weeklyHours, sessionLength);
  const days = SESSION_DAY_PATTERNS[sessionsPerWeek];
  
  const sessionTypes = getSessionTypeRotation(week);
  
  for (let i = 0; i < sessionsPerWeek; i++) {
    const sessionType = sessionTypes[i % sessionTypes.length];
    const session = generateSession(input, sessionType, week, days[i]);
    sessions.push(session);
  }
  
  return sessions;
}

/** 한 주는 7일이므로 하루 한 세션, 최대 7세션까지만 배치합니다(주당 시간 ÷ 세션 시간, 내림). */
export function getSessionsPerWeek(weeklyHours: number, sessionLength: number): number {
  return Math.min(MAX_SESSIONS_PER_WEEK, Math.max(1, Math.floor(weeklyHours / sessionLength)));
}

/**
 * 그 주의 세션 순서 목록(편집 규칙): 기술 → 전술 → 체력, 짝수 주면 뒤에 연습 경기, 3의 배수 주면 뒤에 회복.
 * 세션은 이 목록 앞에서부터 차례로 쓰고, 세션이 목록보다 많으면 목록 처음(기술)부터 다시 씁니다.
 * 그래서 주 1세션이면 기술만, 주 2세션이면 기술·전술만, 주 3세션이면 기술·전술·체력만 들어갑니다.
 */
export function getSessionTypeRotation(week: number): TrainingSessionType[] {
  const baseTypes: TrainingSessionType[] = ['technical', 'tactical', 'physical'];
  
  if (week % 2 === 0) {
    baseTypes.push('match');
  }
  
  if (week % 3 === 0) {
    baseTypes.push('recovery');
  }
  
  return baseTypes;
}

function generateSession(input: TrainingPlanInput, type: TrainingSessionType, week: number, day: string): TrainingSession {
  const sessionTemplates = {
    technical: {
      title: '기술 훈련',
      description: '기본 스트로크와 서브 기술을 집중적으로 연습합니다.',
      intensity: 'medium' as const,
      exercises: generateTechnicalExercises(input, week)
    },
    tactical: {
      title: '전술 훈련',
      description: '경기 상황에 맞는 전술과 포지셔닝을 연습합니다.',
      intensity: 'high' as const,
      exercises: generateTacticalExercises(input, week)
    },
    physical: {
      title: '체력 훈련',
      description: '코트 이동과 지구력 위주의 체력 운동입니다.',
      intensity: 'high' as const,
      exercises: generatePhysicalExercises(input, week)
    },
    match: {
      title: '경기 연습',
      description: '연습 경기로 그동안 연습한 것을 써 봅니다.',
      intensity: 'high' as const,
      exercises: generateMatchExercises(input, week)
    },
    recovery: {
      title: '회복 훈련',
      description: '강도를 낮춘 가벼운 세션입니다.',
      intensity: 'low' as const,
      exercises: generateRecoveryExercises(input, week)
    }
  };
  
  const template = sessionTemplates[type as keyof typeof sessionTemplates];
  const sessionMinutes = Math.round(input.availableTime.sessionLength * 60);
  
  return {
    day,
    duration: input.availableTime.sessionLength,
    type,
    title: template.title,
    description: template.description,
    exercises: fitExercisesToSession(template.exercises, sessionMinutes, type),
    intensity: capIntensity(template.intensity, input.physicalCondition)
  };
}

function generateTechnicalExercises(input: TrainingPlanInput, _week: number): Exercise[] {
  const exercises: Exercise[] = [];
  
  if (input.currentLevel === 'beginner') {
    exercises.push({
      name: '포핸드 기본 스트로크',
      duration: 20,
      description: '기본적인 포핸드 스트로크 동작을 연습합니다.',
      tips: ['라켓을 먼저 준비하세요', '몸의 회전을 활용하세요', '끝까지 팔로스루를 하세요']
    });
    
    exercises.push({
      name: '백핸드 기본 스트로크',
      duration: 20,
      description: '기본적인 백핸드 스트로크 동작을 연습합니다.',
      tips: ['양손으로 라켓을 잡으세요', '몸의 중심을 유지하세요', '안정적인 스윙을 하세요']
    });
  } else {
    exercises.push({
      name: '포핸드 방향·스핀 바꾸기 연습',
      duration: 25,
      description: '다양한 각도와 스핀의 포핸드 스트로크를 연습합니다.',
      tips: ['몸통 회전과 함께 스윙하세요', '크로스와 다운더라인을 번갈아 치세요', '한 번에 한 가지만 바꿔 연습하세요']
    });
  }
  
  exercises.push({
    name: '서브 연습',
    duration: 15,
    description: '일관성 있는 서브를 연습합니다.',
    tips: ['토스를 일정하게 하세요', '리듬을 유지하세요', '목표 구역을 정하고 들어간 개수를 적어 두세요']
  });
  
  return exercises;
}

function generateTacticalExercises(input: TrainingPlanInput, _week: number): Exercise[] {
  const exercises: Exercise[] = [];
  
  exercises.push({
    name: '포지셔닝 연습',
    duration: 20,
    description: '샷을 친 뒤 돌아갈 위치를 연습합니다.',
    tips: ['중앙에서 시작하세요', '상대의 움직임을 예측하세요', '빠르게 포지션을 조정하세요']
  });
  
  if (input.playStyle === 'aggressive') {
    exercises.push({
      name: '공격적 샷 연습',
      duration: 25,
      description: '공격적인 샷 선택과 실행을 연습합니다.',
      tips: ['짧은 공이 오면 들어가서 치는 연습을 하세요', '공격할 공과 이어 갈 공을 미리 정하세요', '실수가 늘면 목표를 조금 안쪽으로 옮기세요']
    });
  }
  
  return exercises;
}

function generatePhysicalExercises(_input: TrainingPlanInput, _week: number): Exercise[] {
  const exercises: Exercise[] = [];
  
  exercises.push({
    name: '코트 이동 연습',
    duration: 15,
    description: '코트에서의 빠른 이동과 방향 전환을 연습합니다.',
    tips: ['작은 스텝으로 준비 자세를 유지하세요', '균형을 잃지 않는 속도로 하세요', '통증이 있으면 멈추세요']
  });
  
  exercises.push({
    name: '지구력 훈련',
    duration: 20,
    description: '대화가 조금 힘든 정도의 강도로 꾸준히 움직입니다.',
    tips: ['일정한 페이스를 유지하세요', '호흡을 조절하세요', '강도는 몸 상태에 맞게 정하세요']
  });
  
  return exercises;
}

function generateMatchExercises(input: TrainingPlanInput, _week: number): Exercise[] {
  const exercises: Exercise[] = [];
  
  exercises.push({
    name: '실전 경기',
    duration: Math.round(input.availableTime.sessionLength * 60),
    description: '연습 경기를 하며 이번 주에 연습한 것을 써 봅니다.',
    tips: ['집중력을 유지하세요', '전략을 실행하세요', '실수를 두려워하지 마세요']
  });
  
  return exercises;
}

function generateRecoveryExercises(_input: TrainingPlanInput, _week: number): Exercise[] {
  const exercises: Exercise[] = [];
  
  exercises.push({
    name: '스트레칭',
    duration: 20,
    description: '반동 없이 천천히 늘리는 스트레칭입니다.',
    tips: ['한 동작을 10~30초 유지하세요(AHA 안내)', '반동을 주지 마세요', '강하게 당기되 아프지 않을 정도까지만 하세요']
  });
  
  exercises.push({
    name: '가벼운 라켓 연습',
    duration: 15,
    description: '가벼운 볼을 이용한 기본 동작 연습입니다.',
    tips: ['힘을 빼고 연습하세요', '기본 동작에 집중하세요', '편안하게 하세요']
  });
  
  return exercises;
}

export const MAX_SESSIONS_PER_WEEK = 7;
/** 세션 한 번의 최소 시간(시간 단위). 워밍업 5분·쿨다운 5분을 넣고도 연습 시간 20분이 남는 30분입니다(편집 규칙). */
export const MIN_SESSION_HOURS = 0.5;

// 세션 수별 요일 배치(편집 규칙): 가능하면 하루씩 띄워 둡니다.
const SESSION_DAY_PATTERNS: Record<number, string[]> = {
  1: ['토요일'],
  2: ['화요일', '토요일'],
  3: ['월요일', '수요일', '토요일'],
  4: ['월요일', '화요일', '목요일', '토요일'],
  5: ['월요일', '화요일', '목요일', '금요일', '일요일'],
  6: ['월요일', '화요일', '수요일', '금요일', '토요일', '일요일'],
  7: ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'],
};

// 체력 상태를 '보통'이나 '개선 필요'로 고르면 높은 강도 세션을 중간 강도로 낮춥니다(편집 규칙).
function capIntensity(intensity: TrainingSession['intensity'], condition: TrainingPlanInput['physicalCondition']): TrainingSession['intensity'] {
  if ((condition === 'average' || condition === 'poor') && intensity === 'high') return 'medium';
  return intensity;
}

// 세션 시간 안에 워밍업(AHA: 5~10분)과 쿨다운을 넣고, 남은 시간에 맞춰 연습 항목을 5분 단위로 줄입니다(늘리지는 않음).
// 연습 항목을 넣고도 남는 시간은 '자유 랠리·마무리' 항목으로 채워, 모든 항목의 합이 세션 시간과 같게 합니다.
// 남는 시간이 5분보다 짧으면 마지막 연습 항목에 더합니다.
function fitExercisesToSession(exercises: Exercise[], sessionMinutes: number, type: TrainingSessionType): Exercise[] {
  const warmup = sessionMinutes >= 45 ? 10 : 5;
  const cooldown = 5;
  const available = Math.max(5, sessionMinutes - warmup - cooldown);
  const planned = exercises.reduce((sum, exercise) => sum + exercise.duration, 0);
  const scale = planned > available ? available / planned : 1;
  const main: Exercise[] = exercises.map((exercise) => ({
    ...exercise,
    duration: Math.max(5, Math.floor((exercise.duration * scale) / 5) * 5),
    kind: 'main' as const,
  }));
  // 5분 단위로 내린 뒤에도 넘치면 마지막 항목부터 뺍니다.
  while (main.length > 1 && main.reduce((sum, exercise) => sum + exercise.duration, 0) > available) main.pop();
  const leftover = available - main.reduce((sum, exercise) => sum + exercise.duration, 0);
  const free: Exercise[] = [];
  if (leftover >= 5) {
    free.push({
      name: '자유 랠리·마무리',
      duration: leftover,
      description:
        type === 'recovery'
          ? '앞 연습 항목에 쓰고 남은 시간입니다. 회복 세션이므로 가볍게 공을 주고받거나, 그만큼 일찍 마쳐도 됩니다.'
          : '앞 연습 항목에 쓰고 남은 시간입니다. 자유 랠리를 하거나 그날 연습한 항목을 이어서 해 보세요.',
      tips: ['연습 항목 시간을 늘리는 규칙은 없어 남는 시간을 이 항목으로 채웁니다', '피곤하거나 아프면 이 시간은 쉬어도 됩니다'],
      kind: 'free',
    });
  } else if (leftover > 0) {
    main[main.length - 1] = { ...main[main.length - 1], duration: main[main.length - 1].duration + leftover };
  }
  return [
    {
      name: '워밍업',
      duration: warmup,
      description: '가볍게 몸을 데우고 짧은 랠리로 시작합니다.',
      tips: ['AHA는 운동 전 5~10분 워밍업을 안내합니다', '처음에는 천천히 시작하세요'],
      kind: 'warmup',
    },
    ...main,
    ...free,
    {
      name: '쿨다운',
      duration: cooldown,
      description: '걷는 속도를 줄이며 천천히 마무리하고 가볍게 스트레칭합니다.',
      tips: ['AHA는 운동 후 5~10분 동안 걷는 속도를 줄이는 쿨다운을 안내합니다', '스트레칭은 반동 없이 10~30초'],
      kind: 'cooldown',
    },
  ];
}

function getWeeklyFocus(input: TrainingPlanInput, week: number): string {
  const focuses = [
    '기본기 정교화',
    '전술 이해',
    '체력 향상',
    '경기 경험',
    '멘탈 강화',
    '기술 통합',
    '실전 적용',
    '성과 평가'
  ];
  
  return focuses[(week - 1) % focuses.length];
}

function getWeeklyGoals(input: TrainingPlanInput, week: number): string[] {
  const goals = [
    '기본 동작의 정확성 향상',
    '일관성 있는 스트로크 구축',
    '전술적 사고 개발',
    '체력과 지구력 향상',
    '경기 경험 축적',
    '멘탈 강화',
    '기술 통합',
    '목표 돌아보기'
  ];
  
  return [goals[(week - 1) % goals.length]];
}

function generateFocusAreas(input: TrainingPlanInput): FocusArea[] {
  const duration = calculateDuration(input);
  const half = Math.max(1, Math.ceil(duration / 2));
  const firstHalf = half === 1 ? '1주' : `1-${half}주`;
  const secondHalf = half + 1 > duration ? `${duration}주` : `${half + 1}-${duration}주`;
  const picked = (names: string[]) => names.some((name) => input.focusAreas.includes(name));

  // 고른 집중 영역은 우선순위를 '높음'으로 표시합니다(편집 규칙). 기간은 계획 길이에 맞춰 나눕니다.
  return [
    {
      area: '기본 스트로크와 서브',
      priority: picked(['기본 스트로크', '서브', '리턴']) || input.focusAreas.length === 0 ? 'high' : 'medium',
      exercises: ['포핸드', '백핸드', '서브'],
      timeline: firstHalf
    },
    {
      area: '전술과 네트 플레이',
      priority: picked(['전술', '네트 플레이', '멘탈 게임']) ? 'high' : 'medium',
      exercises: ['돌아갈 위치', '샷 선택', '연습 경기'],
      timeline: secondHalf
    },
    {
      area: '체력',
      priority: picked(['체력']) ? 'high' : 'medium',
      exercises: ['코트 이동', '지구력'],
      timeline: '전 기간'
    }
  ];
}

function generateMilestones(input: TrainingPlanInput, duration: number): Milestone[] {
  const milestones: Milestone[] = [];
  
  milestones.push({
    week: Math.ceil(duration * 0.25),
    title: '1단계 점검',
    description: '이 주에 아래 항목을 스스로 확인해 보세요. 결과를 보장하는 단계가 아닙니다.',
    criteria: ['연습한 스트로크를 몇 번 연속으로 넘겼는지 적기', '서브 10개 중 들어간 개수 적기', '친 뒤 돌아갈 위치를 지켰는지 돌아보기']
  });
  
  milestones.push({
    week: Math.ceil(duration * 0.5),
    title: '2단계 점검',
    description: '1단계 기록과 비교해 보세요.',
    criteria: ['공격할 공과 이어 갈 공을 구분했는지', '1단계보다 연속 랠리 수가 달라졌는지', '연습 경기에서 미리 정한 목표를 써 봤는지']
  });
  
  milestones.push({
    week: Math.ceil(duration * 0.75),
    title: '3단계 점검',
    description: '피로와 통증도 함께 기록하세요.',
    criteria: ['세션 뒤 피로가 다음 날까지 남는지', '아픈 곳이 생겼는지(생기면 강도를 낮추거나 쉬기)', '계획한 세션을 몇 번 했는지']
  });
  
  milestones.push({
    week: duration,
    title: '마지막 주 돌아보기',
    description: '처음 고른 목표와 기록을 비교하고 다음 계획을 정하세요.',
    criteria: ['처음 고른 목표 가운데 기록이 달라진 것', '빼거나 줄일 세션', '다음 계획에서 바꿀 입력값']
  });
  
  return milestones;
}

function generateRecommendations(_input: TrainingPlanInput): TrainingPlanResult['recommendations'] {
  return {
    technical: [
      '기본 동작의 정확성을 우선시하세요',
      '일관성 있는 연습을 하세요',
      '점진적으로 난이도를 높이세요'
    ],
    tactical: [
      '경기 상황을 분석하는 습관을 기르세요',
      '다양한 전술을 시도해보세요',
      '상대의 약점을 파악하세요'
    ],
    physical: [
      'NHS는 성인(19~64세)에게 한 주에 중간 강도 150분 이상 또는 높은 강도 75분 이상, 주 2일 이상 근력 운동을 권합니다',
      'NHS는 운동을 한 주에 4~5일이나 매일로 고르게 나누라고 안내합니다',
      '운동 중 아프면 그날은 멈추세요. NHS 달리기 부상 안내는 아플 때는 달리지 말고, 무릎 통증이 심하거나 부었으면 바로 GP(의사)에게, 일주일 쉬어도 아프면 GP나 물리치료사에게 보이라고 안내합니다'
    ],
    mental: [
      '포인트 사이에 같은 준비 동작을 반복해 보세요',
      '실수한 뒤에는 다음 포인트 목표 하나만 정하세요',
      '세션마다 잘된 것 하나와 바꿀 것 하나를 적어 두세요'
    ]
  };
}

function generateEquipmentList(input: TrainingPlanInput): string[] {
  const equipment = ['테니스 라켓', '테니스 공', '테니스화'];
  
  equipment.push('물병');
  
  if (input.focusAreas.includes('체력')) {
    equipment.push('콘이나 표시용 물건(코트 이동 연습용, 선택)');
  }
  
  return equipment;
}

function generateNextSteps(input: TrainingPlanInput): string[] {
  const steps = [
    '이번 주 세션을 달력에 먼저 적어 두세요',
    '세션마다 점검 항목 하나를 기록하세요',
    '피곤하거나 아프면 세션을 줄이거나 쉬고, 계획을 다시 만드세요'
  ];
  if (input.physicalCondition === 'poor') {
    steps.unshift('NHS는 한동안 운동을 하지 않았거나 질환이나 걱정이 있으면 먼저 GP(동네 의원 의사)와 상의하라고 안내합니다');
  }
  return steps;
}

// 결과 페이지는 계획 전체를 주소로 받지 않고 입력값만 받아 같은 규칙으로 다시 만듭니다.
export const TRAINING_ALLOWED = {
  currentLevel: ['beginner', 'intermediate', 'advanced', 'expert'],
  playStyle: ['aggressive', 'defensive', 'all-round', 'serve-volley', 'baseline'],
  physicalCondition: ['excellent', 'good', 'average', 'poor'],
  goals: ['기본기 향상', '서브 정확도 개선', '리턴 게임 강화', '네트 플레이 향상', '체력 향상', '멘탈 강화', '경기 승률 향상', '전술 이해도 향상', '일관성 있는 플레이'],
  focusAreas: ['기본 스트로크', '서브', '리턴', '네트 플레이', '체력', '전술', '멘탈 게임'],
} as const;

type ParamReader = { get(name: string): string | null };

export function trainingInputToParams(input: TrainingPlanInput): URLSearchParams {
  const params = new URLSearchParams();
  params.set('level', input.currentLevel);
  params.set('style', input.playStyle);
  params.set('condition', input.physicalCondition);
  params.set('weekly', String(input.availableTime.weekly));
  params.set('session', String(input.availableTime.sessionLength));
  params.set('experience', String(input.experience));
  if (input.goals.length) params.set('goals', input.goals.join('|'));
  if (input.focusAreas.length) params.set('focus', input.focusAreas.join('|'));
  return params;
}

/** 주소의 입력값이 선택지와 범위 안에 있을 때만 입력을 돌려주고, 아니면 null입니다. */
export function parseTrainingParams(params: ParamReader): TrainingPlanInput | null {
  const level = params.get('level') ?? '';
  const style = params.get('style') ?? '';
  const condition = params.get('condition') ?? '';
  if (
    !(TRAINING_ALLOWED.currentLevel as readonly string[]).includes(level) ||
    !(TRAINING_ALLOWED.playStyle as readonly string[]).includes(style) ||
    !(TRAINING_ALLOWED.physicalCondition as readonly string[]).includes(condition)
  ) {
    return null;
  }
  const list = (raw: string | null, allowed: readonly string[]) =>
    (raw ? raw.split('|') : []).filter((item, index, all) => allowed.includes(item) && all.indexOf(item) === index);
  const input: TrainingPlanInput = {
    currentLevel: level as TrainingPlanInput['currentLevel'],
    playStyle: style as TrainingPlanInput['playStyle'],
    physicalCondition: condition as TrainingPlanInput['physicalCondition'],
    availableTime: { weekly: Number(params.get('weekly')), sessionLength: Number(params.get('session')) },
    experience: Number(params.get('experience')),
    goals: list(params.get('goals'), TRAINING_ALLOWED.goals),
    focusAreas: list(params.get('focus'), TRAINING_ALLOWED.focusAreas),
  };
  try {
    generateTrainingPlan(input);
  } catch {
    return null;
  }
  return input;
}
