import type { Metadata } from "next";
import NoIndexLayout, { metadata as noIndexMetadata } from "@/components/seo/NoIndexLayout";

export const metadata: Metadata = {
  ...noIndexMetadata,
  title: "개인 맞춤 영양 계획 도구 제공 종료",
  description: "TennisFriends의 입력형 개인 맞춤 영양 계획 도구는 개인에게 믿을 수 있는 계획을 만들 수 없어 제공을 종료했습니다. 평소 식사 기본과 경기 전후 식사 기록표는 테니스 영양 가이드에서 볼 수 있습니다.",
};

export default NoIndexLayout;
