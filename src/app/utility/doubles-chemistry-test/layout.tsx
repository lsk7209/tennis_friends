import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "복식 궁합 테스트",
  description:
    "10가지 질문에 답하면 복식 파트너와의 역할 분담·소통·전술 맞추기를 30점 만점으로 스스로 점검하고, 점수가 낮은 항목과 다음 경기 전에 정할 약속을 보여 줍니다. 사이트 편집 기준의 자가 점검입니다.",
  alternates: { canonical: "https://tennisfrens.com/utility/doubles-chemistry-test" },
  path: "/utility/doubles-chemistry-test",
  type: "website",
  tags: ["복식 궁합", "복식 파트너", "테니스 복식", "복식 자가 점검"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
