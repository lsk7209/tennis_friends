import type { Metadata } from "next";
import EquipmentRecommendationClient from "./EquipmentRecommendationClient";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 장비 후보 찾기",
  description: "질문에 답하면 정해진 규칙으로 도구 목록의 라켓·스트링 후보를 3개씩 보여 주는 참고용 도구입니다. 가격과 구매처는 제공하지 않습니다.",
  path: "/utility/equipment-recommendation",
  type: "website",
  tags: ["테니스 장비", "라켓 추천", "스트링 추천"],
});

export default function EquipmentRecommendationPage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: '홈', item: getSiteUrl() },
        { name: '유틸리티', item: `${getSiteUrl()}/utility` },
        { name: '테니스 장비 후보 찾기', item: `${getSiteUrl()}/utility/equipment-recommendation` }
      ]} />
      <EquipmentRecommendationClient />
    </>
  );
}
