import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 경기 기록장",
  description:
    "날짜·상대·코트·세트별 게임 수·메모를 입력해 이 브라우저에 저장하는 테니스 경기 기록장입니다. 세트 수가 같으면 승패 미정으로 저장합니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/match-recorder" },
  path: "/utility/match-recorder",
  type: "website",
  tags: ["경기 기록", "테니스 기록", "매치 리코더", "경기 이력 관리"],
});

export default function MatchRecorderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
