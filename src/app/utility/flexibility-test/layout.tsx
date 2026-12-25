import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "유연성 테스트",
  description:
    "어깨, 몸통 회전, 고관절, 햄스트링, 종아리 다섯 가지 움직임을 직접 해 보고 편하게 됨·끝에서 당김·통증 중 느낌을 기록하는 테니스 유연성 셀프 체크입니다. 각도 기준이나 등급, 의학적 진단을 제공하지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/flexibility-test" },
  path: "/utility/flexibility-test",
  type: "website",
  tags: ["테니스 유연성", "가동 범위 테스트", "스트레칭", "관절 유연성"],
});

export default function FlexibilityTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
