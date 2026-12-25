import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "범실 분석 가이드",
  description:
    "경기 뒤 범실을 기술·선택·압박 세 유형으로 나눠 직접 세어 보는 기록표와 복기 질문 4개를 담은 읽기 자료입니다. 범실·위너 정의는 LTA 설명과 이 사이트의 작업 기준을 따릅니다.",
  path: "/utility/unforced-error-audit",
  type: "website",
  tags: ["범실 분석", "언포스드 에러", "테니스 복기", "범실 기록표"],
});

const LTA_STATS_URL = "https://www.lta.org.uk/fan-zone/tennis-stats-explained/";
const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";

const definitions = [
  {
    term: "범실(언포스드 에러)",
    detail: "상대의 압박 때문이 아니라 내 실수로 공을 네트에 걸거나 밖으로 보낸 경우입니다.",
  },
  {
    term: "강요된 실수(포스드 에러)",
    detail: "상대의 빠르거나 까다로운 공에 밀려 네트나 아웃이 된 경우입니다.",
  },
  {
    term: "위너",
    detail: "상대가 라켓을 대지 못해 바로 포인트가 끝난 내 샷입니다.",
  },
] as const;

const groups = [
  {
    title: "기술 범실",
    detail: "준비 시간이 충분했는데도 같은 샷에서 같은 실수가 반복된다면 그 샷의 기술 반복 연습이 먼저입니다.",
  },
  {
    title: "선택 범실",
    detail: "균형이 무너진 상태에서 무리하게 공격했는지, 성공했을 때 얻는 것보다 실수 위험이 컸는지 봅니다.",
  },
  {
    title: "압박 범실",
    detail: "브레이크 포인트나 타이브레이크처럼 중요한 점수에서만 실수가 늘어난다면 포인트 사이 루틴을 함께 점검합니다.",
  },
] as const;

const checklist = [
  "어떤 볼 높이에서 실수가 났는가",
  "포핸드와 백핸드 중 어디서 더 많이 나왔는가",
  "실수 전에 충분한 준비 시간이 있었는가",
  "실수 직전 점수 상황은 어땠는가",
] as const;

const shotColumns = ["포핸드", "백핸드", "발리·스매시", "리턴"] as const;

export default function UnforcedErrorAuditPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50 via-white to-yellow-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-800">Analysis Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">범실 분석 가이드</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          범실은 무조건 줄일 숫자가 아니라 원인별로 나눠 다룰 대상입니다. 기술 문제인지, 선택 문제인지, 압박 상황 문제인지
          구분하면 다음 연습이 구체적으로 바뀝니다. 이 페이지는 읽기 자료이고 입력·계산·저장 기능은 없습니다. 아래 기록표를
          캡처하거나 종이에 옮겨 직접 세어 보세요.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/shot-selection-trainer"
            className="rounded-full bg-amber-800 px-5 py-2.5 text-sm font-semibold text-white"
          >
            샷 선택 퀴즈 풀기
          </Link>
          <Link
            href="/utility/match-video-review-template"
            className="rounded-full border border-amber-800 px-5 py-2.5 text-sm font-semibold text-amber-900"
          >
            영상 복기 템플릿 보기
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-amber-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">먼저 정해 둘 정의</h2>
        <dl className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          {definitions.map((item) => (
            <div key={item.term}>
              <dt className="font-semibold text-gray-900">{item.term}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-6 text-gray-700">
          세 정의는 영국 테니스협회(LTA)의 통계 용어 설명을 우리말로 옮긴 것입니다. 테니스 규칙(ITF Rules of Tennis)은 포인트를
          언제 잃는지만 정할 뿐 범실이나 위너를 정의하지 않습니다. 그래서 어떤 실수가 범실인지 강요된 실수인지는 보는 사람의
          판단이 들어갑니다. 경기마다 같은 사람이 같은 기준으로 세야 숫자를 비교할 수 있습니다. 아래 기술·선택·압박 세 유형은
          범실을 다시 나눠 보려고 이 사이트가 만든 작업 기준입니다.
        </p>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          출처:{" "}
          <a href={LTA_STATS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-amber-900 underline underline-offset-2">
            LTA 테니스 통계 용어 설명(Tennis stats explained)
          </a>
          ,{" "}
          <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-amber-900 underline underline-offset-2">
            ITF 2026 테니스 규칙 규칙 24(포인트를 잃는 경우)
          </a>
          .
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {groups.map((group) => (
          <article key={group.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{group.title}</h2>
            <p className="mt-4 text-sm leading-6 text-gray-700">{group.detail}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">범실 기록표</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          경기나 영상을 보며 범실이 나올 때마다 해당 칸에 표시합니다. 강요된 실수는 이 표에 넣지 않습니다. 다 세었으면 숫자가
          가장 큰 칸 하나만 다음 연습 주제로 고르세요. 비율을 내고 싶다면 내가 센 숫자로만 계산합니다.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <caption className="sr-only">범실 유형과 샷 종류별 기록표</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">유형</th>
                {shotColumns.map((column) => (
                  <th key={column} scope="col" className="p-2">{column}</th>
                ))}
                <th scope="col" className="p-2">합계</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <tr key={group.title} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{group.title}</th>
                  {shotColumns.map((column) => (
                    <td key={column} className="p-2" />
                  ))}
                  <td className="p-2" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">복기 체크리스트</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          {checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
