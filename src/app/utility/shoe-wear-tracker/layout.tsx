import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스화 마모 점검표",
  description: "밑창 패턴, 쿠셔닝, 옆면 지지 세 부위를 직접 확인하고 코트에서 미끄러진 장면과 함께 날짜별로 적어 두는 테니스화 교체 점검표입니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/shoe-wear-tracker",
  },
  openGraph: {
    title: "테니스화 마모 점검표 | TennisFriends",
    description: "밑창 패턴, 쿠셔닝, 옆면 지지 세 부위를 직접 확인하고 코트에서 미끄러진 장면과 함께 날짜별로 적어 두는 테니스화 교체 점검표입니다.",
    url: "https://tennisfrens.com/utility/shoe-wear-tracker",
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
