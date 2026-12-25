import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "TennisFriends 소개 | 운영 방식과 편집·검토 기준",
  description:
    "TennisFriends는 테니스 동호인과 입문자를 위한 글, 선수 정보, 무료 도구를 제공하고 네이버 카페로 연결하는 사이트입니다. 글을 어떻게 쓰고 검토하는지, 도구 결과의 한계는 무엇인지 안내합니다.",
  keywords: [
    "TennisFriends",
    "테니스프렌즈",
    "테니스 정보",
    "테니스 도구",
    "NTRP 자가점검",
    "편집 기준",
  ],
  alternates: {
    canonical: "https://tennisfrens.com/about",
  },
  openGraph: {
    title: "TennisFriends 소개 | 운영 방식과 편집·검토 기준",
    description:
      "테니스 동호인을 위한 글·선수 정보·무료 도구 사이트 TennisFriends의 운영 방식과 편집·검토 기준입니다.",
    url: "https://tennisfrens.com/about",
    type: "website",
  },
};

// 라이트 모드 카드 배경에서 text-primary는 약 2.8:1이라 더 짙은 녹색을 쓰고, 다크 모드에서만 밝은 녹색을 씁니다.
const linkClass =
  "text-emerald-800 dark:text-emerald-300 underline underline-offset-2";
const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

export default function AboutPage() {
  const offerings = [
    {
      title: "블로그 글",
      href: "/blog/",
      linkLabel: "블로그 보기",
      description:
        "기술, 전술, 장비, 규칙, 부상 예방과 회복 같은 동호인 테니스 주제를 다룹니다.",
    },
    {
      title: "선수 프로필",
      href: "/players",
      linkLabel: "선수 목록 보기",
      description:
        "프로 선수의 경력과 경기 스타일을 정리합니다. 검토를 마친 프로필은 순위처럼 바뀌는 정보에 기준 날짜와 출처를 붙입니다.",
    },
    {
      title: "무료 도구",
      href: "/utility",
      linkLabel: "도구 목록 보기",
      description:
        "15문항 NTRP 비공식 자가점검, 스트링 텐션 계산기, 경기 기록, 점수 계산 퀴즈 등을 가입 없이 쓸 수 있습니다.",
    },
  ];

  const rubric = [
    { name: "사실 정확성", max: 25, min: 23 },
    { name: "출처", max: 15, min: 14 },
    { name: "유용성", max: 20, min: 18 },
    { name: "내용 깊이", max: 15, min: 13 },
    { name: "문장과 표현", max: 10, min: 8 },
    { name: "독자 질문과의 일치", max: 10, min: 8 },
    { name: "접근성", max: 5, min: 4 },
  ];

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          TennisFriends 소개
        </h1>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          TennisFriends(테니스프렌즈)는 테니스 동호인과 입문자를 위한 기술·전술·장비·훈련
          정보와 무료 도구를 제공하고, 같은 이름의 네이버 카페로 연결하는 온라인
          사이트입니다.
        </p>
      </div>

      {/* Offerings */}
      <section className="mb-16" aria-labelledby="about-offerings">
        <h2
          id="about-offerings"
          className="text-2xl font-bold text-foreground mb-8 text-center"
        >
          사이트에서 할 수 있는 일
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offerings.map((item) => (
            <Card key={item.title} className="bg-card border-white/10">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <Link href={item.href} className={`${linkClass} text-sm`}>
                  {item.linkLabel}
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-muted-foreground text-sm text-center max-w-3xl mx-auto mt-6">
          동호인끼리의 소통은 사이트가 아니라 네이버에서 운영되는 별도 서비스인
          네이버 카페에서 이루어집니다. 사이트에는 회원가입, 댓글, 게시판이
          없습니다.
        </p>
      </section>

      {/* Who makes it */}
      <Card className="bg-card border-white/10 mb-16">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            글은 어떻게 쓰고 검토하나요
          </h2>
          <div className="text-muted-foreground leading-relaxed space-y-4 max-w-3xl mx-auto">
            <p>
              TennisFriends는 운영자가 관리하며, 글 작성과 검토에 AI 도구를
              사용합니다. 편집 기록에는 코치나 의료 전문가의 감수가 포함되어 있지
              않습니다. 그래서 아래 절차로 공식 자료와 맞는지를 확인합니다.
            </p>
            <ol className="list-decimal pl-5 space-y-3">
              <li>
                2026년 10월부터 이미 공개된 글, 선수 정보, 도구 페이지를 하나씩
                다시 점검하고 있습니다.
              </li>
              <li>
                작성 담당 AI가 ITF 테니스 규칙, 투어·대회 공식 사이트, 보건 기관,
                제조사 페이지 같은 공식 자료를 직접 열어 확인한 내용만 남깁니다.
                확인되지 않는 숫자, 연구, 순위 주장은 지우거나 불확실하다고
                표시합니다. 자주 쓰는 공식 자료의 예는 국제테니스연맹(ITF)이
                펴내는{" "}
                <a
                  href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf"
                  className={linkClass}
                  {...externalLinkProps}
                >
                  테니스 규칙(Rules of Tennis) 영문 PDF
                </a>
                와 미국테니스협회(USTA)의{" "}
                <a
                  href="https://www.usta.com/en/home/play/adult-tennis/programs/national/usta-ntrp-ratings-faqs.html"
                  className={linkClass}
                  {...externalLinkProps}
                >
                  NTRP 등급 안내(영문)
                </a>
                입니다.
              </li>
              <li>
                작성과 분리된 AI 검토자가 아래 표의 7개 항목으로 점수를 매깁니다.
                100점 만점에 90점 이상이면서 각 항목 최저 점수를 넘어야 하고,
                근거 없는 사실·규칙 주장, 의학적 진단이나 치료 약속, 시설 운영
                방침이나 제조사 권장 사항을 잘못 알리는 내용이 하나라도 있으면
                통과하지 못합니다.
              </li>
              <li>
                점수, 확인한 출처, 검토 일시는 내부 콘텐츠 품질 기록에 남깁니다.
                아직 이 검토를 마치지 않은 페이지도 있습니다.
              </li>
            </ol>
            <h3 className="text-lg font-semibold text-foreground pt-2">
              지금 보는 페이지가 검토를 거쳤는지 알 수 있나요?
            </h3>
            <p>
              현재 사이트는 페이지마다 &lsquo;검토 완료&rsquo; 표시를 따로
              보여 주지 않습니다. 검토 여부와 점수는 내부 품질 기록에만
              있습니다. 본문에 적힌 기준 날짜와 공식 출처 링크는 직접 열어
              확인해 볼 수 있지만, 그것만으로 검토를 마쳤다는 뜻은 아닙니다.
              특정 페이지의 검토 여부가 궁금하면 페이지 주소를 적어{" "}
              <Link href="/contact" className={linkClass}>
                문의
              </Link>
              로 보내 주세요.
            </p>
          </div>
          <div className="overflow-x-auto max-w-2xl mx-auto mt-8">
            <table className="w-full text-sm text-foreground border-collapse">
              <caption className="text-left text-muted-foreground mb-2">
                AI 검토자의 채점 항목(합계 100점, 통과 기준 90점)
              </caption>
              <thead>
                <tr className="border-b border-white/20">
                  <th scope="col" className="text-left p-2">
                    항목
                  </th>
                  <th scope="col" className="text-right p-2">
                    배점
                  </th>
                  <th scope="col" className="text-right p-2">
                    통과 최저 점수
                  </th>
                </tr>
              </thead>
              <tbody>
                {rubric.map((row) => (
                  <tr key={row.name} className="border-b border-white/10">
                    <th scope="row" className="text-left p-2 font-medium">
                      {row.name}
                    </th>
                    <td className="text-right p-2">{row.max}</td>
                    <td className="text-right p-2">{row.min}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Limits Section */}
      <Card className="bg-card border-white/10 mb-16">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4 text-center">
            이용할 때 알아 둘 점
          </h2>
          <ul className="text-muted-foreground text-sm leading-relaxed space-y-3 max-w-3xl mx-auto list-disc pl-5">
            <li>
              NTRP 자가점검, 부상 위험 자가 점검, 장비 추천, 영양 가이드 등 모든
              도구와 콘텐츠는 일반적인 참고 자료입니다. NTRP 자가점검 결과는 공식
              NTRP 등급이 아닙니다. 공식 등급은 USTA가 리그·대회 결과로 산출하거나
              USTA의 자가평가 절차를 거쳐 부여합니다.
            </li>
            <li>
              실제 코칭, 의료 진단, 개인 맞춤 처방을 대체할 수 없으며, 구체적인
              상담이 필요한 경우 자격을 갖춘 코치·의료진과 직접 상담하시기
              바랍니다.
            </li>
            <li>
              선수 순위, 대회 일정, 규정처럼 바뀌는 정보는 글에 적힌 기준 날짜와
              연결된 공식 출처에서 최신 내용을 확인하세요.
            </li>
            <li>
              기록을 저장하는 도구는 일부입니다.{" "}
              <Link href="/utility/ntrp-test" className={linkClass}>
                NTRP 테스트
              </Link>{" "}
              결과,{" "}
              <Link href="/utility/match-recorder" className={linkClass}>
                테니스 경기 기록장
              </Link>
              ,{" "}
              <Link href="/utility/goal-setting" className={linkClass}>
                테니스 목표 설정
              </Link>
              ,{" "}
              <Link href="/utility/tennis-dictionary" className={linkClass}>
                테니스 용어 사전
              </Link>{" "}
              즐겨찾기는 서버가 아니라 이용자의 브라우저에만 저장되므로, 브라우저
              데이터를 지우거나 다른 기기로 바꾸면 보이지 않습니다. 장비 추천처럼
              결과 화면으로 넘길 값을 탭을 닫으면 지워지는 임시 저장소에 잠시 두는
              도구도 있고, 나머지 도구는 입력값을 저장하지 않습니다.
            </li>
            <li>
              도구와 별개로 화면 테마 설정과, 운영 사이트에서 남기는 기기 내 방문
              기록도 브라우저에 저장됩니다. 자세한 내용은{" "}
              <Link href="/privacy" className={linkClass}>
                개인정보처리방침
              </Link>
              에 있습니다.
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Contact CTA */}
      <Card className="bg-primary/10 border-primary/20">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            틀린 내용을 발견하면 알려 주세요
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            페이지 주소, 틀린 부분, 근거가 되는 공식 자료 링크를 함께 보내 주시면
            확인하는 데 도움이 됩니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary text-court-ink px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              문의하기
            </Link>
            <Link
              href="/blog/"
              className="inline-flex items-center justify-center bg-card text-foreground px-6 py-2 rounded-lg font-medium hover:bg-card/80 transition-colors border border-white/10"
            >
              블로그 보기
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
