import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "스트링 교체 시기 가이드",
  description: "HEAD·Wilson이 안내하는 스트링 교체 경험칙과 교체 신호, 내 교체 날짜를 적는 기록표를 정리한 읽기 자료입니다. 알림 기능은 없습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/string-replacement-reminder",
  },
  openGraph: {
    title: "스트링 교체 시기 가이드 | TennisFriends",
    description: "HEAD·Wilson이 안내하는 스트링 교체 경험칙과 교체 신호, 내 교체 날짜를 적는 기록표를 정리한 읽기 자료입니다. 알림 기능은 없습니다.",
    url: "https://tennisfrens.com/utility/string-replacement-reminder",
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
