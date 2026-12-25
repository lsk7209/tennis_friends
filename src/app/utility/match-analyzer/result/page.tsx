'use client';

import React, { useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Target, RotateCcw, Share2, CheckCircle, AlertTriangle, ClipboardList } from 'lucide-react';
import {
  analyzeMatch,
  MATCH_METRIC_ORDER,
  MATCH_SCORE_BANDS,
  MATCH_SMALL_SAMPLE_ATTEMPTS,
  MATCH_THRESHOLDS,
  matchCountsToInput,
  matchMetricPoints,
  parseMatchCountQuery,
  type MatchAnalysisResult,
  type MatchMetricKey,
} from '@/lib/matchAnalyzer';
import { AccessibleErrorState } from '@/components/AccessibleErrorState';

const ITF_RULES_URL = 'https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf';

const METRIC_LABELS: Record<MatchMetricKey, { name: string; formula: string; unit: '%' | 'ratio' }> = {
  servePercentage: { name: '첫 서브 성공률', formula: '첫 서브가 들어간 횟수 ÷ 첫 서브 시도 횟수', unit: '%' },
  returnPercentage: { name: '리턴 포인트 승률', formula: '리턴 포인트에서 이긴 수 ÷ 리턴 포인트 수', unit: '%' },
  winnerErrorRatio: { name: '위너 ÷ 에러 비율', formula: '위너 합계 ÷ 에러 합계', unit: 'ratio' },
  netPlaySuccess: { name: '네트 포인트 승률', formula: '네트에서 이긴 포인트 ÷ 네트에서 끝난 포인트', unit: '%' },
  breakPointConversion: { name: '브레이크 기회 성공률', formula: '살린 브레이크 기회 ÷ 맞은 브레이크 기회', unit: '%' },
};

const GRADE_DESCRIPTIONS: Record<MatchAnalysisResult['grade'], string> = {
  A: '기록한 항목 대부분이 편집 기준표의 높은 구간에 들었습니다.',
  B: '기록한 항목 상당수가 편집 기준표의 높은 구간에 들었습니다.',
  C: '기록한 항목이 편집 기준표의 중간 구간에 많이 모였습니다.',
  D: '기록한 항목 가운데 편집 기준표의 낮은 구간이 여럿 있습니다.',
  F: '기록한 항목 상당수가 편집 기준표의 낮은 구간에 있습니다.',
};

const EXCLUSION_TEXT = {
  'no-attempts': '시도 횟수 0',
  'no-errors': '에러 0이라 비율 계산 불가',
} as const;

const formatThreshold = (key: MatchMetricKey, value: number) =>
  METRIC_LABELS[key].unit === '%' ? `${value}%` : value.toFixed(1);

const formatMetric = (key: MatchMetricKey, value: number) =>
  METRIC_LABELS[key].unit === '%' ? `${value.toFixed(1)}%` : value.toFixed(2);


function ListOrEmpty({ items, empty }: { items: string[]; empty: string }) {
  if (!items.length) return <p className="text-sm text-gray-600">{empty}</p>;
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="rounded-lg bg-gray-50 p-3 text-sm text-gray-800">{item}</li>
      ))}
    </ul>
  );
}

function MatchAnalyzerResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const result = useMemo<MatchAnalysisResult | null>(() => {
    const counts = parseMatchCountQuery(searchParams);
    if (!counts) return null;
    try {
      return analyzeMatch(matchCountsToInput(counts));
    } catch {
      return null;
    }
  }, [searchParams]);

  const handleRetake = () => router.push('/utility/match-analyzer/test');

  const handleShare = async () => {
    const url = window.location.href;
    const text = `TennisFriends 경기 기록 요약: 편집 기준 참고 등급 ${result?.grade ?? ''} (직접 센 숫자로 계산한 규칙 기반 요약)`;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'TennisFriends 경기 기록 요약', text, url });
        return;
      } catch (error) {
        if ((error as { name?: string } | null)?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success('결과 링크를 복사했습니다. 링크에는 입력한 숫자가 담겨 있습니다.');
    } catch {
      toast.info('자동 복사를 사용할 수 없습니다. 주소창의 링크를 직접 복사해 주세요.');
    }
  };

  if (!result) {
    return (
      <AccessibleErrorState
        title="결과를 불러올 수 없습니다"
        description="링크의 숫자가 빠졌거나 형식이 맞지 않습니다. 경기 기록을 다시 입력해 주세요."
        actionLabel="다시 입력하기"
        onAction={handleRetake}
        className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
        actionClassName="bg-blue-700 text-white hover:bg-blue-800"
      />
    );
  }

  const practice = [...result.recommendations.technical, ...result.recommendations.tactical];
  const thresholdText = result.availableMetrics
    .map((key) => `${METRIC_LABELS[key].name} ${formatThreshold(key, MATCH_THRESHOLDS[key].target)}`)
    .join(', ');
  const strengthText = result.availableMetrics
    .map((key) => `${METRIC_LABELS[key].name} ${formatThreshold(key, MATCH_THRESHOLDS[key].strength)}`)
    .join(', ');
  const fewMetrics = result.availableMetrics.length <= 2;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <section className="bg-gradient-to-br from-blue-700 to-indigo-700 py-8 md:py-12">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <Badge className="mb-4 border border-white/30 bg-white/20 px-4 py-1.5 text-sm font-semibold text-white">
            <BarChart3 className="mr-2 inline h-4 w-4" aria-hidden="true" />
            규칙 기반 경기 기록 요약
          </Badge>
          <h1 className="mb-3 text-3xl font-extrabold text-white md:text-5xl">경기 기록 요약 결과</h1>
          <p className="mx-auto max-w-2xl text-base text-blue-50 md:text-lg">
            직접 센 숫자로 5가지 비율을 계산하고 편집 기준표에 맞춰 점수를 매겼습니다. 실력 평가나 공식 통계가 아닙니다.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button type="button" onClick={handleRetake} className="bg-white text-blue-800 hover:bg-blue-50">
              <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
              다시 입력하기
            </Button>
            <Button type="button" variant="outline" onClick={() => void handleShare()} className="border-white bg-transparent text-white hover:bg-white/10">
              <Share2 className="mr-2 h-4 w-4" aria-hidden="true" />
              결과 링크 공유
            </Button>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto max-w-5xl px-4">
          <Card className="mb-8 border-2 border-blue-100 bg-white shadow-lg">
            <CardContent className="p-8 text-center">
              <h2 className="text-lg font-semibold text-gray-700">편집 기준 참고 점수</h2>
              <p className="mt-2 text-6xl font-extrabold text-blue-800">
                {result.overallScore}
                <span className="text-xl font-semibold text-gray-600"> / 100</span>
              </p>
              <Badge className="mt-4 bg-blue-700 px-4 py-2 text-lg font-bold text-white">참고 등급 {result.grade}</Badge>
              <p className="mx-auto mt-4 max-w-2xl text-gray-700">{GRADE_DESCRIPTIONS[result.grade]}</p>
              <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-600">
                기록한 {result.availableMetrics.length}개 항목에서 얻은 점수를 그 항목들의 만점 합계로 나눠 100점으로 맞췄습니다. 등급 경계는 90·80·70·60점입니다.
              </p>
              {result.excludedMetrics.length > 0 && (
                <p className="mx-auto mt-2 max-w-2xl text-sm text-amber-800">
                  계산에서 빠진 항목:{' '}
                  {result.excludedMetrics.map(({ key, reason }) => `${METRIC_LABELS[key].name}(${EXCLUSION_TEXT[reason]})`).join(', ')}
                </p>
              )}
              {(result.smallSampleMetrics.length > 0 || fewMetrics) && (
                <div role="note" className="mx-auto mt-4 max-w-2xl rounded-lg border border-amber-300 bg-amber-50 p-3 text-left text-sm leading-6 text-amber-900">
                  <p className="font-semibold">표본이 적어 참고 등급이 크게 달라질 수 있습니다</p>
                  {result.smallSampleMetrics.length > 0 && (
                    <p>
                      시도가 {MATCH_SMALL_SAMPLE_ATTEMPTS}번보다 적은 항목:{' '}
                      {result.smallSampleMetrics.map((key) => `${METRIC_LABELS[key].name}(${result.attempts[key]}번)`).join(', ')}.
                      한두 번의 결과로 비율이 크게 바뀝니다.
                    </p>
                  )}
                  {fewMetrics && <p>기록한 항목이 {result.availableMetrics.length}개뿐이라 점수와 등급이 그 항목에만 기대고 있습니다.</p>}
                  <p className="mt-1 text-xs text-amber-800">{MATCH_SMALL_SAMPLE_ATTEMPTS}번이라는 기준은 TennisFriends가 정한 안내 기준이며 통계적 기준이 아닙니다.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="mb-8 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900"><h2>항목별 계산</h2></CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="mb-2 text-left text-xs text-gray-600">
                    구간과 배점은 TennisFriends 편집 기준이며 ITF·ATP·WTA 공식 기준이 아닙니다.
                  </caption>
                  <thead>
                    <tr className="border-b text-left">
                      <th scope="col" className="p-3">항목</th>
                      <th scope="col" className="p-3">계산식</th>
                      <th scope="col" className="p-3 text-right">내 값</th>
                      <th scope="col" className="p-3 text-right">점수 / 만점</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MATCH_METRIC_ORDER.map((key) => {
                      const available = result.availableMetrics.includes(key);
                      return (
                        <tr key={key} className="border-b last:border-0">
                          <th scope="row" className="p-3 text-left font-semibold">{METRIC_LABELS[key].name}</th>
                          <td className="p-3 text-gray-700">{METRIC_LABELS[key].formula}</td>
                          <td className="p-3 text-right">{available ? formatMetric(key, result.statistics[key]) : '기록 없음'}</td>
                          <td className="p-3 text-right">
                            {available ? `${matchMetricPoints(key, result.statistics[key])} / ${MATCH_SCORE_BANDS[key].max}` : '제외'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-gray-600">
                서브 규칙 참고: 첫 서브가 폴트이면 세컨 서브를 넣고(규칙 20), 연속 두 번 폴트면 포인트를 잃습니다(규칙 24(a)) —{' '}
                <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="underline">
                  ITF 2026 테니스 규칙
                  <span className="sr-only"> (새 창에서 열림)</span>
                </a>
                .
              </p>
            </CardContent>
          </Card>

          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-bold text-gray-900">
                  <CheckCircle className="h-5 w-5 text-green-700" aria-hidden="true" />
                  <h2>기준을 넘은 항목</h2>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-xs text-gray-600">기준: 각 항목의 만점 구간({strengthText}) 이상</p>
                <ListOrEmpty items={result.strengths} empty="만점 구간에 든 항목이 없습니다." />
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-bold text-gray-900">
                  <AlertTriangle className="h-5 w-5 text-amber-700" aria-hidden="true" />
                  <h2>기준에 못 미친 항목</h2>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-xs text-gray-600">기준: 배점의 80%를 받는 구간({thresholdText}) 미만. 아래 연습 주제와 다음 경기 목표도 같은 기준을 씁니다.</p>
                <ListOrEmpty items={result.weaknesses} empty="모든 기록 항목이 이 기준 이상입니다." />
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-bold text-gray-900">
                <Target className="h-5 w-5 text-blue-700" aria-hidden="true" />
                <h2>다음 연습과 다음 경기 목표</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                아래 문장은 &lsquo;기준에 못 미친 항목&rsquo;과 같은 기준({thresholdText}) 아래인 항목에 미리 정해 둔 일반 연습 주제를 붙인 것입니다. 개인 코칭이나 효과를 약속하는 처방이 아닙니다.
              </p>
              <div>
                <h3 className="mb-2 font-semibold text-gray-900">연습 주제</h3>
                <ListOrEmpty items={[...result.improvements, ...practice]} empty="기준 아래인 항목이 없어 따로 붙인 연습 주제가 없습니다." />
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-gray-900">다음 경기에서 확인할 숫자</h3>
                <ListOrEmpty items={result.nextMatchGoals} empty="목표 기준 아래인 항목이 없습니다. 같은 방식으로 다음 경기를 다시 세어 비교해 보세요." />
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8 border-2 border-emerald-200 bg-emerald-50">
            <CardContent className="flex flex-col items-start gap-4 p-6 md:flex-row md:items-center">
              <ClipboardList className="h-8 w-8 flex-none text-emerald-700" aria-hidden="true" />
              <div className="flex-1 text-sm leading-6 text-emerald-950">
                <h2 className="text-lg font-bold">결과를 읽는 법</h2>
                <p>한 경기 숫자는 상대와 날씨, 세는 기준에 따라 크게 달라집니다. 같은 기준으로 몇 경기를 세어 흐름을 비교하는 용도로 쓰세요.</p>
              </div>
              <Button asChild variant="outline" className="border-emerald-700 text-emerald-900">
                <Link href="/utility/match-recorder">경기 기록 도구 보기</Link>
              </Button>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-gray-600">
            이 결과는 입력값만으로 계산되며 이 사이트에 저장되지 않습니다. 결과 링크에는 입력한 숫자가 담깁니다.
          </p>
        </div>
      </section>
    </div>
  );
}

export default function MatchAnalyzerResultPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center" role="status">결과를 불러오는 중…</div>}>
      <MatchAnalyzerResultContent />
    </Suspense>
  );
}
