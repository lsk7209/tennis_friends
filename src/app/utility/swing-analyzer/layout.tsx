import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "스윙 영상 복기 가이드",
  description:
    "직접 찍은 스윙 영상을 볼 때 확인할 준비 자세, 옆으로 서기, 타점, 마무리 네 가지와 촬영·메모 방법을 정리한 읽기용 안내입니다. 업로드나 자동 분석 기능은 없습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/swing-analyzer" },
  path: "/utility/swing-analyzer",
  type: "website",
  tags: ["스윙 영상", "테니스 스윙", "폼 복기", "포핸드 타점"],
});

export default function SwingAnalyzerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
