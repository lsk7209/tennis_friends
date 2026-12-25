import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "테니스 장비 후보 찾기",
  description: "질문에 답하면 도구에 들어 있는 짧은 목록에서 정해진 규칙으로 라켓·스트링 후보를 3개씩 보여 주는 참고용 도구입니다. 가격과 구매처는 제공하지 않습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/equipment-recommendation",
  },
  openGraph: {
    title: "테니스 장비 후보 찾기 | TennisFriends",
    description: "정해진 규칙으로 라켓·스트링 후보를 좁혀 보는 참고용 도구입니다. 가격과 구매처는 제공하지 않습니다.",
    url: "https://tennisfrens.com/utility/equipment-recommendation",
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
