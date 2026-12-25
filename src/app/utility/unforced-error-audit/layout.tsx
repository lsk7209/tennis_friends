import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "범실 분석 가이드",
  description: "경기 뒤 범실을 기술·선택·압박 세 유형으로 나눠 직접 세어 보는 기록표와 복기 질문 4개를 담은 읽기 자료입니다. 범실·위너 정의는 LTA 설명과 이 사이트의 작업 기준을 따릅니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/unforced-error-audit",
  },
  openGraph: {
    title: "범실 분석 가이드 | TennisFriends",
    description: "경기 뒤 범실을 기술·선택·압박 세 유형으로 나눠 직접 세어 보는 기록표와 복기 질문 4개를 담은 읽기 자료입니다. 범실·위너 정의는 LTA 설명과 이 사이트의 작업 기준을 따릅니다.",
    url: "https://tennisfrens.com/utility/unforced-error-audit",
    type: "website",
    locale: "ko_KR",
    siteName: "TennisFriends",
  },
};

export default function UtilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
