import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "샷 선택 트레이너",
  description:
    "8가지 코트 상황에서 샷을 하나씩 골라 보고, 이 사이트가 정한 3·2·1점 기준과 해설로 내 선택을 비교하는 퀴즈입니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/shot-selection-trainer" },
  path: "/utility/shot-selection-trainer",
  type: "website",
  tags: ["샷 선택", "테니스 전략", "샷 선택 퀴즈", "동호인 단식"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
