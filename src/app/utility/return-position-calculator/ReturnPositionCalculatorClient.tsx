"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Crosshair, MoveRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  computeReturnPosition,
  type ReturnServeSpeed,
  type ReturnServeSpin,
  type ReturnStyle,
  type ReturnSurface,
} from "@/lib/return-position";

const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";

function formatOffset(meters: number): string {
  if (meters === 0) return "0m";
  return meters > 0 ? `뒤로 ${meters.toFixed(1)}m` : `앞으로 ${Math.abs(meters).toFixed(1)}m`;
}

export default function ReturnPositionCalculatorClient() {
  const [serveSpeed, setServeSpeed] = useState<ReturnServeSpeed>("medium");
  const [serveSpin, setServeSpin] = useState<ReturnServeSpin>("flat");
  const [surface, setSurface] = useState<ReturnSurface>("hard");
  const [returnStyle, setReturnStyle] = useState<ReturnStyle>("neutral");

  const recommendation = useMemo(
    () => computeReturnPosition({ serveSpeed, serveSpin, surface, returnStyle }),
    [returnStyle, serveSpeed, serveSpin, surface],
  );

  const renderButtons = <T extends string>(
    title: string,
    value: T,
    setValue: (value: T) => void,
    options: { value: T; label: string }[],
  ) => (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium">{title}</legend>
      <div className="grid grid-cols-3 gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            className={`rounded-md border px-3 py-2 text-sm ${value === option.value ? "border-sky-600 bg-sky-600 text-white" : "bg-white"}`}
            onClick={() => setValue(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <Badge className="w-fit bg-sky-600 text-white">Return Utility</Badge>
            <h1 className="mt-3 text-3xl font-semibold leading-none">
              테니스 리턴 위치 계산기
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              상대 서브의 느낌(속도·구질), 코트, 내 리턴 성향을 고르면 베이스라인 기준으로 리턴을 시작해 볼 위치를
              0.5m 단위로 제안합니다. 측정값이 아니라 이 사이트가 정한 코칭 규칙을 더한 값이며, 오른쪽 표에 어떻게
              더했는지 그대로 보여 줍니다.
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            {renderButtons("서브 속도(내가 느끼기에)", serveSpeed, setServeSpeed, [
              { value: "slow", label: "느림" },
              { value: "medium", label: "보통" },
              { value: "fast", label: "빠름" },
            ])}
            {renderButtons("서브 구질", serveSpin, setServeSpin, [
              { value: "flat", label: "플랫" },
              { value: "kick", label: "킥" },
              { value: "slice", label: "슬라이스" },
            ])}
            {renderButtons("코트", surface, setSurface, [
              { value: "clay", label: "클레이" },
              { value: "hard", label: "하드" },
              { value: "grass", label: "잔디" },
            ])}
            {renderButtons("리턴 성향", returnStyle, setReturnStyle, [
              { value: "aggressive", label: "공격형" },
              { value: "neutral", label: "중립형" },
              { value: "block", label: "블록형" },
            ])}
            <p className="text-xs leading-5 text-muted-foreground">
              인조잔디(모래) 코트는 표면 상태에 따라 공이 튀는 정도가 많이 달라서 따로 두지 않았습니다. 하드로 시작한 뒤
              아래 보정 기준으로 맞춰 보세요.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card className="bg-gradient-to-br from-sky-50 to-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Crosshair className="h-5 w-5 text-sky-600" aria-hidden="true" />
                시작 위치 제안
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">베이스라인 기준, 0.5m 단위 반올림</p>
              <p className="text-4xl font-bold" aria-live="polite">{recommendation.headline}</p>
              <div className="h-3 rounded-full bg-white" aria-hidden="true">
                <div
                  className="h-3 rounded-full bg-sky-600"
                  style={{ width: `${Math.max(10, Math.min(100, ((recommendation.roundedMeters + 1) / 3) * 100))}%` }}
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="sr-only">시작 위치 계산에 더한 항목과 거리</caption>
                  <thead>
                    <tr className="border-b border-sky-100 text-left text-slate-600">
                      <th scope="col" className="py-1.5 pr-2 font-medium">항목</th>
                      <th scope="col" className="py-1.5 text-right font-medium">더한 거리</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recommendation.contributions.map((item) => (
                      <tr key={item.label} className="border-b border-sky-50 last:border-0">
                        <td className="py-1.5 pr-2">{item.label}</td>
                        <td className="py-1.5 text-right tabular-nums">{formatOffset(item.meters)}</td>
                      </tr>
                    ))}
                    <tr>
                      <th scope="row" className="py-1.5 pr-2 text-left font-semibold">합계(반올림 전)</th>
                      <td className="py-1.5 text-right font-semibold tabular-nums">{formatOffset(recommendation.rawMeters)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <MoveRight className="h-5 w-5 text-slate-700" aria-hidden="true" />
                실행 포인트
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6">
              <p><strong>스플릿스텝:</strong> {recommendation.splitStep}</p>
              <p><strong>첫 목표:</strong> {recommendation.target}</p>
              <p><strong>보정 기준:</strong> 서브에 라켓이 늦게 나가거나 에이스를 연달아 내주면 반 걸음 뒤로, 세컨드 서브가 계속 짧게 오면 한 걸음 앞으로 옮기세요. 두세 게임 안에서 서너 번 받아 보고 정하는 편이 좋습니다.</p>
              <p className="text-xs leading-5 text-muted-foreground">
                규칙상 리시버는 자기 쪽 코트 안팎 어디에 서도 됩니다(
                <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  ITF 2026 테니스 규칙 8, 사례 1
                </a>
                ). 그래서 정답 위치는 없고, 이 값은 연습에서 출발점으로 쓰는 참고용입니다.
              </p>
              <p className="text-xs leading-5 text-muted-foreground">
                서브 코스 쪽 정리는{" "}
                <Link href="/utility/serve-placement-mapper" className="underline underline-offset-2">
                  서브 코스 매핑 가이드
                </Link>
                에서 볼 수 있습니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
