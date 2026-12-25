// Matchday packing list: fixed TennisFriends editorial items, filtered only by
// the weather and match type the user picks. Nothing here is stored.
export type MatchdayWeather = "normal" | "hot" | "cold" | "rain";
export type MatchdayMatchType = "singles" | "doubles";

export const MATCHDAY_BASE_ITEMS = [
  "라켓 2자루 이상",
  "모자",
  "수건",
  "물(물통)",
  "간단한 간식",
  "신분증·참가 확인 문자",
] as const;

// Hot-day items follow the KDCA heat-wave rules: drink water regularly even
// without thirst, wear a wide-brimmed hat and light, loose, light-coloured clothes.
export const MATCHDAY_WEATHER_ITEMS: Readonly<Record<MatchdayWeather, readonly string[]>> = {
  normal: [],
  hot: ["갈증이 없어도 자주 마실 만큼 넉넉한 물", "챙 넓은 모자", "밝은색의 헐렁한 여벌 옷", "쿨링 타월"],
  cold: ["긴팔 워밍업 옷", "보온 겉옷", "핫팩"],
  rain: ["방수 가방이나 비닐봉지", "여벌 양말", "여벌 오버그립"],
};

export const MATCHDAY_DOUBLES_ITEMS = ["파트너와 도착 시간 확인", "새 공을 누가 챙길지 확인"] as const;

export function buildMatchdayChecklist(weather: MatchdayWeather, matchType: MatchdayMatchType): string[] {
  const items = new Set<string>(MATCHDAY_BASE_ITEMS);
  for (const item of MATCHDAY_WEATHER_ITEMS[weather] ?? []) items.add(item);
  if (matchType === "doubles") for (const item of MATCHDAY_DOUBLES_ITEMS) items.add(item);
  return Array.from(items);
}

/** Checked items that are on the current list (ticks on hidden items do not count). */
export function countCheckedOnList(checklist: readonly string[], checked: readonly string[]): number {
  const visible = new Set(checklist);
  return new Set(checked.filter((item) => visible.has(item))).size;
}

export function matchdayCompletionPercent(checklist: readonly string[], checked: readonly string[]): number {
  if (checklist.length === 0) return 0;
  return Math.round((countCheckedOnList(checklist, checked) / checklist.length) * 100);
}

/** Radix Checkbox reports true | false | "indeterminate"; only true ticks an item. */
export function toggleMatchdayItem(checked: readonly string[], item: string, next: boolean | "indeterminate"): string[] {
  if (next === true) return checked.includes(item) ? [...checked] : [...checked, item];
  return checked.filter((value) => value !== item);
}
