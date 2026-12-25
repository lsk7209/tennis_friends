/**
 * Return starting position rule of thumb.
 *
 * The offsets are this site's editorial coaching rules for club players, not
 * measurements. The receiver may stand anywhere on their own side of the net
 * (ITF Rules of Tennis 2026, Rule 8, Case 1), so this only suggests a starting
 * point to adjust from. Results are rounded to 0.5 m so the page does not
 * imply more precision than the rule has.
 */
export const RETURN_BASE_METERS = 0.4;

export const RETURN_SPEED_OFFSETS = { slow: -0.2, medium: 0.5, fast: 1.2 } as const;
export const RETURN_SPIN_OFFSETS = { flat: 0.2, kick: 0.6, slice: -0.3 } as const;
export const RETURN_SURFACE_OFFSETS = { clay: 0.5, hard: 0, grass: -0.5 } as const;
export const RETURN_STYLE_OFFSETS = { aggressive: -0.6, neutral: 0, block: 0.4 } as const;

export type ReturnServeSpeed = keyof typeof RETURN_SPEED_OFFSETS;
export type ReturnServeSpin = keyof typeof RETURN_SPIN_OFFSETS;
export type ReturnSurface = keyof typeof RETURN_SURFACE_OFFSETS;
export type ReturnStyle = keyof typeof RETURN_STYLE_OFFSETS;

export type ReturnPositionInput = {
  serveSpeed: ReturnServeSpeed;
  serveSpin: ReturnServeSpin;
  surface: ReturnSurface;
  returnStyle: ReturnStyle;
};

export type ReturnZone = "inside" | "near" | "behind";

export type ReturnPositionResult = {
  /** Sum of the rule offsets before rounding; positive = behind the baseline. */
  rawMeters: number;
  /** rawMeters rounded to the nearest 0.5 m; never -0. */
  roundedMeters: number;
  zone: ReturnZone;
  headline: string;
  contributions: { label: string; meters: number }[];
  splitStep: string;
  target: string;
};

const LABELS = {
  speed: { slow: "느림", medium: "보통", fast: "빠름" },
  spin: { flat: "플랫", kick: "킥", slice: "슬라이스" },
  surface: { clay: "클레이", hard: "하드", grass: "잔디" },
  style: { aggressive: "공격형", neutral: "중립형", block: "블록형" },
} as const;

function isKey<T extends object>(table: T, value: unknown): value is keyof T {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(table, value);
}

export function computeReturnPosition(input: ReturnPositionInput): ReturnPositionResult {
  const { serveSpeed, serveSpin, surface, returnStyle } = input;
  if (
    !isKey(RETURN_SPEED_OFFSETS, serveSpeed) ||
    !isKey(RETURN_SPIN_OFFSETS, serveSpin) ||
    !isKey(RETURN_SURFACE_OFFSETS, surface) ||
    !isKey(RETURN_STYLE_OFFSETS, returnStyle)
  ) {
    throw new RangeError("unknown return position option");
  }
  const contributions = [
    { label: "기본 시작점", meters: RETURN_BASE_METERS },
    { label: `서브 속도 ${LABELS.speed[serveSpeed]}`, meters: RETURN_SPEED_OFFSETS[serveSpeed] },
    { label: `서브 구질 ${LABELS.spin[serveSpin]}`, meters: RETURN_SPIN_OFFSETS[serveSpin] },
    { label: `코트 ${LABELS.surface[surface]}`, meters: RETURN_SURFACE_OFFSETS[surface] },
    { label: `리턴 성향 ${LABELS.style[returnStyle]}`, meters: RETURN_STYLE_OFFSETS[returnStyle] },
  ];
  const rawMeters = Number(contributions.reduce((sum, item) => sum + item.meters, 0).toFixed(1));
  // `|| 0` turns -0 into 0 so a result on the line never reads as "0.0 m 안쪽".
  const roundedMeters = Math.round(rawMeters * 2) / 2 || 0;
  const zone: ReturnZone = roundedMeters < 0 ? "inside" : roundedMeters === 0 ? "near" : "behind";
  const headline =
    zone === "inside"
      ? `베이스라인 안쪽 약 ${Math.abs(roundedMeters).toFixed(1)}m`
      : zone === "near"
        ? "베이스라인 근처"
        : `베이스라인 뒤 약 ${roundedMeters.toFixed(1)}m`;
  const splitStep =
    serveSpeed === "fast"
      ? "상대가 토스를 올릴 때부터 발을 가볍게 움직이고, 서버가 공을 치는 순간에 맞춰 스플릿스텝을 합니다."
      : "서버가 공을 치는 순간에 맞춰 스플릿스텝을 합니다.";
  const target =
    returnStyle === "aggressive"
      ? "깊은 중앙 또는 서버의 백핸드 쪽"
      : returnStyle === "block"
        ? "크로스 쪽 안전한 구역"
        : "가장 익숙한 높이로 코트 중앙 깊게";
  return { rawMeters, roundedMeters, zone, headline, contributions, splitStep, target };
}
