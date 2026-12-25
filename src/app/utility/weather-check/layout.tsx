import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "날씨 적합성 체크",
  description:
    "예보에서 확인한 기온·습도·바람·강수 확률·자외선 지수·가시거리를 직접 넣으면 편집부 감점 규칙으로 야외 테니스 참고 점수를 보여 줍니다. 예보를 조회하지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/weather-check" },
  path: "/utility/weather-check",
  type: "website",
  tags: ["테니스 날씨", "날씨 체크", "야외 테니스", "경기 날씨 확인"],
});

export default function WeatherCheckLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
