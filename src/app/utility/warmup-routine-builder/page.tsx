"use client";

import { useState, useCallback } from "react";
import Link from "next/link";

const AHA_URL = "https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down";
const MAYO_STRETCH_URL = "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931";
const AAOS_SAFE_URL = "https://www.orthoinfo.org/staying-healthy/fitness--exercise/safe-exercise";
const NHS_SPRAINS_URL = "https://www.nhs.uk/conditions/sprains-and-strains/";

const SOURCE_ROWS = [
  { item: "워밍업 시간", detail: "5~10분, 운동이 강할수록 워밍업을 더 길게", source: "AHA", url: AHA_URL },
  { item: "워밍업 방법", detail: "할 운동을 느린 속도로(천천히 뛰기, 걷기) 하며 온몸을 쓰기", source: "AHA", url: AHA_URL },
  { item: "스트레칭 순서", detail: "스트레칭을 워밍업으로 여기지 말고, 먼저 5~10분 가볍게 걷거나 뛰어 몸을 데운 뒤 늘리기", source: "Mayo Clinic", url: MAYO_STRETCH_URL },
  { item: "종목 동작 연습", detail: "하려는 종목과 비슷한 동작을 낮은 강도로 하는 동적 워밍업", source: "Mayo Clinic", url: MAYO_STRETCH_URL },
  { item: "통증과 반동", detail: "아플 때까지 늘리지 않고, 다 늘어난 근육에 반동을 주지 않기. 피로, 심한 근육통, 통증은 운동하지 않을 이유", source: "AAOS", url: AAOS_SAFE_URL },
] as const;

/* ──────────────────────────── types ──────────────────────────── */

type TimeOption = 5 | 10 | 15 | 20;
type MatchType = "단식" | "복식" | "연습";
type Condition = "좋음" | "보통" | "뻣뻣함";
type Focus = "전신" | "상체" | "하체" | "어깨";

interface Exercise {
  name: string;
  minDuration: number;
  maxDuration: number;
  description: string;
  tags: Focus[];
}

interface RoutineStep {
  order: number;
  name: string;
  duration: number;
  sets: number;
  description: string;
}

/* ──────────────────────────── exercise pool ──────────────────── */

const EXERCISES: Exercise[] = [
  {
    name: "조깅/제자리 뛰기",
    minDuration: 1,
    maxDuration: 3,
    description: "느린 속도로 뛰며 몸을 데웁니다. 숨이 조금 차는 정도에서 시작해 천천히 속도를 올립니다.",
    tags: ["전신", "하체"],
  },
  {
    name: "팔 돌리기/어깨 풀기",
    minDuration: 1,
    maxDuration: 2,
    description: "양팔로 작은 원부터 시작해 점점 크게 돌립니다. 어깨가 아프면 범위를 줄입니다.",
    tags: ["상체", "어깨", "전신"],
  },
  {
    name: "런지 워킹",
    minDuration: 2,
    maxDuration: 2,
    description: "한 발씩 앞으로 내딛으며 걷습니다. 처음에는 얕게, 몸이 데워지면 조금 더 깊게 내딛습니다.",
    tags: ["하체", "전신"],
  },
  {
    name: "힙 오프너",
    minDuration: 1,
    maxDuration: 2,
    description: "한쪽 무릎을 들어 옆으로 원을 그리듯 천천히 돌립니다. 균형이 불안하면 펜스를 잡습니다.",
    tags: ["하체", "전신"],
  },
  {
    name: "사이드 셔플",
    minDuration: 2,
    maxDuration: 2,
    description: "사이드라인을 따라 좌우로 이동합니다. 느린 속도로 시작해 점점 빠르게 합니다.",
    tags: ["하체", "전신"],
  },
  {
    name: "스플릿 스텝 연습",
    minDuration: 2,
    maxDuration: 2,
    description: "제자리에서 가볍게 뛰어 양발로 착지하는 스플릿 스텝을 반복합니다. 낮게, 부드럽게 착지합니다.",
    tags: ["하체", "전신"],
  },
  {
    name: "가벼운 랠리",
    minDuration: 3,
    maxDuration: 5,
    description: "서비스 라인 안에서 짧은 공으로 시작해 점점 뒤로 물러나며 랠리합니다.",
    tags: ["전신", "상체"],
  },
  {
    name: "서브 연습",
    minDuration: 2,
    maxDuration: 3,
    description: "처음 몇 개는 힘을 크게 줄여 서브 동작을 연습하고, 몸이 데워지면 조금씩 세게 칩니다.",
    tags: ["상체", "어깨", "전신"],
  },
  {
    name: "고관절 스트레칭",
    minDuration: 2,
    maxDuration: 2,
    description: "런지 자세에서 몸을 앞뒤로 천천히 움직이며 고관절 앞쪽을 늘립니다. 반동 없이, 아프지 않게 합니다.",
    tags: ["하체", "전신"],
  },
  {
    name: "햄스트링 동적 스트레칭",
    minDuration: 2,
    maxDuration: 2,
    description: "걸으면서 한 다리씩 앞으로 들어 올립니다. 낮게 시작해 점점 높이고, 차듯이 휘두르지 않습니다.",
    tags: ["하체", "전신"],
  },
];

/* ──────────────────────────── routine generator ──────────────── */


function generateRoutine(
  time: TimeOption,
  matchType: MatchType,
  condition: Condition,
  focus: Focus,
): RoutineStep[] {
  // Score and filter exercises by relevance
  const pool = EXERCISES.map((ex) => {
    let score = 0;
    if (ex.tags.includes(focus)) score += 3;
    if (focus === "전신") score += 1; // slight boost for full-body focus

    // Match type preferences
    if (matchType === "단식" && (ex.name.includes("셔플") || ex.name.includes("스플릿"))) score += 2;
    if (matchType === "복식" && (ex.name.includes("랠리") || ex.name.includes("서브"))) score += 2;
    if (matchType === "연습" && (ex.name.includes("랠리") || ex.name.includes("스트레칭"))) score += 2;

    // Condition adjustments
    if (condition === "뻣뻣함" && (ex.name.includes("스트레칭") || ex.name.includes("오프너") || ex.name.includes("풀기"))) score += 3;
    if (condition === "좋음" && (ex.name.includes("셔플") || ex.name.includes("랠리") || ex.name.includes("서브"))) score += 2;

    return { exercise: ex, score };
  });

  // Sort by score descending, then add shuffle within same score
  pool.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return Math.random() - 0.5;
  });

  // Always start with a warm-up cardio exercise
  const jogging = pool.find((p) => p.exercise.name === "조깅/제자리 뛰기");
  const rest = pool.filter((p) => p.exercise.name !== "조깅/제자리 뛰기");

  const ordered = jogging ? [jogging, ...rest] : rest;

  // Greedily pick exercises that fit the time budget
  let remaining: number = time;
  const selected: RoutineStep[] = [];
  let order = 1;

  for (const item of ordered) {
    if (remaining <= 0) break;
    const ex = item.exercise;

    // Determine duration based on remaining time and condition
    let duration: number;
    if (condition === "뻣뻣함") {
      duration = Math.min(ex.maxDuration, remaining);
    } else if (condition === "좋음") {
      duration = Math.min(ex.minDuration, remaining);
    } else {
      duration = Math.min(Math.ceil((ex.minDuration + ex.maxDuration) / 2), remaining);
    }

    if (duration < ex.minDuration) {
      // Skip if we can't fit even the minimum
      if (remaining >= 1 && selected.length > 0) {
        // Give remaining time to last exercise
        selected[selected.length - 1].duration += remaining;
        remaining = 0;
      }
      continue;
    }

    const sets = duration >= 3 ? 2 : 1;

    selected.push({
      order,
      name: ex.name,
      duration,
      sets,
      description: ex.description,
    });

    remaining -= duration;
    order++;
  }

  // If there's leftover time, distribute to the last exercise
  if (remaining > 0 && selected.length > 0) {
    selected[selected.length - 1].duration += remaining;
  }

  return selected;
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
          ? "border-orange-500 bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md"
          : "border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:bg-orange-50"
      }`}
    >
      {label}
    </button>
  );
}

/* ──────────────────────────── main page ──────────────────────── */

export default function WarmupRoutineBuilderPage() {
  const [time, setTime] = useState<TimeOption | null>(null);
  const [matchType, setMatchType] = useState<MatchType | null>(null);
  const [condition, setCondition] = useState<Condition | null>(null);
  const [focus, setFocus] = useState<Focus | null>(null);
  const [routine, setRoutine] = useState<RoutineStep[] | null>(null);

  const allSelected = time !== null && matchType !== null && condition !== null && focus !== null;

  const handleGenerate = useCallback(() => {
    if (!allSelected) return;
    setRoutine(generateRoutine(time, matchType, condition, focus));
  }, [time, matchType, condition, focus, allSelected]);

  const handleReset = useCallback(() => {
    setRoutine(null);
  }, []);

  const totalTime = routine?.reduce((sum, s) => sum + s.duration, 0) ?? 0;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      {/* ── Hero ── */}
      <section className="rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50 via-white to-orange-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-700">
          Training Utility
        </p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">워밍업 루틴 빌더</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          가용 시간(5·10·15·20분), 경기 유형, 컨디션, 집중 부위를 고르면 미리 정해 둔 10가지 동작
          가운데 몇 개를 골라 시간을 배분해 보여 줍니다. 가벼운 조깅이 늘 첫 순서이고, 같은 설정이라도
          일부 순서는 무작위로 바뀝니다. 개인 맞춤 처방이 아니라 TennisFriends 편집 규칙으로 만든 예시이며,
          의학적 진단이나 치료를 대신하지 않습니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/cooldown-routine-builder"
            className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            쿨다운 루틴 보기
          </Link>
          <Link
            href="/utility/recovery-routine-generator"
            className="rounded-full border border-rose-600 px-5 py-2.5 text-sm font-semibold text-rose-700"
          >
            회복 루틴 체크리스트
          </Link>
        </div>
      </section>

      {/* ── Selection Form ── */}
      {!routine && (
        <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">루틴 설정</h2>
          <p className="mt-1 text-sm text-gray-500">4가지를 선택한 뒤 루틴을 생성하세요.</p>

          {/* 가용 시간 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">가용 시간</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {([5, 10, 15, 20] as TimeOption[]).map((v) => (
                <OptionButton key={v} label={`${v}분`} value={v} selected={time} onSelect={setTime} />
              ))}
            </div>
          </div>

          {/* 경기 유형 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">경기 유형</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["단식", "복식", "연습"] as MatchType[]).map((v) => (
                <OptionButton key={v} label={v} value={v} selected={matchType} onSelect={setMatchType} />
              ))}
            </div>
          </div>

          {/* 컨디션 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">컨디션</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["좋음", "보통", "뻣뻣함"] as Condition[]).map((v) => (
                <OptionButton key={v} label={v} value={v} selected={condition} onSelect={setCondition} />
              ))}
            </div>
          </div>

          {/* 집중 부위 */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-800">집중 부위</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["전신", "상체", "하체", "어깨"] as Focus[]).map((v) => (
                <OptionButton key={v} label={v} value={v} selected={focus} onSelect={setFocus} />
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
                ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg hover:from-orange-600 hover:to-rose-600"
                : "cursor-not-allowed bg-gray-100 text-gray-400"
            }`}
          >
            루틴 생성
          </button>
        </section>
      )}

      {/* ── Generated Routine ── */}
      {routine && (
        <>
          {/* Summary bar */}
          <section className="flex flex-wrap items-center gap-4 rounded-3xl border border-orange-200 bg-gradient-to-r from-orange-50 to-rose-50 p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                {totalTime}
              </span>
              <span className="text-sm font-semibold text-gray-800">분 루틴</span>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-orange-700 shadow-sm">
              {matchType}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-rose-700 shadow-sm">
              컨디션: {condition}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
              집중: {focus}
            </span>
          </section>

          {/* Steps */}
          <section className="grid gap-4 sm:grid-cols-2">
            {routine.map((step) => (
              <article
                key={step.order}
                className="relative rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                {/* numbered badge */}
                <span className="absolute -left-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-rose-500 text-sm font-bold text-white shadow">
                  {step.order}
                </span>

                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900">{step.name}</h3>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="text-sm font-semibold text-orange-600">{step.duration}분</span>
                    <span className="text-xs text-gray-400">|</span>
                    <span className="text-sm text-gray-500">{step.sets}세트</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{step.description}</p>
                </div>
              </article>
            ))}
          </section>

          {/* Reset button */}
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-2xl border border-orange-400 px-6 py-3 text-sm font-bold text-orange-600 transition-colors hover:bg-orange-50"
            >
              다시 만들기
            </button>
            <button
              type="button"
              onClick={handleGenerate}
              className="rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:from-orange-600 hover:to-rose-600"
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
          <li>집중 부위와 관련된 동작, 경기 유형(단식은 셔플·스플릿 스텝, 복식은 랠리·서브, 연습은 랠리·스트레칭)에 점수를 더해 순서를 정합니다.</li>
          <li>컨디션이 뻣뻣함이면 스트레칭·풀기 동작에 점수를 더 주고 동작마다 시간을 가장 길게, 좋음이면 동작마다 가장 짧게 잡아 더 많은 동작을 담습니다.</li>
          <li>가용 시간이 찰 때까지 담고, 남는 시간은 마지막 동작에 더합니다. 3분 이상인 동작은 2세트로 표시합니다.</li>
          <li>입력값과 결과는 저장하지 않습니다. 새로고침하면 사라집니다.</li>
        </ul>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          AHA는 워밍업을 5~10분 하고 운동이 강할수록 더 길게 하라고 안내합니다. 5분은 그 안내의 가장 짧은 쪽이므로, 강한 경기 전에는 10분 이상을 골라 보세요. 스트레칭 동작은 조깅 등으로 몸을 데운 뒤에 합니다.
        </p>
      </section>

      {/* ── Sources ── */}
      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">워밍업 시간과 방법의 근거</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          아래 공식 자료의 일반 안내를 옮겼습니다. 경기 유형·컨디션별로 동작을 고르는 규칙과 동작별 분 단위 시간은 TennisFriends 편집 기준입니다. 2026년 12월 확인.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-700">
            <caption className="mb-2 text-left text-sm text-gray-500">워밍업 항목별 공식 안내 요약</caption>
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
                    <a href={row.url} target="_blank" rel="noopener noreferrer" className="text-rose-700 underline">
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
        <h2 className="text-xl font-bold text-red-900">워밍업을 멈추고 진료를 먼저 볼 때</h2>
        <p className="mt-2 text-sm leading-6 text-red-900">
          워밍업이나 경기 중에 아프면 그날은 플레이를 멈춥니다. 워밍업은 부상을 막아 준다고 약속하는 방법이 아닙니다.
        </p>
        <p className="mt-2 text-sm leading-6 text-red-900">
          AAOS는 고혈압이나 당뇨 같은 지병이 있거나, 심장병을 앓은 적이 있거나, 담배를 피우면 격렬한 운동을 시작하기 전에 의사와 상의하라고 안내합니다.{" "}
          <a href={AAOS_SAFE_URL} target="_blank" rel="noopener noreferrer" className="underline">
            AAOS 원문 보기
          </a>
        </p>
        <h3 className="mt-4 text-base font-semibold text-red-900">NHS 삐거나 접질림 안내의 진료 신호</h3>
        <p className="mt-2 text-sm leading-6 text-red-900">
          다칠 때 뚝 하는 소리를 들었거나, 다친 부위의 모양이 변했거나 이상한 각도로 꺾였거나, 감각이 없거나 따끔거리거나 저리거나, 주변 피부색이 파랗거나 회색으로 변하는 등 달라졌거나 만지면 차가우면, 하나라도 해당할 때 바로 119나 응급실로 가세요. NHS는 뼈가 부러졌을 수 있어 엑스레이가 필요하다고 설명하며, 직접 운전하지 말고 다른 사람에게 데려다 달라고 하거나 구급차를 부르고, 복용 중인 약을 챙기라고 안내합니다.{" "}
          <a href={NHS_SPRAINS_URL} target="_blank" rel="noopener noreferrer" className="underline">
            NHS 원문 보기
          </a>
        </p>
        <p className="mt-2 text-sm leading-6 text-red-900">
          매우 아프거나 통증이 점점 심해질 때, 붓기나 멍이 많거나 점점 심해질 때, 체중을 전혀 실을 수 없거나 몇 걸음 이상 걷지 못할 때, 매우 뻣뻣하거나 움직이기 어려울 때, 스스로 관리했는데도 나아지지 않을 때, 체온이 매우 높거나 덥거나 춥거나 떨릴 때(NHS는 감염일 수 있다고 설명합니다)는 하나라도 해당하면 빨리 진료를 받으세요.
        </p>
      </section>
    </div>
  );
}
