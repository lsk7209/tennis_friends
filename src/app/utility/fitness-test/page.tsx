"use client";

import { useMemo, useState } from "react";
import {Activity, AlertTriangle, BarChart3, ClipboardList, Gauge} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type FitnessField = {
  id: string;
  label: string;
  unit: string;
  weight: number;
  placeholder: string;
};

const AAOS_SAFE_URL = "https://www.orthoinfo.org/staying-healthy/fitness--exercise/safe-exercise";
const AHA_URL = "https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down";

const measureTips: { id: string; label: string; how: string }[] = [
  { id: "agility", label: "사이드 셔플 20초", how: "늘 같은 두 선(예: 코트의 두 라인) 사이를 옆으로 오가며, 20초 동안 한쪽 선에 닿을 때마다 1회로 셉니다." },
  { id: "sprint", label: "20m 스프린트", how: "줄자로 20m를 표시하고 서서 출발해 전력으로 달립니다. 다른 사람이 스톱워치로 재면 더 일정합니다." },
  { id: "endurance", label: "연속 랠리 지속 시간", how: "평소처럼 랠리하며 쉬지 않고 이어 간 시간을 분으로 적습니다. 파트너와 공이 달라지면 기록도 달라집니다." },
  { id: "strength", label: "푸시업 1세트", how: "바른 자세로 쉬지 않고 한 번에 한 횟수입니다. 무릎을 대고 했다면 다음에도 같은 방식으로 합니다." },
  { id: "power", label: "제자리 점프", how: "벽 옆에 서서 팔을 뻗어 닿은 높이를 표시하고, 제자리에서 뛰어 닿은 높이와의 차이를 cm로 잽니다." },
  { id: "balance", label: "한 발 균형 유지", how: "잡을 곳 옆에서 한 발로 서서 버틴 시간을 초로 잽니다. 좌우를 따로 재어 두면 비교하기 좋습니다." },
];

const fields: FitnessField[] = [
  { id: "agility", label: "사이드 셔플 20초 횟수", unit: "회", weight: 18, placeholder: "예: 24" },
  { id: "sprint", label: "20m 스프린트", unit: "초", weight: 18, placeholder: "예: 4.3" },
  { id: "endurance", label: "연속 랠리 지속 시간", unit: "분", weight: 16, placeholder: "예: 18" },
  { id: "strength", label: "푸시업 1세트", unit: "회", weight: 16, placeholder: "예: 22" },
  { id: "power", label: "제자리 점프", unit: "cm", weight: 16, placeholder: "예: 38" },
  { id: "balance", label: "한 발 균형 유지", unit: "초", weight: 16, placeholder: "예: 35" },
];


function normalizeScore(id: string, value: number) {
  if (!value || value < 0) return 0;
  switch (id) {
    case "agility":
      return Math.min(100, Math.round((value / 30) * 100));
    case "sprint":
      return Math.min(100, Math.max(0, Math.round(((7 - value) / 3) * 100)));
    case "endurance":
      return Math.min(100, Math.round((value / 25) * 100));
    case "strength":
      return Math.min(100, Math.round((value / 35) * 100));
    case "power":
      return Math.min(100, Math.round((value / 55) * 100));
    case "balance":
      return Math.min(100, Math.round((value / 60) * 100));
    default:
      return 0;
  }
}

export default function Page() {
  const [values, setValues] = useState<Record<string, string>>({});
  const inputsValid = fields.every((field) => values[field.id] !== undefined && values[field.id] !== "" && Number.isFinite(Number(values[field.id])) && Number(values[field.id]) > 0 && Number(values[field.id]) <= 1000);

  const result = useMemo(() => {
    const entries = fields.map((field) => {
      const raw = inputsValid ? Number(values[field.id]) : 0;
      const score = normalizeScore(field.id, raw);
      return { ...field, raw, score };
    });
    const totalWeight = entries.reduce((sum, item) => sum + item.weight, 0);
    const totalScore = Math.round(entries.reduce((sum, item) => sum + item.score * item.weight, 0) / totalWeight);
    const label = totalScore >= 80 ? "편집 기준점의 80% 이상" : totalScore >= 60 ? "편집 기준점의 60~79%" : "편집 기준점의 60% 미만";
    return { entries, totalScore: inputsValid ? Math.min(100, Math.max(0, totalScore)) : 0, label: inputsValid ? label : "모든 측정값을 입력하세요" };
  }, [inputsValid, values]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="border-red-100 bg-gradient-to-br from-red-50 via-white to-orange-50">
          <CardHeader>
            <Badge className="w-fit bg-red-600 text-white">Physical Test</Badge>
            <h1 className="mt-3 text-4xl font-semibold leading-none">
              테니스 피트니스 테스트
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              직접 잰 6가지 기록(민첩성, 스피드, 지구력, 근력, 파워, 균형)을 입력하면 TennisFriends가 정한 편집 기준점 대비 0~100점으로 바꿔 보여 줍니다. 연령·성별 규준이나 공식 체력 등급이 아니므로 다른 사람과 비교하지 말고, 같은 방법으로 다시 쟀을 때 내 기록이 어떻게 변했는지 보는 용도로 쓰세요. 입력값은 저장하지 않습니다.
            </p>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <div key={field.id} className="space-y-2">
                <Label htmlFor={field.id}>{field.label} ({field.unit})</Label>
                <Input
                  id={field.id}
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="1000"
                  placeholder={field.placeholder}
                  value={values[field.id] ?? ""}
                  onChange={(e) => setValues((current) => ({ ...current, [field.id]: e.target.value }))}
                />
              </div>
            ))}
            {!inputsValid && <p role="alert" className="md:col-span-2 text-sm font-semibold text-red-700">6개 측정값을 모두 0보다 크고 1,000 이하인 값으로 입력하세요.</p>}
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card className="bg-gradient-to-br from-slate-900 to-slate-700 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Gauge className="h-5 w-5" />
                편집 기준점 대비 점수
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-5xl font-bold">{result.totalScore}</p>
              <p className="mt-2 text-base text-slate-200">{result.label}</p>
              <div className="mt-4 h-3 rounded-full bg-white/20">
                <div className="h-3 rounded-full bg-red-400" style={{ width: `${result.totalScore}%` }} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <BarChart3 className="h-5 w-5 text-red-600" />
                세부 항목
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.entries.map((entry) => (
                <div key={entry.id}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span>{entry.label}</span>
                    <span>{entry.score}점</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-red-500" style={{ width: `${entry.score}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Activity className="h-5 w-5 text-emerald-600" />
                추천 액션
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm leading-6 text-muted-foreground">
              <p>점수가 낮게 나온 항목 하나를 골라 다음 몇 주 연습에 짧게 넣어 보고, 같은 방법으로 다시 재어 기록을 비교하세요. 얼마나 자주, 얼마나 세게 할지는 이 도구가 정해 주지 않으니 몸 상태에 맞춰 정하세요.</p>
              <p>측정 날짜, 장소, 신발, 피로 정도를 같이 적어 두면 다음 측정과 비교하기 쉽습니다.</p>
              <p>계산 방식(모델 tf-fitness-v1-20260915): 항목별 편집 기준점(민첩성 30회, 스프린트 4초, 지구력 25분, 푸시업 35회, 점프 55cm, 균형 60초)에 대한 비율을 0~100점으로 바꾸고(스프린트는 7초를 0점, 4초 이하를 100점으로 계산), 18/18/16/16/16/16% 비중으로 가중 평균합니다. 기준점과 비중은 공식 자료에서 가져온 값이 아니라 편집자가 정한 값입니다.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <ClipboardList className="h-5 w-5 text-red-600" />
              측정 방법 (편집 제안)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
            <p>
              공식 테스트 규격이 아니라, 혼자나 파트너와 코트에서 반복하기 쉽도록 정한 방법입니다. 스프린트·점프·셔플은 전력을 쓰는 동작이므로 먼저 몸을 데우세요. AHA는 워밍업을 5~10분 하고 운동이 강할수록 더 길게 하라고 안내합니다.{" "}
              <a href={AHA_URL} target="_blank" rel="noopener noreferrer" className="text-red-700 underline">
                AHA 원문
              </a>{" "}
              ·{" "}
              <Link href="/utility/warmup-routine-builder" className="text-red-700 underline">
                워밍업 루틴 빌더
              </Link>
            </p>
            <ul className="list-disc space-y-2 pl-5">
              {measureTips.map((tip) => (
                <li key={tip.id}>
                  <span className="font-semibold text-foreground">{tip.label}:</span> {tip.how}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl text-red-900">
              <AlertTriangle className="h-5 w-5 text-red-700" />
              측정 전에, 그리고 아플 때
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-red-900">
            <p>측정 중 어느 동작에서든 아프면 그 자리에서 멈추고, 그날은 나머지 측정과 플레이를 하지 않습니다. 이 점수는 진단이 아닙니다.</p>
            <p>
              AAOS는 고혈압이나 당뇨 같은 지병이 있거나, 심장병을 앓은 적이 있거나, 담배를 피우면 격렬한 운동을 시작하기 전에 의사와 상의하라고 안내합니다. 또 피로, 심한 근육통, 통증은 운동하지 않을 이유라고 설명합니다.
            </p>
            <p>AAOS는 다쳤을 때 다음 중 하나라도 해당하면 의사에게 진료를 받으라고 안내합니다.</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>통증이 심하다</li>
              <li>다친 부위를 움직이거나 체중을 실을 수 없다</li>
              <li>증상이 계속된다(사라지지 않는다)</li>
            </ul>
            <p>
              <a href={AAOS_SAFE_URL} target="_blank" rel="noopener noreferrer" className="underline">
                AAOS 안전한 운동 안내 원문
              </a>{" "}
              (2026년 12월 확인). 한국에서 위급하면 119나 가까운 응급실을 이용하세요.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
