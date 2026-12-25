"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import {
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  QUESTION_BANK,
  RULES_QUIZ_VERSION,
  type Question,
  type QuizAnswer,
  getDisplayOptions,
  gradeQuiz,
  pickQuestions,
} from "@/lib/tennisQuiz";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const colorMap: Record<string, string> = {
  emerald: "bg-emerald-100 text-emerald-800",
  sky: "bg-sky-100 text-sky-800",
  amber: "bg-amber-100 text-amber-800",
  indigo: "bg-indigo-100 text-indigo-800",
  teal: "bg-teal-100 text-teal-800",
  rose: "bg-rose-100 text-rose-800",
  violet: "bg-violet-100 text-violet-800",
  orange: "bg-orange-100 text-orange-800",
  cyan: "bg-cyan-100 text-cyan-800",
};

const getCategoryColor = (category: string) =>
  colorMap[CATEGORY_COLORS[category]] || "bg-gray-100 text-gray-800";

export default function TennisRulesQuiz() {
  const router = useRouter();
  // Questions are picked after mount so the static HTML and the first client
  // render match (random picks during prerender caused a hydration mismatch).
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selections, setSelections] = useState<(number | null)[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);
  const startTimeRef = useRef<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMovedRef = useRef(false);

  useEffect(() => {
    const setup = window.setTimeout(() => {
      const picked = pickQuestions(QUESTION_BANK);
      setQuestions(picked);
      setSelections(picked.map(() => null));
      startTimeRef.current = performance.now();
    }, 0);

    const timer = window.setInterval(() => {
      if (startTimeRef.current === null) return;
      setElapsed(Math.floor((performance.now() - startTimeRef.current) / 1000));
    }, 1000);

    return () => {
      window.clearTimeout(setup);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    // Move keyboard and screen-reader focus to the new question, but not on first load.
    if (!hasMovedRef.current) return;
    headingRef.current?.focus();
  }, [currentQuestionIndex]);

  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = selections[currentQuestionIndex] ?? null;
  const answeredCount = selections.filter((value) => value !== null).length;
  const progress =
    questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleFinish = () => {
    if (isFinishing || questions.length === 0) return;
    if (selections.some((value) => value === null)) return;
    setIsFinishing(true);

    const answers: QuizAnswer[] = questions.map((question, index) => ({
      id: question.id,
      correct: selections[index] === question.a,
      cat: question.cat,
      diff: question.diff,
      selectedAnswer: selections[index] as number,
      timeSpent: 0,
    }));
    const result = gradeQuiz(answers, questions.length);
    const totalSeconds =
      startTimeRef.current === null
        ? elapsed
        : Math.floor((performance.now() - startTimeRef.current) / 1000);

    // Only question ids and chosen option numbers go in the URL; the result page
    // re-grades them against the question bank.
    const params = new URLSearchParams();
    params.set("v", RULES_QUIZ_VERSION);
    params.set("ids", result.answers.map((answer) => answer.id).join(","));
    params.set("sel", result.answers.map((answer) => answer.selectedAnswer).join(","));
    params.set("t", totalSeconds.toString());

    router.push(`/tennis-rules-quiz/result?${params.toString()}`);
  };

  const handleAnswerSelect = (originalIndex: number) => {
    if (!currentQuestion || isFinishing) return;
    setSelections((previous) =>
      previous.map((value, index) => (index === currentQuestionIndex ? originalIndex : value)),
    );
  };

  const goToQuestion = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= questions.length) return;
    hasMovedRef.current = true;
    setCurrentQuestionIndex(nextIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;
    if (isLastQuestion) {
      handleFinish();
      return;
    }
    goToQuestion(currentQuestionIndex + 1);
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-white">
        <section className="border-b border-gray-100 bg-gray-50 px-4 py-5">
          <div className="mx-auto max-w-4xl">
            <Badge className="mb-2 bg-emerald-100 text-emerald-800">테니스 규칙 퀴즈</Badge>
            <h1 className="text-2xl font-bold text-gray-950">실전 규칙 판단 테스트</h1>
          </div>
        </section>
        <div className="flex items-center justify-center px-4 py-16" role="status">
          <div className="text-center">
            <div
              className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-emerald-600"
              aria-hidden="true"
            />
            <p className="text-gray-700">퀴즈 문항을 준비하고 있습니다.</p>
          </div>
        </div>
      </div>
    );
  }

  const displayOptions = getDisplayOptions(currentQuestion, currentQuestionIndex);

  return (
    <div className="min-h-screen bg-white">
      <section className="border-b border-gray-100 bg-gray-50 px-4 py-5">
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Badge className="mb-2 bg-emerald-100 text-emerald-800">
                테니스 규칙 퀴즈
              </Badge>
              <h1 className="text-2xl font-bold text-gray-950">
                실전 규칙 판단 테스트
              </h1>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>
                경과 시간 {Math.floor(elapsed / 60)}:{(elapsed % 60).toString().padStart(2, "0")}
              </span>
            </div>
          </div>

          <div>
            <div className="mb-2 flex justify-between text-sm text-gray-700">
              <span>
                문항 {currentQuestionIndex + 1} / {questions.length}
              </span>
              <span>
                답한 문항 {answeredCount}개 ({progress}%)
              </span>
            </div>
            <Progress value={progress} className="h-2" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="px-4 py-8" aria-labelledby="rules-quiz-question">
        <div className="mx-auto max-w-4xl">
          <Card className="border-gray-200 bg-white shadow-sm">
            <CardHeader>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <Badge className={getCategoryColor(currentQuestion.cat)}>
                  {CATEGORY_LABELS[currentQuestion.cat]}
                </Badge>
                <Badge variant="outline" className="text-gray-700">
                  난이도 {currentQuestion.diff} / 3
                </Badge>
              </div>
              <h2
                id="rules-quiz-question"
                ref={headingRef}
                tabIndex={-1}
                className="text-xl font-semibold leading-8 text-gray-950 outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 sm:text-2xl"
              >
                <span className="sr-only">
                  {currentQuestionIndex + 1}번 문항.{" "}
                </span>
                {currentQuestion.q}
              </h2>
            </CardHeader>

            <CardContent>
              <div className="mb-6 grid gap-3" role="group" aria-labelledby="rules-quiz-question">
                {displayOptions.map((option, slot) => {
                  const isSelected = selectedAnswer === option.originalIndex;

                  return (
                    <Button
                      key={`${currentQuestion.id}-${option.originalIndex}`}
                      type="button"
                      onClick={() => handleAnswerSelect(option.originalIndex)}
                      aria-pressed={isSelected}
                      disabled={isFinishing}
                      className={`h-auto w-full justify-start whitespace-normal rounded-lg border-2 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                        isSelected
                          ? "border-emerald-700 bg-emerald-50 text-emerald-950 shadow-sm"
                          : "border-gray-300 bg-white text-gray-900 hover:border-emerald-600 hover:bg-emerald-50"
                      }`}
                      variant="outline"
                    >
                      <span
                        aria-hidden="true"
                        className={`mr-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                          isSelected
                            ? "border-emerald-700 bg-emerald-700 text-white"
                            : "border-gray-400 text-gray-700"
                        }`}
                      >
                        {slot + 1}
                      </span>
                      <span className="leading-6">{option.label}</span>
                    </Button>
                  );
                })}
              </div>

              <p className="mb-4 text-sm text-gray-700" aria-live="polite">
                {selectedAnswer === null
                  ? "보기를 하나 고른 뒤 다음 버튼을 누르세요. 정답과 해설은 결과 화면에서 확인합니다."
                  : "답을 골랐습니다. 다른 보기를 누르면 답을 바꿀 수 있습니다."}
              </p>

              <div className="flex items-center justify-between gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => goToQuestion(currentQuestionIndex - 1)}
                  disabled={currentQuestionIndex === 0 || isFinishing}
                  className="border-gray-300 bg-white text-gray-900"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                  이전
                </Button>

                <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
                  {questions.map((question, index) => (
                    <span
                      key={question.id}
                      className={`h-2 w-2 rounded-full ${
                        index === currentQuestionIndex
                          ? "bg-emerald-800"
                          : selections[index] !== null
                            ? "bg-emerald-500"
                            : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>

                <Button
                  type="button"
                  onClick={handleNext}
                  disabled={selectedAnswer === null || isFinishing}
                  className="bg-emerald-700 text-white hover:bg-emerald-800"
                >
                  {isLastQuestion ? (isFinishing ? "결과로 이동 중" : "결과 확인") : "다음 문항"}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
