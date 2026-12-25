"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Calculator, CreditCard, Hotel, Train } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function formatWon(value: number) {
  return `${Math.round(value).toLocaleString("ko-KR")}원`;
}

export default function TournamentBudgetCalculatorClient() {
  const [entryFee, setEntryFee] = useState("");
  const [transport, setTransport] = useState("");
  const [lodgingPerNight, setLodgingPerNight] = useState("");
  const [nights, setNights] = useState("1");
  const [foodPerDay, setFoodPerDay] = useState("");
  const [days, setDays] = useState("2");
  const [stringCost, setStringCost] = useState("");
  const [misc, setMisc] = useState("");
  const [bufferPercent, setBufferPercent] = useState("12");
  const moneyValues = [entryFee, transport, lodgingPerNight, foodPerDay, stringCost, misc].map(Number);
  const countValues = [nights, days].map(Number);
  const bufferRate = Number(bufferPercent);
  const bufferValid = bufferPercent.trim() !== "" && Number.isInteger(bufferRate) && bufferRate >= 0 && bufferRate <= 30;
  const inputsValid = moneyValues.every((value) => Number.isFinite(value) && value >= 0 && value <= 100000000) && countValues.every((value) => Number.isInteger(value) && value >= 0 && value <= 365) && bufferValid;
  const bufferLabel = bufferValid ? `${bufferRate}%` : "여유 비율";

  const budget = useMemo(() => {
    if (!inputsValid) return { lodging: 0, food: 0, subtotal: 0, buffer: 0, recommended: 0 };
    const lodging = Number(lodgingPerNight) * Number(nights);
    const food = (Number(foodPerDay) || 0) * (Number(days) || 0);
    const entry = Number(entryFee) || 0;
    const move = Number(transport) || 0;
    const strings = Number(stringCost) || 0;
    const extra = Number(misc) || 0;
    const subtotal = lodging + food + entry + move + strings + extra;
    const buffer = Math.round((subtotal * bufferRate) / 100);
    const recommended = subtotal + buffer;

    return {
      lodging,
      food,
      subtotal,
      buffer,
      recommended,
    };
  }, [bufferRate, days, entryFee, foodPerDay, inputsValid, lodgingPerNight, misc, nights, stringCost, transport]);

  const items = [
    { label: "참가비", value: inputsValid ? Number(entryFee) || 0 : 0, icon: CreditCard },
    { label: "교통비", value: inputsValid ? Number(transport) || 0 : 0, icon: Train },
    { label: "숙박비 (1박 숙박비 × 숙박 일수)", value: budget.lodging, icon: Hotel },
    { label: "식비 (1일 식비 × 전체 일정 일수)", value: budget.food, icon: Calculator },
    { label: "스트링/그립 교체", value: inputsValid ? Number(stringCost) || 0 : 0, icon: CreditCard },
    { label: "기타 비용 (공, 주차 등)", value: inputsValid ? Number(misc) || 0 : 0, icon: Calculator },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="border-slate-200">
          <CardHeader>
            <Badge className="w-fit bg-slate-900 text-white">Planning Utility</Badge>
            <h1 className="mt-3 text-3xl font-semibold leading-none">
              테니스 대회 예산 계산기
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              대회 요강과 숙소·교통 예약 화면에서 직접 확인한 금액을 입력하면 항목 합계, 여유분(기본 12%, 0~30% 사이에서 직접 조절), 준비 금액을 계산합니다.
              이 도구는 참가비나 숙박비 시세를 알려주지 않으며, 입력하지 않은 칸은 0원으로 계산합니다.
            </p>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="entryFee">참가비</Label>
              <Input id="entryFee" type="number" min="0" max="100000000" placeholder="원 단위로 입력" value={entryFee} onChange={(e) => setEntryFee(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="transport">교통비</Label>
              <Input id="transport" type="number" min="0" max="100000000" placeholder="원 단위로 입력" value={transport} onChange={(e) => setTransport(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lodging">1박 숙박비</Label>
              <Input id="lodging" type="number" min="0" max="100000000" placeholder="원 단위로 입력" value={lodgingPerNight} onChange={(e) => setLodgingPerNight(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nights">숙박 일수</Label>
              <Input id="nights" type="number" min="0" max="365" step="1" value={nights} onChange={(e) => setNights(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="food">1일 식비</Label>
              <Input id="food" type="number" min="0" max="100000000" placeholder="원 단위로 입력" value={foodPerDay} onChange={(e) => setFoodPerDay(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="days">전체 일정 일수</Label>
              <Input id="days" type="number" min="0" max="365" step="1" value={days} onChange={(e) => setDays(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="strings">스트링/그립 교체</Label>
              <Input id="strings" type="number" min="0" max="100000000" placeholder="원 단위로 입력" value={stringCost} onChange={(e) => setStringCost(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="misc">기타 비용 (공, 주차 등)</Label>
              <Input id="misc" type="number" min="0" max="100000000" placeholder="원 단위로 입력" value={misc} onChange={(e) => setMisc(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bufferPercent">여유 비율 (%) — 기본 12, 임의 값</Label>
              <Input id="bufferPercent" type="number" min="0" max="30" step="1" value={bufferPercent} onChange={(e) => setBufferPercent(e.target.value)} />
            </div>
          </CardContent>
          {!inputsValid && <p role="alert" className="px-6 pb-6 text-sm font-semibold text-red-700">금액은 0~1억원, 일정 일수는 0~365의 정수, 여유 비율은 0~30의 정수로 입력하세요.</p>}
        </Card>

        <div className="grid gap-4">
          <Card className="bg-gradient-to-br from-slate-900 to-slate-700 text-white">
            <CardHeader>
              <CardTitle className="text-xl">총 예산</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <div>
                <p className="text-sm text-slate-300">기본 합계</p>
                <p className="text-3xl font-bold">{formatWon(budget.subtotal)}</p>
              </div>
              <p className="text-xs text-slate-300">계산식: 1박 숙박비 × 숙박 일수 + 1일 식비 × 전체 일정 일수 + 참가비 + 교통비 + 스트링/그립 교체 + 기타 비용 = 기본 합계. 준비 금액 = 기본 합계 + 기본 합계 × 여유 비율(원 단위 반올림).</p>
              <div>
                <p className="text-sm text-slate-300">여유분 {bufferLabel}</p>
                <p className="text-xl font-semibold">{formatWon(budget.buffer)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-300">준비 금액 (합계 + 여유분)</p>
                <p className="text-2xl font-bold text-emerald-300">{formatWon(budget.recommended)}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">항목별 비중</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => {
                const Icon = item.icon;
                const ratio = budget.subtotal > 0 ? Math.round((item.value / budget.subtotal) * 100) : 0;
                return (
                  <div key={item.label}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-slate-500" />
                        <span>{item.label}</span>
                      </div>
                      <span>{formatWon(item.value)} / {ratio}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-slate-800" style={{ width: `${ratio}%` }} />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">기본 12% 여유분은 어떤 숫자인가요</h2>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-slate-700">
            <p>
              12%는 TennisFriends가 기본값으로 넣어 둔 임의의 여유 비율입니다. 통계나 공식 기준에서 나온 숫자가 아니므로,
              일정이 길거나 해외 원정처럼 변수가 많다면 여유 비율 칸에서 0~30% 사이로 직접 바꾸세요. 여유가 필요 없으면 0으로 두면 됩니다.
            </p>
            <p>
              항목별 비중은 기본 합계(여유분 제외)에서 각 항목이 차지하는 비율을 반올림한 값이라, 더해도 정확히 100%가 아닐 수 있습니다.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">입력 전에 확인할 것</h2>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>참가비: 대회 요강에 적힌 금액과 함께 취소·환불 조건, 우천 시 처리 방식을 확인합니다. 조건은 대회마다 다릅니다.</li>
              <li>숙박: 숙박 일수 칸에는 실제로 묵는 밤의 수를, 전체 일정 일수에는 식비를 쓸 날의 수를 넣습니다.</li>
              <li>교통: 왕복 금액인지, 동행자와 나누는 금액인지 정해서 한 사람 몫으로 입력합니다.</li>
              <li>스트링/그립 교체: 대회 전에 교체할 계획이 있을 때만 입력합니다.</li>
            </ul>
            <p className="mt-4 text-sm leading-6 text-slate-700">
              참가비와 접수 일정은 주최 단체의 공식 페이지에서 대회별로 확인하세요. 대한테니스협회(KTA) 생활체육 대회 화면에는 &lsquo;대회요강&rsquo; 탭과 &lsquo;대회기간&rsquo;, &lsquo;장소&rsquo;, &lsquo;참가비 입금계좌&rsquo;, &lsquo;신청마감&rsquo; 항목이 있고,
              KATO 대회 일정은 대회마다 상세 페이지와 접수 상태(예: 대회접수중, 종료)를 보여 줍니다. KATA는 공식 일정에서 대회를 확인한 뒤 참가신청과 참가비 결제를 베이스라인 테니스대회 앱에서 진행한다고 안내합니다.
              세 단체의 일정 링크는 <Link href="/utility/tournament-schedule" className="underline">테니스 대회 공식 일정·참가 안내</Link>에 모아 두었습니다.
            </p>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              참고 자료:{" "}
              <a href="https://join.kortennis.or.kr/sportsForAll/sportsForAllRellyInfo.do?_code=10079" target="_blank" rel="noopener noreferrer" className="underline">대한테니스협회 생활체육 대회 안내</a>,{" "}
              <a href="https://kato.kr/openList" target="_blank" rel="noopener noreferrer" className="underline">KATO 대회 일정</a>,{" "}
              <a href="https://kata-tennis.com/tournaments" target="_blank" rel="noopener noreferrer" className="underline">KATA 테니스 대회 일정 및 참가신청</a>{" "}
              (2026-12-25 확인)
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
