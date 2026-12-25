import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "복식 포지셔닝 가이드",
  description: "서브·리턴·로브 상황에서 복식 두 사람이 어디를 맡을지 정리한 읽기 자료입니다. 파트너 위치에 관한 ITF 규칙과 상황별 역할 표를 함께 담았습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/doubles-positioning-simulator",
  },
  openGraph: {
    title: "복식 포지셔닝 가이드 | TennisFriends",
    description: "서브·리턴·로브 상황에서 복식 두 사람이 어디를 맡을지 정리한 읽기 자료입니다. 파트너 위치에 관한 ITF 규칙과 상황별 역할 표를 함께 담았습니다.",
    url: "https://tennisfrens.com/utility/doubles-positioning-simulator",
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
