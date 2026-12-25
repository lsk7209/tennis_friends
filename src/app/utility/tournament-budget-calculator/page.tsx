import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import TournamentBudgetCalculatorClient from "./TournamentBudgetCalculatorClient";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 대회 예산 계산기",
  description: "직접 확인한 참가비, 교통비, 숙박비, 식비, 스트링·그립 비용을 입력하면 항목 합계에 여유분(기본 12%, 0~30% 조절)을 더한 원정 대회 준비 금액을 계산합니다.",
  path: "/utility/tournament-budget-calculator",
  type: "website",
  tags: ["tennis utility", "budget", "tournament", "대회 예산"],
});

export default function Page() {
  return <TournamentBudgetCalculatorClient />;
}
