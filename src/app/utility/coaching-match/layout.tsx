import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 레슨 선택 체크리스트",
  description:
    "테니스 레슨 등록 전에 수업 방식, 첫 달 총비용, 보강·취소 조건을 비교하는 체크리스트입니다. 실제 코치 연결이나 예약은 제공하지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/coaching-match" },
  path: "/utility/coaching-match",
  type: "website",
  tags: ["테니스 코치", "레슨 비교", "테니스 레슨", "코치 찾기"],
});

export default function CoachingMatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
