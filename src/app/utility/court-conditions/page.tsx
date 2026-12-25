"use client";

import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Cloud, Eye, MapPin, Thermometer, Wind } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Surface = 'hard' | 'clay' | 'grass' | 'indoor';
type Condition = 'excellent' | 'good' | 'fair' | 'poor';

const SURFACE_LABELS: Record<Surface, string> = { hard: '하드', clay: '클레이', grass: '잔디', indoor: '실내' };
const LEVEL_LABELS: Record<string, string> = { excellent: '매우 좋음', good: '좋음', fair: '보통', poor: '나쁨' };


export default function CourtConditionsPage() {
  const [surface, setSurface] = useState<Surface>('hard');
  const [condition, setCondition] = useState<Condition>('good');
  const [temperature, setTemperature] = useState(22);
  const [humidity, setHumidity] = useState(55);
  const [wind, setWind] = useState(5);
  const [lighting, setLighting] = useState('good');
  const inputsValid = Number.isFinite(temperature) && temperature >= -30 && temperature <= 50 && Number.isFinite(humidity) && humidity >= 0 && humidity <= 100 && Number.isFinite(wind) && wind >= 0 && wind <= 100;

  const analysis = useMemo(() => {
    let score = 100;
    const tips: string[] = [];
    const risks: string[] = [];

    if (condition === 'fair') {
      score -= 15;
      risks.push('코트 표면이 고르지 않아 풋워크 안정감이 떨어질 수 있습니다.');
    }
    if (condition === 'poor') {
      score -= 30;
      risks.push('표면 상태가 나쁩니다. 젖은 곳·패인 곳·떨어진 낙엽처럼 미끄러질 수 있는 곳을 먼저 확인하고, 위험하면 플레이를 미루세요.');
    }
    if (temperature < 8 || temperature > 30) {
      score -= 20;
      risks.push(temperature > 30
        ? '30°C를 넘는 더운 조건입니다. 물을 자주 마시고 쉬는 시간을 늘리세요. 아래 온열질환 안내를 먼저 읽어 두세요.'
        : '8°C 미만의 추운 조건입니다. 워밍업을 길게 하고 벗기 쉬운 겉옷을 준비하세요.');
    }
    if (humidity > 80) {
      score -= 10;
      risks.push('습도가 높으면 땀이 잘 증발하지 않아 몸이 덜 식을 수 있고(미국 국립기상청 열 안내), 땀 때문에 그립이 미끄러울 수 있습니다.');
    }
    if (wind > 14 && surface !== 'indoor') {
      score -= 20;
      risks.push('바람이 강해 토스와 높은 탄도의 샷이 흔들릴 수 있습니다.');
    }
    if (lighting === 'fair') {
      score -= 10;
      risks.push('조명이 애매해 야간 볼 추적이 불편할 수 있습니다.');
    }
    if (lighting === 'poor') {
      score -= 20;
      risks.push('조명이 부족해 공이 잘 보이지 않으면 무리하지 말고 플레이를 멈추는 편이 안전합니다.');
    }

    if (surface === 'clay') tips.push('영국테니스협회(LTA)는 클레이가 다른 표면보다 느리고 공이 높게 튀는 편이라 랠리가 길어진다고 설명합니다. 멈추기 어려우니 슬라이딩으로 멈출 여유를 두고 준비하세요.');
    if (surface === 'grass') tips.push('LTA는 잔디·인조잔디에서 공이 낮고 빠르게 미끄러지듯 들어온다고 설명합니다. 준비 자세를 낮추고 일찍 라켓을 준비하세요.');
    if (surface === 'hard') tips.push('LTA는 하드코트가 바운드를 예측하기 쉽고 다른 표면보다 접지력이 좋다고 설명합니다. 평소 패턴을 시험하기 좋은 표면입니다.');
    if (surface === 'indoor') tips.push('실내 코트는 바람 영향이 없습니다. 바닥 재질(하드·카펫 등)에 따라 공 속도가 달라지니 첫 몇 게임은 바운드를 확인하세요.');
    if (score >= 70) tips.push('현재 조건에서는 평소 패턴을 유지해도 무리가 크지 않습니다.');
    else tips.push('감점이 큰 조건입니다. 무리한 위닝샷보다 안전한 전개를 택하고, 위험하면 일정을 바꾸는 것도 방법입니다.');

    return { score: inputsValid ? Math.min(100, Math.max(0, score)) : 0, tips, risks };
  }, [condition, humidity, inputsValid, lighting, surface, temperature, wind]);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#ecfdf5_0%,_#ffffff_34%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-emerald-600 to-green-500 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">코트 상태 체크</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">오늘 코트 환경에서 어떻게 플레이할지 판단하기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-emerald-50">
            코트 종류·표면 상태·조명처럼 코트에서 직접 본 조건과 기온·습도·바람을 넣으면, 편집부가 정한 로컬 규칙으로 100점에서 감점해 참고 점수와 표면별 팁을 보여 줍니다. 실제 코트나 기상 데이터를 조회하지 않습니다. 날씨 수치만 따져 보려면 날씨 적합성 체크를 쓰세요.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-emerald-600" />
                환경 입력
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <Label className="mb-2 block">코트 종류</Label>
                <Select value={surface} onValueChange={(value: Surface) => setSurface(value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hard">하드</SelectItem>
                    <SelectItem value="clay">클레이</SelectItem>
                    <SelectItem value="grass">잔디</SelectItem>
                    <SelectItem value="indoor">실내</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-2 block">표면 상태</Label>
                <Select value={condition} onValueChange={(value: Condition) => setCondition(value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excellent">매우 좋음</SelectItem>
                    <SelectItem value="good">좋음</SelectItem>
                    <SelectItem value="fair">보통</SelectItem>
                    <SelectItem value="poor">나쁨</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label htmlFor="temp">기온 (°C)</Label><Input id="temp" type="number" min="-30" max="50" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} /></div>
                <div><Label htmlFor="humidity">습도 (%)</Label><Input id="humidity" type="number" min="0" max="100" value={humidity} onChange={(e) => setHumidity(Number(e.target.value))} /></div>
                <div><Label htmlFor="wind">바람 (km/h)</Label><Input id="wind" type="number" min="0" max="100" value={wind} onChange={(e) => setWind(Number(e.target.value))} /></div>
                <div>
                  <Label className="mb-2 block">조명</Label>
                  <Select value={lighting} onValueChange={setLighting}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">매우 좋음</SelectItem>
                      <SelectItem value="good">좋음</SelectItem>
                      <SelectItem value="fair">보통</SelectItem>
                      <SelectItem value="poor">나쁨</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {!inputsValid && <p role="alert" className="text-sm font-semibold text-red-700">기온·습도·바람을 허용 범위 안에서 입력하세요.</p>}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">적합 점수</p><p className="mt-2 text-2xl font-bold text-emerald-700">{analysis.score}점</p></CardContent></Card>
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">코트</p><p className="mt-2 text-2xl font-bold text-slate-900">{SURFACE_LABELS[surface]}</p></CardContent></Card>
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">표면 상태</p><p className="mt-2 text-2xl font-bold text-slate-900">{LEVEL_LABELS[condition]}</p></CardContent></Card>
            </div>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="h-5 w-5 text-emerald-600" />
                  환경 요약
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-4">
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">기온</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><Thermometer className="h-4 w-4" />{temperature}도</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">습도</p><p className="mt-2 font-semibold text-slate-900">{humidity}%</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">바람</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><Wind className="h-4 w-4" />{wind}km/h</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">조명</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><Eye className="h-4 w-4" />{LEVEL_LABELS[lighting]}</p></div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  추천 전략
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analysis.tips.map((tip) => (
                  <div key={tip} className="rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
                    {tip}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                  주의 사항
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analysis.risks.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">현재 조건에서 큰 위험 신호는 많지 않습니다.</div>
                ) : (
                  analysis.risks.map((risk) => (
                    <div key={risk} className="rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                      {risk}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card className="border-rose-200 bg-rose-50 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-rose-900">
                  <AlertTriangle className="h-5 w-5 text-rose-600" />
                  더운 날 몸 상태가 이상하면
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-6 text-rose-950">
                <p>점수와 상관없이, 경기 중 어지러움·두통·메스꺼움·심한 피로가 오면 바로 멈추세요. 아래는 질병관리청(<a href="https://www.kdca.go.kr/bbs/kdca/42/214900/artclView.do" target="_blank" rel="noopener noreferrer" className="font-semibold underline">온열질환 응급조치 안내</a>)과 영국 NHS(<a href="https://www.nhs.uk/conditions/heat-exhaustion-heatstroke/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">열탈진·열사병</a>) 안내를 옮긴 것입니다.</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>즉시 시원한 곳으로 옮기고, 물수건·물·얼음·부채 등으로 체온을 내립니다. 증상이 나아지지 않으면 의료기관을 찾습니다(질병관리청).</li>
                  <li>NHS는 시원한 곳에서 30분쯤 쉬고 식히며 물을 마셔도 나아지지 않으면 바로 응급 신고하라고 안내합니다.</li>
                  <li>NHS는 체온이 매우 높을 때, 땀이 나지 않고 피부가 뜨거울 때(붉게 보일 수 있음), 심장이 빨리 뛸 때, 숨이 빠르거나 가쁠 때, 혼란스럽고 몸을 제대로 가누지 못할 때, 발작이 있을 때, 의식을 잃었을 때도 기다리지 말고 바로 응급 신고하라고 안내합니다. 국내에서는 119에 신고합니다.</li>
                  <li>의식이 없으면 신속히 119에 신고합니다. 질식 위험이 있으므로 음료를 억지로 먹이지 않습니다(질병관리청).</li>
                  <li>예방: 갈증이 없어도 물을 규칙적으로 마시고, 질병관리청은 가장 더운 낮 12시~5시에는 야외 운동을 자제하라고 권합니다.</li>
                </ul>
                <p>이 도구는 몸 상태를 판단하지 않습니다. 질병관리청은 신장질환이 있으면 물 섭취량을 의사와 상담하고, 심혈관질환·당뇨병·뇌졸중 등 만성질환이 있으면 더위에 오래 노출되지 않도록 주의하며 기존 치료를 유지하고 무더위에는 활동 강도를 평소보다 낮추라고 권합니다.</p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-slate-50">
              <CardContent className="space-y-2 p-6 text-sm leading-6 text-slate-600">
                <p className="font-semibold text-slate-900">천둥·번개가 칠 때</p>
                <p>이 점수에는 낙뢰 위험이 들어 있지 않습니다. 미국 국립기상청(<a href="https://www.weather.gov/safety/lightning-sports" target="_blank" rel="noopener noreferrer" className="font-semibold underline">NWS 야외 스포츠 낙뢰 안전</a>)은 천둥이 들리면 낙뢰가 닿을 만큼 폭풍이 가깝다며 활동을 멈추고, 배선·배관이 있는 튼튼한 건물(없으면 창문을 닫은 지붕 있는 금속 차량)로 피하라고 안내합니다. 비가림 쉼터나 작은 창고 같은 작은 야외 구조물은 안전하지 않으며, 마지막 천둥 뒤 최소 30분을 기다린 다음 다시 시작하라고 합니다.</p>
                <p className="font-semibold text-slate-900">점수 계산 기준 (편집부 로컬 규칙)</p>
                <p>표면 보통 −15 · 나쁨 −30, 기온 8°C 미만 또는 30°C 초과 −20, 습도 80% 초과 −10, 실외에서 바람 14km/h 초과 −20, 조명 보통 −10 · 나쁨 −20. 습도 설명은 <a href="https://www.weather.gov/fwd/heat1" target="_blank" rel="noopener noreferrer" className="font-semibold underline">미국 국립기상청(NWS) 열 안내</a>의 &lsquo;상대습도가 높으면 땀의 증발이 늦어진다&rsquo;는 설명을 옮겼고, 그립 문장은 편집부 관찰입니다. 감점표는 공식 기준이 아니라 이 도구가 정한 값이며, 점수가 높아도 안전을 보장하지 않습니다.</p>
                <p>저장 기능 미제공: 입력값과 결과는 저장되지 않고 새로고침하면 처음 값으로 돌아갑니다.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
