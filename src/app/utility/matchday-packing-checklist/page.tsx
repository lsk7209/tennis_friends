import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import MatchdayPackingChecklistClient from "./MatchdayPackingChecklistClient";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 경기일 준비물 체크리스트",
  description: "날씨와 단식·복식을 고르면 경기일에 챙길 물건 목록이 바뀌고, 하나씩 체크할 수 있는 체크리스트입니다. 더운 날 항목은 질병관리청 폭염 수칙을 반영했습니다.",
  path: "/utility/matchday-packing-checklist",
  type: "website",
  tags: ["tennis utility", "matchday", "packing", "체크리스트"],
});

export default function Page() {
  return <MatchdayPackingChecklistClient />;
}
