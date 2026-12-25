import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "쿨다운 루틴 빌더",
  description:
    "운동 강도, 주로 사용한 부위, 5·10·15분 중 가용 시간을 고르면 정해 둔 12가지 동작 중 몇 개를 골라 시간을 배분해 보여 주는 테니스 쿨다운 예시 도구입니다. AHA·NHS 스트레칭 안내를 근거로 하며 의학적 조언이 아닙니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/cooldown-routine-builder" },
  path: "/utility/cooldown-routine-builder",
  type: "website",
  tags: ["테니스 회복", "쿨다운 루틴", "운동 후 스트레칭", "쿨다운 루틴 생성기"],
});

export default function CooldownRoutineBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
