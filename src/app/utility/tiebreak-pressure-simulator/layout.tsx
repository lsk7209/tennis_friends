import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "타이브레이크 압박 시뮬레이터",
  description:
    "7점 타이브레이크의 7가지 점수 상황에서 서브·리턴 선택지를 고르고 사이트 편집 기준 점수와 해설을 확인하는 판단 퀴즈입니다. 상황별 서버는 ITF 규칙의 서브 순서에 맞췄습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/tiebreak-pressure-simulator" },
  path: "/utility/tiebreak-pressure-simulator",
  type: "website",
  tags: ["타이브레이크", "타이브레이크 서브 순서", "테니스 판단 퀴즈", "타이브레이크 전술"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
