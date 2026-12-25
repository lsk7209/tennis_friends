import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 목표 연속 달성 가이드",
  description: "짧은 테니스 연습 목표를 주 단위로 정하고 연속 달성 주 수를 종이나 메모에 세는 방법을 정리한 가이드입니다. 기록 저장 기능은 없습니다.",
  path: "/utility/tennis-goal-streak-tracker",
  type: "website",
  tags: ["테니스 목표", "연습 습관", "연속 달성"],
});

const sections = [
  {
    id: "streak",
    heading: "연속 기록을 세는 이유",
    body: "큰 목표 하나보다 이번 주에 할 작은 행동을 정해 두면, 지켰는지 아닌지를 바로 확인할 수 있습니다. 연속으로 지킨 주 수를 세면 연습이 끊긴 시점도 눈에 잘 보입니다.",
  },
  {
    id: "goal-types",
    heading: "어떤 목표가 세기 쉬운가",
    body: "‘주 2회 서브 20개’, ‘경기 뒤 5분 복기’처럼 했는지 안 했는지 예·아니오로 답할 수 있는 목표가 세기 쉽습니다. ‘서브 좋아지기’처럼 판단이 필요한 목표는 숫자 기록에 맞지 않습니다.",
  },
  {
    id: "review",
    heading: "언제 돌아볼까",
    body: "주말에 한 번 이번 주에 지켰는지 표시하고, 연속 기록이 실제 경기에서 달라진 장면과 연결되는지 한 줄로 적어 보세요.",
  },
  {
    id: "next-step",
    heading: "기록이 끊겼을 때",
    body: "목표를 더 크게 잡기보다 더 작게 줄여서 다시 시작하세요. 예를 들어 주 2회가 어려웠다면 다음 주는 주 1회로 시작합니다.",
  },
];

const exampleRows = [
  { week: "1주 차", goal: "서브 20개 × 주 2회", done: "예", streak: "1주" },
  { week: "2주 차", goal: "서브 20개 × 주 2회", done: "예", streak: "2주" },
  { week: "3주 차", goal: "서브 20개 × 주 2회", done: "아니오", streak: "0주(다시 시작)" },
  { week: "4주 차", goal: "서브 20개 × 주 1회로 줄임", done: "예", streak: "1주" },
];

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12">
      <section className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-gray-900">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Habit</p>
        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">테니스 목표 연속 달성 가이드</h1>
        <p className="max-w-3xl text-base leading-7 text-gray-600 dark:text-gray-300">
          작은 연습 목표를 주 단위로 정하고, 몇 주 연속으로 지켰는지 세는 방법을 정리한 읽기용 페이지입니다.
          이 페이지에는 입력·저장 기능이 없으므로 아래 표 양식을 메모장이나 종이에 옮겨 직접 세어 주세요.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {sections.map((section) => (
            <article key={section.id} className="rounded-2xl border border-gray-200 p-5 dark:border-gray-700">
              <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">{section.heading}</h2>
              <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">{section.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 overflow-x-auto">
          <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">주간 연속 기록표 예시</h2>
          <p className="mb-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
            한 주라도 지키지 못하면 연속 기록을 0으로 되돌리고, 목표를 줄여 다시 셉니다. 표의 숫자는 이해를 돕기 위한 예시입니다.
          </p>
          <table className="w-full min-w-[520px] border-collapse text-left text-sm text-gray-700 dark:text-gray-300">
            <caption className="sr-only">주간 목표 연속 달성 기록표 예시</caption>
            <thead>
              <tr className="border-b border-gray-200 bg-emerald-50 dark:border-gray-700 dark:bg-gray-800">
                <th scope="col" className="px-3 py-2 font-semibold">주</th>
                <th scope="col" className="px-3 py-2 font-semibold">이번 주 목표</th>
                <th scope="col" className="px-3 py-2 font-semibold">지켰나요</th>
                <th scope="col" className="px-3 py-2 font-semibold">연속 기록</th>
              </tr>
            </thead>
            <tbody>
              {exampleRows.map((row) => (
                <tr key={row.week} className="border-b border-gray-100 dark:border-gray-800">
                  <th scope="row" className="px-3 py-2 font-medium">{row.week}</th>
                  <td className="px-3 py-2">{row.goal}</td>
                  <td className="px-3 py-2">{row.done}</td>
                  <td className="px-3 py-2">{row.streak}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 p-5 text-sm leading-6 text-gray-600 dark:border-gray-700 dark:text-gray-300">
          <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">체력 목표를 정할 때</h2>
          <p>
            영국 NHS는 성인(19~64세)에게 주당 중강도 활동 150분 이상(또는 고강도 75분 이상)과 주 2일 이상의 근력 운동을 권하고,
            활동을 4~5일 이상에 고르게 나누라고 안내합니다(
            <a href="https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline">NHS 성인 신체활동 지침</a>
            ). 연속 기록을 지키려고 통증을 참고 치지는 마세요. 아프거나 몸이 좋지 않은 날은 쉬는 것이 맞고, 통증이 계속되면 의료진과 상담하세요.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-gray-50 p-6 dark:bg-gray-800">
          <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">같이 쓰면 좋은 도구</h2>
          <p className="mb-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
            숫자로 진행률을 남기고 싶다면 목표 설정 도구를 쓰세요. 목표와 진행 값이 이 브라우저에 저장됩니다.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/utility/goal-setting" className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
              목표 설정 도구
            </Link>
            <Link href="/utility/training-planner" className="rounded-full border border-emerald-600 px-4 py-2 text-sm font-semibold text-emerald-700">
              훈련 플래너
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
