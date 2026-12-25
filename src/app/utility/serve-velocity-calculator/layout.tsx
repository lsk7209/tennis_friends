import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "서브 속도 추정 계산기",
  description:
    "직접 잰 거리(m)와 시간(초)으로 서브의 구간 평균 속도를 km/h·m/s로 계산합니다. 레이더 측정값이 아니며, 타점 높이·발사 각도는 편집부 임의 보정으로 참고 구분에만 반영됩니다. ITF 규칙의 코트 치수로 거리를 잡는 방법도 안내합니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/serve-velocity-calculator" },
  path: "/utility/serve-velocity-calculator",
  type: "website",
  tags: ["서브 속도", "서브 계산기", "테니스 서브", "서브 평균 속도"],
});

export default function ServeVelocityCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
