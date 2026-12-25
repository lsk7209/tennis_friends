import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "주간 테니스 시간 배분 가이드",
  description: "NHS 성인 신체활동 권장량을 기준으로, 한 주에 낼 수 있는 시간에 맞춰 레슨·랠리·경기·근력·쉬는 날을 나누는 예시와 주간 계획표를 정리한 읽기 자료입니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/tennis-time-availability-planner",
  },
  openGraph: {
    title: "주간 테니스 시간 배분 가이드 | TennisFriends",
    description: "NHS 성인 신체활동 권장량을 기준으로, 한 주에 낼 수 있는 시간에 맞춰 레슨·랠리·경기·근력·쉬는 날을 나누는 예시와 주간 계획표를 정리한 읽기 자료입니다.",
    url: "https://tennisfrens.com/utility/tennis-time-availability-planner",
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
