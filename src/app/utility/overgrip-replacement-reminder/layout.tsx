import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "오버그립 교체 시기 가이드",
  description: "영국테니스협회(LTA)가 안내하는 오버그립 교체 신호 4가지와, 내 교체 주기를 직접 찾는 기록표를 정리한 읽기 자료입니다. 알림 기능은 없습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/overgrip-replacement-reminder",
  },
  openGraph: {
    title: "오버그립 교체 시기 가이드 | TennisFriends",
    description: "영국테니스협회(LTA)가 안내하는 오버그립 교체 신호 4가지와, 내 교체 주기를 직접 찾는 기록표를 정리한 읽기 자료입니다. 알림 기능은 없습니다.",
    url: "https://tennisfrens.com/utility/overgrip-replacement-reminder",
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
