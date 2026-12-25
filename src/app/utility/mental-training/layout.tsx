import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "멘탈 트레이닝",
  description:
    "포인트 사이 리셋, NHS 안내 호흡, 서브·리턴 준비, 자기 대화, 타이브레이크 루틴 6가지를 단계대로 따라 해 보는 테니스 멘탈 연습 카드입니다. 심리 상담이나 치료를 대신하지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/mental-training" },
  path: "/utility/mental-training",
  type: "website",
  tags: ["테니스 멘탈", "멘탈 트레이닝", "경기 심리", "집중력 훈련", "자신감"],
});

export default function MentalTrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
