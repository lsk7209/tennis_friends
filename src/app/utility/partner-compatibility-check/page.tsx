import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "복식 파트너 점검 가이드",
  description:
    "복식 파트너와 템포·소통·전술 선호가 맞는지 경기 전에 이야기해 볼 기준과, ITF 규칙상 세트 시작 전에 정해야 하는 서브·리시브 순서를 정리했습니다.",
  path: "/utility/partner-compatibility-check",
  type: "website",
  tags: ["복식 파트너", "복식 파트너 점검", "복식 체크리스트", "복식 서브 순서"],
});

const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";

const categories = [
  {
    title: "플레이 템포",
    detail: "한 명은 빠르게 끝내고 싶고 다른 한 명은 길게 랠리하고 싶다면 공을 고르는 순간마다 엇갈리기 쉽습니다. 어느 쪽을 기본으로 할지 먼저 말해 두세요.",
  },
  {
    title: "커뮤니케이션 방식",
    detail: "포인트 사이에 말을 많이 하는 편인지, 짧은 신호만 원하는지, 실수 뒤 어떤 말이 편한지 서로 알아 두면 분위기를 관리하기 쉽습니다.",
  },
  {
    title: "전술 선호",
    detail: "포칭을 얼마나 자주 할지, 로브를 많이 쓸지, 서브를 어느 쪽으로 넣는 편인지 비슷한지 보세요. 다르다면 누구 방식을 기본으로 할지 정하면 됩니다.",
  },
] as const;

const checkpoints = [
  "서로 강점이 겹치는지, 보완되는지 확인한다.",
  "중요한 포인트에서 누가 결정하는 것이 편한지 미리 정한다.",
  "경기 전 기본 포메이션을 간단히 공유한다.",
] as const;

const ruleDecisions = [
  {
    decision: "우리 팀 첫 서브 게임에서 누가 먼저 서브할지",
    rule: "세트에서 각 팀이 처음 서브하는 게임에 그 팀이 서버를 정하고, 이후 그 팀의 서브 차례마다 두 사람이 번갈아 서브하며 이 순서가 세트 끝까지 이어집니다(규칙 14).",
    tip: "첫 서브가 더 안정적인 사람이 먼저 서브하게 하거나, 햇빛·바람 방향을 보고 정하는 것도 방법입니다.",
  },
  {
    decision: "누가 듀스 쪽, 누가 애드 쪽에서 받을지",
    rule: "리시브할 팀이 첫 포인트를 받을 사람을 정하고, 이후 번갈아 받는 순서가 그 게임과 세트 끝까지 이어집니다(규칙 15).",
    tip: "세트 중간에는 받는 쪽을 바꿀 수 없으니, 각자 편한 리턴 쪽을 경기 전에 이야기해 두세요.",
  },
  {
    decision: "타이브레이크에서 누가 서브할지",
    rule: "타이브레이크에서도 각 팀 안의 서브 순서는 그 세트에서 쓰던 순서 그대로 이어집니다(규칙 5(b)).",
    tip: "서브 차례를 헷갈리지 않도록 타이브레이크 시작 전에 둘이 한 번 확인하세요.",
  },
] as const;

const conversationRows = [
  { topic: "기본 템포", question: "길게 버틸까, 기회가 오면 빨리 끝낼까?" },
  { topic: "실수 뒤 말", question: "실수했을 때 어떤 한마디가 편한가?" },
  { topic: "포칭 신호", question: "전위가 움직일 때 신호를 줄까, 말로 할까?" },
  { topic: "로브 콜", question: "머리 위 공은 어떤 말로 누가 맡을지 정할까?" },
  { topic: "중요 포인트", question: "브레이크 포인트에서 서브·리턴 방향은 누가 정할까?" },
] as const;

export default function PartnerCompatibilityCheckPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50 via-white to-orange-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-700">Doubles Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">복식 파트너 점검 가이드</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          복식에서 손발이 맞는지는 친한 정도와 별개입니다. 경기 템포, 소통 방식, 전술 선호를 경기 전에 이야기해 두면
          코트에서 서로 다른 그림을 그리는 일을 줄일 수 있습니다. 이 페이지는 이야기할 기준을 정리한 읽기 자료이며,
          적합도를 점수나 퍼센트로 매기지 않습니다. 점수로 스스로 점검하고 싶다면 복식 케미 자가 점검을 써 보세요.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/doubles-chemistry-test"
            className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            복식 케미 자가 점검
          </Link>
          <Link
            href="/utility/goal-setting"
            className="rounded-full border border-rose-600 px-5 py-2.5 text-sm font-semibold text-rose-700"
          >
            팀 목표 정리하기
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {categories.map((category) => (
          <article key={category.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{category.title}</h2>
            <p className="mt-4 text-sm leading-6 text-gray-700">{category.detail}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">경기 전 체크포인트</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          {checkpoints.map((checkpoint) => (
            <li key={checkpoint}>{checkpoint}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">5분 대화 질문표</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          워밍업 전에 둘이 한 줄씩 답해 보세요. 답이 다르면 맞고 틀림이 아니라, 그날 어느 쪽을 기본으로 할지 정하면 됩니다.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <caption className="sr-only">복식 파트너와 경기 전에 나눌 질문과 두 사람의 답을 적는 표</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-600">
                <th scope="col" className="p-2">주제</th>
                <th scope="col" className="p-2">질문</th>
                <th scope="col" className="p-2">나</th>
                <th scope="col" className="p-2">파트너</th>
              </tr>
            </thead>
            <tbody>
              {conversationRows.map((row) => (
                <tr key={row.topic} className="border-b border-gray-100 align-top">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row.topic}</th>
                  <td className="p-2 text-gray-700">{row.question}</td>
                  <td className="p-2" />
                  <td className="p-2" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-rose-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">규칙상 세트 전에 정해야 하는 것</h2>
        <div className="mt-4 space-y-4">
          {ruleDecisions.map((item) => (
            <article key={item.decision} className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
              <h3 className="text-base font-semibold text-gray-900">{item.decision}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-700">{item.rule}</p>
              <p className="mt-1 text-sm leading-6 text-gray-600">{item.tip}</p>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-gray-500">
          출처:{" "}
          <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-rose-700 underline underline-offset-2">
            ITF 2026 테니스 규칙(Rules of Tennis) 규칙 5(b)·14·15
          </a>
          . 각 항목의 두 번째 줄은 규칙이 아니라 동호인 경기에서 쓰는 요령입니다.
        </p>
      </section>
    </div>
  );
}
