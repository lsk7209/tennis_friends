import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";

const TITLE = "원정 대회 짐 싸기 체크리스트";
const DESCRIPTION =
  "다른 지역 테니스 대회에 갈 때 챙길 장비, 옷·신발, 경기 서류·결제, 회복·응급 용품과 출발 전 확인 사항을 한 장에 정리한 인쇄용 체크리스트입니다.";

export const metadata: Metadata = generatePageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/utility/travel-pack-planner",
  type: "website",
  tags: ["테니스 대회 준비물", "원정 대회", "짐 싸기 체크리스트"],
});

const CHECKED_AT = "2026-12-25";

type Item = { text: string; source?: string };
type Section = { id: string; heading: string; items: Item[]; note?: Item };

const sections: Section[] = [
  {
    id: "gear",
    heading: "장비",
    items: [
      { text: "주로 쓰는 라켓, 가능하면 여분 라켓 1자루" },
      { text: "교체용 오버그립 몇 개" },
      { text: "라켓 가방, 수건, 손목·헤어밴드" },
      {
        text: "공: 대회에서 공식구를 주는지, 개인이 가져가야 하는지 대회 요강이나 공지에서 먼저 확인",
      },
    ],
  },
  {
    id: "clothes",
    heading: "옷·신발",
    items: [
      { text: "경기복 여벌(경기 수에 맞춰), 양말 여벌" },
      {
        text: "KATO 대회규정 제13조는 선수가 깨끗하고 관습적으로 인정되는 테니스복과 용구를 쓰도록 하고, 위반하면 즉시 고치도록 정하고 있습니다. 다른 대회도 요강의 복장 규정을 확인하세요.",
        source: "KATO",
      },
      { text: "테니스화(대회 코트 표면을 요강에서 확인), 이동용 신발" },
      { text: "땀에 젖은 옷을 따로 담을 봉투, 겉옷·우비" },
      {
        text: "모자·선글라스: NHS는 얼굴·목·귀를 가리는 챙 넓은 모자, 감싸는 렌즈나 넓은 다리가 있는 선글라스를 예로 듭니다.",
        source: "NHS 자외선",
      },
    ],
  },
  {
    id: "documents",
    heading: "경기 서류·결제",
    items: [
      { text: "대회 요강·공지 (일정, 장소, 공식구, 복장, 우천 시 처리) 저장 또는 출력" },
      { text: "참가 신청 완료 내역과 참가비 납부 내역 (문자·메일 캡처)" },
      { text: "요강이 본인 확인을 요구하면 신분증" },
      { text: "교통·숙박 예약 내역, 결제 수단" },
      {
        text: "KATO는 홈페이지에서 대회안내, 대회일정, 참가신청, 본선대진표, 대회결과 등을 알리고, 대회규정을 따로 공개합니다. 대회마다 규정과 공지가 다를 수 있으니 출전하는 대회의 주최 측 공지를 기준으로 삼으세요.",
        source: "KATO",
      },
    ],
  },
  {
    id: "recovery",
    heading: "회복·응급",
    items: [
      {
        text: "물병: NHS는 하루 6~8잔(컵)의 수분을 기준으로 제시하고, 더운 환경에 있거나 오랫동안 신체 활동을 할 때는 더 마셔야 할 수 있으며, 신체 활동으로 땀을 흘렸다면 수분을 더 마시라고 안내합니다.",
        source: "NHS 수분",
      },
      {
        text: "자외선 차단제: NHS는 UVB 차단 지수 SPF 30 이상, UVA 차단 별 4개 이상 제품을 권하고, 2시간마다, 그리고 수건으로 닦은 뒤나 땀을 흘린 뒤에 다시 바르라고 안내합니다.",
        source: "NHS 자외선",
      },
      {
        text: "구급 용품: NHS Black Country ICB는 가정용 구급상자에 붕대, 반창고, 세안액, 체온계, 멸균 드레싱, 핀셋, 소독제를 담도록 안내하고, 약은 유통기한을 정기적으로 확인하라고 권합니다. 원정용으로는 이 중 필요한 것을 작게 나눠 담으세요.",
        source: "NHS Black Country ICB",
      },
      { text: "평소 복용하는 개인 약이 있다면 본인이 직접 챙기기" },
      { text: "경기 사이에 먹을 간식" },
    ],
  },
  {
    id: "before-departure",
    heading: "출발 전 확인",
    items: [
      { text: "대회 전날·당일 아침 주최 측 공지 재확인 (일정·대진 변경, 우천 공지)" },
      { text: "경기장 위치, 주차·대중교통, 이동 시간" },
      {
        text: "KATO 대회규정 제10조는 주최측의 출전 요청 후 5분 이내에 경기장에 들어가고, 10분 이내에 입장해 경기를 시작하지 않으면 실격 처리할 수 있다고 정하고 있습니다. 출전 요청에 늦지 않도록 여유 있게 도착하세요.",
        source: "KATO",
      },
      { text: "현지 날씨 예보" },
      { text: "라켓 스트링·그립 상태, 휴대폰 충전·보조배터리" },
    ],
  },
];

const sources = [
  {
    key: "kato",
    label: "KATO(사)한국테니스발전협의회",
    title: "KATO 홈페이지 (대회정보·대회공지사항)",
    url: "https://www.kato.kr",
  },
  {
    key: "kato-rules",
    label: "KATO(사)한국테니스발전협의회",
    title: "KATO 대회규정",
    url: "https://kato.kr/katoRules",
  },
  {
    key: "nhs-sun",
    label: "NHS",
    title: "Sunscreen and sun safety",
    url: "https://www.nhs.uk/live-well/seasonal-health/sunscreen-and-sun-safety/",
  },
  {
    key: "nhs-water",
    label: "NHS",
    title: "Water, drinks and hydration",
    url: "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/",
  },
  {
    key: "nhs-bc",
    label: "NHS Black Country ICB",
    title: "Keep a well stocked medicine cabinet at home",
    url: "https://blackcountry.icb.nhs.uk/your-health/find-right-service-you/self-care/keep-well-stocked-medicine-cabinet-home",
  },
] as const;

export default function TravelPackPlannerPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 via-white to-emerald-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-700">Tournament Checklist</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">{TITLE}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          다른 지역에서 열리는 대회에 갈 때 빠뜨리기 쉬운 것들을 다섯 묶음으로 정리했습니다. 인쇄하거나
          휴대폰 메모에 옮겨 적어 짐을 쌀 때 하나씩 확인하세요.
        </p>
        <p className="mt-3 max-w-3xl rounded-2xl bg-white/80 p-4 text-sm leading-6 text-gray-700">
          이 페이지는 체크 상태를 저장하지 않는 읽기용 목록입니다. 대회 요강·규정은 대회마다 다르므로
          출전하는 대회의 주최 측 공지를 가장 먼저 확인하세요.
        </p>
      </section>

      {sections.map((section, index) => (
        <section key={section.id} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            {index + 1}. {section.heading}
          </h2>
          <ul className="mt-4 space-y-3">
            {section.items.map((item) => (
              <li key={item.text} className="flex gap-3 text-sm leading-6 text-gray-700">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-block h-4 w-4 flex-none rounded border border-gray-400"
                />
                <span>
                  {item.text}
                  {item.source ? (
                    <span className="ml-1 whitespace-nowrap rounded bg-gray-100 px-1.5 py-0.5 text-xs font-medium text-gray-600">
                      출처: {item.source}
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-lg font-bold text-gray-900">참고한 자료</h2>
        <p className="mt-1 text-xs text-gray-500">
          출처 표시가 없는 항목은 TennisFriends 편집부가 정리한 일반적인 준비물입니다. 모든 자료는 {CHECKED_AT}에
          확인했습니다.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-gray-700">
          {sources.map((source) => (
            <li key={source.key}>
              {source.label} —{" "}
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-green-700 underline underline-offset-2"
              >
                {source.title}
              </a>{" "}
              (확인일 {CHECKED_AT})
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Link
            href="/utility"
            className="inline-block rounded-full border border-green-600 px-5 py-2.5 text-sm font-semibold text-green-700"
          >
            다른 테니스 도구 보기
          </Link>
        </div>
      </section>
    </div>
  );
}
