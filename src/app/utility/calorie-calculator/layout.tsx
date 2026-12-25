import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 칼로리 계산기",
  description:
    "체중, 플레이 시간, Compendium of Physical Activities 테니스 항목(단식 8.0, 복식 4.5·6.0 METs 등)을 골라 체중 × 시간 × METs 공식으로 테니스 소모 열량을 어림하는 추정 계산기입니다. 식사량을 줄이는 기준이 아닙니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/calorie-calculator" },
  path: "/utility/calorie-calculator",
  type: "website",
  tags: ["테니스 칼로리", "운동 칼로리 계산", "METs", "칼로리 소모량"],
});

export default function CalorieCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
