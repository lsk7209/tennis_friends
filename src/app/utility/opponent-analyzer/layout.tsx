import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "상대별 경기 플랜",
  description:
    "상대 스타일·체감 강도·멘탈·의심 약점을 고르면 경기 초반에 시험해 볼 플랜 문장을 보여 주고, 텍스트로 복사할 수 있습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/opponent-analyzer" },
  path: "/utility/opponent-analyzer",
  type: "website",
  tags: ["상대 분석", "테니스 전략", "경기 플랜", "상대별 플랜"],
});

export default function OpponentAnalyzerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
