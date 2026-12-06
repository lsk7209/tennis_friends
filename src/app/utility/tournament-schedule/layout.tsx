import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스 대회 공식 일정·참가 안내",
  description: "KTA·KATO·KATA 공식 일정에서 참가 부문, 자격, 접수 방법을 확인하세요.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/tournament-schedule",
  },
  openGraph: {
    title: "테니스 대회 공식 일정·참가 안내 | TennisFriends",
    description: "KTA·KATO·KATA 공식 일정에서 참가 부문, 자격, 접수 방법을 확인하세요.",
    url: "https://tennisfrens.com/utility/tournament-schedule",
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
