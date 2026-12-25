import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 코치 고르기 체크리스트",
  description:
    "코치를 연결하거나 추천하지 않는 체크리스트 도구입니다. 목표·시간대·예산을 고르면 레슨 상담 때 물어볼 질문 목록을 만들어 복사할 수 있습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/coaching-match" },
  path: "/utility/coaching-match",
  type: "website",
  tags: ["테니스 코치", "코치 고르기", "테니스 레슨", "레슨 상담 질문"],
});

export default function CoachingMatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
