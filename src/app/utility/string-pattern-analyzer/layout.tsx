import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "스트링 패턴 비교",
  description:
    "16x19, 18x20, 16x18, 16x15 패턴과 실력·성향을 고르면 편집부 기준 참고 점수와 오픈·덴스 패턴의 일반적인 장단점을 보여 줍니다. 측정이나 제조사 권장값이 아닙니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/string-pattern-analyzer" },
  path: "/utility/string-pattern-analyzer",
  type: "website",
  tags: ["스트링 패턴", "테니스 스트링", "라켓 세팅", "오픈 패턴 덴스 패턴"],
});

export default function StringPatternAnalyzerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
