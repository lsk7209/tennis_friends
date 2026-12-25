import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스 수분 섭취 플래너",
  description: "체중, 플레이 시간, 기온, 강도, 땀 체감으로 경기 전·중·후 물 양을 어림하는 편집 추정 도구입니다. 의학적 권고량이 아니며 열사병 119 신고 신호를 함께 안내합니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/hydration-planner",
  },
  openGraph: {
    title: "테니스 수분 섭취 플래너 | TennisFriends",
    description: "체중, 플레이 시간, 기온, 강도, 땀 체감으로 경기 전·중·후 물 양을 어림하는 편집 추정 도구입니다. 의학적 권고량이 아니며 열사병 119 신고 신호를 함께 안내합니다.",
    url: "https://tennisfrens.com/utility/hydration-planner",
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
