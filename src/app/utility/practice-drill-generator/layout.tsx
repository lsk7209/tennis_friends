import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "연습 드릴 생성기",
  description:
    "목표·난이도·파트너 유무로 고른 드릴 목록에서 무작위 순서로 골라 20~60분 연습 세션을 짭니다. 워밍업과 쿨다운 시간까지 선택한 시간에 맞춥니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/practice-drill-generator" },
  path: "/utility/practice-drill-generator",
  type: "website",
  tags: ["테니스 드릴", "연습 루틴", "훈련 생성기", "테니스 연습"],
});

export default function PracticeDrillGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
