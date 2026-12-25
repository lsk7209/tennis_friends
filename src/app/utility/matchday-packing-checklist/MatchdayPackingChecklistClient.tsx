"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckSquare, CloudRain, Sun, Thermometer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  buildMatchdayChecklist,
  countCheckedOnList,
  matchdayCompletionPercent,
  toggleMatchdayItem,
  type MatchdayMatchType,
  type MatchdayWeather,
} from "@/lib/matchday-packing";

type WeatherOption = {
  value: MatchdayWeather;
  label: string;
  icon: typeof Thermometer;
};

const KDCA_HEAT_URL = "https://www.kdca.go.kr/bbs/kdca/42/214900/artclView.do";

const weatherOptions: WeatherOption[] = [
  { value: "normal", label: "기본", icon: Thermometer },
  { value: "hot", label: "더움", icon: Sun },
  { value: "cold", label: "추움", icon: Thermometer },
  { value: "rain", label: "비 예보", icon: CloudRain },
];

const matchTypeOptions: { value: MatchdayMatchType; label: string }[] = [
  { value: "singles", label: "단식" },
  { value: "doubles", label: "복식" },
];

export default function MatchdayPackingChecklistClient() {
  const [weather, setWeather] = useState<MatchdayWeather>("normal");
  const [matchType, setMatchType] = useState<MatchdayMatchType>("singles");
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const checklist = useMemo(() => buildMatchdayChecklist(weather, matchType), [matchType, weather]);
  const checkedCount = countCheckedOnList(checklist, checkedItems);
  const completion = matchdayCompletionPercent(checklist, checkedItems);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <Badge className="w-fit bg-amber-500 text-black">Planning Utility</Badge>
            <h1 className="mt-3 text-3xl font-semibold leading-none">
              테니스 경기일 준비물 체크리스트
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              날씨와 경기 형태를 고르면 아래 목록이 바뀝니다. 목록은 TennisFriends가 정한 기본 항목이고, 체크한 내용은
              저장되지 않아 페이지를 새로 열면 지워집니다.
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-medium" id="matchday-weather-label">날씨</p>
              <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="matchday-weather-label">
                {weatherOptions.map((option) => {
                  const Icon = option.icon;
                  const selected = weather === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selected}
                      className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm ${selected ? "border-amber-500 bg-amber-500 text-black" : "bg-white text-gray-900"}`}
                      onClick={() => setWeather(option.value)}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium" id="matchday-type-label">경기 형태</p>
              <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="matchday-type-label">
                {matchTypeOptions.map((option) => {
                  const selected = matchType === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selected}
                      className={`rounded-md border px-3 py-2 text-sm ${selected ? "border-slate-900 bg-slate-900 text-white" : "bg-white text-gray-900"}`}
                      onClick={() => setMatchType(option.value)}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <Card className="bg-amber-50 text-gray-900">
              <CardContent className="space-y-1 p-4 text-sm leading-6">
                <p aria-live="polite"><strong>체크 완료:</strong> {checkedCount} / {checklist.length} ({completion}%)</p>
                <button
                  type="button"
                  className="mt-2 rounded-md border border-gray-400 bg-white px-3 py-1.5 text-sm text-gray-900"
                  onClick={() => setCheckedItems([])}
                >
                  체크 모두 지우기
                </button>
              </CardContent>
            </Card>
            {weather === "hot" ? (
              <div className="rounded-xl border border-amber-200 bg-white p-4 text-sm leading-6 text-gray-800">
                <p className="font-semibold text-gray-900">더운 날 질병관리청 폭염 수칙</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>갈증을 느끼지 않아도 규칙적으로 물을 자주 마십니다. 신장질환이 있다면 마실 양을 의사와 먼저 상담합니다.</li>
                  <li>챙 넓은 모자와 밝고 헐렁한 옷이 온열질환 예방에 도움이 될 수 있습니다.</li>
                  <li>가장 더운 시간대(낮 12시~5시)에는 야외 운동을 자제합니다. 경기 시간이 이 시간대라면 그늘과 쉬는 시간을 먼저 확인하세요.</li>
                  <li>온열질환은 두통, 어지러움, 근육경련, 피로감, 의식저하 같은 증상을 보이고, 방치하면 생명이 위태로울 수 있습니다.</li>
                  <li>온열질환자가 생기면 즉시 시원한 곳으로 옮기고 물수건·물·얼음으로 몸을 닦거나 부채·선풍기로 체온을 내립니다. 나아지지 않으면 의료기관을 방문합니다.</li>
                  <li>의식이 없으면 신속히 119에 신고하고, 질식 위험이 있으니 음료를 억지로 먹이지 않습니다.</li>
                </ul>
                <p className="mt-2 text-xs text-gray-700">
                  출처:{" "}
                  <a href={KDCA_HEAT_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-amber-900 underline underline-offset-2">
                    질병관리청 폭염 대비 건강수칙
                  </a>
                </p>
              </div>
            ) : null}
            {weather === "rain" ? (
              <p className="rounded-xl border border-sky-200 bg-white p-4 text-sm leading-6 text-gray-800">
                비가 오면 경기 진행 여부와 시간 변경을 주최 측에 먼저 확인하세요. 젖은 코트에서 칠지 판단할 때는{" "}
                <Link href="/utility/weather-check" className="font-medium text-sky-800 underline underline-offset-2">
                  날씨 체크
                </Link>{" "}
                페이지를 함께 보세요.
              </p>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <CheckSquare className="h-5 w-5 text-amber-500" aria-hidden="true" />
              챙길 물건
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {checklist.map((item) => {
              const isChecked = checkedItems.includes(item);
              return (
                <label key={item} className="flex items-center gap-3 rounded-xl border p-4">
                  <Checkbox
                    checked={isChecked}
                    onCheckedChange={(next) => setCheckedItems((current) => toggleMatchdayItem(current, item, next))}
                  />
                  <span className={isChecked ? "text-muted-foreground line-through" : ""}>{item}</span>
                </label>
              );
            })}
            <p className="text-xs leading-5 text-muted-foreground">
              다른 날씨로 바꾸면 그 날씨에만 있는 항목은 목록과 완료 수에서 빠집니다. 다시 고르면 체크한 상태 그대로 돌아옵니다.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
