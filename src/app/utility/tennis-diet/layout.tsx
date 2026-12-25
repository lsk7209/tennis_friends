import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 활동량 에너지 소비 추정 계산기",
  description:
    "키, 체중, 나이, 활동량, 주간 테니스 빈도로 성인의 하루 에너지 소비량을 대략 추정하고, 참고용 영양소 환산값과 양을 정하지 않은 균형 식사 예시를 보여 줍니다. 식단 처방이나 감량 목표를 만들지 않는 추정 도구입니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/tennis-diet" },
  path: "/utility/tennis-diet",
  type: "website",
  tags: ["테니스 식단", "운동 식단", "테니스 영양", "에너지 소비 추정"],
});

export default function TennisDietLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
