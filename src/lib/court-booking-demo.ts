/**
 * 코트 예약 흐름 데모. 실제 코트·가격·예약·결제와 연결되지 않습니다.
 * 결과 페이지로는 이름·연락처 같은 개인 정보를 넘기지 않고, 예시 코트와 일정 선택값만 넘깁니다.
 */
export const COURT_BOOKING_DEMO_VERSION = "tf-court-booking-demo-v2-20261225";

export const DEMO_COURTS = [
  { id: "a", name: "예시 코트 A", surface: "실내 하드코트(예시)" },
  { id: "b", name: "예시 코트 B", surface: "실외 클레이코트(예시)" },
  { id: "c", name: "예시 코트 C", surface: "실내 카펫코트(예시)" },
] as const;

export type DemoCourtId = (typeof DEMO_COURTS)[number]["id"];

export const DEMO_DURATIONS = [
  { value: "0.5", label: "30분" },
  { value: "1", label: "1시간" },
  { value: "1.5", label: "1시간 30분" },
  { value: "2", label: "2시간" },
] as const;

export const DEMO_PLAYERS = ["1", "2", "3", "4"] as const;

/** 06:00부터 30분 간격으로 22:00 시작까지. */
export const DEMO_TIMES: readonly string[] = Array.from({ length: 33 }, (_, index) => {
  const hour = 6 + Math.floor(index / 2);
  const minute = index % 2 === 0 ? "00" : "30";
  return `${String(hour).padStart(2, "0")}:${minute}`;
});

export interface CourtBookingDemoInput {
  court: DemoCourtId;
  date: string;
  time: string;
  duration: (typeof DEMO_DURATIONS)[number]["value"];
  players: (typeof DEMO_PLAYERS)[number];
}

/** 사용자 기기의 현지 날짜(YYYY-MM-DD). toISOString은 UTC라 한국 오전 9시 전에는 하루 전 날짜가 됩니다. */
export function localDateString(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isRealDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/** 빠진 항목이나 잘못된 값이 있으면 첫 문제를 한국어로 돌려주고, 없으면 null. */
export function getCourtBookingDemoIssue(input: Partial<Record<keyof CourtBookingDemoInput, string | null | undefined>>, today: string): string | null {
  if (!DEMO_COURTS.some((court) => court.id === input.court)) return "예시 코트를 하나 고르세요.";
  if (!input.date || !isRealDate(input.date)) return "날짜를 고르세요.";
  if (input.date < today) return "오늘 이후 날짜를 고르세요.";
  if (!input.time || !DEMO_TIMES.includes(input.time)) return "시작 시간을 고르세요.";
  if (!DEMO_DURATIONS.some((option) => option.value === input.duration)) return "이용 시간을 고르세요.";
  if (!DEMO_PLAYERS.includes(input.players as CourtBookingDemoInput["players"])) return "인원 수를 고르세요.";
  return null;
}

export function courtBookingDemoToParams(input: CourtBookingDemoInput): string {
  const params = new URLSearchParams({ court: input.court, date: input.date, time: input.time, duration: input.duration, players: input.players });
  return params.toString();
}

/** 결과 페이지용. 날짜가 지났는지는 보지 않고(공유된 예시 주소도 열리도록) 형식만 검사합니다. */
export function parseCourtBookingDemoParams(params: { get(name: string): string | null }): CourtBookingDemoInput | null {
  const raw = {
    court: params.get("court"),
    date: params.get("date"),
    time: params.get("time"),
    duration: params.get("duration"),
    players: params.get("players"),
  };
  if (getCourtBookingDemoIssue(raw, "0000-00-00") !== null) return null;
  return raw as CourtBookingDemoInput;
}

export function getDemoCourt(id: DemoCourtId) {
  return DEMO_COURTS.find((court) => court.id === id) ?? DEMO_COURTS[0];
}

export function getDurationLabel(value: CourtBookingDemoInput["duration"]): string {
  return DEMO_DURATIONS.find((option) => option.value === value)?.label ?? value;
}

/** 시작 시간 + 이용 시간 = 끝나는 시간(HH:MM). 자정을 넘기면 "다음 날"을 붙입니다. */
export function getDemoEndTime(time: string, duration: CourtBookingDemoInput["duration"]): string {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + Math.round(Number(duration) * 60);
  const endH = Math.floor(total / 60);
  const endM = total % 60;
  const label = `${String(endH % 24).padStart(2, "0")}:${String(endM).padStart(2, "0")}`;
  return endH >= 24 ? `다음 날 ${label}` : label;
}
