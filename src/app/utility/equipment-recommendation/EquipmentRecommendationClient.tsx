'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, ArrowRight, Info, ListChecks, Ruler } from 'lucide-react';

const STEPS = [
  { title: '질문 4개에 답하기', description: '나이대, 테니스를 친 기간, 플레이 성향, 가장 신경 쓰이는 부위를 고릅니다(16세 이상 기준). 답변은 서버로 보내지 않습니다.' },
  { title: '규칙에 대입', description: '도구에 들어 있는 라켓 8종·스트링 6종 목록에 아래 점수 규칙을 적용해 점수가 높은 순으로 3개씩 고릅니다. 결과 주소(URL)에는 고른 후보의 id만 담기고 답변은 담기지 않습니다.' },
  { title: '후보 확인', description: '후보 이름과 편집 점수를 보여 줍니다. 각 후보가 받은 점수와 적용된 규칙은 답한 브라우저 탭에만 잠시 보관돼 그 탭에서만 보이고, 공유 링크에는 담기지 않습니다. 가격, 제조사 사양, 재고, 판매처는 보여 주지 않습니다.' },
];

const RULES = [
  '플레이 성향: 고른 성향(컨트롤·파워·스핀)의 편집 점수 × 6점. 올라운더는 파워·컨트롤·스핀 점수 합 × 2점(세 점수 평균 × 6과 같음)',
  '친 기간: 편집팀이 그 기간에 맞게 분류한 후보에 +15점 — 1년 미만은 초급자, 1~3년은 중급자, 3~5년은 중급자·고급자, 5년 이상은 고급자 분류',
  '친 기간 1년 미만: 편집팀이 고급자로만 분류한 후보는 -15점',
  '테니스 엘보나 어깨를 고르면 편안함 점수 7 이상인 후보에 +25점',
  '나이에서 40-49세·50-59세·60세 이상을 고르면 편안함 점수 7 이상인 후보에 +15점',
  '라켓과 스트링에 같은 규칙을 따로 적용하고, 점수가 같으면 도구 목록에 들어 있는 순서대로 보여 줍니다',
];

export default function EquipmentRecommendationIntro() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="text-center">
            <Badge className="mb-6 border border-indigo-200 bg-white/80 px-5 py-2 text-sm font-semibold text-indigo-700">
              <Target className="mr-2 inline h-4 w-4" />
              규칙 기반 장비 후보 찾기
            </Badge>
            <h1 className="mb-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl">
              라켓·스트링 후보를 좁혀 보는 참고 도구
            </h1>
            <p className="mx-auto mb-10 max-w-3xl text-lg font-medium leading-relaxed text-gray-700 md:text-xl">
              질문에 답하면 도구에 들어 있는 짧은 목록에서 정해진 규칙으로 라켓과 스트링 후보를 3개씩 보여 줍니다.
              과학적 분석이나 전문가 상담이 아니며, 구매 결정은 시타와 제조사 사양 확인 뒤에 하세요.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 px-10 py-6 text-lg font-bold text-white hover:from-indigo-700 hover:to-purple-700 sm:w-auto">
                <Link href="/utility/equipment-recommendation/test">
                  <Target className="mr-2 h-5 w-5" />
                  질문에 답하기
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full border-2 border-gray-300 bg-white/80 px-10 py-6 text-lg font-bold text-gray-900 hover:border-indigo-500 sm:w-auto">
                <Link href="/utility/ntrp-test">먼저 NTRP 자기 평가하기</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-gray-600">로그인 없이 무료로 이용할 수 있습니다.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-8 text-center text-3xl font-extrabold text-gray-900 md:text-4xl">도구가 하는 일</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <Card key={step.title} className="h-full border-0 bg-white shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-xl font-extrabold text-white">
                    {index + 1}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="text-base leading-relaxed text-gray-600">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-gray-50 to-slate-100 py-16">
        <div className="container mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
          <Card className="border-0 bg-white shadow-lg">
            <CardContent className="p-6">
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-900">
                <ListChecks className="h-6 w-6 text-indigo-600" />
                가점 규칙 요약
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
                {RULES.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-gray-600">
                파워·컨트롤·스핀·편안함 점수(10점 만점)와 초급자·중급자·고급자 분류는 TennisFriends 편집팀이 붙인 값이며 실험실 측정치나 제조사 자료가 아닙니다. 그래서 결과도 이 편집 분류를 따른 것일 뿐입니다. 가격, 헤드 크기, 무게, 그립, 스트링 종류, 코트는 점수에 쓰지 않아 묻지 않습니다.
              </p>
            </CardContent>
          </Card>
          <Card className="border-0 bg-white shadow-lg">
            <CardContent className="p-6">
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-900">
                <Ruler className="h-6 w-6 text-indigo-600" />
                라켓 규격의 기본
              </h2>
              <p className="text-sm leading-6 text-gray-700">
                국제테니스연맹(ITF) 2026 테니스 규칙 부록 II는 라켓 전체 길이 73.7cm(29.0인치)·전체 폭 31.7cm(12.5인치) 이하, 타구면 길이 39.4cm(15.5인치)·폭 29.2cm(11.5인치) 이하로 정하고,
                줄은 교차해 번갈아 엮거나 접합해야 하며 패턴은 대체로 균일해야 한다고 규정합니다(
                <a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline">ITF Rules of Tennis 2026</a>
                ). 시중 라켓은 대부분 이 범위 안에서 헤드 크기·무게·밸런스가 달라지므로, 같은 모델명이라도 세대·버전별 사양은 제조사 사양표에서 확인하세요.
              </p>
              <h3 className="mt-5 mb-2 text-base font-bold text-gray-900">시타할 때 비교할 세 가지 용어</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
                <li>헤드 크기: 줄이 매인 타구면의 넓이(보통 제곱인치)입니다. 미국테니스협회(USTA) 안내는 헤드가 작을수록 다루기 쉽고 컨트롤 쪽, 클수록 실수 여유와 파워 쪽이라고 설명합니다(<a href="https://www.usta.com/en/home/improve/gear-up/national/how-does-a-racquet-s-size--weight-and-length-affect-my-strokes-.html" target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline">USTA</a>).</li>
                <li>무게: 같은 안내는 가벼운 라켓은 다루기 쉽고 무거운 라켓은 더 안정적이라고 설명합니다. 윌슨(Wilson) 안내는 너무 무거우면 팔이나 어깨가 불편할 수 있다고 덧붙입니다(<a href="https://www.wilson.com/en-us/blog/tennis/how-tos/how-choose-tennis-racket" target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline">Wilson: How to Choose a Tennis Racket</a>).</li>
                <li>밸런스: 무게가 헤드 쪽(헤드 헤비)에 있는지 손잡이 쪽(헤드 라이트)에 있는지를 말합니다. 윌슨 안내는 헤드 라이트는 다루기 쉽고, 헤드 헤비는 파워와 빗맞은 공에서의 안정감이 더 있다고 설명합니다.</li>
              </ul>
              <p className="mt-3 text-xs leading-5 text-gray-600">이 도구의 후보 계산에는 위 세 가지 사양이 쓰이지 않습니다. 후보를 시타할 때 같은 조건에서 비교해 보는 기준으로만 쓰세요.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="flex gap-3 p-6 text-sm leading-6 text-amber-900">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0" />
              <div className="space-y-2">
                <p>
                  라켓·스트링 외에 오버그립·댐퍼·라켓백 같은 액세서리는 점수를 매기지 않으며 특정 제품을 고르지 않습니다.
                </p>
                <p>
                  도구에는 가격 정보가 없으며 후보 순서도 가격과 관계없습니다. 가격은 시기와 판매처마다 다르니 구매처에서 직접 확인하세요.
                </p>
                <p>
                  부상 질문은 편안함 점수가 높은 후보에 가점을 주는 데만 쓰이며, 어떤 장비도 부상을 예방하거나 치료한다고 보장하지 않습니다. 팔꿈치 통증이 쉬고 스스로 관리해도 2주 이상 이어지면 의사와 상의하라는 것이 영국 국민보건서비스(NHS)의 안내입니다(
                  <a href="https://www.nhs.uk/conditions/tennis-elbow/" target="_blank" rel="noopener noreferrer" className="underline">NHS: Tennis elbow</a>
                  ).
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
