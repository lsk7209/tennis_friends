import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "복식 포지셔닝 가이드",
  description:
    "서브·리턴·로브 상황에서 복식 두 사람이 어디를 맡을지 정리한 읽기 자료입니다. 파트너 위치에 관한 ITF 규칙과 상황별 역할 표를 함께 담았습니다.",
  path: "/utility/doubles-positioning-simulator",
  type: "website",
  tags: ["복식 포지셔닝", "복식 전술", "테니스 복식", "복식 포메이션"],
});

const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";

const patterns = [
  {
    title: "서브 상황",
    detail:
      "서버와 전위가 서브 코스와 전위의 첫 움직임(가운데로 끊기·제자리)을 미리 맞춥니다. 서브 방향을 알아야 전위가 언제 움직일지 정할 수 있습니다.",
  },
  {
    title: "리턴 상황",
    detail:
      "리턴한 사람은 공을 친 뒤 바로 자기 쪽 가운데로 돌아오고, 리턴하는 사람의 파트너는 상대 전위의 움직임을 보며 앞으로 나갈지 버틸지 정합니다.",
  },
  {
    title: "로브 대응",
    detail:
      "머리 위로 로브가 넘어가면 누가 쫓아가고 누가 옆으로 자리를 바꿀지 한마디로 정해 둬야 빈 곳이 생기지 않습니다.",
  },
] as const;

const rules = [
  "두 사람 사이가 너무 벌어지지 않도록 가운데를 먼저 지킵니다.",
  "전위가 움직이면 다른 한 사람은 그쪽이 비운 공간을 메웁니다.",
  "포인트 전에 신호 하나만 맞춰도 둘이 같은 공을 쫓거나 둘 다 놓치는 일을 줄이는 데 도움이 됩니다.",
] as const;

const ruleLines = [
  "서버의 파트너와 리시버의 파트너는 자기 쪽 코트 안이나 밖 어디에 서도 됩니다(규칙 26, 사례 5). 그래서 전위가 가운데에 웅크리는 I 포메이션이나 서버와 같은 쪽에 서는 포메이션도 규칙 안에서 쓸 수 있습니다.",
  "리시버도 자기 쪽 코트 안팎 어디에 서도 됩니다(규칙 8, 사례 1).",
  "서브 순서는 세트 첫 게임에 팀이 정하고 세트 끝까지 같은 순서로 돌며(규칙 14), 리시브 순서도 게임 첫 포인트에 정한 뒤 게임과 세트가 끝날 때까지 번갈아 이어집니다(규칙 15).",
] as const;

const roleRows = [
  {
    situation: "내 팀 서브",
    first: "서버: 베이스라인 뒤, 센터 마크와 사이드라인 사이",
    second: "전위: 서버 반대쪽 서비스 박스 안, 네트 가까이",
    talk: "서브 코스, 전위가 움직일지 여부",
  },
  {
    situation: "상대 서브(내가 리턴)",
    first: "리시버: 상대 서브에 맞춰 베이스라인 근처",
    second: "파트너: 서비스 라인 근처에서 시작하거나 둘 다 뒤에서 시작",
    talk: "리턴 방향(크로스 기본), 파트너 시작 위치",
  },
  {
    situation: "내 머리 위 로브",
    first: "로브를 맞은 사람: 공을 쫓거나 '바꿔'라고 콜",
    second: "파트너: 콜에 따라 대각선으로 이동해 빈 쪽을 메움",
    talk: "'내 거/바꿔' 같은 짧은 콜",
  },
] as const;

export default function DoublesPositioningSimulatorPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-700">Doubles Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">복식 포지셔닝 가이드</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          복식에서는 샷 하나보다 두 사람이 어디를 지키고 있는지가 더 중요할 때가 많습니다. 이 페이지는 서브, 리턴,
          로브 상황에서 동호인 복식에 흔히 쓰는 위치 원칙을 정리한 읽기 자료입니다. 움직이는 시뮬레이션이나 계산 기능은
          없고, 아래 표를 파트너와 함께 보며 경기 전 약속을 정하는 용도입니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/doubles-chemistry-test"
            className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            복식 케미 자가 점검
          </Link>
          <Link
            href="/utility/partner-compatibility-check"
            className="rounded-full border border-indigo-600 px-5 py-2.5 text-sm font-semibold text-indigo-700"
          >
            파트너 점검 가이드
          </Link>
          <Link
            href="/utility/doubles-rotation-generator"
            className="rounded-full border border-indigo-600 px-5 py-2.5 text-sm font-semibold text-indigo-700"
          >
            모임 대진표 만들기
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {patterns.map((pattern) => (
          <article key={pattern.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{pattern.title}</h2>
            <p className="mt-4 text-sm leading-6 text-gray-700">{pattern.detail}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">상황별 시작 위치와 맞출 약속</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          가장 흔한 &apos;한 명 앞, 한 명 뒤&apos; 배치를 기준으로 한 출발점입니다. 상대와 내 팀 실력에 따라 얼마든지 바꿀 수 있습니다.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <caption className="sr-only">복식 상황별 두 사람의 시작 위치와 경기 전에 맞출 약속</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-600">
                <th scope="col" className="p-2">상황</th>
                <th scope="col" className="p-2">한 사람</th>
                <th scope="col" className="p-2">다른 사람</th>
                <th scope="col" className="p-2">미리 맞출 것</th>
              </tr>
            </thead>
            <tbody>
              {roleRows.map((row) => (
                <tr key={row.situation} className="border-b border-gray-100 align-top">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row.situation}</th>
                  <td className="p-2 text-gray-700">{row.first}</td>
                  <td className="p-2 text-gray-700">{row.second}</td>
                  <td className="p-2 text-gray-700">{row.talk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">포지셔닝 원칙</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          {rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">위치에 관한 규칙</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
          {ruleLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-5 text-gray-500">
          출처:{" "}
          <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-700 underline underline-offset-2">
            ITF 2026 테니스 규칙(Rules of Tennis)
          </a>
          . 포메이션 이름과 위의 시작 위치는 규칙이 아니라 코칭에서 쓰는 관례입니다.
        </p>
      </section>
    </div>
  );
}
