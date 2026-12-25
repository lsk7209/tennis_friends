import type { Metadata } from "next";

const TITLE = "원정 대회 짐 싸기 체크리스트";
const DESCRIPTION =
  "다른 지역 테니스 대회에 갈 때 챙길 장비, 옷·신발, 경기 서류·결제, 회복·응급 용품과 출발 전 확인 사항을 한 장에 정리한 인쇄용 체크리스트입니다.";
const URL = "https://tennisfrens.com/utility/travel-pack-planner";

export const metadata: Metadata = {
  title: "원정 대회 짐 싸기 체크리스트",
  description:
    "다른 지역 테니스 대회에 갈 때 챙길 장비, 옷·신발, 경기 서류·결제, 회복·응급 용품과 출발 전 확인 사항을 한 장에 정리한 인쇄용 체크리스트입니다.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    title: `${TITLE} | TennisFriends`,
    description: DESCRIPTION,
    url: URL,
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
