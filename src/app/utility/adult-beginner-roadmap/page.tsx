import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "성인 입문자 로드맵",
  description:
    "영국·미국 테니스협회의 성인 입문 과정 구성을 참고해, 처음 배우는 성인이 익힐 순서와 단계별 점검표를 정리한 읽기 자료입니다. 기간이나 NTRP 상승을 약속하지 않습니다.",
  path: "/utility/adult-beginner-roadmap",
  type: "website",
  tags: ["테니스 입문", "성인 초보 테니스", "훈련 로드맵"],
});

const LTA_XPRESS_URL = "https://www.lta.org.uk/play/ways-to-play/tennis-xpress/";
const USTA_FLORIDA_URL = "https://www.usta.com/en/home/stay-current/florida/love-to--play-tennis--the-adult-beginner-programs-churning-out-n.html";
const NHS_ELBOW_URL = "https://www.nhs.uk/conditions/tennis-elbow/";

const programs = [
  {
    name: "영국테니스협회(LTA) Tennis Xpress",
    lines: [
      "테니스를 처음 치거나 오래 쉬었다가 다시 시작하는 성인을 위한 6주 입문 과정입니다.",
      "일주일에 한 번, LTA 공인 코치가 여러 입문자와 함께 단체로 가르칩니다.",
      "배우는 것: 포핸드·백핸드, 서브와 리턴, 랠리와 코트 위 움직임, 기초 점수 계산과 경기 진행.",
      "천천히 튀는 공처럼 입문자에 맞춘 장비를 씁니다.",
      "과정이 끝나면 친구들과 가볍게 세트를 치고 동네 코트를 예약해 칠 수 있게 하는 것을 목표로 합니다.",
    ],
    url: LTA_XPRESS_URL,
    label: "LTA Tennis Xpress 안내",
  },
  {
    name: "미국테니스협회(USTA) 플로리다 지부 성인 입문 프로그램(2021년 지역 사례)",
    lines: [
      "2021년 5월 USTA 플로리다 지부 기사에 소개된 6주짜리 짧은 프로그램입니다.",
      "기본기, 기초 점수 계산과 에티켓, 랠리 연습을 다루고 서브를 일찍 가르칩니다.",
      "기술을 가르칠 때 압력이 낮은(덜 튀는) 공을 씁니다.",
    ],
    url: USTA_FLORIDA_URL,
    label: "USTA 플로리다 성인 입문 프로그램 기사",
  },
] as const;

const stages = [
  {
    name: "1단계: 공과 친해지기",
    practice: "그립, 준비 자세, 서비스라인 안쪽의 짧은 랠리. 처음에는 천천히 튀는 공으로 시작해도 됩니다.",
    check: "짧은 랠리를 몇 번 이어 갔는지 날마다 같은 방식으로 셉니다.",
  },
  {
    name: "2단계: 이어서 치기",
    practice: "포핸드와 백핸드를 번갈아 치고, 서브를 넣고 리턴하는 흐름을 만듭니다.",
    check: "서브를 몇 개 중 몇 개 넣었는지, 랠리를 베이스라인에서도 이어 가는지 적습니다.",
  },
  {
    name: "3단계: 게임 해 보기",
    practice: "점수를 세며 게임을 해 보고, 코트 에티켓과 경기 진행을 익힙니다.",
    check: "점수를 스스로 부르며 친구와 가벼운 한 세트를 끝까지 쳐 봤는지, 코트를 직접 예약해 쳐 봤는지(LTA Tennis Xpress가 과정 끝 목표로 드는 두 가지), 어려웠던 장면이 무엇인지 적습니다.",
  },
] as const;

const rules = [
  "한 주에 고칠 과제는 하나만 정합니다. 여러 기술을 한꺼번에 바꾸면 무엇이 효과가 있었는지 알기 어렵습니다.",
  "레슨에서 배운 것은 랠리나 게임에서 써 봐야 실제로 남는지 알 수 있으니, 레슨과 치는 시간을 함께 계획합니다.",
  "다음 단계로 넘어가는 시기는 사람마다 다릅니다. 이 페이지는 몇 개월 안에 어느 단계, 어느 NTRP에 오른다고 약속하지 않습니다.",
] as const;

export default function AdultBeginnerRoadmapPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-lime-100 bg-gradient-to-br from-lime-50 via-white to-emerald-50 p-8 shadow-sm">
        <p className="text-sm font-semibold tracking-[0.18em] text-lime-800">입문 안내</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">성인 입문자 로드맵</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          성인 입문자는 속도보다 순서가 중요합니다. 이 페이지는 영국과 미국 테니스협회가 성인 입문 과정을 어떻게 짜는지
          살펴보고, 그 구성을 참고해 익힐 순서와 스스로 확인할 점을 정리한 읽기 자료입니다. 입력이나 계산 기능은 없습니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/ntrp-test"
            className="rounded-full bg-lime-800 px-5 py-2.5 text-sm font-semibold text-white"
          >
            현재 수준 점검
          </Link>
          <Link
            href="/utility/training-planner"
            className="rounded-full border border-lime-800 px-5 py-2.5 text-sm font-semibold text-lime-800"
          >
            훈련 계획 세우기
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-gray-900">협회 입문 과정은 이렇게 짜여 있습니다</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((program) => (
            <article key={program.name} className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-gray-900">{program.name}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
                {program.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-5 text-gray-600">
                출처:{" "}
                <a href={program.url} target="_blank" rel="noopener noreferrer" className="font-medium text-lime-800 underline underline-offset-2">
                  {program.label}
                </a>
              </p>
            </article>
          ))}
        </div>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          두 과정 모두 몇 주짜리 단체 과정으로 시작하고, 덜 튀는 공을 쓰며, 서브와 점수 계산까지 과정 안에서 함께 다룹니다.
          국내에서 레슨을 고를 때도 이 세 가지를 다루는지 물어보면 비교하기 쉽습니다.
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">익힐 순서와 단계별 점검표</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <caption className="sr-only">입문 단계별로 연습할 것과 스스로 확인할 것, 기록 칸</caption>
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-700">
                <th scope="col" className="p-2">단계</th>
                <th scope="col" className="p-2">연습할 것</th>
                <th scope="col" className="p-2">스스로 확인할 것</th>
                <th scope="col" className="p-2">내 기록</th>
              </tr>
            </thead>
            <tbody>
              {stages.map((stage) => (
                <tr key={stage.name} className="border-b border-gray-100 align-top">
                  <th scope="row" className="p-2 text-left font-medium text-gray-900">{stage.name}</th>
                  <td className="p-2 text-gray-800">{stage.practice}</td>
                  <td className="p-2 text-gray-800">{stage.check}</td>
                  <td className="p-2" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          세 단계 구분과 점검 항목은 위 협회 과정의 구성을 참고한 TennisFriends 편집 제안입니다. 이 페이지는 아무것도
          저장하지 않으니 종이에 옮겨 적거나 화면을 캡처하세요.
        </p>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">초반에 기억할 원칙</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-gray-700">
          {rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">아픈 곳이 생기면</h2>
        <p className="mt-3 text-sm leading-6 text-gray-800">
          팔꿈치 바깥쪽 통증(테니스 엘보)에 대해 영국 국민보건서비스(NHS)는 증상을 더 나쁘게 하는 활동을 피하거나 줄이고,
          팔꿈치를 쉬게 하고 스스로 관리했는데도 최소 2주가 지나도록 통증이 남아 있으면 진료를 받으라고 안내합니다. 다른 부위라도 통증이 계속되거나 심하면 의사나
          물리치료사와 상담하세요.
        </p>
        <p className="mt-3 text-xs leading-5 text-gray-700">
          출처:{" "}
          <a href={NHS_ELBOW_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-lime-900 underline underline-offset-2">
            NHS 테니스 엘보 안내
          </a>
          .
        </p>
      </section>
    </div>
  );
}
