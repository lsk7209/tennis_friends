import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "경기 영상 복기 템플릿",
  description:
    "경기 영상을 보며 서브·리턴, 랠리, 네트 플레이, 멘탈·루틴 4개 영역 20개 항목을 체크하고, 직접 센 첫 서브 수로 성공률을 계산해 요약 텍스트로 복사하는 양식입니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/match-video-review-template" },
  path: "/utility/match-video-review-template",
  type: "website",
  tags: ["경기 영상 복기", "테니스 복기", "첫 서브 성공률", "경기 체크리스트"],
});

export default function MatchVideoReviewTemplateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
