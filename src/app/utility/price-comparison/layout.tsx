import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 장비 가격 비교 계산기",
  description:
    "판매처에서 직접 확인한 상품가, 배송비, 쿠폰·할인액, 수량을 입력하면 최종 결제 예상액과 단위당 최종가를 계산해 비교합니다. 쇼핑몰 가격을 불러오지 않는 계산 도구입니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/price-comparison" },
  path: "/utility/price-comparison",
  type: "website",
  tags: ["테니스 장비 가격", "가격 비교", "최종가 계산", "테니스 용품"],
});

export default function PriceComparisonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
