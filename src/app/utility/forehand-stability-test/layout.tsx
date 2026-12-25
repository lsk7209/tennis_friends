import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "포핸드 안정성 자가 기록",
  description:
    "포핸드 연습 과제 4가지를 순서대로 하면서 친 공과 들어간 공 개수를 직접 입력해 다시 보는 기록 페이지입니다. 자동 측정이나 점수 평가는 없고, 기록은 저장되지 않습니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/forehand-stability-test" },
  path: "/utility/forehand-stability-test",
  type: "website",
  tags: ["포핸드 연습", "포핸드 안정성", "테니스 포핸드", "연습 기록"],
});

export default function ForehandStabilityTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
