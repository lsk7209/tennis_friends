import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스 회복 루틴 체크리스트",
  description: "가벼운 연습 후, 강한 경기 후, 연속 일정 중 상황별 쿨다운·수분·수면·통증 확인 체크리스트입니다. AHA, NHS, CDC 일반 안내를 참고했습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/recovery-routine-generator",
  },
  openGraph: {
    title: "테니스 회복 루틴 체크리스트 | TennisFriends",
    description: "가벼운 연습 후, 강한 경기 후, 연속 일정 중 상황별 쿨다운·수분·수면·통증 확인 체크리스트입니다. AHA, NHS, CDC 일반 안내를 참고했습니다.",
    url: "https://tennisfrens.com/utility/recovery-routine-generator",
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
