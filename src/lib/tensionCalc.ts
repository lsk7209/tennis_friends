export interface TensionInput {
  headSize: 'Small' | 'Mid' | 'Oversize';
  stringType: 'Polyester' | 'Multifilament' | 'Natural Gut' | 'Hybrid';
  playStyle: '컨트롤형' | '파워형' | '스핀형' | '올라운더';
  /** v4부터 계산에 쓰지 않음(예전 결과 주소 호환용). 근거를 연 자료에 계절 보정이 없습니다. */
  environment?: '실내' | '실외(여름)' | '실외(겨울)' | '실외(봄/가을)';
  feelPreference: '부드럽게' | '적당히' | '단단하게';
  ntrpLevel?: '2.5' | '3.0' | '3.5' | '4.0' | '4.5+';
}

export interface TensionBand {
  minLb: number;
  maxLb: number;
  label: string;
}

export interface TensionAdjustment {
  /** 조정 항목 이름(예: 헤드 크기 Small) */
  label: string;
  lb: number;
}

export interface TensionClamp {
  edge: 'min' | 'max';
  limitLb: number;
  /** 화면에 그대로 쓰는 문장(예: Wilson 폴리 파워 구간 상한 49lb에 맞춤) */
  label: string;
}

export interface TensionResult {
  tensionLb: number;
  tensionKg: number;
  range: string;
  /** 스트링 종류별 일반 범위(Wilson 안내) */
  stringRange: TensionBand;
  /** 같은 재질의 Wilson 파워·컨트롤 구간 */
  wilsonBands: { power: TensionBand; control: TensionBand };
  /** 결과를 묶은 구간: 파워형·컨트롤형은 Wilson 성향 구간, 스핀형·올라운더는 재질 범위 */
  appliedBand: TensionBand & { kind: 'power' | 'control' | 'material' };
  /** Wilson 구간에서 정한 출발값 */
  startLb: number;
  startNote: string;
  /** 출발값에 더하거나 뺀 편집 규칙 조정(0인 항목은 빠짐) */
  adjustments: TensionAdjustment[];
  /** 범위에 맞추기 전 값 */
  unclampedLb: number;
  /** 구간 끝에 맞췄을 때만 값이 있음 */
  clamp: TensionClamp | null;
  summary: string;
  tips: string[];
  style: string;
  color: string;
}

export const TENSION_MODEL_VERSION = 'tf-tension-rules-v4-20261225';

const MATERIAL_NAMES: Record<TensionInput['stringType'], string> = {
  Polyester: '폴리',
  Hybrid: '하이브리드',
  Multifilament: '나일론(멀티)·거트',
  'Natural Gut': '나일론(멀티)·거트',
};

// Wilson "What String Tension Should I Use in My Tennis Racket?" 안내의 재질별 일반 범위.
// 멀티필라멘트는 나일론 계열로 보고, 자연 거트는 Wilson이 나일론과 같은 범위로 묶습니다.
// 라켓에 적힌 권장 범위가 있으면 그쪽이 먼저입니다.
export const STRING_TYPE_RANGES: Record<TensionInput['stringType'], TensionBand> = {
  Polyester: { minLb: 44, maxLb: 54, label: '폴리 44~54lb' },
  Hybrid: { minLb: 46, maxLb: 56, label: '하이브리드 46~56lb' },
  Multifilament: { minLb: 50, maxLb: 60, label: '나일론(멀티)·거트 50~60lb' },
  'Natural Gut': { minLb: 50, maxLb: 60, label: '나일론(멀티)·거트 50~60lb' },
};

// 같은 Wilson 안내의 재질별 파워·컨트롤 구간.
export const WILSON_STYLE_BANDS: Record<TensionInput['stringType'], { power: TensionBand; control: TensionBand }> = {
  Polyester: {
    power: { minLb: 44, maxLb: 49, label: '폴리 파워 구간 44~49lb' },
    control: { minLb: 50, maxLb: 54, label: '폴리 컨트롤 구간 50~54lb' },
  },
  Hybrid: {
    power: { minLb: 46, maxLb: 51, label: '하이브리드 파워 구간 46~51lb' },
    control: { minLb: 52, maxLb: 56, label: '하이브리드 컨트롤 구간 52~56lb' },
  },
  Multifilament: {
    power: { minLb: 50, maxLb: 55, label: '나일론(멀티)·거트 파워 구간 50~55lb' },
    control: { minLb: 56, maxLb: 60, label: '나일론(멀티)·거트 컨트롤 구간 56~60lb' },
  },
  'Natural Gut': {
    power: { minLb: 50, maxLb: 55, label: '나일론(멀티)·거트 파워 구간 50~55lb' },
    control: { minLb: 56, maxLb: 60, label: '나일론(멀티)·거트 컨트롤 구간 56~60lb' },
  },
};

const VALID_INPUTS = {
  headSize: ['Small', 'Mid', 'Oversize'],
  stringType: ['Polyester', 'Multifilament', 'Natural Gut', 'Hybrid'],
  playStyle: ['컨트롤형', '파워형', '스핀형', '올라운더'],
  environment: ['실내', '실외(여름)', '실외(겨울)', '실외(봄/가을)'],
  feelPreference: ['부드럽게', '적당히', '단단하게'],
  ntrpLevel: ['2.5', '3.0', '3.5', '4.0', '4.5+'],
} as const;

export const TENSION_PLAY_STYLES = VALID_INPUTS.playStyle;

export function isTensionInput(input: Partial<TensionInput>): input is TensionInput {
  return (
    VALID_INPUTS.headSize.includes(input.headSize as never) &&
    VALID_INPUTS.stringType.includes(input.stringType as never) &&
    VALID_INPUTS.playStyle.includes(input.playStyle as never) &&
    // 환경(계절)은 v4부터 계산에 쓰지 않습니다. 예전 결과 주소에 남아 있어도 값만 확인하고 무시합니다.
    (input.environment === undefined ||
      VALID_INPUTS.environment.includes(input.environment as never)) &&
    VALID_INPUTS.feelPreference.includes(input.feelPreference as never) &&
    (input.ntrpLevel === undefined ||
      VALID_INPUTS.ntrpLevel.includes(input.ntrpLevel as never))
  );
}

const toKg = (lb: number) => Math.round(lb * 0.453592 * 10) / 10;
const middle = (band: TensionBand) => Math.floor((band.minLb + band.maxLb) / 2);
const signed = (lb: number) => (lb > 0 ? `+${lb}lb` : `−${Math.abs(lb)}lb`);

function getStart(input: TensionInput) {
  const material = MATERIAL_NAMES[input.stringType];
  const range = STRING_TYPE_RANGES[input.stringType];
  const bands = WILSON_STYLE_BANDS[input.stringType];
  if (input.playStyle === '파워형') {
    return {
      startLb: middle(bands.power),
      startNote: `Wilson ${bands.power.label}의 가운데(소수점 버림)`,
      band: { ...bands.power, kind: 'power' as const },
    };
  }
  if (input.playStyle === '컨트롤형') {
    return {
      startLb: middle(bands.control),
      startNote: `Wilson ${bands.control.label}의 가운데(소수점 버림)`,
      band: { ...bands.control, kind: 'control' as const },
    };
  }
  const materialMiddle = middle(range);
  if (input.playStyle === '스핀형') {
    return {
      startLb: materialMiddle + 1,
      startNote: `Wilson ${material} 일반 범위(${range.minLb}~${range.maxLb}lb)의 가운데 ${materialMiddle}lb에 스핀형 +1lb(편집 규칙)`,
      band: { ...range, kind: 'material' as const },
    };
  }
  return {
    startLb: materialMiddle,
    startNote: `Wilson ${material} 일반 범위(${range.minLb}~${range.maxLb}lb)의 가운데`,
    band: { ...range, kind: 'material' as const },
  };
}

function getAdjustments(input: TensionInput): TensionAdjustment[] {
  // 아래 조정은 모두 TennisFriends 편집 규칙이며, 측정이나 연구로 정한 값이 아닙니다.
  const adjustments: TensionAdjustment[] = [];
  if (input.headSize === 'Small') adjustments.push({ label: '헤드 크기 Small', lb: 2 });
  if (input.headSize === 'Oversize') adjustments.push({ label: '헤드 크기 Oversize', lb: -2 });
  if (input.feelPreference === '부드럽게') adjustments.push({ label: '타구감 부드럽게', lb: -2 });
  if (input.feelPreference === '단단하게') adjustments.push({ label: '타구감 단단하게', lb: 2 });
  if (input.ntrpLevel === '4.0' || input.ntrpLevel === '4.5+') adjustments.push({ label: `참고 NTRP ${input.ntrpLevel}`, lb: 1 });
  if (input.ntrpLevel === '2.5') adjustments.push({ label: '참고 NTRP 2.5', lb: -1 });
  return adjustments;
}

const BAND_NAMES: Record<TensionResult['appliedBand']['kind'], string> = {
  material: '재질 범위',
  power: 'Wilson 파워 구간',
  control: 'Wilson 컨트롤 구간',
};

function describeBand(band: TensionResult['appliedBand']) {
  return `${BAND_NAMES[band.kind]} ${band.minLb}~${band.maxLb}lb`;
}

export function calculateTension(input: TensionInput): TensionResult {
  if (!isTensionInput(input)) {
    throw new RangeError('invalid tension calculator input');
  }
  const stringRange = STRING_TYPE_RANGES[input.stringType];
  const wilsonBands = WILSON_STYLE_BANDS[input.stringType];
  const { startLb, startNote, band } = getStart(input);
  const adjustments = getAdjustments(input);
  const adjustmentTotal = adjustments.reduce((sum, item) => sum + item.lb, 0);
  const unclampedLb = startLb + adjustmentTotal;

  // 파워형·컨트롤형은 Wilson 성향 구간, 스핀형·올라운더는 Wilson 재질 범위 안으로 맞춥니다.
  const finalTension = Math.max(band.minLb, Math.min(band.maxLb, unclampedLb));
  let clamp: TensionClamp | null = null;
  if (unclampedLb > band.maxLb) {
    clamp = { edge: 'max', limitLb: band.maxLb, label: `${BAND_NAMES[band.kind]} 상한 ${band.maxLb}lb에 맞춤` };
  } else if (unclampedLb < band.minLb) {
    clamp = { edge: 'min', limitLb: band.minLb, label: `${BAND_NAMES[band.kind]} 하한 ${band.minLb}lb에 맞춤` };
  }
  const tensionKg = toKg(finalTension);

  // 시작점 ±1lb (결과를 묶은 구간 안에서)
  const minTension = Math.max(band.minLb, finalTension - 1);
  const maxTension = Math.min(band.maxLb, finalTension + 1);
  const range = `${minTension}–${maxTension} lb (${toKg(minTension)}–${toKg(maxTension)}kg)`;

  const totalText = adjustmentTotal === 0 ? '0lb' : signed(adjustmentTotal);
  const listText = adjustments.map((item) => `${item.label} ${signed(item.lb)}`).join(', ');
  const opening = `${startNote}인 ${startLb}lb에서 출발했습니다.`;
  let summary: string;
  if (adjustments.length === 0) {
    summary = `${opening} 편집 규칙 조정이 없어 결과는 ${finalTension}lb입니다.`;
  } else if (clamp) {
    summary = `${opening} 편집 규칙 조정 합계는 ${totalText}입니다(${listText}). 더하면 ${unclampedLb}lb라서 ${BAND_NAMES[band.kind]} ${clamp.edge === 'max' ? '상한' : '하한'} ${clamp.limitLb}lb에 맞췄습니다.`;
  } else {
    summary = `${opening} 편집 규칙 조정 합계는 ${totalText}입니다(${listText}). 결과는 ${finalTension}lb입니다.`;
  }

  const { tips, color } = generateStyleInfo(input.playStyle);

  return {
    tensionLb: finalTension,
    tensionKg,
    range,
    stringRange,
    wilsonBands,
    appliedBand: band,
    startLb,
    startNote,
    adjustments,
    unclampedLb,
    clamp,
    summary,
    tips,
    style: input.playStyle,
    color
  };
}

function generateStyleInfo(playStyle: TensionInput['playStyle']) {
  const common = '처음 고른 텐션으로 2~3번 쳐 본 뒤, 공이 자꾸 길게 나가면 1~2lb 올리고 짧게 떨어지면 1~2lb 내려서 다시 비교하세요. 한 번에 한 가지만 바꿔야 차이를 알 수 있습니다(편집 안내).';
  const nylonToPoly = '이미 나일론으로 잘 맞는 텐션을 알고 있다면, Wilson은 같은 라켓에 폴리를 맬 때 그보다 약 2lb 낮게 매라고 안내합니다(폴리가 더 단단한 재질이라서). 그 값이 이 계산기 값보다 출발점으로 낫습니다.';
  const styleInfo = {
    '컨트롤형': {
      tips: [
        'Wilson은 텐션이 높을수록 컨트롤이 늘고, 낮을수록 파워가 늘어난다고 설명합니다. 그래서 컨트롤형은 Wilson의 컨트롤 구간 안에서 계산합니다.',
        '하이브리드라면 메인과 크로스 중 어느 쪽 기준으로 맬지 스트링어와 먼저 정하세요.',
        common
      ],
      color: 'blue'
    },
    '파워형': {
      tips: [
        'Wilson은 텐션이 낮을수록 공에 실리는 파워가 늘고, 높을수록 컨트롤이 늘어난다고 설명합니다. 그래서 파워형은 Wilson의 파워 구간 안에서 계산합니다.',
        '공이 너무 멀리 나가 제어가 어렵다면 낮추기보다 1~2lb 올려 비교해 보세요.',
        common
      ],
      color: 'red'
    },
    '스핀형': {
      tips: [
        'Wilson 안내에는 스핀형 구간이 따로 없습니다. 스핀형 +1lb는 TennisFriends 편집 규칙이며, 스핀은 텐션보다 스윙과 스트링 종류의 영향도 받습니다.',
        nylonToPoly,
        common
      ],
      color: 'green'
    },
    '올라운더': {
      tips: [
        'Wilson 안내에는 올라운더 구간이 따로 없어, 재질 일반 범위의 가운데에서 출발합니다. 컨트롤을 원하면 올리고 파워를 원하면 내리는 방향으로 1~2lb씩 옮겨 보세요.',
        nylonToPoly,
        common
      ],
      color: 'gold'
    }
  };

  return styleInfo[playStyle];
}

/** 같은 입력에서 플레이 성향만 바꿨을 때 이 계산기가 내는 시작점과 실제로 적용된 조정 */
export function getTensionComparison(input: TensionInput) {
  return TENSION_PLAY_STYLES.map((style) => {
    const calculated = calculateTension({ ...input, playStyle: style });
    const total = calculated.adjustments.reduce((sum, item) => sum + item.lb, 0);
    const applied = calculated.tensionLb - calculated.startLb;
    const parts = [`출발 ${calculated.startLb}lb`];
    if (total !== 0) parts.push(`편집 조정 ${signed(total)}`);
    if (calculated.clamp) {
      parts.push(calculated.clamp.label);
      parts.push(`실제 적용 ${applied === 0 ? '0lb' : signed(applied)}`);
    }
    return {
      style,
      tension: calculated.range,
      band: describeBand(calculated.appliedBand),
      description: parts.join(' · '),
      clamped: calculated.clamp !== null,
      isCurrent: style === input.playStyle,
    };
  });
}
