import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "서브 코스 매핑 가이드",
  description: "듀스·애드 코트와 중요한 포인트에서 서브 코스를 어떻게 고를지 정리하고, 연습 때 코스별 성공을 적는 기록표를 함께 주는 읽기 자료입니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/serve-placement-mapper",
  },
  openGraph: {
    title: "서브 코스 매핑 가이드 | TennisFriends",
    description: "듀스·애드 코트와 중요한 포인트에서 서브 코스를 어떻게 고를지 정리하고, 연습 때 코스별 성공을 적는 기록표를 함께 주는 읽기 자료입니다.",
    url: "https://tennisfrens.com/utility/serve-placement-mapper",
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
