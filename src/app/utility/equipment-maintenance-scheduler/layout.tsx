import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "장비 관리 스케줄러",
  description:
    "주간 플레이 횟수와 스트링 종류로 스트링·오버그립·테니스화·라켓 점검 간격을 편집 기준 공식으로 계산해 12개월 달력에 보여 줍니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/equipment-maintenance-scheduler" },
  path: "/utility/equipment-maintenance-scheduler",
  type: "website",
  tags: ["테니스 장비 관리", "스트링 교체 주기", "오버그립 교체", "라켓 점검"],
});

export default function EquipmentMaintenanceSchedulerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
