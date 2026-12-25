import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 훈련 플래너",
  description:
    "실력, 체력 상태, 주당 시간과 세션 시간, 집중 영역을 고르면 정해진 규칙으로 4~18주 주간 일정과 중간 점검 항목이 든 훈련 계획 예시를 만듭니다. 주간 운동량이 적당한지 판단하지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/training-planner" },
  path: "/utility/training-planner",
  type: "website",
  tags: ["훈련 계획", "테니스 플래너", "주간 훈련", "훈련 스케줄"],
});

export default function TrainingPlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
