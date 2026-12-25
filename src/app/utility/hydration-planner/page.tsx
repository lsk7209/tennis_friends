import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import HydrationPlannerClient from "./HydrationPlannerClient";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 수분 섭취 플래너",
  description: "체중, 플레이 시간, 기온, 강도, 땀 체감으로 경기 전·중·후 물 양을 어림하는 편집 추정 도구입니다. 의학적 권고량이 아니며, 소변 색 확인 기준과 NHS·질병관리청의 열사병 119 신고 신호도 함께 안내합니다.",
  path: "/utility/hydration-planner",
  type: "website",
  tags: ["테니스 수분", "수분 플래너", "더위 테니스", "온열질환 주의"],
});

export default function Page() {
  return <HydrationPlannerClient />;
}
