import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import ReturnPositionCalculatorClient from "./ReturnPositionCalculatorClient";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 리턴 위치 계산기",
  description: "서브 속도·구질, 코트, 리턴 성향을 고르면 베이스라인 기준 리턴 시작 위치를 0.5m 단위 참고값으로 제안하고 계산 내역을 보여 줍니다.",
  path: "/utility/return-position-calculator",
  type: "website",
  tags: ["테니스 리턴", "리턴 위치", "서브 리턴", "리턴 위치 계산기"],
});

export default function Page() {
  return <ReturnPositionCalculatorClient />;
}
