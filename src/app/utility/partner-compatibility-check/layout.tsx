import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "복식 파트너 점검 가이드",
  description: "복식 파트너와 템포·소통·전술 선호가 맞는지 경기 전에 이야기해 볼 기준과, ITF 규칙상 세트 시작 전에 정해야 하는 서브·리시브 순서를 정리했습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/partner-compatibility-check",
  },
  openGraph: {
    title: "복식 파트너 점검 가이드 | TennisFriends",
    description: "복식 파트너와 템포·소통·전술 선호가 맞는지 경기 전에 이야기해 볼 기준과, ITF 규칙상 세트 시작 전에 정해야 하는 서브·리시브 순서를 정리했습니다.",
    url: "https://tennisfrens.com/utility/partner-compatibility-check",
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
