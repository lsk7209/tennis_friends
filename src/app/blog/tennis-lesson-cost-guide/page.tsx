import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export const metadata = {
  title: "테니스 레슨 비용 확인법 | 개인·그룹·실내·실외 등록 전 질문표",
  description:
    "테니스 레슨비를 평균 금액 대신 비교 단위로 정리했습니다. 1회 실제 레슨 시간, 코트비 포함 여부, 보강·환불 조건을 묻는 질문과 첫 달 예산 기록표를 담았습니다.",
  keywords: [
    "테니스 레슨 비용",
    "테니스 레슨비",
    "테니스 개인 레슨",
    "테니스 그룹 레슨",
    "테니스 코트비",
    "테니스 레슨 환불",
  ],
  alternates: {
    canonical: "https://tennisfrens.com/blog/tennis-lesson-cost-guide",
  },
  openGraph: {
    title: "테니스 레슨 비용 확인법 | 개인·그룹·실내·실외 등록 전 질문표",
    description:
      "레슨비는 금액보다 비교 단위가 먼저입니다. 실제 레슨 시간, 포함 항목, 보강·환불 조건을 같은 질문으로 비교하는 방법을 정리했습니다.",
    url: "https://tennisfrens.com/blog/tennis-lesson-cost-guide",
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "테니스 레슨 비용 확인법 | 등록 전 질문표",
    description:
      "개인·그룹·실내·실외 레슨을 같은 기준으로 비교하는 질문과 첫 달 예산 기록표.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "quick-answer", text: "먼저 알아 둘 세 가지", depth: 2 },
  { id: "compare-table", text: "레슨비를 같은 단위로 맞추는 표", depth: 2 },
  { id: "public-court", text: "공공 코트 요금은 어디서 확인하나", depth: 2 },
  { id: "budget-record", text: "첫 달 예산 기록표", depth: 2 },
  { id: "choose", text: "내 상황별 선택 기준", depth: 2 },
  { id: "checklist", text: "등록 전 확인 질문", depth: 2 },
  { id: "faq", text: "테니스 레슨 비용 FAQ", depth: 2 },
];

const faqs = [
  {
    q: "테니스 레슨비는 평균 얼마인가요?",
    a: "이 글은 평균 금액을 제시하지 않습니다. 레슨비는 지역, 시설, 시간대, 인원, 월 횟수에 따라 달라지고, 2026년 12월 기준으로 편집부가 확인할 수 있는 공식 평균 통계를 찾지 못했기 때문입니다. 가까운 시설 몇 곳에 같은 질문을 하고, 월 금액을 한 달 실제 레슨 시간(분)으로 나눠 비교해 보세요.",
  },
  {
    q: "실내 레슨이 실외보다 비싼가요?",
    a: "일률적으로 말할 수 없습니다. 같은 금액이라도 조명·냉난방, 볼머신, 레슨 후 연습 시간, 우천 보강이 포함되는지에 따라 비교 결과가 달라집니다. 포함 항목을 적은 뒤 비교하세요.",
  },
  {
    q: "개인 레슨과 그룹 레슨 중 무엇을 골라야 하나요?",
    a: "정답은 목적에 따라 다릅니다. 편집부 의견으로는, 한 가지 자세를 집중해서 고치고 싶다면 개인 레슨, 비용을 나누면서 공을 주고받는 경험을 늘리고 싶다면 소규모 그룹을 먼저 상담해 볼 만합니다.",
  },
  {
    q: "레슨비에 코트비가 항상 포함되나요?",
    a: "아닙니다. 시설마다 다릅니다. 서울시 공공서비스예약의 한 테니스장 안내 페이지는 이용 요금을 '유료'로만 표시하고 시설이용료 납부는 각 관리기관 규정에 따른다고 적고 있습니다. 예약 화면만으로 금액을 알 수 없을 때는 관리기관 공지나 문의처에 확인하세요.",
  },
  {
    q: "우천 취소나 결석 보강은 어떻게 확인하나요?",
    a: "등록 전에 우천, 공휴일, 시설 공사, 개인 결석을 나눠서 보강 또는 환불이 어떻게 되는지 묻고, 가능하면 공지나 문자처럼 남는 형태로 받아 두세요.",
  },
];

export default function TennisLessonCostGuidePage() {
  return (
    <Article
      title="테니스 레슨 비용 확인법 | 개인·그룹·실내·실외 등록 전 질문표"
      excerpt="테니스 레슨비는 금액보다 비교 단위가 먼저입니다. 1회 실제 레슨 시간, 코트비 포함 여부, 보강·환불 조건을 같은 질문으로 비교하는 방법과 첫 달 예산 기록표를 정리했습니다."
      date="2026-06-02"
      slug="tennis-lesson-cost-guide"
      author="TennisFriends"
      image="/images/blog/tennis-racket-selection-guide.png"
    >
      <div className="mb-8 rounded-lg border border-blue-100 bg-blue-50 p-5 dark:border-blue-900/50 dark:bg-blue-950/30">
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            레슨비
          </Badge>
          <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
            코트비 포함 확인
          </Badge>
        </div>
        <p className="article-summary leading-8 text-slate-700 dark:text-slate-300">
          이 글은 테니스 레슨비가 얼마인지 숫자로 알려 주지 않습니다. 레슨비는
          지역, 시설, 시간대, 인원, 월 횟수에 따라 달라지고, 2026년 12월 기준
          편집부가 확인할 수 있는 공식 평균 통계를 찾지 못했기 때문입니다. 대신
          여러 레슨을 같은 단위로 비교하는 표, 상담 때 물을 질문, 첫 달 예산을
          적어 보는 기록표를 정리했습니다. 실제 금액과 환불 규정은 등록하려는
          시설의 최신 공지로 확인하세요.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="quick-answer" className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">먼저 알아 둘 세 가지</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 font-bold text-blue-700 dark:text-blue-300">
              금액보다 단위를 맞춥니다
            </h3>
            <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
              월 금액만 보면 1회 레슨 시간과 월 횟수가 다른 레슨을 공정하게
              비교할 수 없습니다. 한 달 실제 레슨 시간(분)을 함께 적으세요.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 font-bold text-emerald-700 dark:text-emerald-300">
              포함 항목을 적습니다
            </h3>
            <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
              코트·시설 이용료, 볼머신, 레슨 후 연습 시간, 라켓 대여가
              포함되는지에 따라 같은 금액의 의미가 달라집니다.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 font-bold text-purple-700 dark:text-purple-300">
              환불·보강 조건을 먼저 묻습니다
            </h3>
            <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
              우천, 공휴일, 시설 공사, 개인 결석 때 어떻게 처리되는지는
              시설마다 다릅니다. 결제 전에 남는 형태로 받아 두세요.
            </p>
          </div>
        </div>
      </section>

      <section id="compare-table" className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">
          레슨비를 같은 단위로 맞추는 표
        </h2>
        <p className="mb-4 leading-8 text-slate-700 dark:text-slate-300">
          아래 표는 편집부가 정리한 비교 항목입니다. 금액 칸이 없는 것은
          의도한 것입니다. 상담 때 오른쪽 열의 질문을 그대로 묻고 답을 적으면,
          서로 다른 레슨을 같은 기준으로 놓고 볼 수 있습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <caption className="mb-2 text-left text-sm text-slate-600 dark:text-slate-400">
              레슨비 비교 때 맞춰야 할 항목과 상담 질문 (편집부 정리, 금액 기준 아님)
            </caption>
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800">
                <th scope="col" className="border border-slate-200 p-3 dark:border-slate-700">
                  비교 항목
                </th>
                <th scope="col" className="border border-slate-200 p-3 dark:border-slate-700">
                  금액이 달라 보이는 이유
                </th>
                <th scope="col" className="border border-slate-200 p-3 dark:border-slate-700">
                  상담 때 물을 말
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="border border-slate-200 p-3 font-semibold dark:border-slate-700">
                  1회 실제 레슨 시간
                </th>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  표기된 시간에 준비·정리 시간이 들어가는지 시설마다 다름
                </td>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  “코치와 공을 치는 시간은 실제로 몇 분인가요?”
                </td>
              </tr>
              <tr>
                <th scope="row" className="border border-slate-200 p-3 font-semibold dark:border-slate-700">
                  월 횟수와 기간
                </th>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  주 1회·주 2회, 한 달·석 달 단위 등록에 따라 총액이 바뀜
                </td>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  “한 달에 몇 회이고, 남은 회차는 다음 달로 넘어가나요?”
                </td>
              </tr>
              <tr>
                <th scope="row" className="border border-slate-200 p-3 font-semibold dark:border-slate-700">
                  인원 구성
                </th>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  1:1, 2:1, 그룹은 한 사람이 받는 피드백 양이 다름
                </td>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  “그룹이면 최대 몇 명이고, 수준은 어떻게 나누나요?”
                </td>
              </tr>
              <tr>
                <th scope="row" className="border border-slate-200 p-3 font-semibold dark:border-slate-700">
                  코트·시설 이용료
                </th>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  레슨비와 별도로 대관료를 내는 방식이 있음
                </td>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  “코트비는 레슨비에 포함인가요, 따로 내나요?”
                </td>
              </tr>
              <tr>
                <th scope="row" className="border border-slate-200 p-3 font-semibold dark:border-slate-700">
                  연습 환경
                </th>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  볼머신, 레슨 후 자율 연습, 공 사용료 포함 여부
                </td>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  “레슨 외 시간에 연습할 수 있고, 추가 비용이 있나요?”
                </td>
              </tr>
              <tr>
                <th scope="row" className="border border-slate-200 p-3 font-semibold dark:border-slate-700">
                  결석·우천·공휴일
                </th>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  보강이 되는 경우와 안 되는 경우가 시설마다 다름
                </td>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  “비·공휴일·개인 결석 때 각각 보강이나 환불이 되나요?”
                </td>
              </tr>
              <tr>
                <th scope="row" className="border border-slate-200 p-3 font-semibold dark:border-slate-700">
                  장기 등록 조건
                </th>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  할인 대신 중도 해지 조건이 붙는 경우가 있음
                </td>
                <td className="border border-slate-200 p-3 dark:border-slate-700">
                  “중간에 그만두면 남은 금액은 어떻게 계산하나요?”
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="public-court" className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">
          공공 코트 요금은 어디서 확인하나
        </h2>
        <p className="mb-4 leading-8 text-slate-700 dark:text-slate-300">
          공공 테니스장은 지자체나 공공기관의 예약 사이트에서 이용 기간,
          예약 가능 시점, 관리기관 연락처를 확인할 수 있는 경우가 많습니다.
          다만 예약 화면만으로 금액과 환불 기준이 모두 나오지 않을 수 있습니다.
          예를 들어 2026년 12월 24일에 편집부가 연{" "}
          <a
            href="https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S251210151352980059"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline dark:text-blue-300"
          >
            서울시 공공서비스예약의 보라매테니스장 안내 페이지
          </a>
          는 이용 요금을 “유료”로만 표시하고, 시설이용료 납부는 각
          관리기관의 규정에 따른다고 적고 있습니다. 이 안내는 2026년 12월
          31일까지의 이용분으로 표시돼 있어, 이후 기준은 달라질 수 있습니다.
        </p>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/30">
          <h3 className="mb-2 font-bold text-amber-900 dark:text-amber-200">
            그래서 레슨비와 코트 이용 조건을 따로 적습니다
          </h3>
          <p className="leading-8 text-slate-700 dark:text-slate-300">
            공공 코트에서 진행되는 레슨이라면 코치에게 받는 레슨비와
            관리기관에 내는 코트 이용료가 나뉘는지, 예약은 누가 하는지,
            취소 기한은 언제인지를 각각 확인하세요. 개인 강습이 그 시설에서
            허용되는 방식인지도 관리기관 공지로 확인하는 편이 안전합니다.
          </p>
        </div>
      </section>

      <section id="budget-record" className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">첫 달 예산 기록표</h2>
        <p className="mb-4 leading-8 text-slate-700 dark:text-slate-300">
          아래는 빈칸으로 둔 편집부 예시 기록표입니다. 상담한 시설마다 한
          열씩 채우고, 마지막 줄에서 월 레슨비를 한 달 실제 레슨 시간(분)으로
          나눠 보면 1:1과 그룹, 실내와 실외를 같은 단위로 비교할 수 있습니다.
          계산 결과는 비교용일 뿐, 어느 쪽이 더 좋은 레슨인지를 말해 주지는
          않습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <caption className="mb-2 text-left text-sm text-slate-600 dark:text-slate-400">
              첫 달 예산 기록표 (편집부 예시, 빈칸에 직접 기입)
            </caption>
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800">
                <th scope="col" className="border border-slate-200 p-3 dark:border-slate-700">
                  항목
                </th>
                <th scope="col" className="border border-slate-200 p-3 dark:border-slate-700">
                  A 시설
                </th>
                <th scope="col" className="border border-slate-200 p-3 dark:border-slate-700">
                  B 시설
                </th>
                <th scope="col" className="border border-slate-200 p-3 dark:border-slate-700">
                  확인 방법
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["월 레슨비", "상담 또는 공지"],
                ["1회 실제 레슨 시간 × 월 횟수", "상담 때 질문"],
                ["코트·시설 이용료", "관리기관 공지, 예약 사이트"],
                ["라켓: 대여 / 빌림 / 구매", "레슨장에 대여 여부 질문"],
                ["신발·공·오버그립 같은 소모품", "필요한 것만 적기"],
                ["결석·우천 때 처리 방식", "환불·보강 규정"],
                ["월 레슨비 ÷ 한 달 실제 레슨 시간(분)", "직접 계산"],
              ].map(([label, how]) => (
                <tr key={label}>
                  <th scope="row" className="border border-slate-200 p-3 font-semibold dark:border-slate-700">
                    {label}
                  </th>
                  <td className="border border-slate-200 p-3 dark:border-slate-700">&nbsp;</td>
                  <td className="border border-slate-200 p-3 dark:border-slate-700">&nbsp;</td>
                  <td className="border border-slate-200 p-3 dark:border-slate-700">{how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-8 text-slate-700 dark:text-slate-300">
          장비는 처음부터 사지 않아도 되는 경우가 있습니다. 레슨장에 대여
          라켓이 있는지 먼저 묻고, 직접 살 때는{" "}
          <Link
            href="/blog/tennis-racket-selection-guide"
            className="text-blue-700 underline dark:text-blue-300"
          >
            라켓 고르는 기준
          </Link>
          을 참고해 사양부터 비교하세요.
        </p>
      </section>

      <section id="choose" className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">내 상황별 선택 기준</h2>
        <div className="space-y-4">
          <p className="leading-8 text-slate-700 dark:text-slate-300">
            아래는 편집부 의견입니다. 완전 입문자라면 가장 싼 레슨보다 첫
            달에 빠지지 않고 나갈 수 있는 레슨을 고르는 편이 낫습니다. 퇴근 후
            이동 거리가 길거나 우천 취소가 부담이라면 실내를, 주말 시간이
            넉넉하고 날씨 변수를 감수할 수 있다면 실외 코트 레슨을 상담해 볼
            수 있습니다.
          </p>
          <p className="leading-8 text-slate-700 dark:text-slate-300">
            이미 랠리가 되는 사람은 포핸드, 서브, 발 움직임처럼 고칠 것을 하나
            정해 코치에게 말하면 같은 레슨 시간에서 받는 피드백이 더
            구체적이 됩니다. 개인 레슨과 실제 게임 시간을 섞는 방식도 상담 때
            물어볼 수 있습니다.
          </p>
        </div>
      </section>

      <section id="checklist" className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">등록 전 확인 질문</h2>
        <ol className="list-decimal space-y-2 pl-5 leading-8 text-slate-700 dark:text-slate-300">
          <li>월 수업 횟수와 1회 실제 레슨 시간은 몇 분인가?</li>
          <li>코트비, 볼머신, 연습 시간, 공 사용료가 포함되어 있는가?</li>
          <li>우천·공휴일·시설 공사·개인 결석 때 보강 또는 환불 기준은 무엇인가?</li>
          <li>코치 변경, 반 변경, 장기 등록과 중도 해지 조건은 어떻게 되는가?</li>
          <li>공공 코트라면 그 시설에서 개인 강습이 허용되는 방식인가?</li>
          <li>위 답을 공지, 문자, 계약서처럼 나중에 다시 볼 수 있는 형태로 받았는가?</li>
        </ol>
      </section>

      <section className="mb-10 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-xl font-bold">참고한 자료</h2>
        <ul className="space-y-2 text-sm leading-7">
          <li>
            <a
              href="https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S251210151352980059"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline dark:text-blue-300"
            >
              서울시 공공서비스예약, 보라매테니스장 안내 페이지
            </a>
            : 이용 요금 “유료” 표시, 시설이용료 납부는 관리기관 규정에 따른다는
            안내. 2026년 12월 24일 확인. 금액과 환불 기준은 이 페이지에
            나오지 않습니다.
          </li>
        </ul>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
          표의 질문, 기록표, 선택 기준은 편집부가 정리한 예시이며 특정 시설의
          요금이나 운영 방식을 대신하지 않습니다.
        </p>
      </section>

      <section id="faq" className="mb-12">
        <FAQ items={faqs} />
      </section>
    </Article>
  );
}
