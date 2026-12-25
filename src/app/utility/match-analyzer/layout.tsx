import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "경기 기록 요약 도구",
  description:
    "직접 센 첫 서브·리턴·위너·에러·네트·브레이크 기회 숫자를 넣으면 5가지 비율과 편집 기준 참고 등급을 보여 주는 규칙 기반 요약 도구입니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/match-analyzer" },
  path: "/utility/match-analyzer",
  type: "website",
  tags: ["경기 기록", "테니스 통계", "첫 서브 성공률", "위너 에러 비율", "경기 복기"],
});

export default function MatchAnalyzerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
