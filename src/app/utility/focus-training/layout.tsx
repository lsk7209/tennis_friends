import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 집중 루틴",
  description:
    "호흡·명상·시각화 중 하나를 골라 화면 안내와 타이머에 맞춰 따라 하는 연습 도구입니다. 집중력을 측정하거나 점수를 매기지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/focus-training" },
  path: "/utility/focus-training",
  type: "website",
  tags: ["테니스 집중력", "집중 루틴", "멘탈 훈련", "호흡 타이머", "테니스 루틴"],
});

export default function FocusTrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
