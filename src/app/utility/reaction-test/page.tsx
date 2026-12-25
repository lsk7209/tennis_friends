'use client';

import Link from 'next/link';
import { BookOpen, CheckCircle2, ClipboardList, Play, Target, Timer, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const difficulties = [
  { title: '쉬움', wait: '1~3초' },
  { title: '중간', wait: '0.8~2초' },
  { title: '어려움', wait: '0.6~1.5초' },
];

export default function ReactionTestPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#fff7ed_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-orange-500 to-rose-500 px-8 py-10 text-white shadow-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
            <Zap className="h-4 w-4" />
            반응 속도 테스트
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">화면 신호에 클릭하는 반응 시간 재 보기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-orange-50">
            빨간 화면이 초록색으로 바뀌는 순간 클릭(또는 탭)하면, 그 사이 시간을 ms 단위로 10회 보여 주는 간단한 클릭 테스트입니다.
            기록은 저장되지 않으니 비교하고 싶다면 직접 적어 두세요.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-orange-600 hover:bg-orange-50"><Link href="/utility/reaction-test/test">
                <Play className="mr-2 h-5 w-5" />
                테스트 시작
              </Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10"><Link href="/utility/focus-training">
                집중 루틴 타이머 보러 가기
              </Link></Button>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-6"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100"><Timer className="h-5 w-5 text-orange-600" /></div><h2 className="text-lg font-semibold text-slate-900">10회 기록 보기</h2><p className="mt-2 text-sm leading-6 text-slate-600">10번의 반응 시간을 하나씩 모두 보여 주고, 1초 미만 기록만으로 평균과 가장 빠른 기록을 계산합니다.</p></CardContent></Card>
          <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-6"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100"><Target className="h-5 w-5 text-orange-600" /></div><h2 className="text-lg font-semibold text-slate-900">무엇을 재는지</h2><p className="mt-2 text-sm leading-6 text-slate-600">화면 신호에 손가락으로 반응하는 시간입니다. 공을 보고 발을 움직이는 코트 위 반응과는 다르며, 실력이나 건강을 판정하지 않습니다.</p></CardContent></Card>
          <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-6"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100"><ClipboardList className="h-5 w-5 text-orange-600" /></div><h2 className="text-lg font-semibold text-slate-900">비교는 같은 조건에서</h2><p className="mt-2 text-sm leading-6 text-slate-600">기기·브라우저·화면 지연이 숫자에 함께 들어갑니다. 같은 기기, 같은 난이도에서 잰 내 기록끼리만 비교하세요.</p></CardContent></Card>
        </section>

        <section className="mt-10">
          <div className="flex items-center gap-2">
            <Timer className="h-5 w-5 text-orange-600" />
            <h2 className="text-2xl font-semibold text-slate-900">난이도 3단계</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            세 난이도 모두 같은 방식(10회 클릭)이며, 빨간 화면에서 초록 화면으로 바뀌기까지 기다리는 시간의 범위만 다릅니다.
            대기 시간은 범위 안에서 무작위로 정해집니다.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full max-w-xl text-left text-sm border border-slate-200 bg-white">
              <caption className="mb-2 text-left text-sm text-slate-500">난이도별 신호 대기 시간 (테스트 화면 설정값)</caption>
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="p-3 border-b">난이도</th>
                  <th scope="col" className="p-3 border-b">초록으로 바뀌기까지 대기</th>
                  <th scope="col" className="p-3 border-b">횟수</th>
                </tr>
              </thead>
              <tbody>
                {difficulties.map((item) => (
                  <tr key={item.title} className="border-b last:border-b-0">
                    <th scope="row" className="p-3 font-medium text-slate-900">{item.title}</th>
                    <td className="p-3">{item.wait}</td>
                    <td className="p-3">10회</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 rounded-[28px] bg-white px-8 py-8 shadow-sm border border-slate-200">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-orange-600" />
            <h2 className="text-2xl font-semibold text-slate-900">코트에서는: 리턴 준비와 포인트 사이 시간</h2>
          </div>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700 list-disc pl-5">
            <li>ITF 테니스 규칙 21조는 서버가 리시버가 준비될 때까지 서브해서는 안 된다고 정합니다. 준비 자세는 서브가 나오기 전에 갖추는 것이 기본입니다.</li>
            <li>같은 규칙 29조는 포인트 사이에 최대 25초를 허용합니다. 이 시간 안에 숨을 고르고 다음 포인트의 준비 자세로 돌아가는 습관을 연습해 볼 수 있습니다.</li>
            <li>
              출처:{' '}
              <a
                href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-700 underline"
              >
                ITF 2026 Rules of Tennis (규칙 21조, 29조)
              </a>
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <Card className="border-0 bg-orange-50 shadow-sm">
            <CardContent className="flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2 text-orange-700">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-semibold">기록 남기는 법 (제안)</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-orange-900">날짜, 기기, 난이도, 평균, 가장 빠른 기록을 한 줄로 적어 두세요. 같은 조건에서 잰 줄끼리만 비교하면 됩니다.</p>
              </div>
              <Button asChild className="bg-orange-500 text-white hover:bg-orange-600"><Link href="/utility/reaction-test/test">지금 테스트하기</Link></Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
