"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CHEMISTRY_MAX_SCORE,
  CHEMISTRY_QUESTIONS as questions,
  chemistryFocusItems,
  getChemistryGradeLabel,
  isCompleteChemistryAnswers,
  scoreChemistryAnswers,
  type ChemistryGradeLabel,
} from "@/lib/doubles-chemistry";

/* ------------------------------------------------------------------ */
/*  Grades (this site's own editorial bands, not a validated test)      */
/* ------------------------------------------------------------------ */

interface Grade {
  label: ChemistryGradeLabel;
  title: string;
  range: string;
  color: string;
  bg: string;
  gradient: string;
  border: string;
  advice: string;
}

const GRADES: Grade[] = [
  {
    label: "S",
    title: "호흡이 잘 맞는 편",
    range: "26–30점",
    color: "text-fuchsia-600",
    bg: "bg-gradient-to-br from-fuchsia-500 to-pink-500",
    gradient: "from-fuchsia-500 to-pink-500",
    border: "border-fuchsia-300",
    advice:
      "소통과 역할 분담 대부분에 좋은 답을 골랐습니다. 지금 쓰는 신호와 약속을 유지하면서, 아래에 남은 항목이 있다면 하나씩 맞춰 보세요. 파트너도 따로 답해 보면 서로 보는 눈이 같은지 확인할 수 있습니다.",
  },
  {
    label: "A",
    title: "대체로 맞는 편",
    range: "20–25점",
    color: "text-violet-600",
    bg: "bg-gradient-to-br from-violet-500 to-indigo-500",
    gradient: "from-violet-500 to-indigo-500",
    border: "border-violet-300",
    advice:
      "기본 호흡은 갖춰져 있습니다. 아래 '먼저 맞춰 볼 항목'부터 다음 경기 전에 짧게 약속을 정해 보세요.",
  },
  {
    label: "B",
    title: "맞춰 갈 부분이 있음",
    range: "14–19점",
    color: "text-amber-600",
    bg: "bg-gradient-to-br from-amber-500 to-orange-500",
    gradient: "from-amber-500 to-orange-500",
    border: "border-amber-300",
    advice:
      "역할과 신호가 정해지지 않은 상황이 몇 군데 있습니다. 경기 전에 역할 분담을 정하고, 코트를 바꿀 때 짧게라도 전술 이야기를 나누는 습관부터 들여 보세요.",
  },
  {
    label: "C",
    title: "기본 약속부터",
    range: "10–13점",
    color: "text-rose-600",
    bg: "bg-gradient-to-br from-rose-500 to-red-500",
    gradient: "from-rose-500 to-red-500",
    border: "border-rose-300",
    advice:
      "아직 둘이 맞춘 약속이 많지 않습니다. 포칭 여부와 로브 콜처럼 간단한 신호 두 가지부터 정하고, 실점 뒤 서로에게 할 짧은 말을 정해 보세요.",
  },
];

function getGrade(score: number): Grade {
  const label = getChemistryGradeLabel(score);
  return GRADES.find((grade) => grade.label === label) ?? GRADES[GRADES.length - 1];
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

type Screen = "intro" | "quiz" | "result";

export default function DoublesChemistryTestPage() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [answers, setAnswers] = useState<number[]>([]);

  const current = Math.min(answers.length, questions.length - 1);

  /* handlers */
  const startQuiz = () => {
    setAnswers([]);
    setScreen("quiz");
  };

  const selectOption = (points: number) => {
    if (answers.length >= questions.length) return;
    const next = [...answers, points];
    setAnswers(next);
    if (isCompleteChemistryAnswers(next)) setScreen("result");
  };

  const goBack = () => {
    setAnswers((prev) => prev.slice(0, -1));
  };

  /* ---- Intro ---- */
  if (screen === "intro") {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-12">
        <section className="rounded-3xl border border-fuchsia-100 bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 p-8 shadow-sm md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fuchsia-700">
            Doubles Chemistry Check
          </p>
          <h1 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            복식 궁합 테스트
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-700">
            10가지 질문에 지금 파트너와의 모습을 답하면 역할 분담·소통·전술 맞추기를 30점 만점으로 스스로 점검합니다.
            답마다 3·2·1점을 더하는 이 사이트의 편집 기준이며, 검증된 심리 검사나 승률 예측이 아닙니다. 결과에는
            점수가 낮았던 항목과 다음 경기 전에 정해 볼 약속을 함께 보여 줍니다.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["10문항", "3지선다", "답은 저장하지 않음"].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-fuchsia-100 bg-white px-4 py-3 text-center text-sm font-medium text-gray-800"
              >
                {item}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={startQuiz}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-fuchsia-600 px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-fuchsia-700 active:scale-[0.97]"
          >
            시작하기
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </button>
          <p className="mt-4 text-xs leading-5 text-gray-500">
            파트너도 따로 답해 점수와 낮은 항목을 비교해 보면, 둘이 같은 부분을 문제로 보는지 알 수 있습니다.
          </p>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-6" aria-labelledby="doubles-rules-heading">
          <h2 id="doubles-rules-heading" className="text-lg font-bold text-gray-900">경기 전에 함께 정할 복식 순서(ITF 규칙)</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
            <li>세트에서 각 팀이 처음 서브하는 게임에 그 팀이 서버를 정하고, 이후 그 팀의 서브 차례마다 두 사람이 번갈아 서브하며 이 순서가 세트 끝까지 이어집니다(규칙 14).</li>
            <li>리시브할 팀이 첫 포인트를 받을 사람을 정하고, 이후 번갈아 받는 순서가 그 게임과 세트 끝까지 이어집니다(규칙 15).</li>
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            출처:{" "}<a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer" className="underline">ITF 2026 테니스 규칙</a>. 이 점검의 문항과 점수는 TennisFriends 편집 기준입니다.
          </p>
        </section>

        <div className="flex flex-wrap gap-3 px-2">
          <Link
            href="/utility/partner-compatibility-check"
            className="rounded-full border border-fuchsia-200 px-5 py-2 text-sm font-medium text-fuchsia-700 transition hover:bg-fuchsia-50"
          >
            파트너 점검 가이드
          </Link>
          <Link
            href="/utility/doubles-positioning-simulator"
            className="rounded-full border border-fuchsia-200 px-5 py-2 text-sm font-medium text-fuchsia-700 transition hover:bg-fuchsia-50"
          >
            복식 포지셔닝 보기
          </Link>
        </div>
      </div>
    );
  }

  /* ---- Quiz ---- */
  if (screen === "quiz") {
    const q = questions[current];
    const answered = answers.length;
    const progress = (answered / questions.length) * 100;
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-12">
        {/* progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>
              질문 {current + 1} / {questions.length}
            </span>
            <span>{answered}개 답함</span>
          </div>
          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={questions.length}
            aria-valuenow={answered}
            aria-valuetext={`${questions.length}문항 중 ${answered}문항 답함`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* question card */}
        <section className="rounded-3xl border border-fuchsia-100 bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 p-8 shadow-sm md:p-10">
          <p className="text-sm font-semibold text-fuchsia-600">
            Q{current + 1}
          </p>
          <h2 className="mt-2 text-xl font-bold text-gray-900 md:text-2xl">
            {q.question}
          </h2>

          <div className="mt-8 flex flex-col gap-3">
            {q.options.map((option, idx) => {
              const points = 3 - idx; // 3, 2, 1
              return (
                <button
                  key={`${q.id}-${option}`}
                  type="button"
                  onClick={() => selectOption(points)}
                  className="group w-full rounded-2xl border border-gray-200 bg-white px-6 py-4 text-left text-sm font-medium text-gray-800 shadow-sm transition hover:border-fuchsia-300 hover:bg-fuchsia-50 hover:shadow-md active:scale-[0.98]"
                >
                  <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-500 transition group-hover:bg-fuchsia-200 group-hover:text-fuchsia-700">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={goBack}
              disabled={answered === 0}
              className="rounded-full border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              이전 질문
            </button>
            <button
              type="button"
              onClick={() => setScreen("intro")}
              className="rounded-full border border-gray-200 px-5 py-2 text-sm font-medium text-gray-500 transition hover:bg-gray-50"
            >
              처음으로
            </button>
          </div>
        </section>
      </div>
    );
  }

  /* ---- Result ---- */
  const totalScore = scoreChemistryAnswers(answers);
  const grade = getGrade(totalScore);
  const focusItems = chemistryFocusItems(answers);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-12">
      {/* grade card */}
      <section
        className={`relative overflow-hidden rounded-3xl border ${grade.border} bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 p-8 shadow-sm md:p-12`}
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-fuchsia-100/40 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-pink-100/40 blur-3xl" />

        <p className="relative text-sm font-semibold uppercase tracking-[0.18em] text-fuchsia-700">
          Self-check Result
        </p>
        <h1 className="relative mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
          복식 궁합 자가 점검 결과
        </h1>

        {/* score */}
        <div className="relative mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
          <div
            className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl ${grade.bg} text-4xl font-extrabold text-white shadow-lg`}
          >
            {grade.label}
          </div>

          <div>
            <p className={`text-2xl font-bold ${grade.color}`}>
              {grade.title}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              총점{" "}
              <span className="font-bold text-gray-900">{totalScore}</span> /{" "}
              {CHEMISTRY_MAX_SCORE}점
            </p>
          </div>
        </div>

        {/* score bar */}
        <div className="relative mt-6">
          <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100" aria-hidden="true">
            <div
              className={`h-full rounded-full ${grade.bg} transition-all duration-700 ease-out`}
              style={{
                width: `${(totalScore / CHEMISTRY_MAX_SCORE) * 100}%`,
              }}
            />
          </div>
          <p className="mt-2 text-xs text-gray-500">
            점수는 내 답만으로 계산한 자가 점검 값입니다. 파트너의 생각이나 경기 결과를 재는 값이 아닙니다.
          </p>
        </div>
      </section>

      {/* advice */}
      <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">결과 해설</h2>
        <p className="mt-4 text-sm leading-7 text-gray-700">{grade.advice}</p>
      </section>

      {/* focus items */}
      <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">먼저 맞춰 볼 항목</h2>
        {focusItems.length === 0 ? (
          <p className="mt-4 text-sm leading-7 text-gray-700">
            모든 질문에 3점 답을 골랐습니다. 파트너도 같은 질문에 답해 보고 생각이 다른 항목이 있는지 확인해 보세요.
          </p>
        ) : (
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-gray-700">
            {focusItems.map((item) => (
              <li key={item.id}>
                <strong className="text-gray-900">{item.question}</strong>
                <br />
                {item.action}
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* grade table */}
      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">등급 기준(이 사이트가 정한 구간)</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {GRADES.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 rounded-xl border bg-white p-3 ${
                grade.label === item.label ? "ring-2 ring-fuchsia-400" : ""
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${item.gradient} text-sm font-bold text-white`}
              >
                {item.label}
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                <p className="text-xs text-gray-500">{item.range}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* actions */}
      <div className="flex flex-wrap gap-3 px-2">
        <button
          type="button"
          onClick={startQuiz}
          className="rounded-full bg-fuchsia-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-fuchsia-700 active:scale-[0.97]"
        >
          다시 점검하기
        </button>
        <Link
          href="/utility/partner-compatibility-check"
          className="rounded-full border border-fuchsia-200 px-6 py-2.5 text-sm font-medium text-fuchsia-700 transition hover:bg-fuchsia-50"
        >
          파트너 점검 가이드
        </Link>
        <Link
          href="/utility"
          className="rounded-full border border-gray-200 px-6 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          유틸리티 목록
        </Link>
      </div>
    </div>
  );
}
