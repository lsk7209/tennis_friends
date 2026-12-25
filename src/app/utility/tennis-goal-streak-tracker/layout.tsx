import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스 목표 연속 달성 가이드",
  description: "짧은 테니스 연습 목표를 주 단위로 정하고 연속 달성 주 수를 종이나 메모에 세는 방법을 정리한 가이드입니다. 기록 저장 기능은 없습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/tennis-goal-streak-tracker",
  },
  openGraph: {
    title: "테니스 목표 연속 달성 가이드 | TennisFriends",
    description: "짧은 테니스 연습 목표를 주 단위로 정하고 연속 달성 주 수를 종이나 메모에 세는 방법을 정리한 가이드입니다. 기록 저장 기능은 없습니다.",
    url: "https://tennisfrens.com/utility/tennis-goal-streak-tracker",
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
