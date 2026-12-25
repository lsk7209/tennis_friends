import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "스트링 교체 시기 가이드",
  description:
    "HEAD·Wilson이 안내하는 스트링 교체 경험칙과 교체 신호, 내 교체 날짜를 적는 기록표를 정리한 읽기 자료입니다. 알림 기능은 없습니다.",
  path: "/utility/string-replacement-reminder",
  type: "website",
  tags: ["테니스 스트링", "스트링 교체 주기", "장비 관리"],
});

const HEAD_URL = "https://www.head.com/en/tennis/tennis-strings/tennis-racquet-stringing";
const WILSON_URL = "https://www.wilson.com/en-us/blog/tennis/how-tos/how-often-should-i-re-string-my-tennis-racket";
const NHS_ELBOW_URL = "https://www.nhs.uk/conditions/tennis-elbow/";

// HEAD rule of thumb: restrings per year = sessions per week, at least once a year.
const ruleRows = [
  { perWeek: "1회", perYear: "1회(HEAD가 말한 최소 기준)", gap: "약 12개월" },
  { perWeek: "2회", perYear: "2회", gap: "약 6개월" },
  { perWeek: "3회", perYear: "3회", gap: "약 4개월" },
  { perWeek: "4회", perYear: "4회", gap: "약 3개월" },
  { perWeek: "5회", perYear: "5회", gap: "약 2.4개월" },
] as const;

const warningSigns = [
  {
    title: "스트링이 파였다(노칭)",
    detail: "공을 칠 때 세로줄과 가로줄이 서로 비벼지면서 마찰로 홈이 생깁니다.",
    source: "Wilson",
  },
  {
    title: "보풀이 일어났다",
    detail: "천연 거트와 멀티필라멘트는 가는 섬유가 모여 있어 쓰다 보면 섬유가 끊어지며 일어납니다.",
    source: "Wilson",
  },
  {
    title: "끊어지지 않았는데 죽었다",
    detail: "일정 시간 친 스트링은 끊어지기 한참 전에 탄성을 잃어 제 성능을 내지 못합니다.",
    source: "HEAD",
  },
  {
    title: "컨트롤과 스핀이 줄었다",
    detail: "텐션이 떨어지면 컨트롤과 탑스핀이 줄어들고, 폴리에스터 스트링에서 특히 그렇습니다.",
    source: "Wilson",
  },
] as const;

const recordRows = ["1번째", "2번째", "3번째"] as const;

export default function StringReplacementReminderPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-blue-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-800">Equipment Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">스트링 교체 시기 가이드</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          스트링은 끊어질 때까지 쓰는 소모품이 아닙니다. 이 페이지는 라켓 제조사 HEAD와 Wilson이 공개한 교체 경험칙과
          교체 신호를 정리하고, 내 교체 날짜를 적는 기록표를 함께 줍니다. 날짜를 알려 주는 알림 기능은 없습니다.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/string-tension"
            className="rounded-full bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            스트링 텐션 가이드 보기
          </Link>
          <Link
            href="/utility/equipment-maintenance-scheduler"
            className="rounded-full border border-sky-700 px-5 py-2.5 text-sm font-semibold text-sky-800"
          >
            장비 관리 스케줄러 보기
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">제조사가 말하는 교체 경험칙</h2>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          HEAD는 &ldquo;일주일에 치는 횟수만큼 1년에 스트링을 바꾼다&rdquo;는 경험칙을 소개합니다. 일주일에 세 번 친다면 1년에
          세 번 바꾸는 식이고, 1년에 한 번은 반드시 바꿀 최소 기준이라고 덧붙입니다. Wilson도 같은 경험칙을 소개하지만,
          이 기준은 오래된 것이라 충분히 자주 바꾸는 편이 아니라고 봅니다.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <caption className="sr-only">HEAD 경험칙에 따른 주당 플레이 횟수별 연간 교체 횟수와 대략의 간격</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">일주일에 치는 횟수</th>
                <th scope="col" className="p-2">1년 교체 횟수(HEAD 경험칙)</th>
                <th scope="col" className="p-2">대략의 간격(12개월 나누기)</th>
              </tr>
            </thead>
            <tbody>
              {ruleRows.map((row) => (
                <tr key={row.perWeek} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row.perWeek}</th>
                  <td className="p-2 text-gray-800">{row.perYear}</td>
                  <td className="p-2 text-gray-800">{row.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
          <li>간격 열은 12개월을 교체 횟수로 나눈 단순 계산입니다. 제조사가 직접 제시한 개월 수가 아닙니다.</li>
          <li>Wilson은 폴리에스터 스트링이 멀티필라멘트보다 텐션이 빨리 떨어지는 편이라 더 자주 바꿔야 할 수 있다고 안내합니다.</li>
          <li>Wilson은 팔꿈치나 팔에 문제가 있는 사람이라면 오래된 스트링의 딱딱한 느낌이 팔에 부담이 될 수 있어 더 자주 바꾸라고 권합니다.</li>
        </ul>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          출처:{" "}
          <a href={HEAD_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-sky-800 underline underline-offset-2">
            HEAD 테니스 라켓 스트링 안내
          </a>
          ,{" "}
          <a href={WILSON_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-sky-800 underline underline-offset-2">
            Wilson 스트링 교체 주기 안내
          </a>
          .
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">교체 신호</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {warningSigns.map((sign) => (
            <article key={sign.title} className="rounded-2xl bg-white p-4">
              <h3 className="text-base font-semibold text-gray-900">{sign.title}</h3>
              <p className="mt-1 text-sm leading-6 text-gray-700">{sign.detail}</p>
              <p className="mt-1 text-xs text-gray-600">근거: {sign.source} 안내</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">팔꿈치가 아프다면</h2>
        <p className="mt-3 text-sm leading-6 text-gray-800">
          스트링을 바꾸는 것은 장비 관리일 뿐, 통증 치료가 아닙니다. 영국 국민보건서비스(NHS)는 팔꿈치를 쉬게 하고 스스로
          관리했는데도 최소 2주가 지나도록 팔꿈치 통증이 남아 있으면 진료를 받으라고 안내합니다. 통증이 있는 동안에는
          증상을 악화시키는 동작을 피하거나 줄이세요.
        </p>
        <p className="mt-3 text-xs leading-5 text-gray-700">
          출처:{" "}
          <a href={NHS_ELBOW_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-sky-900 underline underline-offset-2">
            NHS 테니스 엘보 안내
          </a>
          .
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">스트링 교체 기록표</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          교체할 때마다 한 줄씩 적어 두면, 다음에 언제쯤 점검할지와 어떤 스트링이 내게 오래 가는지를 비교할 수 있습니다.
          다음 점검일은 위 경험칙의 간격을 참고해 직접 정하세요. 이 페이지는 아무것도 저장하지 않으니 종이에 옮겨 적거나
          화면을 캡처하세요.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <caption className="sr-only">스트링 교체 날짜, 스트링과 텐션, 주당 횟수, 처음 느낀 변화, 다음 점검일을 적는 기록표</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">교체 순서</th>
                <th scope="col" className="p-2">교체 날짜</th>
                <th scope="col" className="p-2">스트링·텐션</th>
                <th scope="col" className="p-2">주당 횟수</th>
                <th scope="col" className="p-2">처음 느낀 변화</th>
                <th scope="col" className="p-2">다음 점검일</th>
              </tr>
            </thead>
            <tbody>
              {recordRows.map((row) => (
                <tr key={row} className="border-b border-gray-100">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{row}</th>
                  <td className="p-2" />
                  <td className="p-2" />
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
