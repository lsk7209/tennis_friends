import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "워밍업 루틴 빌더",
  description:
    "가용 시간(5~20분), 경기 유형, 컨디션, 집중 부위를 고르면 정해 둔 10가지 동작 중 몇 개를 골라 시간을 배분해 보여 주는 테니스 워밍업 예시 도구입니다. AHA·Mayo Clinic 워밍업 안내를 근거로 하며 의학적 조언이 아닙니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/warmup-routine-builder" },
  path: "/utility/warmup-routine-builder",
  type: "website",
  tags: ["테니스 워밍업", "경기 전 준비", "훈련 루틴", "워밍업 루틴 생성기"],
});

export default function WarmupRoutineBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
