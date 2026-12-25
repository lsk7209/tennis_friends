import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스 리턴 위치 계산기",
  description: "서브 속도·구질, 코트, 리턴 성향을 고르면 베이스라인 기준 리턴 시작 위치를 0.5m 단위 참고값으로 제안하고 계산 내역을 보여 줍니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/return-position-calculator",
  },
  openGraph: {
    title: "테니스 리턴 위치 계산기 | TennisFriends",
    description: "서브 속도·구질, 코트, 리턴 성향을 고르면 베이스라인 기준 리턴 시작 위치를 0.5m 단위 참고값으로 제안하고 계산 내역을 보여 줍니다.",
    url: "https://tennisfrens.com/utility/return-position-calculator",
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
