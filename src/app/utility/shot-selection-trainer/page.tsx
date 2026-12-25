"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ITF_RULES_URL,
  SHOT_MAX_SCORE,
  SHOT_POINT_LABELS,
  SHOT_SITUATIONS,
  countSuggestedMatches,
  getShotSelectionSummary,
  pointsForChoice,
  scoreShotAnswers,
  suggestedChoiceIndex,
} from "@/lib/shot-selection";

type Phase = "intro" | "playing" | "result";

function SourceNote() {
  return (
    <p className="text-xs leading-5 text-gray-600">
      점수와 권하는 선택은 동호인 단식을 기준으로 이 사이트가 정한 편집 기준이며, 공식 기준이나 측정 결과가 아닙니다.
      해설에 나오는 네트 높이(중앙 0.914m, 기둥 1.07m)와 코트 길이(23.77m)는{" "}
      <a
        href={ITF_RULES_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-red-800 underline underline-offset-2"
      >
        ITF 2026 테니스 규칙(Rules of Tennis) 규칙 1
      </a>
      을 따랐습니다.
    </p>
  );
}

export default function ShotSelectionTrainerPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [chosenIndex, setChosenIndex] = useState<number | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const sceneHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);

  const situation = SHOT_SITUATIONS[currentIndex];
  const runningScore = answers.reduce((total, choice, index) => total + pointsForChoice(index, choice), 0);

  const handleStart = useCallback(() => {
    setPhase("playing");
    setCurrentIndex(0);
    setAnswers([]);
    setChosenIndex(null);
  }, []);

  const handleChoice = useCallback(
    (idx: number) => {
      if (chosenIndex !== null) return;
      setChosenIndex(idx);
      setAnswers((prev) => [...prev, idx]);
    },
    [chosenIndex],
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= SHOT_SITUATIONS.length) {
      setPhase("result");
    } else {
      setCurrentIndex((i) => i + 1);
      setChosenIndex(null);
    }
  }, [currentIndex]);

  // Keyboard focus: the answer buttons become disabled once a choice is made and
  // the "다음 상황" button replaces the previous screen, so focus would otherwise
  // drop to the top of the document. Move it to the next control instead.
  useEffect(() => {
    if (phase === "playing" && chosenIndex !== null) nextButtonRef.current?.focus();
  }, [phase, chosenIndex]);

  useEffect(() => {
    if (phase === "playing" && chosenIndex === null) sceneHeadingRef.current?.focus();
  }, [phase, currentIndex, chosenIndex]);

  useEffect(() => {
    if (phase === "result") resultHeadingRef.current?.focus();
  }, [phase]);

  /* ---- Intro ---- */
  if (phase === "intro") {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-4 py-16">
        <div className="w-full rounded-3xl border border-red-200 bg-gradient-to-br from-red-50 via-white to-orange-50 p-10 text-center shadow-sm">
          <h1 className="text-3xl font-extrabold text-gray-900">샷 선택 트레이너</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-gray-700">
            코트 위 8가지 상황마다 세 가지 샷 중 하나를 고르고 바로 해설을 읽는 퀴즈입니다. 이 도구가 권하는 선택은
            3점, 상황에 따라 쓸 만한 선택은 2점, 위험이 큰 선택은 1점이며 합계는 8~24점입니다. 답은 저장되지 않습니다.
          </p>

          <button
            type="button"
            onClick={handleStart}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-700 px-8 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-red-800 active:scale-95"
          >
            퀴즈 시작
          </button>

          <div className="mx-auto mt-8 max-w-xl text-left">
            <SourceNote />
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/utility/serve-placement-mapper"
              className="rounded-full border border-red-300 px-4 py-2 text-sm font-semibold text-red-800 transition hover:bg-red-50"
            >
              서브 코스 기록표 보기
            </Link>
            <Link
              href="/utility/unforced-error-audit"
              className="rounded-full border border-orange-300 px-4 py-2 text-sm font-semibold text-orange-800 transition hover:bg-orange-50"
            >
              범실 분석 가이드 보기
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ---- Result ---- */
  if (phase === "result") {
    const totalScore = scoreShotAnswers(answers);
    const matches = countSuggestedMatches(answers);
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-4 py-16">
        <div className="w-full rounded-3xl border border-red-200 bg-gradient-to-br from-red-50 via-white to-orange-50 p-10 text-center shadow-sm">
          <h1 ref={resultHeadingRef} tabIndex={-1} className="text-2xl font-extrabold text-gray-900 focus:outline-none">
            샷 선택 퀴즈 결과
          </h1>

          <div className="mx-auto mt-8 flex max-w-xs flex-col items-center rounded-2xl bg-red-700 p-8 text-white shadow-lg">
            <p className="text-sm font-semibold">합계 점수</p>
            <p className="mt-2 text-6xl font-black">{totalScore}</p>
            <p className="text-lg font-semibold">/ {SHOT_MAX_SCORE}</p>
            <div className="mt-4 h-px w-full bg-white/40" />
            <p className="mt-4 text-base font-bold">
              권하는 선택과 같은 답 {matches} / {SHOT_SITUATIONS.length}
            </p>
          </div>

          <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-gray-700">{getShotSelectionSummary(answers)}</p>
          <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-gray-600">
            이 점수는 이 사이트의 편집 기준과 얼마나 같았는지만 보여 주며, 실력 등급이나 NTRP를 뜻하지 않습니다.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleStart}
              className="rounded-full bg-red-700 px-7 py-3 text-sm font-bold text-white shadow transition hover:bg-red-800 active:scale-95"
            >
              다시 풀기
            </button>
            <Link
              href="/utility"
              className="rounded-full border border-gray-300 px-7 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              유틸리티 목록
            </Link>
          </div>

          <div className="mt-10 space-y-4 text-left">
            <h2 className="text-lg font-bold text-gray-900">문제별 결과</h2>
            {SHOT_SITUATIONS.map((s, i) => {
              const choice = answers[i];
              const pts = pointsForChoice(i, choice);
              const suggested = suggestedChoiceIndex(i);
              return (
                <div
                  key={s.id}
                  className={`rounded-2xl border p-4 ${pts === 3 ? "border-green-200 bg-green-50" : "border-orange-200 bg-orange-50"}`}
                >
                  <p className="text-sm font-semibold text-gray-900">
                    Q{s.id}. {s.scene}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-700">
                    내 선택: <span className="font-bold">{s.choices[choice]}</span> ({pts}점, {SHOT_POINT_LABELS[pts]})
                  </p>
                  {pts !== 3 && (
                    <p className="mt-1 text-xs leading-5 text-gray-700">
                      이 도구가 권하는 선택: <span className="font-bold">{s.choices[suggested]}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-left">
            <SourceNote />
          </div>
        </div>
      </div>
    );
  }

  /* ---- Playing ---- */
  if (!situation) return null;

  const isAnswered = chosenIndex !== null;
  const chosenPoints = chosenIndex !== null ? situation.points[chosenIndex] : null;
  const answeredCount = currentIndex + (isAnswered ? 1 : 0);
  const progress = (answeredCount / SHOT_SITUATIONS.length) * 100;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-4 py-12">
      <h1 className="sr-only">샷 선택 트레이너</h1>
      <div className="w-full">
        <div className="flex items-center justify-between text-sm font-semibold text-gray-600">
          <span>
            Q{currentIndex + 1} / {SHOT_SITUATIONS.length}
          </span>
          <span>{runningScore}점</span>
        </div>
        <div
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200"
          role="progressbar"
          aria-label="퀴즈 진행"
          aria-valuemin={0}
          aria-valuemax={SHOT_SITUATIONS.length}
          aria-valuenow={answeredCount}
        >
          <div className="h-full rounded-full bg-red-600 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="w-full rounded-3xl border border-red-200 bg-gradient-to-br from-red-50 via-white to-orange-50 p-8 shadow-sm">
        <h2 ref={sceneHeadingRef} tabIndex={-1} className="text-xl font-extrabold text-gray-900 focus:outline-none">
          {situation.scene}
        </h2>
        <p className="mt-1 text-sm leading-6 text-gray-700">{situation.detail}</p>

        <div className="mt-8 flex flex-col gap-3">
          {situation.choices.map((choice, idx) => {
            let btnClass = "w-full rounded-2xl border-2 px-5 py-4 text-left text-base font-semibold transition";
            const pts = situation.points[idx];

            if (!isAnswered) {
              btnClass += " border-gray-200 bg-white text-gray-900 hover:border-orange-400 hover:bg-orange-50 active:scale-[0.98]";
            } else if (pts === 3) {
              btnClass += " border-green-500 bg-green-50 text-green-900";
            } else if (idx === chosenIndex) {
              btnClass += " border-orange-500 bg-orange-50 text-orange-900";
            } else {
              btnClass += " border-gray-200 bg-gray-50 text-gray-600";
            }

            return (
              <button
                type="button"
                key={choice}
                onClick={() => handleChoice(idx)}
                disabled={isAnswered}
                className={btnClass}
              >
                <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-700">
                  {String.fromCharCode(65 + idx)}
                </span>
                {choice}
                {isAnswered && <span className="ml-2 text-sm font-medium">({pts}점)</span>}
              </button>
            );
          })}
        </div>

        {isAnswered && chosenIndex !== null && chosenPoints !== null && (
          <div className="mt-6" aria-live="polite">
            <div
              className={`rounded-2xl p-5 ${chosenPoints === 3 ? "border border-green-200 bg-green-50" : "border border-orange-200 bg-orange-50"}`}
            >
              <p className={`text-sm font-bold ${chosenPoints === 3 ? "text-green-800" : "text-orange-800"}`}>
                {SHOT_POINT_LABELS[chosenPoints]} +{chosenPoints}점
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-800">{situation.feedback[chosenIndex]}</p>
              {chosenPoints !== 3 && (
                <p className="mt-2 text-sm leading-6 text-gray-800">
                  {situation.feedback[suggestedChoiceIndex(currentIndex)]}
                </p>
              )}
            </div>

            <button
              ref={nextButtonRef}
              type="button"
              onClick={handleNext}
              className="mt-5 w-full rounded-full bg-red-700 py-3.5 text-base font-bold text-white shadow transition hover:bg-red-800 active:scale-95"
            >
              {currentIndex + 1 < SHOT_SITUATIONS.length ? "다음 상황" : "결과 보기"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
