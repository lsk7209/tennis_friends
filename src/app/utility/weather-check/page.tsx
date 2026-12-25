"use client";

import { useMemo, useState } from 'react';
import { AlertTriangle, Calendar, CheckCircle2, Cloud, Droplets, Eye, MapPin, Thermometer, Wind } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';


export default function WeatherCheckPage() {
  const [temperature, setTemperature] = useState(22);
  const [humidity, setHumidity] = useState(55);
  const [wind, setWind] = useState(6);
  const [rain, setRain] = useState(10);
  const [uv, setUv] = useState(4);
  const [visibility, setVisibility] = useState(12);
  const inputsValid = Number.isFinite(temperature) && temperature >= -30 && temperature <= 50 && Number.isFinite(humidity) && humidity >= 0 && humidity <= 100 && Number.isFinite(wind) && wind >= 0 && wind <= 100 && Number.isFinite(rain) && rain >= 0 && rain <= 100 && Number.isFinite(uv) && uv >= 0 && uv <= 20 && Number.isFinite(visibility) && visibility >= 0 && visibility <= 100;

  const analysis = useMemo(() => {
    let score = 100;
    const warnings: string[] = [];
    const tips: string[] = [];

    if (temperature < 8) {
      score -= 35;
      warnings.push('기온이 낮아 몸이 굳기 쉽습니다.');
      tips.push('워밍업 시간을 길게 잡고 보온 레이어를 준비하세요.');
    } else if (temperature > 30) {
      score -= 30;
      warnings.push('고온 환경으로 체력 저하가 빠를 수 있습니다.');
      tips.push('갈증이 없어도 물을 규칙적으로 마시고 그늘에서 쉬는 시간을 넣으세요. 질병관리청은 가장 더운 낮 12시~5시 야외 운동 자제를 권합니다.');
    } else {
      tips.push('기온은 비교적 안정적입니다.');
    }

    if (humidity > 80) {
      score -= 15;
      warnings.push('습도가 높으면 땀이 잘 증발하지 않아 몸이 덜 식을 수 있습니다(미국 국립기상청 열 안내).');
      tips.push('흡습속건 의류와 수건을 챙기세요.');
    }

    if (wind > 14) {
      score -= 20;
      warnings.push('바람이 강해 볼 컨트롤이 어렵습니다.');
      tips.push('바람이 셀 때는 높은 로브보다 낮은 탄도로 안전하게 넘기는 패턴을 먼저 시도해 보세요.');
    }

    if (rain > 40) {
      score -= 35;
      warnings.push('강수 확률이 높아 야외 경기 위험이 큽니다.');
      tips.push('실내 코트 대안이나 일정 조정을 먼저 확인하세요.');
    }

    if (uv >= 8) {
      score -= 10;
      warnings.push('자외선 지수 8 이상입니다. 세계보건기구(WHO)는 이 단계에서 한낮 야외 활동을 피하고 그늘을 찾으라고 안내합니다.');
      tips.push('한낮을 피해 시간을 옮기고, 셔츠·모자·자외선 차단제를 꼭 챙기세요.');
    } else if (uv >= 3) {
      tips.push('자외선 지수 3 이상입니다. NHS는 이 단계부터 피부 보호를 권합니다. 챙 넓은 모자와 SPF 30 이상 자외선 차단제를 준비하고, 땀을 흘리면 다시 바르세요.');
    }

    if (visibility < 6) {
      score -= 10;
      warnings.push('시야가 좋지 않아 볼 추적이 불편할 수 있습니다.');
    }

    let status = '좋음';
    if (score < 40) status = '주의';
    else if (score < 70) status = '보통';

    return { score: inputsValid ? Math.min(100, Math.max(0, score)) : 0, status: inputsValid ? status : '입력 오류', warnings, tips };
  }, [humidity, inputsValid, rain, temperature, uv, visibility, wind]);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#eff6ff_0%,_#ffffff_35%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-sky-600 to-blue-500 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">날씨 체크</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">테니스 치기 좋은 날씨인지 빠르게 판단하기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-sky-50">
            기상청 앱이나 <a href="https://www.weather.go.kr" target="_blank" rel="noopener noreferrer" className="font-semibold underline">날씨누리</a>에서 확인한 기온·습도·바람·강수 확률·자외선 지수·가시거리 6가지를 직접 넣으면,
            편집부가 정한 로컬 규칙으로 100점에서 감점해 야외 테니스 참고 점수와 준비물을 보여 줍니다. 실시간 예보는 조회하지 않습니다. 지역이나 날짜를 고르는 기능도 없습니다. 코트 표면·조명까지 보려면 코트 환경 적합도 체크를 쓰세요.
          </p>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-sky-600" />
                조건 입력
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <p className="text-sm leading-6 text-slate-600">경기할 시간대의 예보 수치를 넣으세요. 값을 바꾸면 결과가 바로 다시 계산됩니다.</p>
              <div className="grid grid-cols-2 gap-3">
                <div><Label htmlFor="temp">기온 (°C)</Label><Input id="temp" type="number" min="-30" max="50" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} /></div>
                <div><Label htmlFor="humidity">습도 (%)</Label><Input id="humidity" type="number" min="0" max="100" value={humidity} onChange={(e) => setHumidity(Number(e.target.value))} /></div>
                <div><Label htmlFor="wind">바람 (km/h)</Label><Input id="wind" type="number" min="0" max="100" value={wind} onChange={(e) => setWind(Number(e.target.value))} /></div>
                <div><Label htmlFor="rain">강수 확률 (%)</Label><Input id="rain" type="number" min="0" max="100" value={rain} onChange={(e) => setRain(Number(e.target.value))} /></div>
                <div><Label htmlFor="uv">자외선 지수</Label><Input id="uv" type="number" min="0" max="20" value={uv} onChange={(e) => setUv(Number(e.target.value))} /></div>
                <div><Label htmlFor="visibility">가시거리 (km)</Label><Input id="visibility" type="number" min="0" max="100" value={visibility} onChange={(e) => setVisibility(Number(e.target.value))} /></div>
              </div>
              {!inputsValid && <p role="alert" className="text-sm font-semibold text-red-700">각 입력란에 표시된 허용 범위 안의 값을 입력하세요.</p>}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle>분석 결과</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-emerald-50 p-5">
                  <p className="text-sm text-emerald-700">적합 점수</p>
                  <p className="mt-2 text-2xl font-bold text-emerald-800">{analysis.score}점</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">판정</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{analysis.status}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="h-5 w-5 text-sky-600" />
                  입력 요약
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">기온</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><Thermometer className="h-4 w-4" />{temperature}도</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">습도</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><Droplets className="h-4 w-4" />{humidity}%</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">바람</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><Wind className="h-4 w-4" />{wind}km/h</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">강수 확률</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><Cloud className="h-4 w-4" />{rain}%</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">자외선</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><AlertTriangle className="h-4 w-4" />{uv}</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">가시거리</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><Eye className="h-4 w-4" />{visibility}km</p></div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  추천 사항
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
                  <Calendar className="h-5 w-5 text-amber-600" />
                  주의 사항
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analysis.warnings.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">특별한 위험 신호는 크지 않습니다. 기본 준비만 잘하면 됩니다.</div>
                ) : (
                  analysis.warnings.map((warning) => (
                    <div key={warning} className="rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                      {warning}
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
                <p>기온 8°C 미만 −35 · 30°C 초과 −30, 습도 80% 초과 −15, 바람 14km/h 초과 −20, 강수 확률 40% 초과 −35, 자외선 지수 8 이상 −10, 가시거리 6km 미만 −10. 70점 이상 &lsquo;좋음&rsquo;, 40~69점 &lsquo;보통&rsquo;, 40점 미만 &lsquo;주의&rsquo;. 자외선 단계 설명은 <a href="https://www.who.int/news-room/q-a-detail/radiation-the-ultraviolet-(uv)-index" target="_blank" rel="noopener noreferrer" className="font-semibold underline">WHO 자외선 지수 안내</a>와 <a href="https://www.nhs.uk/live-well/seasonal-health/sunscreen-and-sun-safety/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">NHS 자외선 차단 안내</a>를 따랐고, 습도 설명은 <a href="https://www.weather.gov/fwd/heat1" target="_blank" rel="noopener noreferrer" className="font-semibold underline">미국 국립기상청(NWS) 열 안내</a>의 &lsquo;상대습도가 높으면 땀의 증발이 늦어진다&rsquo;는 설명을 옮겼습니다. 감점 폭과 나머지 기준은 공식 기준이 아니라 이 도구가 정한 값입니다.</p>
                <p>저장 기능 미제공: 입력값과 결과는 저장되지 않고 새로고침하면 처음 값으로 돌아갑니다.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
