import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 의류 고르기",
  description:
    "카테고리와 날씨를 고르면 편집부가 정리한 일반 테니스 의류·신발·액세서리 6가지 중 맞는 품목과 AAOS·NHS 안내를 보여 줍니다. 제품·가격 추천은 없습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/apparel-recommendation" },
  path: "/utility/apparel-recommendation",
  type: "website",
  tags: ["테니스 의류", "테니스 복장 추천", "운동복 선택", "테니스 패션"],
});

export default function ApparelRecommendationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
