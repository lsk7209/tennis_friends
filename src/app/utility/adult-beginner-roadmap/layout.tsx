import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "성인 입문자 로드맵",
  description: "영국·미국 테니스협회의 성인 입문 과정 구성을 참고해, 처음 배우는 성인이 익힐 순서와 단계별 점검표를 정리한 읽기 자료입니다. 기간이나 NTRP 상승을 약속하지 않습니다.",
  alternates: {
    canonical: "https://tennisfrens.com/utility/adult-beginner-roadmap",
  },
  openGraph: {
    title: "성인 입문자 로드맵 | TennisFriends",
    description: "영국·미국 테니스협회의 성인 입문 과정 구성을 참고해, 처음 배우는 성인이 익힐 순서와 단계별 점검표를 정리한 읽기 자료입니다. 기간이나 NTRP 상승을 약속하지 않습니다.",
    url: "https://tennisfrens.com/utility/adult-beginner-roadmap",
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
