import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "코트 예약 흐름 데모",
  description:
    "예시 코트 세 곳으로 코트 고르기, 날짜·시간 고르기, 예시 결과 확인까지 예약 흐름을 체험하는 데모입니다. 실제 코트·가격·예약·결제와 연결되지 않으며 입력은 전송·저장되지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/court-booking" },
  path: "/utility/court-booking",
  type: "website",
  tags: ["코트 예약 데모", "테니스 코트 예약 흐름", "코트 예약 체크리스트"],
});

export default function CourtBookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
