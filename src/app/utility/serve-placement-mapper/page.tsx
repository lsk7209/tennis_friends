import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "서브 코스 매핑 가이드",
  description:
    "듀스·애드 코트와 중요한 포인트에서 서브 코스를 어떻게 고를지 정리하고, 연습 때 코스별 성공을 적는 기록표를 함께 주는 읽기 자료입니다.",
  path: "/utility/serve-placement-mapper",
  type: "website",
  tags: ["서브 코스", "테니스 서브", "서브 전략", "서브 기록표"],
});

const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";

const servePatterns = [
  {
    title: "듀스 코트",
    detail:
      "오른손잡이 리시버라면 와이드는 포핸드, T는 백핸드 쪽입니다. 오른손 서버의 슬라이스는 와이드로 휘어 나가 각을 만들기 좋고, 바디 서브는 리턴 타이밍을 빼앗는 데 씁니다.",
  },
  {
    title: "애드 코트",
    detail:
      "오른손잡이 리시버라면 와이드가 백핸드 쪽입니다. 백핸드 쪽으로 높게 튀는 킥 서브로 밀어내거나, 리시버가 백핸드를 감싸려고 옮겨 서면 T로 빈 곳을 노려 봅니다.",
  },
  {
    title: "중요 포인트",
    detail:
      "브레이크 포인트나 타이브레이크처럼 중요한 포인트에서는 아래 기록표에서 성공이 가장 많았던 구질과 코스를 먼저 고릅니다. 새 코스는 연습에서 충분히 넣어 본 뒤에 씁니다.",
  },
] as const;

const tips = [
  "상대가 리턴 위치를 앞으로 당기면 바디나 킥으로 공의 높이와 거리를 바꿔 봅니다.",
  "첫 서브가 흔들리는 날은 욕심나는 코스보다 들어가는 코스를 먼저 쓰고, 다음 공 패턴을 이어 갑니다.",
  "복식에서는 서브 코스를 전위와 미리 맞춰야 전위가 어느 쪽으로 움직일지 정할 수 있습니다.",
] as const;

const ruleLines = [
  "서브할 때는 두 발을 베이스라인 뒤에 두고, 센터 마크와 사이드라인을 연장한 가상의 선 사이에 섭니다(규칙 16).",
  "서브는 네트를 넘어 대각선 맞은편 서비스 코트에 떨어져야 합니다(규칙 17).",
  "매 게임 오른쪽(듀스 코트)에서 시작해 포인트마다 왼쪽·오른쪽을 번갈아 서브합니다(규칙 17).",
] as const;

const recordRows = [
  { court: "듀스", course: "와이드" },
  { court: "듀스", course: "바디" },
  { court: "듀스", course: "T" },
  { court: "애드", course: "와이드" },
  { court: "애드", course: "바디" },
  { court: "애드", course: "T" },
] as const;

export default function ServePlacementMapperPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Serve Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">서브 코스 매핑 가이드</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          동호인 경기에서는 서브 속도보다 다음 공을 쉽게 만드는 코스 선택이 더 중요할 때가 많습니다. 이 페이지는 코트
          위치와 포인트 상황별로 고를 만한 코스를 정리한 읽기 자료이고, 아래 기록표로 내 서브를 직접 적어 보며 쓸
          코스를 정하도록 돕습니다. 입력이나 계산 기능은 없습니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/serve-velocity-calculator"
            className="rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            서브 속도 보기
          </Link>
          <Link
            href="/utility/shot-selection-trainer"
            className="rounded-full border border-sky-600 px-5 py-2.5 text-sm font-semibold text-sky-700"
          >
            다음 샷 선택 연결
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {servePatterns.map((pattern) => (
          <article key={pattern.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{pattern.title}</h2>
            <p className="mt-4 text-sm leading-6 text-gray-700">{pattern.detail}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">코스를 고르기 전에 알아 둘 규칙</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
          {ruleLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-5 text-gray-500">
          출처:{" "}
          <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-sky-700 underline underline-offset-2">
            ITF 2026 테니스 규칙(Rules of Tennis)
          </a>
          . 와이드·바디·T 같은 코스 이름은 규칙 용어가 아니라 코칭에서 흔히 쓰는 말입니다.
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">코스 설계 팁</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">서브 코스 기록표</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          연습이나 연습 경기에서 코스마다 10번쯤 넣어 보고 화면을 캡처하거나 종이에 옮겨 적으세요. 이 페이지는 아무것도
          저장하지 않습니다. 들어간 수가 가장 많은 코스를 중요 포인트의 기본 코스로 정하면 됩니다.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <caption className="sr-only">듀스·애드 코트별 서브 코스 시도와 성공 기록표</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-600">
                <th scope="col" className="p-2">코트</th>
                <th scope="col" className="p-2">코스</th>
                <th scope="col" className="p-2">시도</th>
                <th scope="col" className="p-2">들어감</th>
                <th scope="col" className="p-2">포인트 획득</th>
                <th scope="col" className="p-2">메모(구질·상대 리턴)</th>
              </tr>
            </thead>
            <tbody>
              {recordRows.map((row) => (
                <tr key={`${row.court}-${row.course}`} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row.court}</th>
                  <td className="p-2 text-gray-800">{row.course}</td>
                  <td className="p-2 text-gray-400">/ 10</td>
                  <td className="p-2" />
                  <td className="p-2" />
                  <td className="p-2" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
