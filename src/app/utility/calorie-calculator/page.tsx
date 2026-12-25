"use client";

import { useMemo, useState } from "react";
import { Flame, Scale, Timer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateCalories, UTILITY_ESTIMATE_VERSION } from "@/lib/utility-estimates";

const COMPENDIUM_SPORTS_URL = "https://pacompendium.com/sports/";

// 2024 Adult Compendium of Physical Activities 스포츠 페이지의 테니스 행(2026년 12월 확인). 계산기는 이 값을 그대로 씁니다.
const compendiumRows = [
  { code: "15675", activity: "테니스, 일반, 보통 강도", short: "일반 · 보통 강도", mets: 6.8, estimated: false },
  { code: "15676", activity: "테니스, 일반, 경쟁적으로", short: "일반 · 경쟁적으로", mets: 8.0, estimated: false },
  { code: "15685", activity: "테니스, 복식", short: "복식", mets: 4.5, estimated: false },
  { code: "15680", activity: "테니스, 복식 (Taylor Code 430)", short: "복식 (Taylor Code 430)", mets: 6.0, estimated: false },
  { code: "15690", activity: "테니스, 단식 (Taylor Code 420)", short: "단식 (Taylor Code 420)", mets: 8.0, estimated: false },
  { code: "15695", activity: "테니스, 공 치기, 게임 아닌 연습, 보통 강도", short: "공 치기 연습 · 보통 강도", mets: 5.0, estimated: true },
] as const;

type CompendiumCode = (typeof compendiumRows)[number]["code"];

export default function Page() {
  const [weight, setWeight] = useState("70");
  const [minutes, setMinutes] = useState("90");
  const [code, setCode] = useState<CompendiumCode>("15675");

  const selected = compendiumRows.find((row) => row.code === code) ?? compendiumRows[0];

  const result = useMemo(() => {
    const mets = selected.mets;
    try {
      return { calories: calculateCalories({ weightKg: Number(weight), minutes: Number(minutes), mets }), mets, error: null };
    } catch {
      return { calories: null, mets, error: "체중은 20~300kg, 시간은 1~720분 사이로 입력하세요." };
    }
  }, [minutes, selected, weight]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="border-orange-100 bg-gradient-to-br from-orange-50 via-white to-yellow-50">
          <CardHeader>
            <Badge className="w-fit bg-orange-600 text-white">추정 계산기</Badge>
            <h1 className="mt-3 text-4xl font-semibold leading-none">
              테니스 칼로리 계산기
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              체중과 플레이 시간을 넣고 성인 신체활동 목록(Compendium of Physical Activities)의 테니스 항목 하나를 고르면, 체중 × 시간 × METs 공식으로 소모 열량을 어림합니다.
              개인의 실제 소모량을 잰 값이 아니라 추정치입니다.
            </p>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight">체중 (kg)</Label>
              <Input id="weight" type="number" min="20" max="300" value={weight} onChange={(e) => setWeight(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minutes">플레이 시간 (분)</Label>
              <Input id="minutes" type="number" min="1" max="720" value={minutes} onChange={(e) => setMinutes(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Compendium 테니스 항목</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                {compendiumRows.map((row) => (
                  <button
                    key={row.code}
                    type="button"
                    aria-pressed={code === row.code}
                    className={`rounded-md border px-3 py-2 text-left text-sm ${code === row.code ? "border-orange-600 bg-orange-600 text-white" : "bg-white"}`}
                    onClick={() => setCode(row.code)}
                  >
                    {row.short} · METs {row.mets.toFixed(1)}
                    {row.estimated ? " (추정치)" : ""}
                  </button>
                ))}
              </div>
              <p className="text-xs leading-5 text-muted-foreground">
                Compendium에는 복식 항목이 두 개(4.5와 6.0) 있고, 페이지는 두 행의 차이를 따로 설명하지 않습니다. 어느 쪽인지 모르겠다면 두 값으로 모두 계산해 범위로 보세요.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card className="bg-gradient-to-br from-orange-600 to-yellow-500 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Flame className="h-5 w-5" />
                추정 소모 열량
              </CardTitle>
            </CardHeader>
            <CardContent>
              {result.error ? <p role="alert" className="text-base font-semibold">{result.error}</p> : <><p className="text-5xl font-bold">{result.calories}</p><p className="mt-2 text-base">kcal (추정치)</p></>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">계산 기준</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p className="flex items-center gap-2"><Scale className="h-4 w-4 text-orange-500" /> 체중: {weight || 0}kg</p>
              <p className="flex items-center gap-2"><Timer className="h-4 w-4 text-orange-500" /> 시간: {minutes || 0}분</p>
              <p>적용 METs: {result.mets.toFixed(1)} (Compendium 코드 {selected.code}, {selected.activity}{selected.estimated ? ", Compendium에서 추정치로 표시된 값" : ""})</p>
              <p>산식: 체중(kg) × 시간(h) × METs, 1kcal 단위 반올림 · 모델 {UTILITY_ESTIMATE_VERSION}</p>
              <p>
                코트에 있던 시간을 그대로 넣으면 쉬는 시간과 공 줍는 시간까지 계산에 들어갑니다. 쉬는 시간을 빼고 싶다면 실제로 친 시간만 넣고, 어느 쪽을 넣었는지 기록에 함께 적어 두세요.
                실제 소모량은 휴식 시간, 날씨, 랠리 길이, 개인 체력에 따라 달라집니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              <h2>계산기가 쓰는 METs (Compendium 테니스 항목)</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
            <p>
              계산기는 2024년판 성인 신체활동 목록(Adult Compendium of Physical Activities) 스포츠 항목의 테니스 값을 그대로 씁니다. 위에서 고른 항목의 METs가 계산에 들어갑니다.{" "}
              <a href={COMPENDIUM_SPORTS_URL} target="_blank" rel="noopener noreferrer" className="underline">Compendium 스포츠 항목</a>
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="mb-2 text-left text-sm">Compendium의 테니스 MET 값 (2026년 12월 확인)</caption>
                <thead>
                  <tr className="border-b">
                    <th scope="col" className="py-2 pr-3 font-semibold text-foreground">코드</th>
                    <th scope="col" className="py-2 pr-3 font-semibold text-foreground">활동</th>
                    <th scope="col" className="py-2 font-semibold text-foreground">METs</th>
                  </tr>
                </thead>
                <tbody>
                  {compendiumRows.map((row) => (
                    <tr key={row.code} className="border-b align-top">
                      <td className="py-2 pr-3">{row.code}</td>
                      <td className="py-2 pr-3">{row.activity}{row.estimated ? " (추정치로 표시됨)" : ""}</td>
                      <td className="py-2">{row.mets.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>예: 체중 70kg인 사람이 60분 동안 단식(15690, METs 8.0)을 고르면 70 × 1 × 8.0 = 560kcal로 어림됩니다. 같은 사람이 복식(15685, METs 4.5)을 고르면 315kcal, 복식(15680, METs 6.0)을 고르면 420kcal입니다.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              <h2>이 숫자를 쓸 때 주의할 점</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
            <ul className="list-disc space-y-2 pl-5">
              <li>결과는 추정치입니다. 운동 기록장에 적어 이번 주 운동량을 비교하는 용도로 쓰세요. 같은 사람이 같은 항목과 같은 방식으로 기록할 때 비교가 쉬워집니다.</li>
              <li>이 계산값을 식사량을 줄이거나 먹은 만큼 운동으로 갚는 기준으로 쓰지 마세요. 계산기는 식단이나 체중 감량 목표를 정하지 않습니다.</li>
              <li>운동 뒤에 끼니를 거르거나 음식과 체중 생각이 일상을 힘들게 한다면 혼자 버티지 말고 의사나 전문 상담 기관과 이야기해 보세요.</li>
              <li>질환이 있거나 의사에게 식사·운동 지시를 받았다면 이 계산값보다 그 지시를 따르세요.</li>
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
