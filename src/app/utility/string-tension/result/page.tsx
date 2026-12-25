'use client';

import React, { Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calculator, Share2, RotateCcw, Target, Settings, TrendingUp, AlertCircle, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { calculateTension, getTensionComparison, isTensionInput, TENSION_MODEL_VERSION, TensionInput } from '@/lib/tensionCalc';
import { AccessibleErrorState } from '@/components/AccessibleErrorState';

function StringTensionResultContent() {
  const searchParams = useSearchParams();
  const derived = useMemo(() => {
    const params = {
      headSize: searchParams.get('headSize') as TensionInput['headSize'],
      stringType: searchParams.get('stringType') as TensionInput['stringType'],
      playStyle: searchParams.get('playStyle') as TensionInput['playStyle'],
      // 플레이 환경은 v4부터 계산에 쓰지 않습니다. 예전 주소에 있으면 값만 확인합니다.
      environment: (searchParams.get('environment') ?? undefined) as TensionInput['environment'],
      feelPreference: searchParams.get('feelPreference') as TensionInput['feelPreference'],
      // 참고 NTRP는 선택 항목이므로 주소에 없으면 undefined로 둡니다(null이면 검증에서 탈락하던 문제 수정).
      ntrpLevel: (searchParams.get('ntrpLevel') ?? undefined) as TensionInput['ntrpLevel']
    };

    if (isTensionInput(params)) {
      const inputData: TensionInput = params;
      return {
        inputData,
        result: calculateTension(inputData),
      };
    }

    return null;
  }, [searchParams]);

  const result = derived?.result ?? null;
  const inputData = derived?.inputData ?? null;

  const getStyleColor = (style: string) => {
    const colors = {
      '컨트롤형': 'from-blue-500 to-cyan-500',
      '파워형': 'from-red-500 to-orange-500',
      '스핀형': 'from-green-500 to-emerald-500',
      '올라운더': 'from-yellow-400 to-orange-400'
    };
    return colors[style as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const copyToClipboard = () => {
    if (result) {
      const text = `TennisFriends 스트링 텐션 시작점(편집 규칙)\n\n시작 범위: ${result.range}${result.clamp ? ` (${result.clamp.label})` : ''}\n플레이 성향: ${result.style}\n\n라켓에 적힌 권장 범위가 있으면 그쪽을 먼저 따르세요.\nhttps://tennisfrens.com/utility/string-tension`;
      navigator.clipboard
        .writeText(text)
        .then(() => toast.success('결과가 클립보드에 복사되었습니다.'))
        .catch(() => toast.error('복사에 실패했습니다.'));
    }
  };

  if (!result || !inputData) {
    return (
      <AccessibleErrorState
        title="결과를 불러올 수 없습니다"
        description="입력 데이터가 올바르지 않습니다. 다시 테스트해 주세요."
        actionLabel="다시 테스트하기"
        actionHref="/utility/string-tension/test"
        className="bg-gradient-to-br from-blue-50 via-emerald-50 to-teal-50"
        actionClassName="bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:from-blue-700 hover:to-emerald-700"
        icon={<AlertCircle aria-hidden="true" className="mx-auto mb-4 h-16 w-16 text-red-500" />}
      />
    );
  }

  const comparison = getTensionComparison(inputData);
  const styleGradient = getStyleColor(result.style);
  const bandOf = (lb: number) =>
    lb <= result.wilsonBands.power.maxLb ? 'Wilson 파워 구간' : 'Wilson 컨트롤 구간';
  const bandComparison =
    result.appliedBand.kind === 'material'
      ? `Wilson 안내에는 ${result.style} 구간이 따로 없어 재질 범위 가운데에서 출발했습니다. 결과 ${result.tensionLb}lb는 Wilson 기준으로 ${bandOf(result.tensionLb)}에 들어갑니다.`
      : `${result.style}은 Wilson ${result.appliedBand.kind === 'power' ? '파워' : '컨트롤'} 구간(${result.appliedBand.minLb}~${result.appliedBand.maxLb}lb) 안에서만 계산하므로, 결과 ${result.tensionLb}lb도 그 구간 안에 있습니다. 구간 안의 위치를 정하는 헤드 크기·타구감·참고 NTRP 조정은 Wilson이 아닌 편집 규칙입니다.`;
  const inputRows = [
    { label: '라켓 헤드(편집 구분)', value: inputData.headSize },
    { label: '스트링 종류', value: inputData.stringType },
    { label: '플레이 성향', value: inputData.playStyle },
    { label: '타구감 선호', value: inputData.feelPreference },
    { label: '참고 NTRP(공식 등급 아님)', value: inputData.ntrpLevel ?? '건너뜀' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-emerald-50 to-teal-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-20 bg-gradient-to-br from-blue-600 via-emerald-600 to-teal-600">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div aria-hidden="true" className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div aria-hidden="true" className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-2 mb-8 text-sm font-semibold shadow-lg">
              <Calculator aria-hidden="true" className="h-4 w-4 mr-2 inline" />
              편집 규칙 계산 결과
            </Badge>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight">
              처음 맬 때 고를 텐션 시작점
            </h1>

            <Card className="bg-white/95 backdrop-blur-md border-0 shadow-2xl mb-8">
              <CardContent className="p-6 md:p-10">
                <p className="text-sm font-semibold text-gray-600">시작 텐션</p>
                <p className="mt-2 text-gray-900">
                  <span className="text-6xl md:text-7xl font-extrabold tabular-nums">{result.tensionLb}</span>
                  <span className="ml-2 text-2xl font-bold">lb</span>
                  <span className="ml-3 text-lg font-semibold text-gray-600">({result.tensionKg}kg)</span>
                </p>
                <p className="mt-3 text-base md:text-lg font-semibold text-gray-800 break-words">
                  시작 범위 {result.range}
                </p>
                {result.clamp && (
                  <p className="mt-3 inline-block rounded-lg bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900">
                    {result.clamp.label} (계산값 {result.unclampedLb}lb)
                  </p>
                )}
                <p className="mt-6 text-base md:text-lg text-gray-700 leading-relaxed">
                  {result.summary}
                </p>

                <Badge className={`mt-6 px-6 py-3 text-lg font-bold text-white shadow-lg bg-gradient-to-r ${styleGradient}`}>
                  {result.style} 선택
                </Badge>
                <p className="mt-6 text-sm text-gray-600">
                  출발값은 Wilson 구간에서 정하고, 그 뒤 조정은 TennisFriends 편집 규칙입니다. 라켓이나 스트링에 적힌 권장 범위가 있으면 그 범위를 먼저 따르세요.
                </p>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                type="button"
                onClick={copyToClipboard}
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <Share2 aria-hidden="true" className="h-5 w-5 mr-2" />
                결과 복사하기
              </Button>
              <Button asChild variant="outline" className="bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/30 px-8 py-6 text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300"><Link href="/utility/string-tension/test">
                  <RotateCcw aria-hidden="true" className="h-5 w-5 mr-2" />
                  다시 계산하기
                </Link></Button>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Results */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Wilson bands */}
            <Card className="bg-white border-0 shadow-2xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div aria-hidden="true" className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Wilson 구간과 이 결과
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <caption className="mb-3 text-left text-sm text-gray-500">고른 재질({result.stringRange.label})의 Wilson 파워·컨트롤 구간</caption>
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th scope="col" className="py-3 pr-4 font-bold text-gray-900">Wilson 구간</th>
                        <th scope="col" className="py-3 pr-4 font-bold text-gray-900">범위</th>
                        <th scope="col" className="py-3 font-bold text-gray-900">이 결과</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: '파워 구간', band: result.wilsonBands.power },
                        { name: '컨트롤 구간', band: result.wilsonBands.control },
                      ].map((row) => {
                        const inside = result.tensionLb >= row.band.minLb && result.tensionLb <= row.band.maxLb;
                        return (
                          <tr key={row.name} className={`border-b border-gray-100 ${inside ? 'bg-blue-50' : ''}`}>
                            <th scope="row" className="py-3 pr-4 font-semibold text-gray-900">{row.name}</th>
                            <td className="py-3 pr-4 text-gray-800">{row.band.minLb}~{row.band.maxLb}lb</td>
                            <td className="py-3 text-gray-800">{inside ? `${result.tensionLb}lb가 이 구간에 들어감` : '해당 없음'}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-sm leading-6 text-gray-700">{bandComparison}</p>
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Wilson은 초급·중급·상급별 세부 값도 제시합니다. 나일론·거트와 하이브리드는 상급일수록 낮게, 폴리는 상급일수록 높게 매도록 해 재질마다 방향이 다르므로, 이 계산기는 그 값을 쓰지 않습니다. 참고 NTRP 조정(2.5 −1lb, 4.0 이상 +1lb)은 재질과 상관없는 편집 규칙이라 Wilson 수준별 값과 방향이 다를 수 있습니다.
                </p>
              </CardContent>
            </Card>

            {/* Applied adjustments */}
            <Card className="bg-white border-0 shadow-2xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div aria-hidden="true" className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Settings className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    계산 과정
                  </h2>
                </div>
                <ol className="space-y-2 text-sm leading-6 text-gray-800">
                  <li className="flex justify-between gap-4 border-b border-gray-100 pb-2">
                    <span>출발값: {result.startNote}</span>
                    <span className="font-bold tabular-nums">{result.startLb}lb</span>
                  </li>
                  {result.adjustments.map((item) => (
                    <li key={item.label} className="flex justify-between gap-4 border-b border-gray-100 pb-2">
                      <span>{item.label} (편집 규칙)</span>
                      <span className="font-bold tabular-nums">{item.lb > 0 ? `+${item.lb}` : `−${Math.abs(item.lb)}`}lb</span>
                    </li>
                  ))}
                  {result.clamp && (
                    <li className="flex justify-between gap-4 border-b border-gray-100 pb-2">
                      <span>계산값 {result.unclampedLb}lb → {result.clamp.label}</span>
                      <span className="font-bold tabular-nums">{result.tensionLb - result.unclampedLb > 0 ? '+' : '−'}{Math.abs(result.tensionLb - result.unclampedLb)}lb</span>
                    </li>
                  )}
                  <li className="flex justify-between gap-4 pt-1 font-bold text-gray-900">
                    <span>시작 텐션</span>
                    <span className="tabular-nums">{result.tensionLb}lb</span>
                  </li>
                </ol>
                <h3 className="mt-6 text-base font-bold text-gray-900">입력 정보 요약</h3>
                <dl className="mt-2 space-y-2 text-sm">
                  {inputRows.map((item) => (
                    <div key={item.label} className="flex justify-between gap-4 border-b border-gray-100 pb-2 last:border-0">
                      <dt className="text-gray-600">{item.label}</dt>
                      <dd className="font-bold text-gray-900">{item.value}</dd>
                    </div>
                  ))}
                </dl>
                {inputData.environment && (
                  <p className="mt-3 text-xs leading-5 text-gray-500">
                    이 주소에 예전 계산기의 플레이 환경 값({inputData.environment})이 있지만, 지금은 계절·환경 보정을 하지 않아 결과에 반영되지 않습니다.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Tips Section */}
          <Card className="mb-8 border-blue-200 bg-blue-50">
            <CardContent className="p-6 text-sm leading-6 text-blue-950">
              <h2 className="font-bold">계산 기준과 한계</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  출발값은 Wilson 텐션 안내의 재질별 구간에서 정합니다. 파워형은 파워 구간, 컨트롤형은 컨트롤 구간의 가운데에서 출발하고 결과도 그 구간 안으로 맞춥니다. 올라운더는 재질 일반 범위의 가운데, 스핀형은 거기에 +1lb(편집 규칙)에서 출발하고 재질 일반 범위 안으로 맞춥니다.
                </li>
                <li>
                  Wilson 재질별 일반 범위는 폴리 44~54lb, 하이브리드 46~56lb, 나일론·거트 50~60lb입니다. 멀티필라멘트는 나일론 계열로 보고, 자연 거트는 Wilson이 나일론과 같은 범위로 묶으므로 따로 보정하지 않습니다.
                </li>
                <li>
                  헤드 크기(Small +2lb · Oversize −2lb), 타구감(부드럽게 −2lb · 단단하게 +2lb), 참고 NTRP(2.5 −1lb · 4.0 이상 +1lb) 조정은 세 가지 모두 근거 자료로 정한 값이 아닌 TennisFriends 편집 규칙입니다. Wilson 텐션 안내는 헤드 크기와 타구감을 다루지 않습니다. 수준별 값에서도 나일론·거트와 하이브리드는 상급일수록 낮게, 폴리는 상급일수록 높게 매도록 해 재질마다 방향이 다른데, 이 계산기의 참고 NTRP 조정은 재질과 상관없이 같은 편집 규칙이라 Wilson 수준별 값과 다를 수 있습니다.
                </li>
                <li>
                  계절·기온 보정은 하지 않습니다. 확인한 Wilson 안내에 그런 보정이 없기 때문입니다.
                </li>
                <li>
                  구간 끝에 걸리면 그 끝값으로 맞추고, 위 결과와 아래 표에 &lsquo;상한·하한에 맞춤&rsquo;으로 표시합니다. 시작 범위는 결과의 ±1lb이며 구간을 넘지 않습니다. kg은 lb×0.453592를 소수점 첫째 자리로 반올림합니다.
                </li>
                <li>
                  라켓 제조사 제품 페이지에는 모델별 권장 텐션 범위가 적혀 있습니다(예: Wilson Clash 100 v3 제품 페이지의 50~60파운드). 라켓에 적힌 범위가 이 결과와 다르면 라켓 쪽을 따르세요.
                </li>
              </ul>
              <p className="mt-3">
                <a href="https://www.wilson.com/en-us/blogs/blog/what-string-tension-should-i-use-in-my-tennis-racket" target="_blank" rel="noopener noreferrer" className="underline">Wilson 텐션 안내 원문</a>
                {' · '}
                <a href="https://au.wilson.com/products/clash-100-v3-tennis-racket" target="_blank" rel="noopener noreferrer" className="underline">Wilson Clash 100 v3 제품 사양(권장 텐션 표기 예)</a>
                {' '}(2026년 12월 확인)
              </p>
              <p className="mt-2">
                모델 버전: {TENSION_MODEL_VERSION}. 라켓에 적힌 권장 범위와 현재 스트링 상태를 우선하고, 이 값은 스트링어와의 상담을 대체하지 않습니다. 입력값은 이 페이지 주소에만 담기고 따로 저장하지 않습니다.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-2xl mb-8">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-8">
                <div aria-hidden="true" className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  조정해 볼 때 참고할 점
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {result.tips.map((tip, index) => (
                  <div key={index} className="bg-gradient-to-br from-blue-50 to-emerald-50 border-2 border-blue-200 rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                      <div aria-hidden="true" className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <p className="text-gray-700 text-base leading-relaxed flex-1">{tip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Comparison Table */}
          <Card className="bg-white border-0 shadow-2xl mb-8">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-8">
                <div aria-hidden="true" className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  같은 입력에서 성향만 바꾸면
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <caption className="mb-3 text-left text-sm text-gray-500">이 계산기가 같은 입력에 성향만 바꿔 계산한 시작 범위와 실제로 적용된 조정</caption>
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th scope="col" className="text-left py-4 px-4 font-bold text-gray-900">플레이 성향</th>
                      <th scope="col" className="text-left py-4 px-4 font-bold text-gray-900">시작 범위</th>
                      <th scope="col" className="text-left py-4 px-4 font-bold text-gray-900">묶는 구간</th>
                      <th scope="col" className="text-left py-4 px-4 font-bold text-gray-900">적용된 조정</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((item) => (
                      <tr key={item.style} className={`border-b border-gray-100 ${item.isCurrent ? 'bg-blue-50' : ''}`}>
                        <th scope="row" className="py-4 px-4 text-left">
                          <Badge className={`px-4 py-2 text-sm font-bold text-white bg-gradient-to-r ${getStyleColor(item.style)}`}>
                            {item.style}{item.isCurrent ? ' (선택)' : ''}
                          </Badge>
                        </th>
                        <td className="py-4 px-4 font-bold text-gray-900">{item.tension}</td>
                        <td className="py-4 px-4 text-gray-700">{item.band}</td>
                        <td className="py-4 px-4 text-gray-600">{item.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Related Tools */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              함께 활용하면 좋은 도구들
            </h2>
            <p className="text-xl text-gray-600">
              장비와 몸 상태를 함께 돌아볼 수 있는 참고 도구입니다
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/utility/ntrp-test">
              <Card className="h-full bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <CardContent className="p-8 text-center relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Target aria-hidden="true" className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">NTRP 실력 테스트</h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    USTA NTRP를 참고한 비공식 자가 점검입니다. 결과를 참고 NTRP 입력에 쓸 수 있습니다.
                  </p>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/utility/injury-risk">
              <Card className="h-full bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <CardContent className="p-8 text-center relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Settings aria-hidden="true" className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">부상 예방 참고 점검</h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    플레이 습관 10개 질문에 편집 가산점을 매기는 참고 점검입니다. 진단이 아닙니다.
                  </p>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/blog/string-tension-feel-guide">
              <Card className="h-full bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <CardContent className="p-8 text-center relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <TrendingUp aria-hidden="true" className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">스트링 가이드</h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    텐션에 따라 타구감이 어떻게 달라지는지 정리한 글입니다.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-blue-600 via-emerald-600 to-teal-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto max-w-4xl px-4 text-center relative z-10">
          <Card className="bg-white/95 backdrop-blur-md border-0 shadow-2xl">
            <CardContent className="p-12">
              <div className="max-w-3xl mx-auto">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                  <Calculator aria-hidden="true" className="h-12 w-12 text-white" />
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                  다른 도구도 살펴보기
                </h2>
                <p className="text-xl text-gray-700 mb-10 leading-relaxed font-medium">
                  새 스트링으로 몇 번 쳐 본 뒤 같은 입력으로 다시 계산해 비교하거나, 아래 도구로 다른 부분을 점검해 보세요.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white px-10 py-6 text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"><Link href="/utility/ntrp-test">
                      <Target aria-hidden="true" className="h-5 w-5 mr-2" />
                      NTRP 실력 테스트
                      <ArrowRight aria-hidden="true" className="h-5 w-5 ml-2" />
                    </Link></Button>
                  <Button asChild variant="outline" className="text-gray-900 bg-white border-2 border-gray-300 hover:border-blue-500 px-10 py-6 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"><Link href="/utility/injury-risk">
                      <Settings aria-hidden="true" className="h-5 w-5 mr-2" />
                      부상 예방 참고 점검
                    </Link></Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

export default function StringTensionResult() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">결과를 불러오는 중입니다...</p>
        </div>
      </div>
    }>
      <StringTensionResultContent />
    </Suspense>
  );
}
