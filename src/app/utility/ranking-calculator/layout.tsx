import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "랭킹 흐름 시뮬레이터",
  description:
    "현재 순위·포인트와 경기 승패를 넣어 편집 규칙으로 포인트와 예상 순위 흐름을 연습해 보는 시뮬레이터입니다. ATP·WTA나 협회의 실제 랭킹 산식이 아니며, 실제 투어 랭킹과 다른 점을 함께 설명합니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/ranking-calculator" },
  path: "/utility/ranking-calculator",
  type: "website",
  tags: ["테니스 랭킹", "랭킹 시뮬레이션", "ATP 랭킹 방식", "WTA 랭킹 방식"],
});

export default function RankingCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
