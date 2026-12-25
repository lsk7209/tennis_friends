import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

export const metadata: Metadata = generatePageMetadata({
  title: "주니어 성장 로드맵: 훈련량·휴식·지도 환경 점검표",
  description:
    "주니어 테니스 선수의 훈련량, 휴식, 번아웃 신호, 지도 환경 안전을 미국소아과학회(AAP)와 USTA Safe Play 안내로 점검하는 부모·코치용 점검표입니다. 연령별 훈련 프로그램은 제시하지 않으며 기술 순서는 코치와 상의하도록 안내합니다.",
  path: "/utility/junior-development-roadmap",
  type: "website",
  tags: ["주니어 테니스", "성장 로드맵", "주니어 훈련량", "부모 체크리스트"],
});

const AAP_URL =
  "https://www.healthychildren.org/English/health-issues/injuries-emergencies/sports-injuries/pages/too-much-too-soon-overtraining.aspx";
const SAFE_PLAY_URL =
  "https://www.usta.com/en/home/safe-play/safe-play-policy-highlights-for-parents-and-players.html";
const EASYLAW_URL =
  "https://www.easylaw.go.kr/CSA/template/hwp/csm/1125/2-1-1-14/parsed/content.view.html";

const loadChecks = [
  {
    item: "주간 훈련 시간",
    rule: "일주일 훈련 시간이 아이 나이(숫자)보다 많지 않은지. AAP는 이것을 좋은 일반 원칙으로 제시합니다.",
    record: "레슨, 연습, 경기, 체력 운동을 모두 더한 주간 시간",
  },
  {
    item: "주간 휴식일",
    rule: "매주 1~2일은 쉬는 날로 계획되어 있는지.",
    record: "이번 주 완전히 쉰 날의 수",
  },
  {
    item: "연간 휴식기",
    rule: "1년에 적어도 2~3개월은 쉬는 기간이 있는지. AAP는 이를 1개월 단위로 나눠도 된다고 설명합니다.",
    record: "올해 쉰 달과 예정된 휴식 기간",
  },
  {
    item: "여러 종목 경험",
    rule: "테니스 한 종목만 1년 내내 하고 있지 않은지. AAP는 여러 종목을 해 보도록 권합니다.",
    record: "테니스 외에 하는 운동이나 놀이",
  },
] as const;

const burnoutSigns = [
  "연습하거나 경기할 때 더 이상 재미나 성취감을 느끼지 못한다고 말한다 (AAP가 설명하는 번아웃).",
  "몸이나 마음이 지쳐 보인다 (AAP는 과훈련과 번아웃이 이런 상태를 남길 수 있다고 설명).",
  "특정 체중이나 체형을 유지하라는 말을 자주 듣는다 (AAP는 많은 종목이 특정 체중·체형을 강조한다며, 부모가 섭식장애 가능성에 주의를 기울이라고 안내). 식사나 체중에 대한 걱정이 보이면 훈련 조정보다 의료진 상담이 먼저입니다.",
  "여자 선수의 경우 생리를 거르는 등의 변화가 있다 (AAP가 주의할 문제로 언급). 이 경우도 훈련 조정보다 의료진 상담이 먼저입니다.",
] as const;

const safePlayChecks = [
  "지도자와 아이의 1:1 시간은 다른 사람이 볼 수 있고 중간에 끼어들 수 있는 장소에서 이루어지는지.",
  "지도자가 아이와 주고받는 문자·메신저 같은 전자 연락에 부모나 법적 보호자, 다른 성인 가족, 또는 같은 프로그램·대회의 다른 성인 중 한 명이 함께 들어가 있는지. 연락 내용은 업무에 관한 것이어야 하고, 부모나 법적 보호자는 응급 상황이 아닌 연락을 그만해 달라고 요청할 수 있습니다.",
  "개인 레슨을 부모(보호자)가 지켜볼 수 있는지.",
  "가족이 아닌 성인이 아이와 단둘이 차를 타고 이동하는 일이 없는지 (USTA 정책은 응급 상황, 이동마다 미리 받은 부모의 서면 동의 등 예외를 둡니다).",
] as const;

export default function JuniorDevelopmentRoadmapPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-700">Training Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">주니어 성장 로드맵: 훈련량·휴식·지도 환경 점검표</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          이 페이지는 단계별 훈련 프로그램이 아니라, 부모와 코치가 함께 보는 점검표입니다. 기술을 배우는 순서와 연령별 훈련 내용은 아이를 직접 보는 코치와 상의하세요.
          아이가 테니스를 오래, 즐겁게 하려면 한 시즌 성적보다 훈련량·휴식·재미·안전한 지도 환경을 먼저 살펴야 합니다.
          계산 기능은 없으며, 미국소아과학회(AAP) 부모 안내와 미국테니스협회(USTA) Safe Play 정책에서 확인한 내용을 정리했습니다.
          연령별 세부 훈련 프로그램이나 대회 출전 횟수는 제시하지 않습니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/goal-setting"
            className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            목표 기록하기
          </Link>
          <Link
            href="/utility/focus-training"
            className="rounded-full border border-violet-600 px-5 py-2.5 text-sm font-semibold text-violet-700"
          >
            경기 중 집중 루틴 보기
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">1. 훈련량과 휴식 점검</h2>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          아래 기준은 AAP 스포츠의학·체력위원회(Council on Sports Medicine and Fitness) 이름으로 게시된{" "}
          <a href={AAP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-violet-700 underline">
            HealthyChildren.org 과훈련 안내(2024년 7월 26일 게시)
          </a>
          에 나온 내용입니다. 한 달에 한 번 기록 칸을 채워 보고, 기준을 넘는 항목이 있으면 코치와 일정을 다시 이야기해 보세요.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="mb-2 text-left text-sm text-gray-600">AAP 안내를 바탕으로 한 월간 훈련량 점검표</caption>
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th scope="col" className="p-3 font-semibold text-gray-900">점검 항목</th>
                <th scope="col" className="p-3 font-semibold text-gray-900">확인할 기준</th>
                <th scope="col" className="p-3 font-semibold text-gray-900">기록할 내용</th>
              </tr>
            </thead>
            <tbody>
              {loadChecks.map((check) => (
                <tr key={check.item} className="border-b border-gray-100 align-top">
                  <th scope="row" className="p-3 font-semibold text-gray-900">{check.item}</th>
                  <td className="p-3 leading-6 text-gray-700">{check.rule}</td>
                  <td className="p-3 leading-6 text-gray-700">{check.record}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          같은 안내는 자라는 선수에게 훈련 부담에서 회복하려면 충분한 수면과 좋은 영양이 필요하다고 설명합니다.
          학교 일정과 레슨이 겹쳐 잠이 줄고 있다면 훈련 시간을 먼저 조정하는 편이 안전합니다.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">2. 재미와 번아웃 신호</h2>
          <p className="mt-3 text-sm leading-6 text-gray-700">
            AAP 안내는 아이들이 운동하는 가장 큰 이유로 재미를 꼽는다며, 특히 어린 아이에게는 결과를 지나치게 강조하지 말라고 합니다.
            아래 신호가 보이면 훈련을 밀어붙이지 말고, 먼저 소아청소년과 등 의료진과 상의해 몸과 마음 상태를 확인한 뒤 훈련량을 줄이거나 쉬는 기간을 앞당기는 것을 코치와 이야기하세요.
            아래 &lsquo;몸이 걱정될 때&rsquo; 안내와 같은 순서입니다.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
            {burnoutSigns.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">3. 지도 환경 안전 점검</h2>
          <p className="mt-3 text-sm leading-6 text-gray-700">
            아래 항목은{" "}
            <a href={SAFE_PLAY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-violet-700 underline">
              USTA Safe Play 정책 요약(부모·선수용)
            </a>
            에 있는 미국 기준입니다. 국내 클럽이나 아카데미에 그대로 적용되는 규정은 아니지만, 부모가 지도 환경을 살펴볼 때 쓸 수 있는 질문입니다.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
            {safePlayChecks.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-gray-700">
            AAP 안내는 학대를 의심하게 하는 것을 보거나 듣거나, 아이가 부당한 대우를 받았다고 말하면 즉시 목소리를 내라고 합니다.
            USTA 정책도 아동 학대나 아동 성학대가 의심되면 즉시 지역 당국에 신고하도록 합니다. 국내에서는{" "}
            <a href={EASYLAW_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-violet-700 underline">
              찾기쉬운 생활법령정보
            </a>
            가 안내하듯 「아동학대범죄의 처벌 등에 관한 특례법」에 따라 시·도, 시·군·구 또는 수사기관에 신고할 수 있습니다.
            아이와 부모 사이의 연락을 막거나 부모가 훈련을 보지 못하게 하는 지도 방식은 위 기준과 맞지 않습니다.
          </p>
        </article>
      </section>

      <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">몸이 걱정될 때</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-800">
          <li>
            AAP 안내는 그 내용이 소아청소년과 의사의 진료와 조언을 대신하지 않는다고 밝힙니다. 이 점검표도 마찬가지로 진단 도구가 아닙니다.
          </li>
          <li>
            TennisFriends 편집 원칙: 아이가 운동 중 통증을 말하면 그날 운동은 멈추고 참고 계속하게 하지 않습니다.
            통증이 이어지거나 걱정되는 변화가 보이면 소아청소년과 등 의료진과 상의하세요.
          </li>
          <li>
            번아웃처럼 지친 상태가 이어지거나, 식사·체중에 대한 걱정이나 생리 변화가 보이면 훈련 계획을 바꾸기 전에 먼저 의료진과 상의하는 것을 권합니다.
          </li>
        </ul>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">출처와 한계</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
          <li>
            <a href={AAP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-violet-700 underline">
              American Academy of Pediatrics, HealthyChildren.org: Too Much, Too Soon? Overtraining (2024-07-26)
            </a>{" "}
            — 주간 훈련 시간, 휴식일, 연간 휴식기, 여러 종목, 번아웃·섭식장애·생리 변화 주의, 학대 의심 시 대응. 2026-12-25 확인.
          </li>
          <li>
            <a href={SAFE_PLAY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-violet-700 underline">
              USTA Safe Play Proactive Policy Highlights for Participants
            </a>{" "}
            — 1:1 상호작용, 전자 연락, 이동, 부모 참관, 학대 의심 시 지역 당국 신고. 미국 테니스협회 정책이며 국내 단체 규정이 아닙니다. 2026-12-25 확인.
          </li>
          <li>
            <a href={EASYLAW_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-violet-700 underline">
              찾기쉬운 생활법령정보: 아동학대 신고
            </a>{" "}
            — 「아동학대범죄의 처벌 등에 관한 특례법」 제10조에 따른 신고처(시·도, 시·군·구, 수사기관). 2026-12-25 확인.
          </li>
          <li>
            두 자료 모두 테니스 기술 순서나 연령별 대회 출전 횟수는 정하지 않습니다. 기술 지도 순서는 아이를 직접 보는 코치와 상의하세요.
          </li>
        </ul>
      </section>
    </div>
  );
}
