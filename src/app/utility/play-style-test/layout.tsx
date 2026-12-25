import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "플레이 스타일 진단",
  description: "14개 질문의 답을 점수로 더해 7가지 플레이 성향 유형 중 하나를 보여 주는 자기 점검 테스트입니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/play-style-test",
  },
  openGraph: {
    title: "플레이 스타일 진단 | TennisFriends",
    description: "14개 질문의 답을 점수로 더해 7가지 플레이 성향 유형 중 하나를 보여 주는 자기 점검 테스트입니다.",
    url: "https://tennisfrens.com/utility/play-style-test",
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
