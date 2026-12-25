import type { Metadata } from "next";

const TITLE = "그립 사이즈 확인 가이드";
const DESCRIPTION =
  "라켓 그립 사이즈 표기(숫자·인치·L 표기)를 읽는 법과 자로 재는 법, 검지 넣기 확인법을 영국테니스협회(LTA)와 라켓 제조사 공식 안내 기준으로 정리했습니다.";
const URL = "https://tennisfrens.com/utility/grip-size-checker";

export const metadata: Metadata = {
  title: "그립 사이즈 확인 가이드",
  description:
    "라켓 그립 사이즈 표기(숫자·인치·L 표기)를 읽는 법과 자로 재는 법, 검지 넣기 확인법을 영국테니스협회(LTA)와 라켓 제조사 공식 안내 기준으로 정리했습니다.",
  alternates: {
    canonical: URL,
  },
  openGraph: {
    title: `${TITLE} | TennisFriends`,
    description: DESCRIPTION,
    url: URL,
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
