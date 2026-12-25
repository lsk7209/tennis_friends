import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스 영양 가이드",
  description: "NHS 균형 식사 안내를 바탕으로 한 평소 식사 기본과 경기 전후 식사 기록 방법 — TennisFriends 동호인 가이드입니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/nutrition-guide",
  },
  openGraph: {
    title: "테니스 영양 가이드 | TennisFriends",
    description: "NHS 균형 식사 안내를 바탕으로 한 평소 식사 기본과 경기 전후 식사 기록 방법 — TennisFriends 동호인 가이드입니다.",
    url: "https://tennisfrens.com/utility/nutrition-guide",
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
