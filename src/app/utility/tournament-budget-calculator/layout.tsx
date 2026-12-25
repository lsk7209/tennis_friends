import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스 대회 예산 계산기",
  description: "직접 확인한 참가비, 교통비, 숙박비, 식비, 스트링 비용을 입력해 원정 대회 준비 금액을 계산하는 TennisFriends 도구입니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/tournament-budget-calculator",
  },
  openGraph: {
    title: "테니스 대회 예산 계산기 | TennisFriends",
    description: "직접 확인한 참가비, 교통비, 숙박비, 식비, 스트링 비용을 입력해 원정 대회 준비 금액을 계산하는 TennisFriends 도구입니다.",
    url: "https://tennisfrens.com/utility/tournament-budget-calculator",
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
