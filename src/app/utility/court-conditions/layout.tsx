import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "코트 환경 적합도 체크",
  description:
    "직접 확인한 코트 종류·표면 상태·조명·기온·습도·바람을 넣으면 편집부 감점 규칙으로 참고 점수와 LTA 설명을 바탕으로 한 표면별 팁을 보여 줍니다.",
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
