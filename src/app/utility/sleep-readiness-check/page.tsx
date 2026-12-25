import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import SleepReadinessCheckClient from "./SleepReadinessCheckClient";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 수면 준비도 체크",
  description: "수면 시간, 수면 질, 근육 피로, 스트레스, 늦은 카페인 여부로 편집 기준 참고 점수를 계산해 오늘 연습 강도를 정할 때 참고합니다. 수면이 7시간보다 짧으면 높은 구간이 나오지 않습니다. 진단이 아닙니다.",
  path: "/utility/sleep-readiness-check",
  type: "website",
  tags: ["테니스 수면", "수면 체크", "회복", "연습 강도"],
});

export default function Page() {
  return <SleepReadinessCheckClient />;
}
