import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "주니어 성장 로드맵: 훈련량·휴식·지도 환경 점검표",
  description: "주니어 테니스 선수의 훈련량, 휴식, 번아웃 신호, 지도 환경 안전을 AAP와 USTA Safe Play 안내로 점검하는 부모·코치용 점검표입니다. 연령별 훈련 프로그램은 제시하지 않습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/junior-development-roadmap",
  },
  openGraph: {
    title: "주니어 성장 로드맵: 훈련량·휴식·지도 환경 점검표 | TennisFriends",
    description: "주니어 테니스 선수의 훈련량, 휴식, 번아웃 신호, 지도 환경 안전을 AAP와 USTA Safe Play 안내로 점검하는 부모·코치용 점검표입니다. 연령별 훈련 프로그램은 제시하지 않습니다.",
    url: "https://tennisfrens.com/utility/junior-development-roadmap",
    type: "website",
    locale: "ko_KR",
    siteName: "TennisFriends",
  },
};

export default function UtilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
