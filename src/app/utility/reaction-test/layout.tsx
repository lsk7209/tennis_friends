import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "반응 속도 테스트",
  description:
    "화면이 초록색으로 바뀔 때 클릭해 10회 반응 시간(ms)과 평균을 보여 주는 간단한 클릭 테스트입니다. 난이도는 신호 대기 시간만 다르며 기록은 저장되지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/reaction-test" },
  path: "/utility/reaction-test",
  type: "website",
  tags: ["반응 속도", "테니스 반응 테스트", "클릭 반응 시간", "리턴 준비"],
});

export default function ReactionTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
