"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import {
  BookOpen,
  CheckCircle,
  Clock,
  Download,
  RotateCcw,
  Share2,
  Target,
  Trophy,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { trackTestCompletionOnce } from "@/components/Tracking";
import UtilityResultLinks from "@/components/UtilityResultLinks";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  CATEGORY_REVIEW_TIPS,
  ITF_RULES_URL,
  RULES_QUIZ_VERSION,
  getGradeInfo,
  getTopWeakAreas,
  rebuildResult,
} from "@/lib/tennisQuiz";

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

function parseList(value: string | null): string[] {
  if (!value) return [];
  return value.split(",").map((item) => item.trim()).filter(Boolean).slice(0, 50);
}

/** Short non-reversible key so the de-duplication entry does not hold the answers themselves. */
function hashKey(value: string): string {
  let hash = 5381;
  for (let i = 0; i < value.length; i += 1) {
    hash = ((hash << 5) + hash + value.charCodeAt(i)) | 0;
  }
  return (hash >>> 0).toString(36);
}

function TennisRulesQuizResultContent() {
  const searchParams = useSearchParams();
  const idsParam = searchParams.get("ids");
  const selParam = searchParams.get("sel");
  const timeParam = searchParams.get("t");

  // The score is always recomputed from the question bank, never read from the URL.
  const { result, questions } = useMemo(
    () =>
      rebuildResult(
        parseList(idsParam),
        parseList(selParam).map((value) => Number(value)),
        Number(timeParam || 0),
      ),
    [idsParam, selParam, timeParam],
  );
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const { score, total, grade, timeSpent, wrongByCat } = result;
  const hasResult = total > 0;
  const gradeInfo = getGradeInfo(grade);
  const topWeakAreas = getTopWeakAreas(wrongByCat);
  const wrongAnswers = result.answers.filter((answer) => !answer.correct);

  useEffect(() => {
    if (!hasResult || typeof window === "undefined") return;

    const completionId = `${RULES_QUIZ_VERSION}:${hashKey([idsParam, selParam, timeParam].join("|"))}`;

    trackTestCompletionOnce("tennis-rules-quiz", completionId, {
      score,
      total,
      grade,
    });
  }, [hasResult, idsParam, selParam, timeParam, score, total, grade]);

  const generateShareImage = async () => {
    setIsGeneratingImage(true);
    try {
      const element = document.getElementById("result-card");
      if (!element) return;

      const canvas = await html2canvas(element, {
        background: "#ffffff",
      });

      const link = document.createElement("a");
      link.download = `tennis-rules-quiz-result-${score}-of-${total}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("결과 이미지 생성 오류:", error);
      }
      toast.error("결과 이미지를 만들지 못했습니다.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const generatePDF = async () => {
    setIsGeneratingPDF(true);
    try {
      // jsPDF's built-in fonts have no Korean glyphs, so the PDF summary is in English.
      const pdf = new jsPDF();
      pdf.setFontSize(18);
      pdf.text("Tennis Rules Quiz Result", 20, 24);
      pdf.setFontSize(12);
      pdf.text(`Score: ${score}/${total}`, 20, 42);
      pdf.text(`Grade: ${grade}`, 20, 52);
      pdf.text(`Time: ${Math.floor(timeSpent / 60)}m ${timeSpent % 60}s`, 20, 62);
      pdf.text(`Wrong answers: ${wrongAnswers.length}`, 20, 72);
      pdf.text(`Based on the ITF 2026 Rules of Tennis (${RULES_QUIZ_VERSION})`, 20, 86);
      pdf.save(`tennis-rules-quiz-result-${score}-of-${total}.pdf`);
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("PDF 생성 오류:", error);
      }
      toast.error("PDF를 만들지 못했습니다.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/tennis-rules-quiz`);
      toast.success("퀴즈 링크를 복사했습니다.");
    } catch {
      toast.error("링크를 복사하지 못했습니다. 주소창의 주소를 직접 복사해 주세요.");
    }
  };

  if (!hasResult) {
    return (
      <div className="min-h-screen bg-white px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-950">테니스 규칙 점수를 불러올 수 없습니다</h1>
          <p className="mb-8 text-gray-700">
            결과 정보가 없거나 주소가 바뀌었습니다. 퀴즈를 다시 풀면 12문항의 정답과 ITF 규칙 조항이 담긴 해설을 볼 수 있습니다.
          </p>
          <Button asChild className="bg-emerald-700 text-white hover:bg-emerald-800">
            <Link href="/tennis-rules-quiz/quiz">
              <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
              퀴즈 풀기
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-emerald-50 via-white to-sky-50 px-4 py-10">
        <div className="mx-auto max-w-4xl">
          <Card id="result-card" className="mb-8 border-emerald-200 bg-white shadow-sm">
            <CardContent className="p-7 text-center sm:p-10">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
                <Trophy className="h-10 w-10 text-emerald-700" aria-hidden="true" />
              </div>
              <h1 className="mb-4 text-3xl font-bold text-gray-950 sm:text-4xl">
                테니스 규칙 점수: {score}/{total}
              </h1>
              <Badge className={`mb-4 px-4 py-2 text-base font-semibold ${gradeInfo.color}`}>
                {gradeInfo.label}
              </Badge>
              <p className="mx-auto mb-6 max-w-2xl text-gray-700">{gradeInfo.description}</p>
              <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-gray-700">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {Math.floor(timeSpent / 60)}분 {timeSpent % 60}초
                </span>
                <span className="inline-flex items-center gap-2">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  오답 {wrongAnswers.length}개
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-4 py-10" aria-labelledby="weak-areas">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6">
            <h2 id="weak-areas" className="text-2xl font-bold text-gray-950">
              보완할 규칙 영역
            </h2>
            <p className="mt-2 text-gray-700">
              {topWeakAreas.length > 0
                ? "오답이 많은 영역부터 다시 볼 조항을 정리했습니다."
                : "이번에 나온 문항은 모두 맞혔습니다. 다시 풀면 다른 문항이 섞여 나옵니다."}
            </p>
          </div>
          {topWeakAreas.length > 0 && (
            <ol className="grid gap-4 md:grid-cols-3">
              {topWeakAreas.map((area, index) => (
                <li key={area}>
                  <Card className="h-full border-gray-200 bg-white">
                    <CardContent className="p-5">
                      <div className="mb-3 flex items-center justify-between">
                        <Badge className={getCategoryColor(area)}>{CATEGORY_LABELS[area]}</Badge>
                        <span className="text-sm font-semibold text-gray-700">
                          <span className="sr-only">우선순위 </span>
                          {index + 1}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">오답 {wrongByCat[area]}개</p>
                      <p className="mt-2 text-sm leading-6 text-gray-700">
                        {CATEGORY_REVIEW_TIPS[area]}
                      </p>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {wrongAnswers.length > 0 && (
        <section className="bg-gray-50 px-4 py-10" aria-labelledby="wrong-answers">
          <div className="mx-auto max-w-4xl">
            <div className="mb-6">
              <h2 id="wrong-answers" className="text-2xl font-bold text-gray-950">
                오답 해설
              </h2>
              <p className="mt-2 text-gray-700">
                틀린 문항의 정답과 근거 조항입니다. 원문은{" "}
                <a
                  href={ITF_RULES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-800 underline underline-offset-2"
                >
                  ITF 2026 Rules of Tennis(PDF, 영문, 새 창)
                </a>
                에서 조항 번호로 찾을 수 있습니다.
              </p>
            </div>
            <div className="space-y-5">
              {wrongAnswers.map((answer) => {
                const question = questions.find((item) => item.id === answer.id);
                if (!question) return null;

                return (
                  <Card key={answer.id} className="border-gray-200 bg-white">
                    <CardContent className="p-5 sm:p-6">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <Badge className={getCategoryColor(answer.cat)}>
                          {CATEGORY_LABELS[answer.cat]}
                        </Badge>
                        <Badge variant="outline" className="text-gray-700">
                          난이도 {answer.diff} / 3
                        </Badge>
                      </div>
                      <h3 className="mb-4 text-lg font-bold leading-7 text-gray-950">{question.q}</h3>
                      <ul className="mb-5 grid gap-2">
                        {question.options.map((option, optionIndex) => {
                          const isSelected = answer.selectedAnswer === optionIndex;
                          const isCorrect = optionIndex === question.a;
                          return (
                            <li
                              key={`${question.id}-${optionIndex}`}
                              className={`rounded-lg border p-3 text-sm ${
                                isCorrect
                                  ? "border-green-600 bg-green-50 text-green-950"
                                  : isSelected
                                    ? "border-red-600 bg-red-50 text-red-950"
                                    : "border-gray-200 bg-gray-50 text-gray-700"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                {isCorrect ? (
                                  <CheckCircle className="h-5 w-5 shrink-0 text-green-700" aria-hidden="true" />
                                ) : isSelected ? (
                                  <XCircle className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                                ) : (
                                  <span
                                    aria-hidden="true"
                                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gray-400 text-xs"
                                  >
                                    {optionIndex + 1}
                                  </span>
                                )}
                                <span className="leading-6">{option}</span>
                                {isCorrect && (
                                  <Badge className="ml-auto bg-green-100 text-green-800">정답</Badge>
                                )}
                                {isSelected && !isCorrect && (
                                  <Badge className="ml-auto bg-red-100 text-red-800">내 선택</Badge>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                        <div className="mb-2 flex items-center gap-2 font-semibold text-blue-900">
                          <BookOpen className="h-5 w-5" aria-hidden="true" />
                          해설 · {question.rule}
                        </div>
                        <p className="text-sm leading-6 text-blue-900">{question.exp}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="px-4 py-10" aria-labelledby="next-steps">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 text-center">
            <h2 id="next-steps" className="text-2xl font-bold text-gray-950">다음 단계</h2>
            <p className="mt-2 text-gray-700">
              노애드·매치 타이브레이크처럼 모임마다 다른 방식은 경기 전에 정해 두고, 점수 규칙은 점수 계산 퀴즈로 따로 확인해 보세요.
            </p>
          </div>

          <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Button asChild className="w-full bg-emerald-700 text-white hover:bg-emerald-800">
              <Link href="/tennis-rules-quiz/quiz">
                <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
                다시 풀기
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full border-gray-300 bg-white text-gray-900">
              <Link href="/utility/tennis-scoring-quiz">
                <BookOpen className="mr-2 h-4 w-4" aria-hidden="true" />
                점수 계산 퀴즈
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full border-gray-300 bg-white text-gray-900">
              <Link href="/utility/ntrp-test">
                <Trophy className="mr-2 h-4 w-4" aria-hidden="true" />
                NTRP 테스트
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full border-gray-300 bg-white text-gray-900">
              <Link href="/tennis-rules-quiz">
                <Target className="mr-2 h-4 w-4" aria-hidden="true" />
                퀴즈 소개로
              </Link>
            </Button>
          </div>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              onClick={generateShareImage}
              disabled={isGeneratingImage}
              variant="outline"
              className="border-gray-300 bg-white text-gray-900"
            >
              <Download className="mr-2 h-4 w-4" aria-hidden="true" />
              {isGeneratingImage ? "이미지 생성 중" : "결과 이미지 저장"}
            </Button>
            <Button
              type="button"
              onClick={generatePDF}
              disabled={isGeneratingPDF}
              variant="outline"
              className="border-gray-300 bg-white text-gray-900"
            >
              <Download className="mr-2 h-4 w-4" aria-hidden="true" />
              {isGeneratingPDF ? "PDF 생성 중" : "점수 요약 PDF(영문)"}
            </Button>
            <Button
              type="button"
              onClick={copyToClipboard}
              variant="outline"
              className="border-gray-300 bg-white text-gray-900"
            >
              <Share2 className="mr-2 h-4 w-4" aria-hidden="true" />
              퀴즈 링크 복사
            </Button>
          </div>
          <p className="mt-6 text-center text-xs leading-5 text-gray-600">
            기준: ITF 2026 Rules of Tennis(2026년 12월 25일 확인). 점수는 이 페이지 주소에 담긴 문항 번호와 고른 보기로 다시 계산해 보여 줍니다. · {RULES_QUIZ_VERSION}
          </p>
        </div>
      </section>

      <UtilityResultLinks
        title="규칙 퀴즈 결과로 다음 점검 이어가기"
        description="규칙을 확인했다면 점수 규칙, 실력 수준, 경기 성향도 함께 점검해 보세요."
        source="tennis-rules-quiz-result"
        links={[
          {
            href: "/utility/tennis-scoring-quiz",
            title: "테니스 점수 계산 퀴즈",
            description: "듀스, 타이브레이크, 노애드 점수 규칙을 ITF 조항과 함께 확인합니다.",
          },
          {
            href: "/utility/ntrp-test",
            title: "NTRP 레벨 테스트",
            description: "현재 경기 수준을 자가 진단 문항으로 가늠해 봅니다.",
          },
          {
            href: "/utility/play-style-test",
            title: "플레이 스타일 테스트",
            description: "경기 운영 성향을 문항으로 정리해 봅니다.",
          },
          {
            href: "/utility/string-tension",
            title: "스트링 텐션 계산기",
            description: "라켓 세팅을 점검할 때 참고합니다.",
          },
          {
            href: "/utility/injury-risk",
            title: "부상 위험 체크",
            description: "운동 전 컨디션과 훈련 강도를 스스로 점검합니다.",
          },
          {
            href: "/blog",
            title: "테니스 규칙과 전술 글",
            description: "경기 운영, 규칙, 전술 해설 글을 더 읽어 보세요.",
          },
        ]}
      />
    </div>
  );
}

export default function TennisRulesQuizResult() {
  return (
    <Suspense fallback={<div className="p-8 text-center">결과를 불러오는 중입니다.</div>}>
      <TennisRulesQuizResultContent />
    </Suspense>
  );
}
