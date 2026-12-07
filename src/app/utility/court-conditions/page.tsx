"use client";

import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Cloud, Eye, MapPin, Thermometer, Wind } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { readCourtWeatherInput } from "@/lib/court-weather-input";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Surface = 'hard' | 'clay' | 'grass' | 'indoor';
type Condition = 'excellent' | 'good' | 'fair' | 'poor';


export default function CourtConditionsPage() {
  const [surface, setSurface] = useState<Surface>('hard');
  const [condition, setCondition] = useState<Condition>('good');
  const [temperatureInput, setTemperature] = useState("");
  const [humidityInput, setHumidity] = useState("");
  const [windInput, setWind] = useState("");
  const [lighting, setLighting] = useState('good');
  const weather = readCourtWeatherInput({
    temperature: temperatureInput, humidity: humidityInput, wind: windInput,
  });
  const temperature = weather?.temperature;
  const humidity = weather?.humidity;
  const wind = weather?.wind;
  const allWeatherFieldsFilled = [temperatureInput, humidityInput, windInput].every((value) => value.trim() !== "");

  const analysis = useMemo(() => {
    if (temperature === undefined || humidity === undefined || wind === undefined) return null;
    let score = 100;
    const tips: string[] = [];
    const risks: string[] = [];

    if (condition === 'fair') {
      score -= 15;
      risks.push('코트 표면이 고르지 않아 풋워크 안정감이 떨어질 수 있습니다.');
    }
    if (condition === 'poor') {
      score -= 30;
      risks.push('코트 상태가 좋지 않아 미끄러짐과 발목 부담이 커질 수 있습니다.');
    }
    if (temperature < 8 || temperature > 30) {
      score -= 20;
      risks.push('기온 조건이 극단적이라 경기 집중력과 체력 유지가 어렵습니다.');
    }
    if (humidity > 80) {
      score -= 10;
      risks.push('습도가 높아 땀 관리와 그립 유지가 어려울 수 있습니다.');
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
      risks.push('조명이 부족해 안전한 플레이가 우선입니다.');
    }

    if (surface === 'clay') tips.push('클레이는 슬라이딩 여유를 감안해 스텝을 넓게 준비하세요.');
    if (surface === 'grass') tips.push('잔디에서는 낮고 빠른 바운드를 대비해 준비 자세를 낮추는 편이 좋습니다.');
    if (surface === 'hard') tips.push('하드코트는 무릎과 발목 부담이 크므로 워밍업을 길게 잡으세요.');
    if (surface === 'indoor') tips.push('실내 코트는 바람 변수는 적지만 리듬이 빨라질 수 있습니다.');
    return { score: Math.min(100, Math.max(0, score)), tips, risks };
  }, [condition, humidity, lighting, surface, temperature, wind]);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#ecfdf5_0%,_#ffffff_34%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-emerald-600 to-green-500 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">직접 입력 · 참고용</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">코트 환경 자가점검</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-emerald-50">
            직접 확인한 코트 표면과 날씨를 입력하면 로컬 규칙으로 계산한 참고 점수와 주의 항목을 보여줍니다. 실제 코트나 기상 데이터를 조회하지 않습니다. 시설 운영이나 예약 상태는 운영처에서 확인하세요.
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
                <div><Label htmlFor="temp">기온 (°C)</Label><Input id="temp" type="number" min="-30" max="50" value={temperatureInput} onChange={(e) => setTemperature(e.target.value)} /></div>
                <div><Label htmlFor="humidity">습도 (%)</Label><Input id="humidity" type="number" min="0" max="100" value={humidityInput} onChange={(e) => setHumidity(e.target.value)} /></div>
                <div><Label htmlFor="wind">바람 (km/h)</Label><Input id="wind" type="number" min="0" max="100" value={windInput} aria-describedby="wind-unit-help" onChange={(e) => setWind(e.target.value)} /><p id="wind-unit-help" className="mt-1 text-xs text-slate-600">예보가 m/s로 표시되면 3.6을 곱해 입력하세요. 예: 5 m/s = 18 km/h.</p></div>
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
              <p className="text-sm leading-6 text-slate-600">표면·조명은 현재 상태로 선택하고 기온·습도·바람은 직접 입력하세요. 저장 기능 미제공.</p>
              {allWeatherFieldsFilled && !weather && (
                <p role="alert" className="text-sm font-semibold text-red-700">기온 -30~50°C, 습도 0~100%, 바람 0~100km/h 범위로 입력하세요.</p>
              )}
            </CardContent>
          </Card>

          {analysis ? (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">참고 점수</p><p className="mt-2 text-2xl font-bold text-emerald-700">{analysis.score}점</p></CardContent></Card>
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">코트</p><p className="mt-2 text-2xl font-bold text-slate-900">{surface}</p></CardContent></Card>
              <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">표면 상태</p><p className="mt-2 text-2xl font-bold text-slate-900">{condition}</p></CardContent></Card>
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
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">조명</p><p className="mt-2 flex items-center gap-2 font-semibold text-slate-900"><Eye className="h-4 w-4" />{lighting}</p></div>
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
                  <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">입력값이 이 도구의 경고 조건에 해당하지 않습니다. 실제 안전 여부를 확인한 결과는 아닙니다.</div>
                ) : (
                  analysis.risks.map((risk) => (
                    <div key={risk} className="rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                      {risk}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <p className="text-sm leading-6 text-slate-600">참고 점수로 경기의 안전 여부를 판단하지 마세요. 현장과 운영처 안내를 확인하세요.</p>
          </div>
          ) : (
            <p className="rounded-3xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-700">
              기온·습도·바람이 모두 입력되고 허용 범위 안에 있으면 참고 결과를 보여줍니다.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
