import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스 경기일 준비물 체크리스트",
  description: "날씨와 단식·복식을 고르면 경기일에 챙길 물건 목록이 바뀌고, 하나씩 체크할 수 있는 체크리스트입니다. 더운 날 항목은 질병관리청 폭염 수칙을 반영했습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/matchday-packing-checklist",
  },
  openGraph: {
    title: "테니스 경기일 준비물 체크리스트 | TennisFriends",
    description: "날씨와 단식·복식을 고르면 경기일에 챙길 물건 목록이 바뀌고, 하나씩 체크할 수 있는 체크리스트입니다. 더운 날 항목은 질병관리청 폭염 수칙을 반영했습니다.",
    url: "https://tennisfrens.com/utility/matchday-packing-checklist",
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
