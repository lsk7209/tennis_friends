import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 규칙 퀴즈",
  description:
    "ITF 2026 테니스 규칙을 기준으로 한 12문항 퀴즈로 서브, 풋폴트, 렛, 복식, 타이브레이크, 방해 상황 판정을 점검하세요. 정답과 근거 조항 번호, 영역별 오답 정리를 함께 보여 줍니다.",
  path: "/tennis-rules-quiz",
  type: "website",
  tags: [
    "테니스 규칙",
    "테니스 퀴즈",
    "테니스 룰 테스트",
    "테니스 기본 규칙",
    "테니스 경기 규칙",
  ],
});

export default function TennisRulesQuizLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
