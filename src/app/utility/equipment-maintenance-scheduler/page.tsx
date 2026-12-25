"use client";

import { useState, useCallback } from "react";
import Link from "next/link";

/* ──────────────────────────── types ──────────────────────────── */

type StringType = "폴리" | "나일론" | "하이브리드";
type RacketCount = 1 | 2 | 3 | 4;

interface Equipment {
  rackets: RacketCount;
  stringType: StringType;
  overgrip: boolean;
  shoes: boolean;
}

interface ScheduleItem {
  item: string;
  cycle: string;
  detail: string;
  formula: string;
  monthInterval: number;
  icon: string;
}

/* ──────────────────────────── schedule logic ──────────────────── */
// 아래 주기는 제조사·협회가 정한 기준이 아니라 TennisFriends 편집팀의 경험칙 공식입니다.
// 화면에 공식을 그대로 보여 주고, 실제 교체는 장비 상태를 보고 판단하도록 안내합니다.


function generateSchedule(equipment: Equipment, frequency: number): ScheduleItem[] {
  const items: ScheduleItem[] = [];

  // String replacement schedule
  const stringWeeks = equipment.stringType === "폴리"
    ? Math.max(2, Math.round(16 / frequency))
    : equipment.stringType === "나일론"
      ? Math.max(3, Math.round(24 / frequency))
      : Math.max(2, Math.round(20 / frequency)); // hybrid

  const stringLabel = equipment.stringType === "폴리"
    ? "폴리 스트링"
    : equipment.stringType === "나일론"
      ? "나일론 스트링"
      : "하이브리드 스트링";

  items.push({
    item: "스트링 교체",
    cycle: `약 ${stringWeeks}주마다 점검·교체 검토`,
    detail: `${stringLabel}, 주 ${frequency}회 플레이 기준. 라켓 ${equipment.rackets}개를 똑같이 번갈아 쓴다고 가정하면 라켓 한 자루당 약 ${stringWeeks * equipment.rackets}주 간격입니다. 장력이 빠진 느낌, 줄 밀림, 보풀·끊어짐이 먼저 보이면 그때가 교체 시점입니다.`,
    formula: equipment.stringType === "폴리"
      ? `16 ÷ 주 ${frequency}회, 최소 2주`
      : equipment.stringType === "나일론"
        ? `24 ÷ 주 ${frequency}회, 최소 3주`
        : `20 ÷ 주 ${frequency}회, 최소 2주`,
    monthInterval: Math.round((stringWeeks / 4.3) * 10) / 10,
    icon: "🎸",
  });

  // Overgrip replacement
  if (equipment.overgrip) {
    const gripSessions = Math.max(2, Math.round(8 / Math.sqrt(frequency)));
    items.push({
      item: "오버그립 교체",
      cycle: `${gripSessions}회 플레이마다`,
      detail: `주 ${frequency}회 기준 약 ${Math.max(1, Math.round(gripSessions / frequency))}주에 한 번. 땀을 많이 흘리는 날이 잦다면 표면이 미끄러워지는지 더 자주 확인하세요.`,
      formula: `8 ÷ √(주 ${frequency}회), 최소 2회`,
      monthInterval: Math.round((gripSessions / frequency / 4.3) * 10) / 10,
      icon: "🤚",
    });
  }

  // Shoe replacement
  if (equipment.shoes) {
    const shoeMonths = Math.max(3, Math.round(18 / frequency));
    items.push({
      item: "테니스화 교체",
      cycle: `약 ${shoeMonths}개월마다 상태 점검`,
      detail: `주 ${frequency}회 기준 점검 간격입니다. 교체 시점은 개월 수보다 밑창 패턴, 쿠셔닝, 옆면 지지 상태로 판단하세요. 미국정형외과학회(AAOS)는 신발 쿠셔닝이 신지 않아도 시간이 지나며 약해질 수 있다고 안내합니다.`,
      formula: `18 ÷ 주 ${frequency}회, 최소 3개월`,
      monthInterval: shoeMonths,
      icon: "👟",
    });
  }

  // Racket inspection
  const racketMonths = Math.max(3, Math.round(12 / Math.sqrt(frequency)));
  items.push({
    item: "라켓 점검",
    cycle: `약 ${racketMonths}개월마다 점검`,
    detail: `프레임 균열, 그로밋(줄 구멍 보호 플라스틱) 마모, 그립 상태를 눈으로 확인합니다. 라켓 ${equipment.rackets}개 모두 같은 날 함께 보면 놓치지 않습니다.`,
    formula: `12 ÷ √(주 ${frequency}회), 최소 3개월`,
    monthInterval: racketMonths,
    icon: "🎾",
  });

  return items;
}

/* ──────────────────────────── timeline ──────────────────────────── */

function generateTimeline(schedule: ScheduleItem[]): { month: number; events: string[] }[] {
  const timeline: { month: number; events: string[] }[] = [];

  for (let m = 1; m <= 12; m++) {
    const events: string[] = [];
    for (const item of schedule) {
      if (item.monthInterval > 0 && m % Math.max(1, Math.round(item.monthInterval)) === 0) {
        events.push(item.item);
      }
    }
    timeline.push({ month: m, events });
  }

  return timeline;
}

/* ──────────────────────────── option button ──────────────────── */

function OptionButton<T extends string | number>({
  label,
  value,
  selected,
  onSelect,
}: {
  label: string;
  value: T;
  selected: T | null;
  onSelect: (v: T) => void;
}) {
  const isActive = selected === value;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
        isActive
          ? "border-slate-500 bg-gradient-to-r from-slate-600 to-gray-700 text-white shadow-md"
          : "border-gray-200 bg-white text-gray-700 hover:border-slate-400 hover:bg-slate-50"
      }`}
    >
      {label}
    </button>
  );
}

function ToggleButton({
  label,
  active,
  onToggle,
}: {
  label: string;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
        active
          ? "border-slate-500 bg-gradient-to-r from-slate-600 to-gray-700 text-white shadow-md"
          : "border-gray-200 bg-white text-gray-700 hover:border-slate-400 hover:bg-slate-50"
      }`}
    >
      {active ? "✓ " : ""}{label}
    </button>
  );
}

/* ──────────────────────────── month names ──────────────────────── */

// 실제 달력 월이 아니라 오늘부터 센 개월 차입니다.
const MONTH_NAMES = Array.from({ length: 12 }, (_, i) => `${i + 1}개월 차`);

/* ──────────────────────────── main page ──────────────────────── */

export default function EquipmentMaintenanceSchedulerPage() {
  const [racketCount, setRacketCount] = useState<RacketCount | null>(null);
  const [stringType, setStringType] = useState<StringType | null>(null);
  const [overgrip, setOvergrip] = useState(true);
  const [shoes, setShoes] = useState(true);
  const [frequency, setFrequency] = useState<number | null>(null);
  const [schedule, setSchedule] = useState<ScheduleItem[] | null>(null);

  const allSelected = racketCount !== null && stringType !== null && frequency !== null;

  const handleGenerate = useCallback(() => {
    if (!allSelected) return;
    const equip: Equipment = {
      rackets: racketCount,
      stringType: stringType,
      overgrip,
      shoes,
    };
    setSchedule(generateSchedule(equip, frequency));
  }, [racketCount, stringType, overgrip, shoes, frequency, allSelected]);

  const handleReset = useCallback(() => {
    setSchedule(null);
  }, []);

  const timeline = schedule ? generateTimeline(schedule) : [];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      {/* ── Hero ── */}
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-100 via-white to-gray-100 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-600">
          Equipment Utility
        </p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">장비 관리 스케줄러</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          라켓 수, 스트링 종류, 주간 플레이 횟수를 고르면 스트링·오버그립·테니스화·라켓의 점검 간격을 간단한 공식으로
          계산해 12개월 달력에 표시합니다.
        </p>
        <p className="mt-3 max-w-3xl rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm leading-6 text-gray-600">
          이 주기는 제조사나 테니스 협회가 정한 기준이 아니라 TennisFriends 편집팀의 경험칙 공식이며, 각 카드에 공식을 함께 적어 두었습니다.
          실제 교체는 장비 상태가 기준입니다. 입력값과 결과는 저장되지 않으며, 페이지를 벗어나면 사라집니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/string-replacement-reminder"
            className="rounded-full bg-slate-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            스트링 교체 기준 보기
          </Link>
          <Link
            href="/utility/shoe-wear-tracker"
            className="rounded-full border border-slate-600 px-5 py-2.5 text-sm font-semibold text-slate-700"
          >
            신발 마모 체크 보기
          </Link>
        </div>
      </section>

      {/* ── Selection Form ── */}
      {!schedule && (
        <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">장비 설정</h2>
          <p className="mt-1 text-sm text-gray-500">보유 장비와 사용 빈도를 선택하세요.</p>

          {/* 라켓 수 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">🎾 라켓 수</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {([1, 2, 3, 4] as RacketCount[]).map((v) => (
                <OptionButton key={v} label={`${v}개`} value={v} selected={racketCount} onSelect={setRacketCount} />
              ))}
            </div>
          </div>

          {/* 스트링 종류 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">🎸 스트링 종류</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["폴리", "나일론", "하이브리드"] as StringType[]).map((v) => (
                <OptionButton key={v} label={v} value={v} selected={stringType} onSelect={setStringType} />
              ))}
            </div>
          </div>

          {/* 추가 장비 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">🧤 추가 장비</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              <ToggleButton label="오버그립" active={overgrip} onToggle={() => setOvergrip(!overgrip)} />
              <ToggleButton label="테니스화" active={shoes} onToggle={() => setShoes(!shoes)} />
            </div>
          </div>

          {/* 사용 빈도 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">📅 주간 사용 빈도</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((v) => (
                <OptionButton key={v} label={`주 ${v}회`} value={v} selected={frequency} onSelect={setFrequency} />
              ))}
            </div>
          </div>

          {/* Generate button */}
          <button
            type="button"
            disabled={!allSelected}
            onClick={handleGenerate}
            className={`mt-8 w-full rounded-2xl px-6 py-3.5 text-base font-bold transition-all ${
              allSelected
                ? "bg-gradient-to-r from-slate-700 to-gray-800 text-white shadow-lg hover:from-slate-800 hover:to-gray-900"
                : "cursor-not-allowed bg-gray-100 text-gray-400"
            }`}
          >
            스케줄 생성
          </button>
        </section>
      )}

      {/* ── Generated Schedule ── */}
      {schedule && (
        <>
          {/* Summary bar */}
          <section className="flex flex-wrap items-center gap-4 rounded-3xl border border-slate-200 bg-gradient-to-r from-slate-50 to-gray-100 p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-sm font-bold text-white">
                {schedule.length}
              </span>
              <span className="text-sm font-semibold text-gray-800">관리 항목</span>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
              라켓 {racketCount}개
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
              {stringType} 스트링
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-600 shadow-sm">
              주 {frequency}회
            </span>
          </section>

          {/* Schedule cards */}
          <section className="grid gap-4 sm:grid-cols-2">
            {schedule.map((item, idx) => (
              <article
                key={item.item}
                className="relative rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="absolute -left-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-slate-600 to-gray-700 text-sm font-bold text-white shadow">
                  {idx + 1}
                </span>
                <div className="ml-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{item.icon}</span>
                    <h3 className="text-lg font-bold text-gray-900">{item.item}</h3>
                  </div>
                  <p className="mt-2 text-xl font-bold text-slate-700">{item.cycle}</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{item.detail}</p>
                  <p className="mt-2 text-xs leading-5 text-gray-500">계산 공식(편집 기준): {item.formula}</p>
                </div>
              </article>
            ))}
          </section>

          {/* 12-month timeline */}
          <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">12개월 관리 타임라인</h2>
            <p className="mt-1 text-sm text-gray-500">
              오늘부터 1~12개월 차로 나눠, 각 주기를 개월 단위로 반올림해 표시한 대략적인 점검 달력입니다. 1개월보다 짧은 주기는 매달 표시됩니다.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {timeline.map((t) => (
                <div
                  key={t.month}
                  className={`rounded-2xl border p-3 text-center transition-all ${
                    t.events.length > 0
                      ? "border-slate-300 bg-gradient-to-b from-slate-50 to-gray-100 shadow-sm"
                      : "border-gray-100 bg-gray-50"
                  }`}
                >
                  <p className={`text-sm font-bold ${t.events.length > 0 ? "text-slate-800" : "text-gray-400"}`}>
                    {MONTH_NAMES[t.month - 1]}
                  </p>
                  {t.events.length > 0 ? (
                    <div className="mt-2 space-y-1">
                      {t.events.map((e) => (
                        <p key={e} className="rounded-lg bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 shadow-sm">
                          {e}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-[10px] text-gray-300">-</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Maintenance tips */}
          <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">빠른 점검 체크리스트</h2>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              테니스화 같은 코트화는 모든 방향의 안정성을 위해 만들어지고, 쿠셔닝은 시간이 지나면 약해질 수 있습니다(
              <a href="https://www.orthoinfo.org/bodypart/foot-ankle/athletic-shoes" target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-700 underline">AAOS OrthoInfo, 운동화 안내</a>
              ). 그래서 신발은 개월 수보다 상태 확인이 우선입니다.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "스트링이 자주 밀리거나 끊어질 듯 보풀이 일면 교체 검토",
                "오버그립이 미끄럽거나 표면이 갈라지면 교체",
                "신발 밑창 패턴이 닳아 급정지가 불안하면 교체 검토",
                "라켓 프레임에 금이 보이거나 이상한 소리가 나면 사용을 멈추고 매장에 점검 문의",
                "젖은 장비는 말린 뒤 보관",
                "날짜를 적어 두면 다음 점검 시점을 잡기 쉬움",
              ].map((tip) => (
                <div key={tip} className="flex items-start gap-2 rounded-2xl bg-white p-3 text-sm text-gray-700 shadow-sm">
                  <span className="mt-0.5 text-slate-500">&#10003;</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Reset button */}
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-2xl border border-slate-500 px-6 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
            >
              다시 설정하기
            </button>
            <button
              type="button"
              onClick={handleGenerate}
              className="rounded-2xl bg-gradient-to-r from-slate-700 to-gray-800 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:from-slate-800 hover:to-gray-900"
            >
              같은 설정으로 재생성
            </button>
          </div>
        </>
      )}
    </div>
  );
}
