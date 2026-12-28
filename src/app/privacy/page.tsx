import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보처리방침 | 테니스프렌즈",
  description:
    "테니스프렌즈가 실제로 처리하는 정보(Google Analytics 이용 기록, 브라우저에만 남는 도구 기록, 문의 메일)와 이를 지우거나 막는 방법을 안내합니다.",
  alternates: {
    canonical: "https://tennisfrens.com/privacy",
  },
  openGraph: {
    title: "개인정보처리방침 | 테니스프렌즈",
    description:
      "테니스프렌즈가 실제로 처리하는 정보와 이를 지우거나 막는 방법을 안내합니다.",
    url: "https://tennisfrens.com/privacy",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sectionTitle = "text-xl font-bold mb-4 flex items-center gap-2";
const sectionBar = (
  <span
    className="w-1.5 h-6 bg-blue-500 rounded-full inline-block"
    aria-hidden="true"
  ></span>
);
const linkClass = "text-blue-700 dark:text-blue-300 underline";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:py-16">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
            개인정보처리방침
          </h1>
          <p className="text-gray-700 dark:text-gray-300">
            테니스프렌즈가 실제로 처리하는 정보와, 이용자가 직접 지우거나 막는
            방법을 안내합니다.
          </p>
        </header>

        {/* Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none space-y-12">
          <section>
            <p className="leading-relaxed">
              <strong>테니스프렌즈</strong>(tennisfrens.com, 이하
              &lsquo;사이트&rsquo;)는{" "}
              <a
                href="https://law.go.kr/LSW/lsLinkCommonInfo.do?ancYnChk=&chrClsCd=010202&lsJoLnkSeq=1020398435"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                「개인정보 보호법」 제30조
              </a>
              에 따라 개인정보 처리방침을 정해 공개합니다. 이 방침은 사이트
              코드가 실제로 하는 일을 기준으로 적었습니다. 사이트에는
              회원가입·로그인이 없고, 사이트 서버에 이용자가 입력한 내용을
              저장하는 기능(문의 접수, 댓글, 뉴스레터 등)도 없습니다.
            </p>
          </section>

          <section aria-labelledby="privacy-summary">
            <h2 id="privacy-summary" className={sectionTitle}>
              {sectionBar}
              한눈에 보기
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <caption className="text-left text-gray-700 dark:text-gray-300 mb-2">
                  처리되는 정보별 저장 위치와 지우는 방법
                </caption>
                <thead>
                  <tr className="border-b border-gray-300 dark:border-gray-700">
                    <th scope="col" className="text-left p-2">정보</th>
                    <th scope="col" className="text-left p-2">남는 곳</th>
                    <th scope="col" className="text-left p-2">지우거나 막는 방법</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 dark:border-gray-800">
                    <th scope="row" className="text-left p-2 font-semibold">
                      Google Analytics 이용 기록
                    </th>
                    <td className="p-2">Google</td>
                    <td className="p-2">
                      Google Analytics 차단 부가기능 설치, 브라우저 쿠키 차단
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-800">
                    <th scope="row" className="text-left p-2 font-semibold">
                      도구 기록(NTRP 결과, 경기 기록, 목표, 용어 즐겨찾기, 화면
                      테마)
                    </th>
                    <td className="p-2">이용자 브라우저에만 저장</td>
                    <td className="p-2">
                      각 도구의 삭제 기능 또는 브라우저의 사이트 데이터 삭제
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-800">
                    <th scope="row" className="text-left p-2 font-semibold">
                      기기 내 방문 기록
                    </th>
                    <td className="p-2">이용자 브라우저에만 저장</td>
                    <td className="p-2">브라우저의 사이트 데이터 삭제</td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-800">
                    <th scope="row" className="text-left p-2 font-semibold">
                      문의 메일
                    </th>
                    <td className="p-2">
                      이용자의 메일 서비스와 운영자의 수신 메일함
                    </td>
                    <td className="p-2">
                      contact@tennisfrens.com으로 열람·삭제 요청
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-left p-2 font-semibold">
                      접속할 때 브라우저가 보내는 정보(IP 주소 등)
                    </th>
                    <td className="p-2">
                      사이트 웹 서버, 글꼴을 제공하는 jsDelivr, Google
                    </td>
                    <td className="p-2">
                      접속에 필요한 정보라 사이트에서 막을 수 없음
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h2 className={sectionTitle}>
              {sectionBar}
              제1조 (처리하는 정보와 수집 방법)
            </h2>
            <p className="mb-4">
              테니스프렌즈는 회원가입이나 로그인을 제공하지 않습니다. 사이트
              이용 과정에서 다음 정보가 처리될 수 있습니다.
            </p>
            <ol className="list-decimal pl-5 space-y-4 text-gray-800 dark:text-gray-200">
              <li>
                <strong>Google Analytics(운영 사이트에서만 작동):</strong> 방문한
                페이지 주소, 바로 전 페이지의 주소(도메인과 경로), 페이지 제목,
                광고 캠페인 표시(utm 값), 방문 시각과 브라우저가 기본으로 보내는
                정보(IP 주소, 브라우저·기기 종류 등). 사이트가 직접 보내는
                기록에서는 페이지 주소의 물음표(?) 뒤 값(검색어, 결과 점수 등)을
                빼고, 이메일 주소나 휴대전화 번호처럼 보이는 값은 보내지 않도록
                걸러 냅니다. 이와 함께 다음 이용 행동이 기록됩니다.
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>도구 페이지로 이동하는 링크 클릭, NTRP 자가점검 시작</li>
                  <li>테스트 완료(테스트 종류와 채점 방식 버전만 보내며 답변과 결과 점수는 보내지 않음)</li>
                  <li>블로그 글 조회와 글을 끝까지 읽었는지 여부(읽은 시간, 초 단위)</li>
                  <li>사이트 검색(검색어는 보내지 않고 글자 수와 결과 수만)</li>
                  <li>결과 화면·검색 결과의 추천 링크와 네이버 카페 이동 버튼 클릭(버튼 위치·문구·이동할 주소)</li>
                </ul>
                <p className="mt-2">
                  이와 별도로 Google Analytics 속성에서 &lsquo;향상된 측정&rsquo;
                  기능이 켜져 있으면, Google이 정한 방식에 따라 페이지 스크롤,
                  다른 사이트로 가는 링크 클릭, 사이트 검색(검색 결과 주소의 검색어
                  값), 양식 사용, 파일 다운로드 같은 이벤트가 추가로 기록될 수
                  있습니다(
                  <a
                    href="https://support.google.com/analytics/answer/9216061?hl=ko"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Google의 향상된 측정 안내
                  </a>
                  ). 이 이벤트는 사이트 코드가 아니라 Google Analytics 속성
                  설정으로 켜고 끕니다.
                </p>
                <p className="mt-2">
                  Google은 이 과정에서 쿠키를 설정하거나 읽을 수 있습니다(
                  <a
                    href="https://policies.google.com/privacy/partners?hl=ko"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Google의 파트너 사이트 정보 이용 안내
                  </a>
                  ).
                </p>
              </li>
              <li>
                <strong>기기 내 저장:</strong> 아래 정보는 이용자의 브라우저
                저장소(localStorage·sessionStorage)에만 보관되며 회원 계정이나
                사이트 서버로 전송되지 않습니다. 운영자도 볼 수 없습니다.
                <ul className="mt-2 list-disc space-y-2 pl-5">
                  <li>
                    <strong>NTRP 결과 기록:</strong> 테스트를 완료한 날짜·합산
                    점수·참고 레벨·스타일과 채점 버전(최근 50건). 문항별 답변은
                    저장하지 않습니다.
                  </li>
                  <li>
                    <strong>경기 기록:</strong> 경기 기록 도구에 직접 입력한 날짜,
                    상대 이름, 코트·경기 종류, 세트 점수, 결과, 경기 시간, 날씨,
                    메모, 개선할 점(최근 200건). 상대 이름 칸은 다른 사람의
                    정보이므로 실명 대신 별칭을 쓰는 것을 권합니다.
                  </li>
                  <li>
                    <strong>목표 설정:</strong> 목표 제목·설명·분류·현재값·목표값·단위·마감일(다시 열 때
                    최대 100개까지 불러옴).
                  </li>
                  <li>
                    <strong>그 밖의 설정:</strong> 테니스 용어 사전 즐겨찾기,
                    라이트·다크 화면 테마 선택.
                  </li>
                  <li>
                    <strong>탭을 닫으면 지워지는 임시 값(sessionStorage):</strong>{" "}
                    NTRP 결과 화면으로 넘길 합산 점수·스타일과 채점 방식 버전, 장비
                    추천 결과의 추천 이유(적용된 규칙과 점수), 같은 테스트 완료가
                    두 번 집계되지 않게 하는 완료 표시.
                  </li>
                  <li>
                    <strong>기기 내 방문 기록(운영 사이트에서만):</strong> 페이지를
                    열 때마다 방문 시각, 방문한 페이지 경로, 페이지 유형(홈·블로그·도구·테스트·결과
                    등), 유입 사이트의 도메인과 그 도메인으로 판단한 검색엔진 이름,
                    브라우저·OS 종류와 버전, 기기 유형(데스크톱·모바일·태블릿), 화면
                    해상도, 브라우저 언어, 시간대, 기기에서 만든 임의 세션 값(24시간이
                    지나면 새로 만듦), 신규 방문 여부, 항목마다 붙는 임의 번호를 한
                    건씩 남깁니다. 테스트를 완료하면 완료한 테스트 종류도 한 건으로
                    남습니다(방문 기록 최근 200건). 이와 별도로 첫 방문 시각, 세션
                    값의 만료 시각, 테스트 종류별 완료 횟수를 저장합니다. IP 주소,
                    전체 유입 URL, 검색어, 브라우저 식별 문자열 원문과 테스트 결과는
                    이 기록에 담지 않습니다. 이 기록은 서버로 보내지 않고, 같은 브라우저에서
                    여는 사이트 관리용 화면에서만 읽힙니다. 이름·연락처는 없지만,
                    재식별이 불가능하다고 보장하는 익명 정보는 아닙니다.
                  </li>
                </ul>
              </li>
              <li>
                <strong>문의 양식:</strong> 입력한 이름, 이메일, 문의 유형, 제목과
                메시지는 사이트 서버에 저장되지 않고 사용자의 메일 앱에 새 메일
                초안으로 전달됩니다. &lsquo;내용 복사&rsquo;를 누르면 받는 주소,
                제목, 본문이 클립보드에만 복사됩니다. 이용자가 메일 앱이나
                웹메일에서 직접 전송해야 문의가 보내지며(받는 주소
                contact@tennisfrens.com), 전송한 메일은 이용자의 메일 서비스와
                운영자의 수신 메일함에서 처리됩니다.
              </li>
              <li>
                <strong>접속할 때 자동으로 전달되는 정보:</strong> 페이지와 글꼴
                파일을 받을 때 브라우저는 IP 주소, 요청한 주소, 브라우저 정보를
                사이트 웹 서버와 글꼴 파일을 제공하는 jsDelivr(cdn.jsdelivr.net)에
                보냅니다. 사이트 코드에는 이 정보를 따로 모아 저장하는 기능이
                없지만, 서버 운영 기록(로그)에는 남을 수 있습니다.
              </li>
              <li>
                <strong>공유 버튼:</strong> 이용자가 공유 버튼을 누를 때만
                작동합니다.
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>
                    NTRP 결과 화면의 &lsquo;트위터에 공유&rsquo; 버튼은 X(트위터)
                    글쓰기 화면을 새 창으로 열어 결과 문구(참고 레벨·스타일)와 결과
                    링크를 넘기고, &lsquo;페이스북에 공유&rsquo; 버튼은 Facebook
                    공유 화면에 결과 링크를 넘깁니다. 넘어간 뒤의 처리는 X와
                    Facebook의 정책을 따릅니다.
                  </li>
                  <li>
                    NTRP 결과 링크 주소에는 합산 점수, 스타일(있을 때), 문항·채점 버전이
                    담깁니다. 문항별 답변이나 이 브라우저의 기록은 담기지 않지만,
                    링크를 받은 사람은 점수를 볼 수 있습니다.
                  </li>
                  <li>
                    메신저 공유 버튼은 기기의 공유 기능을 열고, 공유 기능이 없거나
                    &lsquo;링크 복사&rsquo;·&lsquo;인스타그램용 문구 복사&rsquo;를
                    누르면 문구나 링크를 클립보드에 복사합니다. 다른 도구의 결과
                    화면 공유 버튼도 기기 공유 기능을 열거나 링크를 클립보드에
                    복사합니다. 공유되는 링크가 결과 화면 주소이면 결과를 다시
                    보여 주기 위한 입력값이나 결과가 들어 있을 수 있습니다.
                  </li>
                </ul>
                <p className="mt-2">사이트는 공유 내용을 따로 저장하지 않습니다.</p>
              </li>
              <li>
                <strong>처리하지 않는 정보:</strong> 회원가입 정보, 전화번호,
                생년월일, 프로필 사진, 위치 정보, 카메라·마이크 사용.
              </li>
            </ol>
          </section>

          <section>
            <h2 className={sectionTitle}>
              {sectionBar}
              제2조 (처리 목적)
            </h2>
            <p className="mb-4">처리되는 정보는 다음 목적에만 사용합니다.</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-800 dark:text-gray-200">
              <li>
                <strong>기능 제공:</strong> 테스트 진행 상태와 결과, 경기 기록과
                목표, 화면 설정을 같은 기기에서 다시 보여 주기
              </li>
              <li>
                <strong>서비스 개선:</strong> 많이 읽히는 글과 도구, 이용 흐름,
                중간에 그만두는 구간 파악
              </li>
              <li>
                <strong>전환 측정:</strong> 네이버 카페 이동 버튼과 결과 화면
                추천 링크의 위치별 클릭 확인
              </li>
              <li>
                <strong>문의 응대:</strong> 이용자가 보낸 메일에 답하기
              </li>
            </ul>
          </section>

          <section>
            <h2 className={sectionTitle}>
              {sectionBar}
              제3조 (보유 기간과 삭제)
            </h2>
            <div className="space-y-3 text-gray-800 dark:text-gray-200 leading-relaxed">
              <p>
                NTRP 결과 기록은 최근 50건, 경기 기록은 최근 200건,
                기기 내 방문 기록은 최근 200건까지 브라우저 저장소에 유지되며, 이용자가
                브라우저 사이트 데이터 또는 로컬 저장소를 삭제하면 함께
                삭제됩니다. 탭을 닫으면 지워지는 임시 값은 그 탭을 닫을 때
                사라집니다. 브라우저에만 있는 기록은 운영자가 복구해 줄 수
                없습니다.
              </p>
              <p>
                <Link href="/utility/ntrp-test/stats" className={linkClass}>
                  NTRP 기록 화면
                </Link>
                의 &lsquo;NTRP 기록 삭제&rsquo;는 NTRP 결과 기록만 지우며 경기
                기록, 방문 기록이나 Google Analytics에서 처리된 정보는 지우지
                않습니다. 목표는 목표 설정 도구에서 하나씩 지울 수 있습니다.
              </p>
              <p>
                Google Analytics에 쌓인 사용자·이벤트 단위 데이터는 이 사이트의
                Google Analytics 속성에 설정된 보존 기간 동안 보관된 뒤 Google이
                삭제합니다. 이 기간은 사이트 코드가 아니라 Google Analytics 관리
                화면에서 정합니다.{" "}
                <a
                  href="https://support.google.com/analytics/answer/7667196?hl=ko"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Google의 데이터 보존 안내
                </a>
                에 따르면 일반 속성에서 고를 수 있는 기간은 2개월 또는 14개월이며,
                이 설정은 탐색 분석에 쓰이는 사용자·이벤트 단위 데이터에 적용되고
                이미 집계된 표준 보고서에는 적용되지 않습니다.
              </p>
              <p>
                문의 메일은 운영자의 수신 메일함에 남으며, 삭제를 원하면
                contact@tennisfrens.com으로 요청할 수 있습니다.
              </p>
            </div>
          </section>

          <section>
            <h2 className={sectionTitle}>
              {sectionBar}
              제4조 (이용자의 권리와 행사 방법)
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-800 dark:text-gray-200 leading-relaxed">
              <li>
                브라우저에만 저장된 기록은 이용자가 직접 지울 수 있습니다.
                브라우저 설정에서 이 사이트의 사이트 데이터(쿠키와 저장소)를
                삭제하면 됩니다.
              </li>
              <li>
                Google Analytics 수집을 원하지 않으면{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Google Analytics 차단 브라우저 부가기능
                </a>
                (Chrome, Firefox, Safari, Edge용)을 설치하거나 브라우저에서
                쿠키를 차단할 수 있습니다. Google 안내에 따르면 시크릿 모드
                같은 비공개 브라우징만으로는 수집이 막히지 않습니다.
              </li>
              <li>
                문의 메일의 열람·정정·삭제 요청은 제8조의 연락처
                (contact@tennisfrens.com)로 보낼 수 있습니다. 본 사이트에는 탈퇴가 필요한 회원 계정이 없습니다.
              </li>
            </ul>
          </section>

          <section className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h2 className={sectionTitle}>
              {sectionBar}
              제5조 (쿠키 등 자동 수집 장치와 광고)
            </h2>
            <p className="mb-3 text-gray-800 dark:text-gray-200">
              본 사이트는 Google Analytics를 사용하며, Google AdSense 광고 코드를
              갖추고 있습니다. 2026년 12월 기준 운영 배포 설정에서는 광고 동의
              관리 도구(CMP) 확인이 끝나기 전까지 광고 스크립트를 불러오지
              않습니다. 광고 승인, 실제 광고 송출 여부, 지역별 동의 요구사항은
              계정 설정과 방문 환경에 따라 달라질 수 있습니다.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-800 dark:text-gray-200 text-sm">
              <li>
                Google Analytics는 이용 통계를 위해 쿠키를 쓸 수 있습니다.
                광고가 켜지면 Google이 쿠키 등을 사용해 광고를 보여 주고
                효과를 측정할 수 있으며, 이용자는 Google 광고 설정에서 맞춤
                광고를 끌 수 있습니다.
              </li>
              <li>
                이용자는{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Google 개인정보처리방침
                </a>
                에서 관련 처리 기준을 확인할 수 있습니다.
              </li>
              <li>
                브라우저 설정에서 쿠키 저장을 제한해도 사이트의 글과 대부분의
                도구는 열람할 수 있습니다. 다만 저장소까지 막으면 도구 기록은
                남지 않습니다.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={sectionTitle}>
              {sectionBar}
              제6조 (외부 사이트)
            </h2>
            <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
              네이버 카페 이동 버튼은 네이버 카페 테니스프렌즈
              (cafe.naver.com/homecookie)를 새 창으로 엽니다. 네이버 카페와 글
              속 출처 링크 등 외부 사이트로 이동한 뒤의 개인정보 처리는 해당
              서비스의 개인정보처리방침을 따릅니다.
            </p>
          </section>

          <section>
            <h2 className={sectionTitle}>
              {sectionBar}
              제7조 (안전성 확보)
            </h2>
            <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
              사이트가 Google Analytics로 보내는 값은 미리 정한 항목만 남기고,
              이메일 주소나 휴대전화 번호처럼 보이는 값은 보내기 전에 걸러
              냅니다. 개발·미리보기 환경에서는 분석 도구와 기기 내 방문 기록이
              작동하지 않습니다.
            </p>
          </section>

          <section className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h2 className={sectionTitle}>
              {sectionBar}
              제8조 (개인정보 보호책임자)
            </h2>
            <p className="mb-4 text-gray-800 dark:text-gray-200">
              개인정보 처리에 관한 문의, 열람·정정·삭제 요청, 불만 처리와 피해
              구제 요청은 아래 개인정보 보호책임자에게 보낼 수 있습니다. 문의
              양식으로 보내는 메일과 같은 주소입니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-950 p-4 rounded-xl border border-gray-200 dark:border-gray-800">
              <div className="flex-1">
                <strong>담당자:</strong> 테니스프렌즈 관리자
              </div>
              <div className="flex-1">
                <strong>연락처:</strong>{" "}
                <a href="mailto:contact@tennisfrens.com" className={linkClass}>
                  contact@tennisfrens.com
                </a>
              </div>
            </div>
          </section>

          <section>
            <h2 className={sectionTitle}>
              {sectionBar}
              제9조 (권익침해 구제 방법)
            </h2>
            <p className="mb-3 text-gray-800 dark:text-gray-200">
              개인정보 침해에 대한 신고나 상담이 필요하면 아래 기관에 문의할 수
              있습니다(
              <a
                href="https://www.pipc.go.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                개인정보보호위원회 누리집
              </a>{" "}
              안내 기준).
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-800 dark:text-gray-200">
              <li>
                개인정보침해신고센터: 국번 없이 118,{" "}
                <a
                  href="https://privacy.kisa.or.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  privacy.kisa.or.kr
                </a>
              </li>
              <li>
                개인정보분쟁조정위원회: 1833-6972,{" "}
                <a
                  href="https://www.kopico.go.kr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  kopico.go.kr
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className={sectionTitle}>
              {sectionBar}
              제10조 (개인정보 처리방침 변경)
            </h2>
            <p className="mb-3 text-gray-800 dark:text-gray-200">
              이 개인정보처리방침은 <strong>2026년 12월 28일</strong> 공고하고{" "}
              <strong>2027년 1월 11일</strong>부터 적용합니다. 내용을 바꿀 때는
              이 페이지에 새 적용일과 바뀐 내용을 함께 적습니다.
            </p>
            <p className="font-semibold text-gray-800 dark:text-gray-200">
              개정 이력
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-800 dark:text-gray-200">
              <li>
                2027년 1월 11일 시행: 사이트 코드 기준으로 처리 항목을 다시 적고(Google
                Analytics 이벤트, 기기 내 저장 항목, 공유 버튼, 글꼴 요청),
                보호책임자 연락처를 contact@tennisfrens.com으로 바꾸고, Google
                Analytics 보존 기간 안내를 추가했습니다.
              </li>
              <li>2026년 9월 30일 시행: 이전 판</li>
            </ul>
          </section>
        </div>

        <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>
            © {new Date().getFullYear()} Tennis Friends. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
