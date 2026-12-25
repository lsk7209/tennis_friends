import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "스트링 텐션 계산기",
  description:
    "라켓 헤드 크기, 스트링 재질, 플레이 성향, 타구감, 참고 NTRP(선택)를 고르면 Wilson 재질별 구간에서 출발해 편집 규칙으로 조정한, 처음 맬 때 고를 시작 텐션과 ±1lb 범위를 보여줍니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/string-tension",
  },
  openGraph: {
    title: "스트링 텐션 계산기 | TennisFriends",
    description:
      "라켓 헤드 크기, 스트링 재질, 플레이 성향, 타구감, 참고 NTRP(선택)를 고르면 Wilson 재질별 구간에서 출발해 편집 규칙으로 조정한, 처음 맬 때 고를 시작 텐션과 ±1lb 범위를 보여줍니다.",
    url: "https://tennisfrens.com/utility/string-tension",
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
