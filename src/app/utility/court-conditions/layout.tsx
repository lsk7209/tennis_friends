import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "코트 환경 자가점검",
  description:
    "직접 확인한 코트 표면·기온·습도·바람을 입력해 참고 점수와 주의 항목을 확인하세요. 실시간 코트·날씨·예약 정보는 조회하지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/court-conditions" },
  path: "/utility/court-conditions",
  type: "website",
  tags: ["코트 컨디션", "테니스 코트 상태", "코트 환경 분석", "플레이 조건"],
});

export default function CourtConditionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
