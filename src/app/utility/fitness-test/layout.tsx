import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 피트니스 테스트",
  description:
    "사이드 셔플, 20m 스프린트, 랠리 지속 시간, 푸시업, 제자리 점프, 한 발 균형 기록을 직접 재어 입력하면 편집 기준점 대비 0~100점으로 바꿔 보여 주는 기록 비교 도구입니다. 공식 체력 등급이나 의학적 평가가 아닙니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/fitness-test" },
  path: "/utility/fitness-test",
  type: "website",
  tags: ["테니스 체력 테스트", "피트니스 측정", "테니스 체력", "운동 능력 평가"],
});

export default function FitnessTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
