"use client";

import { useState } from "react";
import Link from "next/link";
import {
  TIEBREAK_MAX_SCORE,
  TIEBREAK_SCENARIOS as scenarios,
  endsChangedBeforePoint,
  getTiebreakGradeLabel,
  type TiebreakGradeLabel,
} from "@/lib/tiebreak-pressure";

const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";

/* ------------------------------------------------------------------ */
/*  Grade                                                              */
/* ------------------------------------------------------------------ */

interface Grade {
  label: TiebreakGradeLabel;
  title: string;
  color: string;
  bg: string;
  border: string;
  advice: string;
}

const GRADES: Record<TiebreakGradeLabel, Omit<Grade, "label">> = {
  S: {
    title: "권하는 선택과 거의 같음",
    color: "text-violet-600",
    bg: "bg-gradient-to-br from-violet-500 to-purple-600",
    border: "border-violet-300",
    advice:
      "거의 모든 상황에서 이 도구가 권하는 선택을 골랐습니다. 머리로 아는 것과 실제 경기에서 하는 것은 다를 수 있으니, 다음 연습 경기에서 타이브레이크 포인트마다 고른 서브·리턴을 짧게 적어 비교해 보세요.",
  },
  A: {
    title: "대체로 같음",
    color: "text-purple-600",
    bg: "bg-gradient-to-br from-purple-500 to-indigo-500",
    border: "border-purple-300",
    advice:
      "대부분 비슷한 선택을 했습니다. 아래 상황별 점수에서 2점이나 1점이 나온 상황의 해설을 다시 읽고, 그 상황에서 쓸 기본 선택 하나를 미리 정해 두세요.",
  },
  B: {
    title: "절반 정도 같음",
    color: "text-indigo-600",
    bg: "bg-gradient-to-br from-indigo-500 to-blue-500",
    border: "border-indigo-300",
    advice:
      "점수가 벌어지거나 뒤질 때 위험이 큰 선택을 고른 경우가 있었습니다. 타이브레이크용 기본 서브 하나와 기본 리턴 하나를 정해 두고 연습에서 반복해 보세요.",
  },
  C: {
    title: "다른 선택이 많음",
    color: "text-blue-600",
    bg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    border: "border-blue-300",
    advice:
      "이 도구가 권하는 선택과 다른 답이 많았습니다. 해설을 읽어 보고 동의하지 않는 부분은 코치나 파트너와 이야기해 보세요. 포인트 사이에 숨 고르기·다음 공 정하기 같은 짧은 루틴을 만드는 것부터 시작해도 좋습니다.",
  },
};

function getGrade(score: number): Grade {
  const label = getTiebreakGradeLabel(score);
  return { label, ...GRADES[label] };
}

function serverLabel(server: "you" | "opponent"): string {
  return server === "you" ? "내 서브" : "상대 서브";
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

type Phase = "intro" | "playing" | "feedback" | "result";

export default function TiebreakPressureSimulatorPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const total = scores.reduce((a, b) => a + b, 0);
  const progress = ((current + (phase === "result" ? 1 : 0)) / scenarios.length) * 100;

  /* handlers */
  const handleStart = () => {
    setPhase("playing");
    setCurrent(0);
    setScores([]);
    setSelectedOption(null);
  };

  const handleSelect = (idx: number) => {
    if (phase !== "playing") return;
    const pts = scenarios[current].points[idx];
    setSelectedOption(idx);
    setScores((prev) => [...prev, pts]);
    setPhase("feedback");
  };

  const handleNext = () => {
    if (current + 1 >= scenarios.length) {
      setPhase("result");
    } else {
      setCurrent((prev) => prev + 1);
      setSelectedOption(null);
      setPhase("playing");
    }
  };

  const handleRetry = () => {
    setPhase("intro");
    setCurrent(0);
    setScores([]);
    setSelectedOption(null);
  };

  /* ---------------------------------------------------------------- */
  /*  Intro                                                            */
  /* ---------------------------------------------------------------- */
  if (phase === "intro") {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-12">
        <section className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-50 p-8 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-600">
            Tiebreak Decision Quiz
          </p>
          <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            타이브레이크 압박 시뮬레이터
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-700">
            7점 세트 타이브레이크의 7가지 점수 상황에서 서브·리턴 선택지를 하나씩 고릅니다. 선택마다 이 사이트가
            정한 편집 기준으로 3점(권하는 선택)·2점(무난한 선택)·1점(위험이 큰 선택)을 매기고 해설을 보여 줍니다.
            점수는 정답률이나 멘탈 측정값이 아니라, 동호인 경기 기준으로 정리한 권장 선택과 얼마나 같았는지입니다.
          </p>

          <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3 text-sm text-gray-600">
            <div className="flex items-center gap-3 rounded-xl bg-white/70 px-4 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                7
              </span>
              <span>점수 상황</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/70 px-4 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                3
              </span>
              <span>상황마다 선택지</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/70 px-4 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                {TIEBREAK_MAX_SCORE}
              </span>
              <span>만점(편집 기준 점수)</span>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-violet-200 bg-white/80 p-5 text-left text-sm leading-6 text-gray-700">
            <h2 className="text-sm font-semibold text-violet-700">이 퀴즈가 따르는 타이브레이크 규칙</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>7포인트를 먼저 따되 상대보다 2포인트 앞서야 끝납니다. 그래서 6-6에서는 아직 끝나지 않습니다.</li>
              <li>차례인 사람이 첫 1포인트를 서브하고, 다음 2포인트는 상대가, 이후에는 2포인트씩 번갈아 서브합니다.</li>
              <li>6포인트마다 코트를 바꿉니다.</li>
              <li>이 퀴즈에서는 내가 첫 포인트를 서브한다고 가정하고, 각 상황의 서버를 이 순서에 맞췄습니다.</li>
            </ul>
            <p className="mt-2 text-xs text-gray-500">
              출처:{" "}
              <a
                href={ITF_RULES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-violet-700 underline underline-offset-2"
              >
                ITF 2026 테니스 규칙(Rules of Tennis) 규칙 5(b)·10
              </a>
              . 대회나 동호회가 노애드·다른 타이브레이크 방식을 쓰면 그 규정이 우선합니다.
            </p>
          </div>

          <button
            type="button"
            onClick={handleStart}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-3.5 text-base font-semibold text-white shadow-md transition hover:from-violet-700 hover:to-purple-700"
          >
            시작
            <svg
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </section>
      </div>
    );
  }

  /* ---------------------------------------------------------------- */
  /*  Result                                                           */
  /* ---------------------------------------------------------------- */
  if (phase === "result") {
    const grade = getGrade(total);
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-12">
        {/* progress bar full */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-violet-100">
          <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-500"
            style={{ width: "100%" }} />
        </div>

        <section className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-purple-50 p-8 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-600">
            Result
          </p>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">시뮬레이션 결과</h2>

          {/* score circle */}
          <div className="mx-auto mt-8 flex flex-col items-center gap-2">
            <div
              className={`flex h-28 w-28 items-center justify-center rounded-full ${grade.bg} text-white shadow-lg`}
            >
              <span className="text-4xl font-extrabold">{grade.label}</span>
            </div>
            <p className={`mt-2 text-xl font-bold ${grade.color}`}>{grade.title}</p>
            <p className="text-2xl font-bold text-gray-900">
              {total} <span className="text-base font-normal text-gray-500">/ {TIEBREAK_MAX_SCORE}</span>
            </p>
          </div>

          {/* score bar */}
          <div className="mx-auto mt-6 max-w-xs">
            <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-700"
                style={{ width: `${(total / TIEBREAK_MAX_SCORE) * 100}%` }}
              />
            </div>
          </div>

          {/* advice */}
          <div className={`mx-auto mt-8 max-w-lg rounded-2xl border ${grade.border} bg-white p-6 text-left shadow-sm`}>
            <h3 className="text-sm font-semibold text-violet-600">결과 해설</h3>
            <p className="mt-2 text-sm leading-6 text-gray-700">{grade.advice}</p>
            <p className="mt-3 text-xs leading-5 text-gray-500">
              등급 기준: 19~21점 S, 15~18점 A, 11~14점 B, 7~10점 C. 이 사이트가 정한 구간이며 실력 등급이 아닙니다.
            </p>
          </div>

          {/* per-scenario breakdown */}
          <div className="mx-auto mt-8 max-w-lg space-y-2 text-left">
            <h3 className="mb-3 text-sm font-semibold text-gray-500">상황별 점수</h3>
            {scenarios.map((s, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl bg-white/80 px-4 py-2.5 text-sm">
                <span className="shrink-0 font-mono text-xs text-gray-400">#{i + 1}</span>
                <span className="min-w-0 flex-1 truncate text-gray-700">
                  {s.you}-{s.opponent} {s.situation}
                </span>
                <span
                  className={`shrink-0 font-bold ${
                    scores[i] === 3
                      ? "text-violet-600"
                      : scores[i] === 2
                        ? "text-purple-500"
                        : "text-gray-400"
                  }`}
                >
                  {scores[i]}pt
                </span>
              </div>
            ))}
          </div>

          {/* actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow transition hover:from-violet-700 hover:to-purple-700"
            >
              다시 도전
            </button>
            <Link
              href="/utility/mental-training"
              className="rounded-full border border-violet-300 px-6 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
            >
              멘탈 훈련으로 이동
            </Link>
            <Link
              href="/utility"
              className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              유틸리티 목록
            </Link>
          </div>
        </section>
      </div>
    );
  }

  /* ---------------------------------------------------------------- */
  /*  Playing / Feedback                                               */
  /* ---------------------------------------------------------------- */
  const scenario = scenarios[current];

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-12">
      {/* progress bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-violet-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* header */}
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-violet-600">
          상황 {current + 1} / {scenarios.length}
        </span>
        <span className="font-semibold text-gray-600">
          점수: {total} <span className="text-gray-400">/ {TIEBREAK_MAX_SCORE}</span>
        </span>
      </div>

      {/* scenario card */}
      <section className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-purple-50 p-6 shadow-sm sm:p-8">
        {/* score badge */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-violet-600 px-4 py-1.5 text-sm font-bold text-white">
            나 {scenario.you} - {scenario.opponent} 상대
          </span>
          <span className="rounded-full border border-violet-300 bg-white px-4 py-1.5 text-sm font-semibold text-violet-700">
            {scenario.situation}
          </span>
          <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
            {scenario.you + scenario.opponent + 1}번째 포인트 · {serverLabel(scenario.server)}
            {endsChangedBeforePoint(scenario.you + scenario.opponent) ? " · 직전에 코트 교대" : ""}
          </span>
        </div>

        <p className="text-base leading-7 text-gray-700">{scenario.description}</p>

        {/* options */}
        <div className="mt-6 flex flex-col gap-3">
          {scenario.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const inFeedback = phase === "feedback";
            const pts = scenario.points[idx];

            let ringClass = "border-gray-200 hover:border-violet-400 hover:bg-violet-50/50";
            if (inFeedback && isSelected) {
              ringClass =
                pts === 3
                  ? "border-violet-500 bg-violet-50 ring-2 ring-violet-300"
                  : pts === 2
                    ? "border-purple-400 bg-purple-50 ring-2 ring-purple-200"
                    : "border-gray-400 bg-gray-50 ring-2 ring-gray-200";
            } else if (inFeedback && pts === 3) {
              ringClass = "border-violet-300 bg-violet-50/60";
            } else if (inFeedback) {
              ringClass = "border-gray-200 opacity-60";
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(idx)}
                disabled={inFeedback}
                className={`flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition ${ringClass} ${
                  inFeedback ? "cursor-default" : "cursor-pointer"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    inFeedback && isSelected
                      ? pts === 3
                        ? "bg-violet-600 text-white"
                        : pts === 2
                          ? "bg-purple-500 text-white"
                          : "bg-gray-400 text-white"
                      : "bg-violet-100 text-violet-700"
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1 text-sm font-medium text-gray-800">{option}</span>
                {inFeedback && (
                  <span
                    className={`shrink-0 text-xs font-bold ${
                      pts === 3 ? "text-violet-600" : pts === 2 ? "text-purple-500" : "text-gray-400"
                    }`}
                  >
                    {pts}pt
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* feedback panel */}
        {phase === "feedback" && selectedOption !== null && (
          <div className="mt-6 rounded-2xl border border-violet-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-violet-600">
              {scenarios[current].points[selectedOption] === 3
                ? "권하는 선택 (3점)"
                : scenarios[current].points[selectedOption] === 2
                  ? "무난한 선택 (2점)"
                  : "위험이 큰 선택 (1점)"}
            </p>
            <p className="mt-2 text-sm leading-6 text-gray-700">
              {scenario.feedback[selectedOption]}
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:from-violet-700 hover:to-purple-700"
            >
              {current + 1 >= scenarios.length ? "결과 보기" : "다음 상황"}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
