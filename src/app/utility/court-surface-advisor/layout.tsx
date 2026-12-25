import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "코트 표면 가이드",
  description: "ITF가 코트 속도를 5단계로 나누는 기준과, 하드·클레이·잔디·실내 코트에서 처음 칠 때 직접 확인할 점, 코트별 기록표를 정리한 읽기 자료입니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/court-surface-advisor",
  },
  openGraph: {
    title: "코트 표면 가이드 | TennisFriends",
    description: "ITF가 코트 속도를 5단계로 나누는 기준과, 하드·클레이·잔디·실내 코트에서 처음 칠 때 직접 확인할 점, 코트별 기록표를 정리한 읽기 자료입니다.",
    url: "https://tennisfrens.com/utility/court-surface-advisor",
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
