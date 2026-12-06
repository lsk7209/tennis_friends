import Link from "next/link";

const organizers = [
  {
    name: "KTA",
    href: "https://join.kortennis.or.kr/sportsForAll/sportsForAllRellyInfo.do?_code=10079",
    note: "생활체육 대회 일정과 부문별 참가 요강을 확인하세요.",
  },
  {
    name: "KATO",
    href: "https://kato.kr/openList",
    note: "대회 상세에서 부문별 접수 상태와 변경 공지를 확인하세요.",
  },
  {
    name: "KATA",
    href: "https://kata-tennis.com/tournaments",
    note: "공식 일정을 확인하고, 신청은 공식 운영 파트너인 베이스라인 앱에서 진행하세요.",
  },
] as const;

export default function TournamentOrganizerGuide() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-8 shadow-sm">
        <p className="text-sm font-semibold text-indigo-700">동호인 대회 안내</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">테니스 대회 공식 일정·참가 안내</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          대회 일정과 부문별 참가 자격은 주최 단체에서 확인하세요. 이 사이트에서는 참가 신청을 받지 않습니다.
        </p>
        <ul aria-label="주최 단체 공식 일정" className="mt-6 grid gap-4 md:grid-cols-3">
          {organizers.map((organizer) => (
            <li key={organizer.name} className="rounded-2xl border border-indigo-100 bg-white p-4">
              <a href={organizer.href} className="font-semibold text-indigo-700 underline underline-offset-4">
                {organizer.name} 공식 일정
              </a>
              <p className="mt-2 text-sm leading-6 text-gray-700">{organizer.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-6 text-gray-700">
          같은 대회라도 부문마다 장소·접수 마감이 다를 수 있습니다. 출발 전 변경 또는 취소 공지도 확인하세요.
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">대회 준비 도구</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/utility/training-planner" className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white">
            훈련 플래너 보기
          </Link>
          <Link href="/utility/tournament-budget-calculator" className="rounded-full border border-indigo-600 px-5 py-2.5 text-sm font-semibold text-indigo-700">
            대회 예산 계산기 보기
          </Link>
        </div>
      </section>
    </div>
  );
}
