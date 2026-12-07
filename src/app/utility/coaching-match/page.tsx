import Link from "next/link";

const comparisonGroups = [
  {
    title: "1. 수업 방식",
    questions: [
      "첫 두세 번의 레슨에서 어떤 동작을 연습하고, 전후 차이는 어떻게 확인하나요?",
      "그룹 수업이면 정원과 실제 타구 시간이 어느 정도인가요?",
      "목표에 맞춰 입문·랠리·복식·대회 준비 중 무엇부터 진행하나요?",
    ],
  },
  {
    title: "2. 비용과 일정",
    questions: [
      "수업료 외에 코트비, 대여료, 등록비까지 합한 첫 달 총비용은 얼마인가요?",
      "우천·코치 결석·개인 사정으로 빠진 경우 보강, 이월, 취소 기준은 무엇인가요?",
      "정해진 시간대에 꾸준히 참석할 수 있는지, 이동 시간을 포함해 확인했나요?",
    ],
  },
  {
    title: "3. 체험 수업 후",
    questions: [
      "받은 피드백으로 혼자서도 연습할 한 가지 행동을 설명할 수 있나요?",
      "수업에서 맞지 않았던 부분을 물었을 때 다음 레슨 계획을 설명해 주나요?",
      "등록 기간과 중도 취소 기준을 안내문이나 계약서에서 확인했나요?",
    ],
  },
];

export default function CoachingChecklistPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <header className="rounded-3xl bg-slate-900 p-8 text-white">
        <p className="text-sm font-semibold text-sky-200">레슨 등록 준비</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">테니스 레슨 선택 체크리스트</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-200">
          후보 두 곳에 아래 질문을 같은 순서로 물어보세요. 첫 달 총비용과 일정 변경 조건부터 비교하면 월 수업료만 보고 판단하는 일을 줄일 수 있습니다.
        </p>
        <p className="mt-4 text-sm text-sky-100">이 페이지는 비교용 안내입니다. 코치를 연결하거나 레슨 문의·예약을 받지 않습니다.</p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        {comparisonGroups.map((group) => (
          <section key={group.title} className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-900">
            <h2 className="text-xl font-bold">{group.title}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-700">
              {group.questions.map((question) => <li key={question}>{question}</li>)}
            </ul>
          </section>
        ))}
      </div>

      <Link href="/blog/tennis-coach-selection-guide" className="w-fit rounded-full bg-indigo-700 px-5 py-3 text-sm font-semibold text-white">
        레벨·목적별 코치 선택 가이드 보기
      </Link>
    </div>
  );
}
