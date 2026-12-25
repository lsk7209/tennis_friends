import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "벽치기 25분 연습 루틴",
  description: "파트너 없이 벽치기할 때 쓰는 25분 고정 루틴입니다. 리듬·방향·발 움직임·마무리 4구간 순서, 네트 높이 표시선 만들기, 직접 적는 기록표를 담았습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/practice-wall-drill-planner",
  },
  openGraph: {
    title: "벽치기 25분 연습 루틴 | TennisFriends",
    description: "파트너 없이 벽치기할 때 쓰는 25분 고정 루틴입니다. 리듬·방향·발 움직임·마무리 4구간 순서, 네트 높이 표시선 만들기, 직접 적는 기록표를 담았습니다.",
    url: "https://tennisfrens.com/utility/practice-wall-drill-planner",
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
