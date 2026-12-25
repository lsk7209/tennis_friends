import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 목표 설정",
  description:
    "테니스 목표의 현재 값·목표 값·기한을 적고 +1·+5 버튼으로 진행률을 기록하는 도구입니다. 목표는 이 브라우저에만 저장됩니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/goal-setting" },
  path: "/utility/goal-setting",
  type: "website",
  tags: ["테니스 목표", "목표 설정", "연습 기록", "훈련 계획"],
});

export default function GoalSettingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
