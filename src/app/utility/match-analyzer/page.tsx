'use client';

import Link from 'next/link';
import { BarChart3, CheckCircle2, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const ITF_RULES_URL = 'https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf';

const metrics = [
  { title: '첫 서브 성공률', description: '첫 서브가 들어간 횟수 ÷ 첫 서브 시도 횟수' },
  { title: '리턴 포인트 승률', description: '상대 서브 포인트 중 이긴 수 ÷ 리턴 포인트 수' },
  { title: '위너 ÷ 에러 비율', description: '포핸드·백핸드·발리·스매시 위너 합계 ÷ 에러 합계' },
  { title: '네트 포인트 승률', description: '네트에서 이긴 포인트 ÷ 네트에서 끝난 포인트' },
  { title: '브레이크 기회 성공률', description: '살린 브레이크 기회 ÷ 맞은 브레이크 기회' },
];

export default function MatchAnalyzerPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#eff6ff_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-10 text-white shadow-xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">경기 기록 요약 도구</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-blue-50">
            경기 중이나 경기 뒤에 직접 센 숫자를 6단계로 넣으면 5가지 비율과 편집 기준 참고 등급(A~F)을 보여 줍니다.
            영상이나 랠리 흐름을 분석하지 않는, 입력값만 쓰는 규칙 기반 요약입니다.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-blue-800 hover:bg-blue-50"><Link href="/utility/match-analyzer/test">
                <BarChart3 className="mr-2 h-5 w-5" aria-hidden="true" />
                기록 입력 시작
              </Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white/10"><Link href="/utility/match-recorder">
                경기 기록 도구 보기
              </Link></Button>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-slate-900">계산하는 5가지 비율</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {metrics.map((metric) => (
              <Card key={metric.title} className="border-slate-200 bg-white shadow-sm">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900">{metric.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{metric.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-700">
            시도 횟수가 0인 항목은 점수와 등급에서 빠집니다. 에러를 하나도 적지 않으면 위너 ÷ 에러 비율은 계산할 수 없어 빠집니다. 첫 서브가 폴트이면 세컨 서브를 넣는다는 서브 규칙은{' '}
            <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              ITF 2026 테니스 규칙(규칙 20)
              <span className="sr-only"> (새 창에서 열림)</span>
            </a>
            을 따랐습니다.
          </p>
        </section>

        <section className="mt-10 rounded-[28px] bg-slate-900 px-8 py-8 text-white shadow-xl">
          <h2 className="text-2xl font-semibold">점수 계산 방식과 한계</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-200">
            <li>각 비율을 TennisFriends가 정한 구간표에 넣어 배점(첫 서브·리턴·위너/에러 각 25점, 네트 15점, 브레이크 기회 10점)을 주고, 기록한 항목의 만점 합계로 나눠 100점으로 맞춥니다.</li>
            <li>90·80·70·60점을 경계로 A~F 참고 등급을 붙입니다. 구간과 배점은 편집 기준이며 ITF·ATP·WTA 공식 기준이 아닙니다.</li>
            <li>위너와 에러를 어떻게 셀지는 사람마다 다르므로, 같은 기준으로 여러 경기를 세어 비교할 때 가장 쓸모가 있습니다.</li>
            <li>입력한 숫자는 결과 페이지 주소에만 담기며 이 사이트에 저장되지 않습니다.</li>
          </ul>
        </section>

        <section className="mt-10">
          <Card className="border-0 bg-blue-50 shadow-sm">
            <CardContent className="flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2 text-blue-800">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-semibold">이렇게 써 보세요</h2>
                </div>
                <p className="mt-2 text-sm leading-6 text-blue-900">
                  <ClipboardList className="mr-1 inline h-4 w-4" aria-hidden="true" />
                  경기 전에 셀 항목 두세 개만 정하고, 경기 뒤 결과에서 가장 낮게 나온 항목 하나를 다음 연습 주제로 고르세요.
                </p>
              </div>
              <Button asChild className="bg-blue-700 text-white hover:bg-blue-800"><Link href="/utility/match-analyzer/test">기록 입력하기</Link></Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
