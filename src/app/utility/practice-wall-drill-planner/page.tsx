import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "벽치기 25분 연습 루틴",
  description:
    "파트너 없이 벽치기할 때 쓰는 25분 고정 루틴입니다. 리듬·방향·발 움직임·마무리 4구간 순서, 네트 높이 표시선 만들기, 직접 적는 기록표를 담았습니다.",
  path: "/utility/practice-wall-drill-planner",
  type: "website",
  tags: ["벽치기", "혼자 테니스 연습", "벽치기 루틴", "벽치기 기록표"],
});

const ITF_RULES_URL = "https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf";

const wallPlan = [
  {
    title: "1구간 · 5분 리듬 만들기",
    detail: "짧은 스윙으로 같은 높이와 박자를 맞추며 공을 맞히는 감각을 깨웁니다. 세기는 절반 정도로 둡니다.",
    record: "끊기지 않고 이어 간 가장 긴 횟수",
  },
  {
    title: "2구간 · 10분 방향 훈련",
    detail: "포핸드와 백핸드를 번갈아 치며 표시선보다 위, 같은 높이를 노립니다. 5분씩 나눠 포핸드만, 백핸드만 쳐도 됩니다.",
    record: "표시선 아래로 떨어진 횟수",
  },
  {
    title: "3구간 · 5분 발 움직임",
    detail: "칠 때마다 한두 걸음 옆으로 이동했다가 가운데로 돌아오는 리커버리 스텝을 넣습니다. 공이 빨라지면 벽에서 한 걸음 물러납니다.",
    record: "발을 멈춘 채 친 공이 몇 번이었는지",
  },
  {
    title: "4구간 · 5분 마무리",
    detail: "세게 치기보다 실수 없이 이어 가는 데 집중합니다. 오늘 가장 잘 된 스윙 하나를 떠올리며 끝냅니다.",
    record: "마지막 5분 동안 끊긴 횟수",
  },
] as const;

const cautions = [
  "벽과 너무 가까우면 준비 시간이 없어 자세가 무너집니다. 랠리가 자꾸 끊기면 한 걸음씩 뒤로 물러나 거리를 정합니다.",
  "세게 치는 것보다 같은 높이와 간격을 반복하는 편이 이 루틴의 목적에 맞습니다.",
  "손목만 쓰는 습관이 생기지 않도록 몸통 회전과 발 위치를 같이 확인하고, 주변에 사람이 있으면 공이 튀는 방향을 먼저 살핍니다.",
] as const;

export default function PracticeWallDrillPlannerPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-stone-100 bg-gradient-to-br from-stone-50 via-white to-lime-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-700">Training Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">벽치기 25분 연습 루틴</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          파트너가 없는 날 벽치기를 목적 없이 오래 하기보다, 짧은 구간으로 나눠 하나씩 반복하도록 짠 고정 루틴입니다.
          5분·10분·5분·5분, 모두 25분입니다. 이 페이지는 읽기 자료이고 입력·계산·저장 기능은 없습니다. 아래 기록표를
          캡처하거나 종이에 옮겨 적어 쓰세요. 구간 길이는 이 사이트가 정한 예시이니 체력과 벽 사정에 맞게 줄여도 됩니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/practice-drill-generator"
            className="rounded-full bg-stone-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            드릴 구성 가이드 보기
          </Link>
          <Link
            href="/utility/focus-training"
            className="rounded-full border border-stone-700 px-5 py-2.5 text-sm font-semibold text-stone-700"
          >
            집중 훈련과 연결
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-lime-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">시작 전: 벽에 네트 높이 표시하기</h2>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          벽에 선이 없다면 바닥에서 약 91cm 높이에 마스킹 테이프를 붙여 두세요. ITF 규칙 1에서 정한 네트 높이는 중앙
          0.914m(3피트), 양쪽 기둥 1.07m입니다. 표시선보다 아래로 맞은 공은 실제 코트였다면 네트에 걸렸을 가능성이 큰
          공으로 보고 기록표에 적습니다. 벽 표면에 따라 튀는 속도가 코트와 다르니, 표시선은 높이를 가늠하는 기준으로만
          씁니다.
        </p>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          출처:{" "}
          <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-stone-700 underline underline-offset-2">
            ITF 2026 테니스 규칙(Rules of Tennis) 규칙 1
          </a>
          . 연습 구간과 시간은 규칙이 아니라 이 사이트의 편집 예시입니다.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {wallPlan.map((step) => (
          <article key={step.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{step.title}</h2>
            <p className="mt-4 text-sm leading-6 text-gray-700">{step.detail}</p>
            <p className="mt-3 text-sm leading-6 text-gray-800">
              <strong>적을 것:</strong> {step.record}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">벽치기 기록표</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          같은 벽, 같은 거리에서 잰 기록끼리만 비교하세요. 지난번보다 숫자가 나아진 구간은 유지하고, 나빠진 구간 하나만
          다음 연습에서 시간을 늘립니다.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <caption className="sr-only">벽치기 25분 루틴 구간별 기록표</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">구간</th>
                <th scope="col" className="p-2">적을 것</th>
                <th scope="col" className="p-2">지난번</th>
                <th scope="col" className="p-2">오늘</th>
                <th scope="col" className="p-2">메모</th>
              </tr>
            </thead>
            <tbody>
              {wallPlan.map((step) => (
                <tr key={step.title} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{step.title}</th>
                  <td className="p-2 text-gray-800">{step.record}</td>
                  <td className="p-2" />
                  <td className="p-2" />
                  <td className="p-2" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">주의할 점</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          {cautions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
