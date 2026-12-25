"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  Clock,
  Play,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import FAQSection from "@/components/seo/FAQSection";
import QuizSchema from "@/components/seo/QuizSchema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ITF_RULES_URL, QUESTION_BANK, QUIZ_LENGTH } from "@/lib/tennisQuiz";

// Fixed list (not a "tip of the day"): a date-based pick differed between the
// prerendered HTML and the browser and caused a hydration mismatch.
const RULE_TIPS = [
  {
    situation: "토스한 공이 마음에 안 들어 치지 않고 잡았다",
    ruling: "폴트가 아닙니다. 잡거나 바닥에 떨어뜨리고 다시 서브할 수 있습니다. 치려고 휘둘렀다가 헛치면 폴트입니다.",
    rule: "19조 사례 1, 19조 b",
  },
  {
    situation: "서브가 네트 상단에 맞고 서비스 박스에 들어갔다",
    ruling: "렛입니다. 그 서브만 다시 넣고, 앞선 폴트는 지워지지 않습니다. 서브가 네트 포스트에 맞았다면 폴트입니다.",
    rule: "22조, 19조 c",
  },
  {
    situation: "랠리 중 공이 네트에 맞고 상대 코트에 떨어졌다",
    ruling: "인플레이입니다. 네트, 포스트, 스트랩, 밴드에 맞아도 넘어가서 올바른 코트에 떨어지면 정상 리턴입니다.",
    rule: "25조 a",
  },
  {
    situation: "서브 동작 중 발이 센터마크 연장선을 밟았다",
    ruling: "풋폴트입니다. 베이스라인·코트 안, 사이드라인 가상 연장선 바깥, 센터마크 가상 연장선을 밟으면 안 됩니다.",
    rule: "18조",
  },
  {
    situation: "포인트 중 옆 코트 공이 굴러 들어왔다",
    ruling: "방해로 렛이 선언되면 포인트 전체를 첫 서브부터 다시 합니다. 포인트 시작 때 이미 놓여 있던 공은 방해가 아닙니다.",
    rule: "26조, 23조 사례 1, 26조 사례 4",
  },
  {
    situation: "복식에서 세트 중간에 리시브 위치를 바꾸고 싶다",
    ruling: "바꿀 수 없습니다. 리시브 순서는 그 세트가 끝날 때까지 이어지고, 새 세트를 시작할 때 다시 정합니다.",
    rule: "15조",
  },
];

export default function TennisRulesQuizIntro() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com";
  const quizUrl = `${siteUrl}/tennis-rules-quiz`;

  const faqItems = [
    {
      question: "테니스 규칙 퀴즈는 어떤 내용인가요?",
      answer: `서브, 풋폴트, 렛, 복식, 타이브레이크, 방해, 인플레이 판정처럼 경기에서 자주 헷갈리는 상황을 ${QUESTION_BANK.length}개 문항 중 ${QUIZ_LENGTH}문항씩 골라 묻습니다. 모든 정답은 ITF(국제테니스연맹) 2026 Rules of Tennis 조항을 기준으로 하고, 해설에 조항 번호를 적었습니다.`,
    },
    {
      question: "퀴즈를 푸는 데 얼마나 걸리나요?",
      answer:
        "보통 5분 안팎입니다. 문항마다 보기를 고르고 다음 버튼을 눌러 넘어가며, 이전 문항으로 돌아가 답을 바꿀 수도 있습니다. 정답과 해설은 마지막 문항 뒤 결과 화면에서 한꺼번에 보여 줍니다.",
    },
    {
      question: "결과 등급은 어떻게 나뉘나요?",
      answer:
        "12문항 기준으로 10개 이상 맞히면 '규칙 이해 우수', 7~9개는 '경기 준비 완료', 4~6개는 '학습 중', 0~3개는 '입문 단계'입니다. 등급은 이 퀴즈 안에서의 기준일 뿐 공인 자격이나 심판 능력을 뜻하지 않습니다.",
    },
    {
      question: "동호회 경기 방식이 퀴즈와 다르면 어떻게 하나요?",
      answer:
        "노애드나 10포인트 매치 타이브레이크는 ITF 규칙 부록 VI의 대체 방식이라 대회와 모임마다 쓰는지가 다릅니다. 대회 요강이나 모임에서 정한 방식이 있으면 그것을 따르고, 경기 전에 서로 확인해 두세요.",
    },
  ];

  const features = [
    {
      icon: CheckCircle,
      title: "조항 번호가 붙은 해설",
      description: "틀린 문항마다 정답과 함께 근거가 된 ITF 규칙 조항·사례 번호를 보여 줍니다.",
    },
    {
      icon: Target,
      title: "영역별 오답 정리",
      description: "서브, 렛/네트, 복식 등 틀린 영역을 묶고, 영역마다 다시 볼 조항을 알려 줍니다.",
    },
    {
      icon: Trophy,
      title: "결과 저장",
      description: "결과 카드를 이미지로 저장하거나 점수 요약을 PDF(영문)로 받을 수 있습니다.",
    },
  ];

  return (
    <>
      <QuizSchema
        name="테니스 규칙 퀴즈"
        description="ITF 2026 Rules of Tennis 조항을 기준으로 한 12문항 테니스 규칙 퀴즈. 정답, 조항 번호가 붙은 해설, 영역별 오답 정리를 제공합니다."
        url={quizUrl}
        numberOfQuestions={QUIZ_LENGTH}
        timeRequired="PT5M"
        educationalLevel="Beginner to Advanced"
        about="테니스 경기 규칙 학습"
      />

      <div className="min-h-screen bg-white">
        <section
          className="border-b border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-sky-50 px-4 py-12 sm:py-16"
          aria-labelledby="rules-quiz-title"
        >
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <Badge className="mb-5 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                {QUIZ_LENGTH}문항 · ITF 2026 규칙 기준
              </Badge>
              <h1
                id="rules-quiz-title"
                className="mb-5 text-4xl font-bold leading-tight text-gray-950 sm:text-5xl"
              >
                테니스 규칙 퀴즈: 경기 중 판정, 바로 내릴 수 있나요?
              </h1>
              <p className="mb-8 max-w-2xl text-lg leading-8 text-gray-700">
                토스한 공을 잡으면 폴트일까, 서브가 네트 포스트에 맞으면 렛일까? 동호회 경기에서 자주 헷갈리는
                상황을 {QUIZ_LENGTH}문항으로 풀어 봅니다. 결과 화면에서 정답, 근거 조항, 다시 볼 영역을 확인하세요.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="w-full bg-emerald-700 px-7 py-6 text-base font-semibold text-white hover:bg-emerald-800 sm:w-auto"
                >
                  <Link href="/tennis-rules-quiz/quiz">
                    <Play className="mr-2 h-5 w-5" aria-hidden="true" />
                    퀴즈 시작
                    <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-gray-300 bg-white px-7 py-6 text-base font-semibold text-gray-900 hover:border-emerald-600 sm:w-auto"
                >
                  <Link href="/utility/tennis-scoring-quiz">
                    <BookOpen className="mr-2 h-5 w-5" aria-hidden="true" />
                    점수 계산 퀴즈
                  </Link>
                </Button>
              </div>
            </div>

            <Card className="border-emerald-200 bg-white shadow-sm">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                    <BookOpen className="h-6 w-6 text-emerald-700" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-950">퀴즈 한눈에 보기</h2>
                </div>
                <dl className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg bg-gray-50 p-3">
                    <dt className="text-xs text-gray-700">문항</dt>
                    <dd className="text-lg font-bold text-gray-950">{QUIZ_LENGTH}</dd>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3">
                    <dt className="text-xs text-gray-700">예상 시간</dt>
                    <dd className="text-lg font-bold text-gray-950">약 5분</dd>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3">
                    <dt className="text-xs text-gray-700">영역</dt>
                    <dd className="text-lg font-bold text-gray-950">9개</dd>
                  </div>
                </dl>
                <p className="mt-6 text-sm leading-6 text-gray-700">
                  {QUESTION_BANK.length}개 문항 중 영역마다 하나 이상이 들어가도록 {QUIZ_LENGTH}문항을 고릅니다. 다시
                  풀면 다른 문항이 섞여 나옵니다.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="px-4 py-12" aria-labelledby="rule-tips">
          <div className="mx-auto max-w-6xl">
            <h2 id="rule-tips" className="text-2xl font-bold text-gray-950">
              실전에서 자주 헷갈리는 판정 6가지
            </h2>
            <p className="mt-2 text-gray-700">
              퀴즈 전에 한 번 읽어 두면 좋은 상황입니다. 괄호 안은 ITF 2026 Rules of Tennis의 조항 번호입니다.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <caption className="sr-only">경기 상황별 ITF 규칙 판정과 근거 조항</caption>
                <thead>
                  <tr className="border-b-2 border-gray-300 bg-gray-50 text-gray-950">
                    <th scope="col" className="p-3 font-semibold">상황</th>
                    <th scope="col" className="p-3 font-semibold">판정</th>
                    <th scope="col" className="p-3 font-semibold">근거 조항</th>
                  </tr>
                </thead>
                <tbody>
                  {RULE_TIPS.map((tip) => (
                    <tr key={tip.situation} className="border-b border-gray-200 align-top">
                      <th scope="row" className="p-3 font-semibold text-gray-950">
                        {tip.situation}
                      </th>
                      <td className="p-3 leading-6 text-gray-800">{tip.ruling}</td>
                      <td className="whitespace-nowrap p-3 text-gray-700">{tip.rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 px-4 py-12" aria-labelledby="quiz-features">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 id="quiz-features" className="text-2xl font-bold text-gray-950">
                  퀴즈에서 확인하는 것
                </h2>
                <p className="mt-2 text-gray-700">
                  조항을 외우기보다, 경기 중 바로 판정을 내리는 데 필요한 구분을 점검합니다.
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Clock className="h-4 w-4" aria-hidden="true" />
                모바일에서도 풀 수 있습니다
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="border-gray-200 bg-white">
                    <CardContent className="p-6">
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100">
                        <Icon className="h-6 w-6 text-emerald-700" aria-hidden="true" />
                      </div>
                      <h3 className="mb-2 text-lg font-bold text-gray-950">{feature.title}</h3>
                      <p className="text-sm leading-6 text-gray-700">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 py-12" aria-labelledby="quiz-basis">
          <div className="mx-auto max-w-4xl">
            <h2 id="quiz-basis" className="text-2xl font-bold text-gray-950">
              정답 기준과 한계
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-800">
              <li>
                모든 정답은{" "}
                <a
                  href={ITF_RULES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-800 underline underline-offset-2"
                >
                  ITF 2026 Rules of Tennis(PDF, 영문, 새 창)
                </a>
                를 기준으로 2026년 12월 25일에 확인했습니다.
              </li>
              <li>
                노애드, 매치 타이브레이크는 규칙 부록 VI의 대체 방식입니다. 대회 요강이나 모임에서 정한 방식이
                있으면 그것이 우선이니 경기 전에 확인하세요.
              </li>
              <li>
                이 퀴즈는 규칙 공부용입니다. 심판이 있는 대회의 판정이나 대회별 행동 규정(코드 위반 등)은 다루지
                않습니다.
              </li>
              <li>
                점수·듀스·타이브레이크 점수 규칙만 따로 연습하려면{" "}
                <Link
                  href="/utility/tennis-scoring-quiz"
                  className="font-semibold text-emerald-800 underline underline-offset-2"
                >
                  테니스 점수 계산 퀴즈
                </Link>
                를 이용하세요.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-gray-50 px-4 py-12" aria-label="관련 도구">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
            <Link href="/utility/ntrp-test" className="group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
              <Card className="h-full border-gray-200 bg-white transition-colors group-hover:border-emerald-500">
                <CardContent className="p-5">
                  <Trophy className="mb-3 h-6 w-6 text-emerald-700" aria-hidden="true" />
                  <h3 className="font-bold text-gray-950">NTRP 테스트</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    자가 진단 문항으로 현재 경기 수준을 가늠해 봅니다.
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/utility/play-style-test" className="group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
              <Card className="h-full border-gray-200 bg-white transition-colors group-hover:border-emerald-500">
                <CardContent className="p-5">
                  <Users className="mb-3 h-6 w-6 text-emerald-700" aria-hidden="true" />
                  <h3 className="font-bold text-gray-950">플레이 스타일 테스트</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    경기 운영 성향을 문항으로 정리해 봅니다.
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/utility/string-tension" className="group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
              <Card className="h-full border-gray-200 bg-white transition-colors group-hover:border-emerald-500">
                <CardContent className="p-5">
                  <Target className="mb-3 h-6 w-6 text-emerald-700" aria-hidden="true" />
                  <h3 className="font-bold text-gray-950">스트링 텐션 계산기</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    라켓 스트링 세팅을 점검할 때 참고합니다.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
          <p className="mx-auto mt-5 max-w-6xl text-sm text-gray-700">
            운동 전 컨디션이 걱정된다면{" "}
            <Link
              href="/utility/injury-risk"
              className="font-semibold text-emerald-800 underline underline-offset-2"
            >
              부상 위험 체크
            </Link>
            로 스스로 점검해 볼 수 있습니다.
          </p>
        </section>

        <div className="px-4 py-12">
          <div className="mx-auto max-w-4xl">
            <FAQSection items={faqItems} id="quiz-faq" title="자주 묻는 질문" />
          </div>
        </div>
      </div>
    </>
  );
}
