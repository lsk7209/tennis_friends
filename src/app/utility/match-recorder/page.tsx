'use client';

import Link from 'next/link';
import { BarChart3, Calendar, CheckCircle2, MapPin, Plus, Target, Trophy, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: <Plus className="h-5 w-5 text-amber-600" />,
    title: '경기 기록',
    description: '날짜, 상대, 코트 종류, 세트별 게임 수, 메모와 개선 항목을 입력해 이 브라우저에 저장합니다.',
  },
  {
    icon: <BarChart3 className="h-5 w-5 text-sky-600" />,
    title: '저장 목록',
    description: '저장한 기록은 최신순 목록으로 다시 보고 하나씩 지울 수 있습니다. 통계나 그래프는 만들지 않습니다.',
  },
  {
    icon: <Target className="h-5 w-5 text-emerald-600" />,
    title: '개선 항목',
    description: '포핸드, 리턴, 체력 관리 등 10개 항목 중 다음 연습에서 볼 것을 골라 함께 남깁니다.',
  },
];

// 실제 경기가 아닌 가상 예시입니다.
const examples = [
  { date: '예시 1', opponent: '클럽 회원 A', score: '6-4, 6-3', result: '승', court: '하드', note: '세컨드 서브를 몸쪽으로 넣었을 때 리턴 실수가 많았음. 다음 연습: 세컨드 서브 20개' },
  { date: '예시 2', opponent: '클럽 회원 B', score: '4-6, 7-6, 8-10', result: '패', court: '클레이', note: '3세트 대신 10점 매치 타이브레이크. 긴 랠리 뒤 리턴 위치가 앞으로 쏠림' },
  { date: '예시 3', opponent: '클럽 회원 C', score: '6-3, 4-6', result: '승패 미정', court: '하드', note: '코트 시간 종료로 1-1에서 중단. 세트 수가 같아 승패 미정으로 저장' },
];

const resultStyle: Record<string, string> = {
  승: 'bg-emerald-100 text-emerald-700',
  패: 'bg-rose-100 text-rose-700',
  '승패 미정': 'bg-slate-100 text-slate-700',
};

export default function MatchRecorderPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#fffbeb_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-amber-500 to-yellow-400 px-8 py-10 text-white shadow-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
            <Trophy className="h-4 w-4" />
            경기 기록
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">테니스 경기 기록장: 세트 점수와 메모를 이 기기에 남기기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-amber-50">
            경기가 끝나면 세트별 게임 수와 기억할 점 한두 줄을 남겨 두세요. 기록은 이 기기의 이 브라우저에만 저장되고 서버로 보내지 않으므로, 브라우저 데이터를 지우거나 다른 기기에서 열면 보이지 않습니다.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-amber-600 hover:bg-amber-50"><Link href="/utility/match-recorder/test">
                <Plus className="mr-2 h-5 w-5" />
                경기 기록 시작
              </Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10"><Link href="/utility/match-analyzer">
                경기 분석기 보기(별도 입력)
              </Link></Button>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-slate-200 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100">{feature.icon}</div>
                <h2 className="text-lg font-semibold text-slate-900">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="mt-10 rounded-[28px] bg-slate-900 px-8 py-8 text-white shadow-xl">
          <h2 className="text-2xl font-semibold">기록에 남기면 좋은 항목</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <div><p className="text-sm text-slate-300">상대</p><p className="mt-2 font-semibold">플레이 스타일, 손잡이, 강점</p></div>
            <div><p className="text-sm text-slate-300">환경</p><p className="mt-2 font-semibold">코트 종류, 날씨, 시간대</p></div>
            <div><p className="text-sm text-slate-300">내용</p><p className="mt-2 font-semibold">서브, 리턴, 랠리 패턴</p></div>
            <div><p className="text-sm text-slate-300">후속 액션</p><p className="mt-2 font-semibold">다음 연습에서 확인할 과제 1개</p></div>
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-amber-600" />
            <h2 className="text-2xl font-semibold text-slate-900">기록 예시 (가상)</h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">아래는 실제 경기가 아닌 예시입니다. 결과는 기록기와 같은 방식으로, 이긴 세트 수와 진 세트 수만 비교해 붙였습니다.</p>
          <div className="mt-6 space-y-4">
            {examples.map((match) => (
              <Card key={`${match.date}-${match.opponent}`} className="border-slate-200 bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{match.date}</span>
                      <span className="flex items-center gap-1"><Users className="h-4 w-4" />vs {match.opponent}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{match.court}</span>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-sm font-medium ${resultStyle[match.result]}`}>
                      {match.score} {match.result}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600"><span className="font-semibold text-slate-900">메모</span> {match.note}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-[28px] border border-slate-200 bg-white px-8 py-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">세트 점수를 적기 전에 알아 둘 규칙</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            아래 내용은 국제테니스연맹(ITF)의 <a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-700 underline">2026 테니스 규칙(영문 PDF)</a>을 따른 것입니다. 클럽 대회는 노애드·짧은 세트처럼 다른 방식을 쓰기도 하니, 대회 요강이 있으면 그쪽을 먼저 따르세요.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <caption className="pb-3 text-left text-sm text-slate-500">ITF 2026 테니스 규칙 기준 세트·타이브레이크 요약</caption>
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">상황</th>
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">규칙</th>
                  <th scope="col" className="py-2 font-semibold text-slate-900">기록기 입력 방법</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100">
                  <th scope="row" className="py-2 pr-4 font-medium">일반 세트</th>
                  <td className="py-2 pr-4">6게임을 먼저 따고 2게임 차가 나야 세트를 가져갑니다(규칙 6).</td>
                  <td className="py-2">예: 6-4, 7-5</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <th scope="row" className="py-2 pr-4 font-medium">6-6 타이브레이크</th>
                  <td className="py-2 pr-4">타이브레이크 세트는 6-6에서 7점 타이브레이크(2점 차)로 세트를 정합니다(규칙 5·6).</td>
                  <td className="py-2">세트 점수는 7-6으로 입력하고, 타이브레이크 점수는 메모에 남기세요.</td>
                </tr>
                <tr>
                  <th scope="row" className="py-2 pr-4 font-medium">10점 매치 타이브레이크</th>
                  <td className="py-2 pr-4">마지막 세트 대신 10점(2점 차) 매치 타이브레이크를 할 수 있습니다(부록 VI).</td>
                  <td className="py-2">세트 한 줄을 추가해 10-8처럼 입력합니다.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">기록기는 점수가 규칙에 맞는지 검사하지 않습니다. 이긴 세트 수와 진 세트 수가 같으면 패배가 아니라 &lsquo;승패 미정&rsquo;으로 저장합니다.</p>
        </section>

        <section className="mt-10">
          <Card className="border-0 bg-amber-50 shadow-sm">
            <CardContent className="flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2 text-amber-700">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-semibold">기록 습관 제안</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-amber-900">메모에는 잘 된 장면 하나, 흔들린 장면 하나, 다음 연습에서 확인할 과제 하나만 적어도 충분합니다.</p>
              </div>
              <Button asChild className="bg-amber-500 text-white hover:bg-amber-600"><Link href="/utility/match-recorder/test">지금 기록하러 가기</Link></Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
