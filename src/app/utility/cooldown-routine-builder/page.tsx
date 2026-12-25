"use client";

import { useState, useCallback } from "react";
import Link from "next/link";

const AHA_URL = "https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down";
const NHS_STRETCH_URL = "https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/";
const MAYO_STRETCH_URL = "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931";
const NHS_BREATHING_URL = "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/";
const NHS_SPRAINS_URL = "https://www.nhs.uk/conditions/sprains-and-strains/";

const SOURCE_ROWS = [
  { item: "걷기로 마무리", detail: "걷는 속도를 5~10분 동안 줄여 심박수가 천천히 내려가게 하기", source: "AHA", url: AHA_URL },
  { item: "스트레칭 방법", detail: "몸이 아직 따뜻할 때, 한 동작 10~30초, 강하지만 아프지 않게, 반동 없이", source: "AHA", url: AHA_URL },
  { item: "운동 후 스트레칭 예", detail: "엉덩이, 허벅지 뒤·안쪽·앞쪽, 종아리 스트레칭을 약 5분, 각 15~20초", source: "NHS", url: NHS_STRETCH_URL },
  { item: "통증 기준", detail: "아프면 너무 많이 늘린 것, 부드럽게 반동 없이", source: "Mayo Clinic", url: MAYO_STRETCH_URL },
  { item: "호흡", detail: "코로 들이쉬고 입으로 내쉬기, 원하면 1~5까지 세기, 5분 이상 반복", source: "NHS", url: NHS_BREATHING_URL },
] as const;

/* ──────────────────────────── types ──────────────────────────── */

type Intensity = "가벼운 연습" | "보통 경기" | "강도 높은 경기" | "대회";
type BodyPart = "전신" | "어깨·팔" | "허리·코어" | "다리";
type TimeOption = 5 | 10 | 15;

interface Exercise {
  name: string;
  duration: number; // seconds
  description: string;
  focusArea: string;
  tags: BodyPart[];
  /** higher = more likely at higher intensity */
  intensityWeight: number;
}

interface RoutineStep {
  order: number;
  name: string;
  duration: string;
  description: string;
  focusArea: string;
}

/* ──────────────────────────── exercise pool ──────────────────── */

const EXERCISES: Exercise[] = [
  {
    name: "가벼운 걷기",
    duration: 120,
    description:
      "코트를 걸으며 걷는 속도를 조금씩 줄입니다. AHA는 심박수가 천천히 내려가도록 걷는 속도를 줄이는 쿨다운을 안내합니다.",
    focusArea: "심폐·전신",
    tags: ["전신", "다리"],
    intensityWeight: 3,
  },
  {
    name: "대퇴사두근 스트레칭",
    duration: 60,
    description:
      "한 발로 서서 반대쪽 발목을 잡고 허벅지 앞쪽을 늘립니다. 균형이 불안하면 펜스나 벽을 잡으세요. 각 다리 30초 안쪽으로, 반동 없이 아프지 않을 만큼만 유지합니다.",
    focusArea: "허벅지 앞쪽",
    tags: ["다리", "전신"],
    intensityWeight: 2,
  },
  {
    name: "햄스트링 스트레칭",
    duration: 60,
    description:
      "한 발을 앞으로 내밀고 상체를 숙여 허벅지 뒤쪽을 늘립니다. 각 다리 30초 안쪽으로, 반동 없이 아프지 않을 만큼만 유지합니다.",
    focusArea: "허벅지 뒤쪽",
    tags: ["다리", "전신"],
    intensityWeight: 2,
  },
  {
    name: "종아리 스트레칭",
    duration: 60,
    description:
      "벽이나 펜스에 손을 대고 한 발을 뒤로 뻗어 종아리를 늘립니다. 각 다리 30초 안쪽으로, 반동 없이 유지합니다.",
    focusArea: "종아리",
    tags: ["다리", "전신"],
    intensityWeight: 2,
  },
  {
    name: "어깨 스트레칭",
    duration: 60,
    description:
      "한 팔을 가슴 앞으로 뻗고 반대 팔로 가볍게 당겨 어깨 뒤쪽을 늘립니다. 각 팔 30초 안쪽으로 유지합니다.",
    focusArea: "어깨",
    tags: ["어깨·팔", "전신"],
    intensityWeight: 2,
  },
  {
    name: "삼두근 스트레칭",
    duration: 60,
    description:
      "한 팔을 머리 위로 올려 등 뒤로 접고, 반대 손으로 팔꿈치를 부드럽게 당깁니다. 각 팔 30초 안쪽으로 유지합니다.",
    focusArea: "삼두근",
    tags: ["어깨·팔", "전신"],
    intensityWeight: 1,
  },
  {
    name: "고관절 스트레칭",
    duration: 60,
    description:
      "런지 자세에서 골반을 천천히 앞으로 밀어 고관절 앞쪽을 늘립니다. 무릎이 바닥에 닿아 아프면 수건을 깔거나 이 동작을 건너뜁니다.",
    focusArea: "고관절",
    tags: ["다리", "허리·코어", "전신"],
    intensityWeight: 2,
  },
  {
    name: "허리 비틀기",
    duration: 60,
    description:
      "바닥이나 벤치에 앉아 한쪽 다리를 꼬고 반대 방향으로 상체를 천천히 돌립니다. 끝에서 억지로 더 돌리지 않습니다.",
    focusArea: "허리·척추",
    tags: ["허리·코어", "전신"],
    intensityWeight: 2,
  },
  {
    name: "목 스트레칭",
    duration: 30,
    description:
      "고개를 왼쪽, 오른쪽으로 천천히 기울여 목 옆쪽을 늘립니다. 각 방향 10~15초, 아프면 범위를 줄입니다.",
    focusArea: "목·승모근",
    tags: ["어깨·팔", "전신"],
    intensityWeight: 1,
  },
  {
    name: "전완근 스트레칭",
    duration: 60,
    description:
      "팔을 앞으로 뻗고 반대 손으로 손등을 가볍게 당겨 아래팔을 늘립니다. 팔꿈치나 손목이 아프면 하지 않습니다.",
    focusArea: "전완·손목",
    tags: ["어깨·팔", "전신"],
    intensityWeight: 2,
  },
  {
    name: "천천히 호흡하기",
    duration: 120,
    description:
      "편하게 앉아 코로 들이쉬고 입으로 내쉽니다. 도움이 되면 들이쉴 때와 내쉴 때 1부터 5까지 천천히 셉니다. NHS 호흡 안내를 옮긴 방법이며, NHS는 이 호흡을 5분 이상 반복하라고 안내합니다. 여기서는 정리 단계로 짧게 넣었습니다.",
    focusArea: "정신·호흡",
    tags: ["전신"],
    intensityWeight: 3,
  },
  {
    name: "폼롤러 종아리/대퇴",
    duration: 120,
    description:
      "폼롤러가 있으면 종아리와 허벅지를 올려 천천히 굴립니다. 공식 권고를 확인하지 못한 편집 제안 동작이므로, 아픈 압력은 피하고 없으면 걷기나 스트레칭으로 대신합니다.",
    focusArea: "종아리·허벅지 근막",
    tags: ["다리", "전신"],
    intensityWeight: 3,
  },
];

/* ──────────────────────────── routine generator ──────────────── */


function formatDuration(seconds: number): string {
  if (seconds >= 60) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${mins}분 ${secs}초` : `${mins}분`;
  }
  return `${seconds}초`;
}

function generateRoutine(
  intensity: Intensity,
  bodyPart: BodyPart,
  time: TimeOption,
): RoutineStep[] {
  const budgetSeconds = time * 60;

  // Score exercises
  const scored = EXERCISES.map((ex) => {
    let score = 0;

    // Body part relevance
    if (ex.tags.includes(bodyPart)) score += 5;
    if (bodyPart === "전신") score += 2;

    // Intensity preferences
    const intensityMap: Record<Intensity, number> = {
      "가벼운 연습": 1,
      "보통 경기": 2,
      "강도 높은 경기": 3,
      "대회": 4,
    };
    const level = intensityMap[intensity];

    // Higher intensity = prefer walking, breathing, foam roller more
    if (level >= 3 && ex.intensityWeight >= 3) score += 3;
    if (level >= 3) score += 1; // everything matters more at high intensity

    // Walking always first priority
    if (ex.name === "가벼운 걷기") score += 10;
    // Breathing is placed last below if it still fits the time budget
    if (ex.name === "천천히 호흡하기") score += 0;

    return { exercise: ex, score };
  });

  // Sort by score descending, shuffle within same score
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return Math.random() - 0.5;
  });

  // Walking first; breathing is appended last and is kept only if time remains
  const walking = scored.find((s) => s.exercise.name === "가벼운 걷기");
  const breathing = scored.find((s) => s.exercise.name === "천천히 호흡하기");
  const rest = scored.filter(
    (s) =>
      s.exercise.name !== "가벼운 걷기" &&
      s.exercise.name !== "천천히 호흡하기",
  );

  const ordered = [
    ...(walking ? [walking] : []),
    ...rest,
    ...(breathing ? [breathing] : []),
  ];

  // Greedily pick exercises fitting the time budget
  let remaining = budgetSeconds;
  const selected: RoutineStep[] = [];
  let order = 1;

  for (const item of ordered) {
    if (remaining <= 0) break;
    const ex = item.exercise;

    // Scale duration based on intensity and available time
    let dur = ex.duration;

    // For light sessions, shorten walking and breathing
    const intensityMap: Record<Intensity, number> = {
      "가벼운 연습": 1,
      "보통 경기": 2,
      "강도 높은 경기": 3,
      "대회": 4,
    };
    const level = intensityMap[intensity];

    if (level <= 1 && dur >= 120) {
      dur = 60; // halve long exercises for light sessions
    }

    // Don't exceed remaining time
    dur = Math.min(dur, remaining);

    // Skip if too short to be useful (< 15 seconds)
    if (dur < 15) {
      if (remaining > 0 && selected.length > 0) {
        // donate to last exercise
        const last = selected[selected.length - 1];
        const lastSec = parseDurationToSeconds(last.duration);
        last.duration = formatDuration(lastSec + remaining);
        remaining = 0;
      }
      continue;
    }

    selected.push({
      order,
      name: ex.name,
      duration: formatDuration(dur),
      description: ex.description,
      focusArea: ex.focusArea,
    });

    remaining -= dur;
    order++;
  }

  // Distribute leftover time to last exercise
  if (remaining > 0 && selected.length > 0) {
    const last = selected[selected.length - 1];
    const lastSec = parseDurationToSeconds(last.duration);
    last.duration = formatDuration(lastSec + remaining);
  }

  return selected;
}

function parseDurationToSeconds(formatted: string): number {
  let total = 0;
  const minMatch = formatted.match(/(\d+)분/);
  const secMatch = formatted.match(/(\d+)초/);
  if (minMatch) total += parseInt(minMatch[1]) * 60;
  if (secMatch) total += parseInt(secMatch[1]);
  return total;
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
          ? "border-teal-500 bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-md"
          : "border-gray-200 bg-white text-gray-700 hover:border-teal-300 hover:bg-teal-50"
      }`}
    >
      {label}
    </button>
  );
}

/* ──────────────────────────── main page ──────────────────────── */

export default function CooldownRoutineBuilderPage() {
  const [intensity, setIntensity] = useState<Intensity | null>(null);
  const [bodyPart, setBodyPart] = useState<BodyPart | null>(null);
  const [time, setTime] = useState<TimeOption | null>(null);
  const [routine, setRoutine] = useState<RoutineStep[] | null>(null);

  const allSelected =
    intensity !== null && bodyPart !== null && time !== null;

  const handleGenerate = useCallback(() => {
    if (!allSelected) return;
    setRoutine(generateRoutine(intensity, bodyPart, time));
  }, [intensity, bodyPart, time, allSelected]);

  const handleReset = useCallback(() => {
    setIntensity(null);
    setBodyPart(null);
    setTime(null);
    setRoutine(null);
  }, []);

  const totalSteps = routine?.length ?? 0;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      {/* ── Hero ── */}
      <section className="rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 via-white to-emerald-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
          Recovery Utility
        </p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">
          쿨다운 루틴 빌더
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          운동 강도, 주로 사용한 부위, 가용 시간(5·10·15분)을 고르면 미리
          정해 둔 12가지 동작 가운데 몇 개를 골라 시간 안에 배분해 보여 줍니다.
          걷기가 늘 첫 순서이고, 같은 설정이라도 일부 순서는 무작위로 바뀝니다.
          개인 맞춤 처방이 아니라 TennisFriends 편집 규칙으로 만든 예시이며,
          의학적 진단이나 치료를 대신하지 않습니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/warmup-routine-builder"
            className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            워밍업 루틴 보기
          </Link>
          <Link
            href="/utility/recovery-routine-generator"
            className="rounded-full border border-teal-600 px-5 py-2.5 text-sm font-semibold text-teal-700"
          >
            회복 루틴 체크리스트
          </Link>
        </div>
      </section>

      {/* ── Selection Form ── */}
      {!routine && (
        <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">루틴 설정</h2>
          <p className="mt-1 text-sm text-gray-500">
            3가지를 선택한 뒤 루틴을 생성하세요.
          </p>

          {/* 운동 강도 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">
              운동 강도
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(
                [
                  "가벼운 연습",
                  "보통 경기",
                  "강도 높은 경기",
                  "대회",
                ] as Intensity[]
              ).map((v) => (
                <OptionButton
                  key={v}
                  label={v}
                  value={v}
                  selected={intensity}
                  onSelect={setIntensity}
                />
              ))}
            </div>
          </div>

          {/* 주로 사용한 부위 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">
              주로 사용한 부위
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(
                ["전신", "어깨·팔", "허리·코어", "다리"] as BodyPart[]
              ).map((v) => (
                <OptionButton
                  key={v}
                  label={v}
                  value={v}
                  selected={bodyPart}
                  onSelect={setBodyPart}
                />
              ))}
            </div>
          </div>

          {/* 시간 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">
              가용 시간
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {([5, 10, 15] as TimeOption[]).map((v) => (
                <OptionButton
                  key={v}
                  label={`${v}분`}
                  value={v}
                  selected={time}
                  onSelect={setTime}
                />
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
                ? "bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg hover:from-teal-600 hover:to-emerald-600"
                : "cursor-not-allowed bg-gray-100 text-gray-400"
            }`}
          >
            쿨다운 루틴 생성
          </button>
        </section>
      )}

      {/* ── Generated Routine ── */}
      {routine && (
        <>
          {/* Summary bar */}
          <section className="flex flex-wrap items-center gap-4 rounded-3xl border border-teal-200 bg-gradient-to-r from-teal-50 to-emerald-50 p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-sm font-bold text-white">
                {time}
              </span>
              <span className="text-sm font-semibold text-gray-800">
                분 쿨다운
              </span>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal-700 shadow-sm">
              {intensity}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
              부위: {bodyPart}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
              {totalSteps}개 동작
            </span>
          </section>

          {/* Step cards */}
          <section className="grid gap-4 sm:grid-cols-2">
            {routine.map((step) => (
              <article
                key={step.order}
                className="relative rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                {/* numbered badge */}
                <span className="absolute -left-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 text-sm font-bold text-white shadow">
                  {step.order}
                </span>

                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    {step.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="text-sm font-semibold text-teal-600">
                      {step.duration}
                    </span>
                    <span className="text-xs text-gray-400">|</span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                      {step.focusArea}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </section>

          {/* Action buttons */}
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-2xl border border-teal-400 px-6 py-3 text-sm font-bold text-teal-600 transition-colors hover:bg-teal-50"
            >
              처음부터 다시
            </button>
            <button
              type="button"
              onClick={handleGenerate}
              className="rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:from-teal-600 hover:to-emerald-600"
            >
              같은 설정으로 재생성
            </button>
          </div>
        </>
      )}

      {/* ── How it works ── */}
      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">이 도구가 루틴을 고르는 방식</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
          <li>고른 부위와 관련된 동작에 점수를 더 주고, 점수 순서대로 가용 시간이 찰 때까지 담습니다.</li>
          <li>걷기는 늘 첫 동작입니다. 호흡 동작은 마지막에 붙지만, 앞 동작들로 시간이 다 차면 빠질 수 있습니다.</li>
          <li>가벼운 연습을 고르면 2분짜리 동작(걷기, 호흡, 폼롤러)을 1분으로 줄입니다. 강도 높은 경기와 대회는 같은 규칙으로 계산되며, 폼롤러 동작이 앞쪽에 오기 쉽습니다.</li>
          <li>입력값과 결과는 저장하지 않습니다. 새로고침하면 사라집니다.</li>
        </ul>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          이 도구의 걷기 단계는 1~2분입니다. AHA는 걷는 속도를 줄이는 쿨다운을 5~10분 안내하므로, 아직 숨이 차면 스트레칭 전에 걷기를 더 이어가세요.
        </p>
      </section>

      {/* ── Sources ── */}
      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">동작 시간과 방법의 근거</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          아래 공식 자료의 일반 안내를 옮겼습니다. 강도·부위별로 동작을 고르는 규칙과 폼롤러 동작은 TennisFriends 편집 기준입니다. 2026년 12월 확인.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-700">
            <caption className="mb-2 text-left text-sm text-gray-500">쿨다운 항목별 공식 안내 요약</caption>
            <thead>
              <tr className="border-b border-gray-200">
                <th scope="col" className="py-2 pr-4 font-semibold">항목</th>
                <th scope="col" className="py-2 pr-4 font-semibold">공식 안내 내용</th>
                <th scope="col" className="py-2 font-semibold">출처</th>
              </tr>
            </thead>
            <tbody>
              {SOURCE_ROWS.map((row) => (
                <tr key={row.item} className="border-b border-gray-100 align-top">
                  <td className="py-2 pr-4 font-medium">{row.item}</td>
                  <td className="py-2 pr-4">{row.detail}</td>
                  <td className="py-2">
                    <a href={row.url} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
                      {row.source}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Safety ── */}
      <section className="rounded-3xl border border-red-200 bg-red-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-red-900">쿨다운보다 진료가 먼저인 경우</h2>
        <p className="mt-2 text-sm leading-6 text-red-900">
          경기 중이나 스트레칭 중에 아프면 그날은 플레이와 해당 동작을 멈춥니다. 쿨다운은 통증을 치료하는 방법이 아닙니다.
          아래는 NHS의 삐거나 접질림 안내를 옮긴 것입니다. 한국에서는 119나 가까운 응급실, 병원을 이용하세요.{" "}
          <a href={NHS_SPRAINS_URL} target="_blank" rel="noopener noreferrer" className="underline">
            NHS 원문 보기
          </a>
        </p>
        <h3 className="mt-4 text-base font-semibold text-red-900">바로 응급 진료(119 또는 응급실) — 하나라도 해당하면</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-red-900">
          <li>다칠 때 뚝 하는 소리를 들었다</li>
          <li>다친 부위의 모양이 변했거나 이상한 각도로 꺾여 있다</li>
          <li>다친 부위에 감각이 없거나, 따끔거리거나, 저리다</li>
          <li>다친 부위 주변 피부색이 파랗거나 회색으로 변하는 등 달라졌거나, 만지면 차갑다</li>
        </ul>
        <p className="mt-2 text-sm leading-6 text-red-900">
          NHS는 뼈가 부러졌을 수 있어 엑스레이가 필요하다고 설명합니다. 직접 운전하지 말고 다른 사람에게 데려다 달라고 하거나 구급차를 부르고, 복용 중인 약을 챙기세요.
        </p>
        <h3 className="mt-4 text-base font-semibold text-red-900">빨리 진료를 받아야 하는 경우 — 하나라도 해당하면</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-red-900">
          <li>매우 아프거나 통증이 점점 심해진다</li>
          <li>붓기나 멍이 많거나 점점 심해진다</li>
          <li>체중을 전혀 실을 수 없거나 몇 걸음 이상 걷지 못한다</li>
          <li>매우 뻣뻣하거나 움직이기 어렵다</li>
          <li>스스로 관리했는데도 나아지지 않는다</li>
          <li>체온이 매우 높거나, 덥거나 춥거나 떨린다 (NHS는 감염일 수 있다고 설명합니다)</li>
        </ul>
        <p className="mt-3 text-sm leading-6 text-red-900">
          NHS 스트레칭 안내는 부상이나 지병이 있거나 임신 중이면 일부 스트레칭을 바꿔야 할 수 있다며, 어떤 스트레칭이 맞는지 물리치료사나 의료인과 상의하라고 안내합니다.
        </p>
      </section>
    </div>
  );
}
