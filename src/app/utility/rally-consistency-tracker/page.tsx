import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "랠리 일관성 점검 가이드",
  description:
    "랠리가 몇 번째 공에서 끊기는지, 실수가 네트인지 아웃인지, 어떤 볼 높이에서 무너지는지 직접 적어 보는 기록표와 점검 기준을 정리한 읽기 자료입니다.",
  path: "/utility/rally-consistency-tracker",
  type: "website",
  tags: ["랠리 일관성", "테니스 랠리 기록", "랠리 기록표", "경기 복기"],
});

const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";

const points = [
  {
    title: "랠리 길이 기록",
    detail:
      "포인트마다 공이 네트를 몇 번 넘어갔는지 셉니다(서브 포함). 이 페이지는 1~4구, 5~8구, 9구 이상 세 구간으로 나눠 봅니다. 구간은 이 사이트가 정한 기준이라 내 경기에 맞게 바꿔도 됩니다.",
  },
  {
    title: "실수 위치 확인",
    detail:
      "끝난 공이 네트에 걸렸는지, 라인 밖으로 나갔는지, 포핸드·백핸드·발리 중 무엇이었는지 같이 적어야 원인이 보입니다.",
  },
  {
    title: "볼 높이 패턴",
    detail:
      "실수 직전 공이 무릎 아래로 낮았는지, 허리쯤이었는지, 어깨 위로 높았는지 적습니다. 낮은 공과 높은 공 중 어디서 무너지는지 보이면 연습 방향을 고르기 쉬워집니다.",
  },
] as const;

const ruleLines = [
  "공이 라인에 닿으면 그 라인이 둘러싼 코트 안에 떨어진 것으로 봅니다(규칙 12). 라인에 걸친 공은 ‘들어감’으로 적습니다.",
  "돌려보낸 공이 네트에 닿아도 넘어가서 맞는 코트에 떨어지면 좋은 공입니다(규칙 25(a)). 넘어가지 못한 공만 ‘네트’로 적습니다.",
  "공을 두 번 튀기 전에 넘기지 못하거나 코트 밖에 떨어뜨리면 그 포인트를 잃습니다(규칙 24).",
] as const;

const tips = [
  "한 세션에서 랠리 목표 개수(예: 크로스로 연속 6구)를 미리 정해 두면, 지난번 기록과 숫자로 비교하기 쉽습니다.",
  "실수로 끝난 랠리만이 아니라 잘 이어 간 랠리도 함께 적어야 무엇이 달랐는지 알 수 있습니다.",
  "오래 버틴 것만 보지 말고, 원하는 높이와 깊이를 유지했는지도 같이 표시합니다.",
] as const;

const recordRows = ["1~4구", "5~8구", "9구 이상"] as const;

export default function RallyConsistencyTrackerPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 via-white to-cyan-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-800">Analysis Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">랠리 일관성 점검 가이드</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          랠리 일관성은 오래 넘기는 능력만이 아니라 같은 높이와 깊이를 반복하는 능력입니다. 이 페이지는 연습이나 경기
          영상을 보며 랠리를 기록할 때 무엇을 적을지 정리한 읽기 자료입니다. 입력·계산·저장 기능은 없으니 아래 기록표를
          캡처하거나 종이에 옮겨 적어 쓰세요.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/unforced-error-audit"
            className="rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            범실 분석과 연결
          </Link>
          <Link
            href="/utility/match-recorder"
            className="rounded-full border border-teal-700 px-5 py-2.5 text-sm font-semibold text-teal-800"
          >
            경기 기록 보기
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {points.map((point) => (
          <article key={point.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{point.title}</h2>
            <p className="mt-4 text-sm leading-6 text-gray-700">{point.detail}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-teal-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">기록 전에 알아 둘 규칙</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
          {ruleLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          출처:{" "}
          <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-teal-800 underline underline-offset-2">
            ITF 2026 테니스 규칙(Rules of Tennis)
          </a>
          . ‘랠리 길이’와 구간 나누기는 규칙 용어가 아니라 이 사이트가 기록용으로 정한 기준입니다.
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">랠리 기록표</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          한 세트나 연습 30포인트쯤을 기준으로, 포인트가 끝날 때마다 해당 구간 칸에 바를 정(正) 자로 표시합니다. 실수 칸이
          가장 많이 찬 구간과 볼 높이 하나를 다음 연습 주제로 고르세요. 퍼센트를 내고 싶다면 내가 적은 숫자로만 계산합니다.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <caption className="sr-only">랠리 길이 구간별 실수 위치와 볼 높이 기록표</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">랠리 길이</th>
                <th scope="col" className="p-2">포인트 수</th>
                <th scope="col" className="p-2">내 실수: 네트</th>
                <th scope="col" className="p-2">내 실수: 아웃</th>
                <th scope="col" className="p-2">실수 직전 볼 높이</th>
                <th scope="col" className="p-2">메모</th>
              </tr>
            </thead>
            <tbody>
              {recordRows.map((row) => (
                <tr key={row} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row}</th>
                  <td className="p-2" />
                  <td className="p-2" />
                  <td className="p-2" />
                  <td className="p-2 text-gray-600">낮음 / 허리 / 높음</td>
                  <td className="p-2" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">추적 팁</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
