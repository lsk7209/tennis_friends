"use client";

import { useMemo, useState } from 'react';
import { BarChart3, Calculator, Target, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { calculateServeVelocity, UTILITY_ESTIMATE_VERSION } from '@/lib/utility-estimates';

const ITF_RULES_URL = 'https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf';

export default function ServeVelocityCalculatorPage() {
  const [distance, setDistance] = useState(18.5);
  const [time, setTime] = useState(0.62);
  const [height, setHeight] = useState(2.6);
  const [angle, setAngle] = useState(6);
  const [showResult, setShowResult] = useState(false);

  const result = useMemo(() => {
    try { return { ...calculateServeVelocity({ distanceM: distance, timeSeconds: time, contactHeightM: height, launchAngleDegrees: angle }), error: null }; }
    catch { return { speedMps: 0, speedKmh: 0, adjustedSpeed: 0, grade: '-', error: '거리 1~30m, 시간 0.1~3초, 높이 1~4m, 각도 -20~30도 범위로 입력하세요.' }; }
  }, [angle, distance, height, time]);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#fff7ed_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-orange-500 to-red-500 px-8 py-10 text-white shadow-xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">서브 속도 추정 계산기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-orange-50">
            직접 잰 거리(m)를 공이 그 거리를 지나는 데 걸린 시간(초)으로 나눠, 그 구간의 평균 속도를 km/h와 m/s로 보여 줍니다.
            레이더나 스피드건 측정값이 아니라, 같은 방법으로 잰 내 기록끼리 비교하는 연습용 숫자입니다.
            타점 높이와 발사 각도는 속도 값에는 들어가지 않고, 편집부가 임의로 정한 &lsquo;참고 구분&rsquo;에만 반영됩니다.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-orange-600" />
                입력값
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <Label htmlFor="distance">측정 구간 거리 (m)</Label>
                <Input id="distance" type="number" min="1" max="30" step="0.1" value={distance} onChange={(e) => setDistance(Number(e.target.value))} />
              </div>
              <div>
                <Label htmlFor="time">그 구간을 지나는 데 걸린 시간 (초)</Label>
                <Input id="time" type="number" min="0.1" max="3" step="0.01" value={time} onChange={(e) => setTime(Number(e.target.value))} />
              </div>
              <div>
                <Label htmlFor="height">타점 높이 (m, 참고 구분에만 반영)</Label>
                <Input id="height" type="number" min="1" max="4" step="0.1" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
              </div>
              <div>
                <Label htmlFor="angle">발사 각도 (도, 참고 구분에만 반영)</Label>
                <Input id="angle" type="number" min="-20" max="30" step="1" value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
              </div>
              <Button className="w-full bg-orange-500 text-white hover:bg-orange-600" onClick={() => setShowResult(true)}>
                <Zap className="mr-2 h-4 w-4" />
                속도 계산
              </Button>
              <p className="text-sm leading-6 text-slate-600">
                입력 범위: 거리 1~30m, 시간 0.1~3초, 타점 높이 1~4m, 발사 각도 -20~30도. 입력값은 저장되지 않습니다.
              </p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {showResult ? (
              <>
                {result.error ? (
                  <p role="alert" className="rounded-md bg-red-50 p-4 font-semibold text-red-700">{result.error}</p>
                ) : (
                  <>
                    <div className="grid gap-4 md:grid-cols-3" aria-live="polite">
                      <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">구간 평균 속도</p><p className="mt-2 text-2xl font-bold text-orange-600">{result.speedKmh} km/h</p><p className="mt-1 text-xs text-slate-500">거리 ÷ 시간 × 3.6</p></CardContent></Card>
                      <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">같은 값 (m/s)</p><p className="mt-2 text-2xl font-bold text-slate-900">{result.speedMps} m/s</p><p className="mt-1 text-xs text-slate-500">거리 ÷ 시간</p></CardContent></Card>
                      <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">참고 구분 (편집 기준, 공식 레벨 아님)</p><p className="mt-2 text-2xl font-bold text-slate-900">{result.grade}</p><p className="mt-1 text-xs text-slate-500">편집 보정값 {result.adjustedSpeed} km/h 기준</p></CardContent></Card>
                    </div>

                    <Card className="border-slate-200 bg-white shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="h-5 w-5 text-orange-600" />
                          결과 읽는 법
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 text-sm leading-6 text-slate-600">
                        <p>구간 평균 속도는 입력한 거리와 시간만으로 계산한 값입니다. 공의 속도는 날아가는 동안 일정하지 않으므로, 이 값은 그 구간 전체의 평균입니다. 스피드건이나 중계 화면에 나오는 서브 속도는 측정 방식이 다르니 이 숫자와 직접 비교하지 마세요.</p>
                        <p>참고 구분은 평균 속도에 타점 높이와 발사 각도를 편집부가 임의로 정한 비율로 더한 &lsquo;편집 보정값&rsquo;으로 나눈 것입니다. 물리 공식이나 공식 기관의 기준이 아니고, NTRP 같은 공식 레벨과도 관계가 없습니다.</p>
                        <p>계산 모델 버전: {UTILITY_ESTIMATE_VERSION}</p>
                      </CardContent>
                    </Card>
                  </>
                )}
              </>
            ) : (
              <Card className="border-dashed border-slate-300 bg-white">
                <CardContent className="p-10 text-center text-slate-600">
                  왼쪽 입력값을 넣고 계산을 누르면 구간 평균 속도와 참고 구분이 표시됩니다.
                </CardContent>
              </Card>
            )}
          </div>
        </section>

        <Card className="mt-8 border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-orange-600" />
              계산 방법
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-slate-600">
            <p><strong className="text-slate-900">구간 평균 속도(km/h)</strong> = 거리(m) ÷ 시간(초) × 3.6. 화면에는 km/h는 정수로, m/s는 소수 첫째 자리까지 반올림해 표시합니다.</p>
            <p><strong className="text-slate-900">편집 보정값(km/h)</strong> = 평균 속도 + (타점 높이 − 2.3m, 0보다 작으면 0) × 4 + 발사 각도 × 0.8. 발사 각도를 음수로 넣으면 보정값이 줄어듭니다.</p>
            <p><strong className="text-slate-900">참고 구분</strong>: 편집 보정값 170 이상 &lsquo;상급&rsquo;, 140 이상 &lsquo;중상급&rsquo;, 110 이상 &lsquo;중급&rsquo;, 그 미만 &lsquo;입문&rsquo;.</p>
            <p>보정 비율(2.3m, ×4, ×0.8)과 구분 경계(110·140·170km/h)는 TennisFriends 편집부가 정한 추정 규칙이며, 출처가 있는 기준이 아닙니다. 서브 실력을 판정하는 용도로 쓰지 말고, 같은 조건에서 잰 내 기록의 변화를 보는 데만 쓰세요.</p>
          </CardContent>
        </Card>

        <Card className="mt-6 border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-orange-600" />
              거리 잡기: 코트 규격 활용
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-6 text-slate-600">
            <p>
              거리를 줄자로 재기 어렵다면 코트 규격으로 어림할 수 있습니다. 국제테니스연맹(ITF) 테니스 규칙 제1조는 코트 길이를 23.77m, 단식 코트 폭을 8.23m로 정하고,
              서비스 라인을 네트 양쪽에서 각각 6.40m 떨어진 곳에 긋도록 합니다. 아래 표의 &lsquo;계산한 거리&rsquo;는 이 치수로 편집부가 계산한 위에서 본 수평 직선거리입니다.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="mb-2 text-left font-semibold text-slate-900">ITF 규칙 제1조 치수로 계산한 서브 구간 거리</caption>
                <thead>
                  <tr className="border-b border-slate-200 text-slate-900">
                    <th scope="col" className="py-2 pr-4">구간</th>
                    <th scope="col" className="py-2 pr-4">계산</th>
                    <th scope="col" className="py-2">계산한 거리</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100">
                    <th scope="row" className="py-2 pr-4 font-medium text-slate-900">베이스라인 → 네트</th>
                    <td className="py-2 pr-4">코트 길이 23.77m ÷ 2</td>
                    <td className="py-2">약 11.89m</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <th scope="row" className="py-2 pr-4 font-medium text-slate-900">베이스라인 중앙 → 반대편 서비스 라인 중앙(T)</th>
                    <td className="py-2 pr-4">11.885m + 6.40m</td>
                    <td className="py-2">약 18.29m</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-2 pr-4 font-medium text-slate-900">베이스라인 중앙 → 반대편 서비스 라인과 단식 사이드라인이 만나는 곳</th>
                    <td className="py-2 pr-4">18.285m와 단식 폭의 절반 4.115m로 만든 직각삼각형의 빗변</td>
                    <td className="py-2">약 18.74m</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              실제로 서는 위치는 센터 마크 옆이고, 공은 대개 서비스 라인보다 앞에서 바운드하며, 공의 경로에는 높이 차이도 있습니다. 그래서 표의 거리는 어림값입니다.
              정확한 값보다 매번 같은 기준을 쓰는 것이 기록 비교에는 더 중요합니다.
            </p>
            <p className="text-xs text-slate-500">
              참고 자료: <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="underline">ITF, 2026 Rules of Tennis, Rule 1 The Court</a> (2026-12-25 확인). 표의 합산·빗변 값은 이 치수로 편집부가 계산했습니다.
            </p>
          </CardContent>
        </Card>

        <Card className="mt-6 border-slate-200 bg-slate-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-orange-600" />
              시간 재기와 기록 습관
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div>
              <p className="font-semibold text-slate-900">슬로모션 영상으로 재기</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">임팩트 장면부터 바운드 장면까지 프레임 수를 세고, 영상의 초당 프레임 수(fps)로 나눕니다. 예: 240fps 영상에서 150프레임이면 150 ÷ 240 = 0.625초입니다.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">한 프레임의 무게</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">30fps 일반 영상은 한 프레임이 약 0.033초입니다. 18.5m를 0.62초로 잰 기록(약 107km/h)에서 한 프레임만 어긋나도 약 102~114km/h로 달라지므로, fps가 높은 영상이 비교에 유리합니다.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">같은 조건으로 반복</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">같은 위치, 같은 촬영 각도, 같은 기기·설정으로 여러 번 재고 날짜와 함께 적어 두면 숫자 하나보다 변화 추이를 읽기 쉽습니다. 속도와 함께 서브가 들어간 개수도 적어 두세요.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
