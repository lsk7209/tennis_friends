import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "랠리 일관성 점검 가이드",
  description: "랠리가 몇 번째 공에서 끊기는지, 실수가 네트인지 아웃인지, 어떤 볼 높이에서 무너지는지 직접 적어 보는 기록표와 점검 기준을 정리한 읽기 자료입니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/rally-consistency-tracker",
  },
  openGraph: {
    title: "랠리 일관성 점검 가이드 | TennisFriends",
    description: "랠리가 몇 번째 공에서 끊기는지, 실수가 네트인지 아웃인지, 어떤 볼 높이에서 무너지는지 직접 적어 보는 기록표와 점검 기준을 정리한 읽기 자료입니다.",
    url: "https://tennisfrens.com/utility/rally-consistency-tracker",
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
