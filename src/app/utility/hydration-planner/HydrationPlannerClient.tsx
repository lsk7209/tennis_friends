"use client";

import { useMemo, useState } from "react";
import { Droplets, Gauge, ThermometerSun, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateHydration, UTILITY_ESTIMATE_VERSION } from "@/lib/utility-estimates";

const intensityAdjustments = {
  low: 0,
  medium: 120,
  high: 220,
} as const;

const sweatAdjustments = {
  low: 0,
  medium: 120,
  high: 240,
} as const;

const NHS_WATER_URL = "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/";
const NHS_HEAT_URL = "https://www.nhs.uk/conditions/heat-exhaustion-heatstroke/";
const KDCA_HEAT_URL = "https://health.kdca.go.kr/healthinfo/biz/health/ntcnInfo/healthSourc/thtimtCntnts/thtimtCntntsView.do?thtimt_cntnts_sn=122";

// 이 값 이상이면 '한 번에 마실 양이 아님' 경고를 크게 띄웁니다(편집 기준).
const LARGE_AMOUNT_ML = 2000;

const heatstrokeEmergencySigns = [
  "시원한 곳에서 30분 동안 쉬고, 몸을 식히고, 물을 마셨는데도 여전히 몸이 좋지 않다",
  "체온이 매우 높다",
  "피부가 뜨거운데 땀이 나지 않는다(붉게 보일 수 있음)",
  "심장이 빨리 뛴다",
  "숨이 빠르거나 숨이 차다",
  "정신이 혼란스럽고 몸을 제대로 가누지 못한다",
  "발작이나 경련이 있다",
  "의식을 잃었다",
] as const;

export default function HydrationPlannerClient() {
  const [weightKg, setWeightKg] = useState("70");
  const [durationMinutes, setDurationMinutes] = useState("90");
  const [temperatureC, setTemperatureC] = useState("24");
  const [intensity, setIntensity] = useState<keyof typeof intensityAdjustments>("medium");
  const [sweatRate, setSweatRate] = useState<keyof typeof sweatAdjustments>("medium");

  const plan = useMemo(() => {
    try {
      return { ...calculateHydration({ weightKg: Number(weightKg), durationMinutes: Number(durationMinutes), temperatureC: Number(temperatureC), intensityAdjustment: intensityAdjustments[intensity], sweatAdjustment: sweatAdjustments[sweatRate] }), error: null };
    } catch {
      return { before: 0, during: 0, after: 0, hourly: 0, estimatedSweatLossL: 0, risk: "-", error: "체중 20~300kg, 시간 15~480분, 기온 -10~50°C 범위로 입력하세요." };
    }
  }, [durationMinutes, intensity, sweatRate, temperatureC, weightKg]);

  const hasLargeAmount = !plan.error && (plan.during >= LARGE_AMOUNT_ML || plan.after >= LARGE_AMOUNT_ML);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="border-emerald-100 bg-gradient-to-br from-emerald-50 to-cyan-50">
          <CardHeader>
            <Badge className="w-fit bg-emerald-600 text-white">편집 추정 도구</Badge>
            <h1 className="mt-3 text-3xl font-semibold leading-none">
              테니스 수분 섭취 플래너
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              체중, 플레이 시간, 기온, 강도, 땀 체감을 넣으면 경기 전·중·후에 챙길 물 양을 어림합니다.
              숫자는 TennisFriends 편집 공식으로 만든 추정값이며 의학적 권고량이 아닙니다. 물병을 몇 개 챙길지 정하는 참고로 쓰세요.
            </p>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="weight">체중 (kg)</Label>
              <Input id="weight" type="number" min="20" max="300" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">플레이 시간 (분)</Label>
              <Input id="duration" type="number" min="15" max="480" value={durationMinutes} onChange={(e) => setDurationMinutes(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="temp">기온 (°C)</Label>
              <Input id="temp" type="number" min="-10" max="50" value={temperatureC} onChange={(e) => setTemperatureC(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>운동 강도</Label>
              <div className="grid grid-cols-3 gap-2">
                {(["low", "medium", "high"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={intensity === value}
                    className={`rounded-md border px-3 py-2 text-sm ${intensity === value ? "border-emerald-600 bg-emerald-600 text-white" : "bg-white"}`}
                    onClick={() => setIntensity(value)}
                  >
                    {value === "low" ? "낮음" : value === "medium" ? "보통" : "높음"}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>땀 배출량 체감</Label>
              <div className="grid grid-cols-3 gap-2">
                {(["low", "medium", "high"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={sweatRate === value}
                    className={`rounded-md border px-3 py-2 text-sm ${sweatRate === value ? "border-cyan-600 bg-cyan-600 text-white" : "bg-white"}`}
                    onClick={() => setSweatRate(value)}
                  >
                    {value === "low" ? "적음" : value === "medium" ? "보통" : "많음"}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Droplets className="h-5 w-5 text-emerald-600" />
                편집 추정량
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              {plan.error && <p role="alert" className="sm:col-span-3 text-sm font-semibold text-red-700">{plan.error}</p>}
              <div className="rounded-xl bg-emerald-50 p-4">
                <p className="text-sm text-muted-foreground">경기 전 2시간 동안</p>
                <p className="mt-1 text-2xl font-bold">{plan.before}ml</p>
              </div>
              <div className="rounded-xl bg-cyan-50 p-4">
                <p className="text-sm text-muted-foreground">경기 중 총량</p>
                <p className="mt-1 text-2xl font-bold">{plan.during}ml</p>
              </div>
              <div className="rounded-xl bg-blue-50 p-4">
                <p className="text-sm text-muted-foreground">경기 후 회복</p>
                <p className="mt-1 text-2xl font-bold">{plan.after}ml</p>
              </div>
              <div className="sm:col-span-3 space-y-2 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6">
                <p>
                  <strong>마시면서 확인할 것:</strong> 숫자는 한 번에 마실 양이 아니라 여러 번에 나눠 챙길 양의 어림값입니다. NHS는 소변이 맑은 연노란색이 되도록 마시라고 안내하고,
                  운동으로 땀을 흘렸다면 물이 잃은 수분을 채우는 가장 좋은 방법이라고 설명합니다.{" "}
                  <a href={NHS_WATER_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 수분 안내</a>
                </p>
                {hasLargeAmount && (
                  <p role="status" className="rounded-lg bg-amber-50 p-3 font-semibold text-amber-900">
                    2L(2,000ml)가 넘는 숫자가 나왔습니다. 이 공식은 시간에 비례해 커지는 편집 추정이라 긴 일정에서는 실제로 필요한 양보다 크게 나올 수 있습니다.
                    목표처럼 다 마시려 하지 말고, 목이 마를 때와 쉬는 시간마다 나눠 마시면서 소변 색과 몸 상태를 보고 조절하세요.
                    질병관리청은 신장(콩팥)질환자의 경우 더운 날씨에 한꺼번에 너무 많은 물을 마시면 부종이나 저나트륨혈증이 생길 수 있으니 수분 섭취에 주의하라고 안내합니다.{" "}
                    <a href={KDCA_HEAT_URL} target="_blank" rel="noopener noreferrer" className="underline">질병관리청 온열질환 안내</a>
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Gauge className="h-5 w-5 text-cyan-700" />
                시간당 추정값
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6">
              <p>시간당 물 추정: <strong>{plan.hourly}ml / 시간</strong></p>
              <p>땀 손실 추정(측정값 아님): <strong>{plan.estimatedSweatLossL}L</strong></p>
              <p>더위·땀 부담 구분(편집 기준): <strong>{plan.risk}</strong></p>
              <p className="text-muted-foreground">편집 공식 {UTILITY_ESTIMATE_VERSION}. 의료 진단이나 개인 땀 측정을 대체하지 않습니다. 의사에게 물이나 소금 섭취를 제한하라는 안내를 받았다면 이 계산값 대신 그 안내를 따르세요.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <ThermometerSun className="h-5 w-5 text-orange-500" />
                공식 안내로 확인할 점
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm leading-6 text-muted-foreground">
              <p>
                NHS는 하루 6~8잔을 참고치로 들면서, 더운 곳에 있거나 오래 운동했거나 땀을 흘렸다면 더 마시고 소변이 맑은 연노란색이 되도록 마시라고 안내합니다.{" "}
                <a href={NHS_WATER_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 수분 안내</a>
              </p>
              <p>
                질병관리청은 더위에 갈증을 느끼지 않아도 규칙적으로 물을 자주 마시고, 가장 더운 낮 12시~오후 5시에는 야외 활동을 자제하라고 안내합니다.{" "}
                <a href={KDCA_HEAT_URL} target="_blank" rel="noopener noreferrer" className="underline">질병관리청 온열질환 안내</a>
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              <h2>계산 방식 (편집 공식)</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
            <p>아래 공식은 TennisFriends가 정한 어림 규칙이며, 연구나 공식 기관의 권고량을 옮긴 것이 아닙니다.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="mb-2 text-left text-sm">항목별 계산 규칙</caption>
                <thead>
                  <tr className="border-b">
                    <th scope="col" className="py-2 pr-3 font-semibold text-foreground">항목</th>
                    <th scope="col" className="py-2 font-semibold text-foreground">계산</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">경기 전 2시간 동안</th>
                    <td className="py-2">체중(kg) × 5ml</td>
                  </tr>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">시간당 물</th>
                    <td className="py-2">420ml + (기온이 18°C를 넘는 1도마다 18ml) + 강도(낮음 0, 보통 120, 높음 220ml) + 땀 체감(적음 0, 보통 120, 많음 240ml). 최소 400ml, 최대 1,100ml로 자릅니다.</td>
                  </tr>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">경기 중 총량</th>
                    <td className="py-2">시간당 물 × 플레이 시간</td>
                  </tr>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">땀 손실 추정</th>
                    <td className="py-2">시간당 물 × 시간 × 1.15 (최소 0.4L). 실제 땀을 잰 값이 아닙니다.</td>
                  </tr>
                  <tr className="border-b align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">경기 후 회복</th>
                    <td className="py-2">땀 손실 추정(L)의 1.25배를 ml로 환산 (예: 1.2L → 1,500ml)</td>
                  </tr>
                  <tr className="align-top">
                    <th scope="row" className="py-2 pr-3 font-medium text-foreground">더위·땀 부담 구분</th>
                    <td className="py-2">시간당 물 850ml 이상 또는 30°C 이상이면 높음, 650ml 이상 또는 25°C 이상이면 중간, 그 밖에는 낮음</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>나트륨(소금) 양은 근거 자료를 확인하지 못해 계산하지 않습니다.</p>
            <p>숫자를 억지로 다 마셔야 하는 목표로 보지 마세요. 실제로 얼마나 마셨는지와 소변 색, 몸 상태를 함께 보고 조절하세요.</p>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl text-red-900">
              <TriangleAlert className="h-5 w-5 text-red-600" />
              <h2>더위에 쓰러질 것 같을 때</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-red-900">
            <p>
              질병관리청: 증상이 심하거나 의식이 없는 경우, 특히 열사병이 의심되면 즉시 119에 신고해 의료기관으로 옮기는 것이 가장 중요합니다.
              의식이 없는 사람에게는 절대 음료를 마시게 하지 마세요(기도가 막힐 위험). 환자는 바로 시원한 곳이나 에어컨이 있는 실내로 옮깁니다.{" "}
              <a href={KDCA_HEAT_URL} target="_blank" rel="noopener noreferrer" className="underline">질병관리청 원문</a>
            </p>
            <p className="font-semibold">NHS가 바로 응급 신고(한국에서는 119)를 하라고 안내하는 경우 — 아래 중 하나라도 해당하면</p>
            <ul className="list-disc space-y-1 pl-5">
              {heatstrokeEmergencySigns.map((sign) => (
                <li key={sign}>{sign}</li>
              ))}
            </ul>
            <p>
              위 신호가 하나라도 있으면 열사병을 의심하고 질병관리청 안내대로 즉시 119에 신고하세요. NHS는 응급실에 직접 운전해서 가지 말라고 안내합니다.
            </p>
            <p>
              NHS는 열탈진 증상으로 피로, 어지러움, 두통, 메스꺼움이나 구토, 땀을 많이 흘리고 피부가 창백하고 끈적임, 팔·다리·배의 경련, 높은 체온, 심한 갈증, 짜증을 들고,
              이런 경우 시원한 곳으로 옮기고 불필요한 옷을 벗기고 물을 충분히 마시게 하고(이온음료나 물에 타는 경구수액도 가능) 피부를 식히라고 안내합니다. 30분 안에 몸이 식고 나아지기 시작해야 한다고 설명합니다.
              열탈진 증상을 스스로 처치하기 어렵거나 조언이 필요하면 의료기관에 문의하세요(NHS는 영국의 111 상담을 안내합니다).{" "}
              <a href={NHS_HEAT_URL} target="_blank" rel="noopener noreferrer" className="underline">NHS 열탈진·열사병 안내</a>
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
