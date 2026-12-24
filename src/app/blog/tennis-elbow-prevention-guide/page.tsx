import Article from "@/components/blog/Article";
import TOC from "@/components/blog/TOC";
import { FAQ } from "@/components/blog/FAQ";

export const metadata = {
  title: "테니스 엘보 관리 가이드 — 팔꿈치 바깥쪽 통증, 쉬는 기준과 진료 시점",
  description:
    "NHS와 미국정형외과학회(AAOS) 자료로 정리한 테니스 엘보 기본 정보입니다. 증상, 테니스에서 의심해 볼 요인, 집에서 할 수 있는 관리, 진료를 받아야 할 때를 차례로 봅니다.",
  keywords: [
    "테니스 엘보",
    "테니스 엘보 증상",
    "팔꿈치 바깥쪽 통증",
    "테니스 엘보 보호대",
    "테니스 팔꿈치 통증",
  ],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/tennis-elbow-prevention-guide`,
  },
  openGraph: {
    title: "테니스 엘보 관리 가이드 — 쉬는 기준과 진료 시점",
    description: "증상, 의심 요인, 집에서 하는 관리, 진료 시점을 공식 건강 자료로 정리했습니다.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://tennisfrens.com"}/blog/tennis-elbow-prevention-guide`,
    siteName: "TennisFriends",
    locale: "ko_KR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "테니스 엘보 관리 가이드 — 쉬는 기준과 진료 시점",
    description: "증상, 의심 요인, 집에서 하는 관리, 진료 시점을 공식 건강 자료로 정리했습니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "what-is-tennis-elbow", text: "1. 테니스 엘보는 어떤 상태인가", depth: 2 },
  { id: "tennis-factors", text: "2. 테니스에서 먼저 점검할 것", depth: 2 },
  { id: "self-care", text: "3. 집에서 할 수 있는 관리", depth: 2 },
  { id: "weekly-log", text: "4. 2주 통증 기록표", depth: 2 },
  { id: "see-a-doctor", text: "5. 이럴 땐 운동을 멈추고 진료를 받으세요", depth: 2 },
  { id: "references", text: "참고한 자료", depth: 2 },
];

const faqs = [
  {
    q: "팔꿈치 바깥쪽이 아픈데 계속 쳐도 되나요?",
    a: "NHS는 증상을 악화시키는 활동을 피하거나 줄이라고 안내합니다. 칠 때 아프다면 그날 연습을 줄이거나 멈추고, 자가 관리를 2주 이상 해도 통증이 남으면 진료를 받으세요.",
  },
  {
    q: "엘보 보호대(밴드)를 차면 낫나요?",
    a: "NHS는 약국에서 파는 팔뚝 스트랩이나 손목·팔꿈치 보호대를 시도해 볼 수 있는 방법으로 소개하고, AAOS는 팔뚝 뒤쪽 중앙에 대는 보호대가 증상 완화에 도움이 될 수 있다고 설명합니다. 보호대는 증상을 덜어 주는 보조 수단일 뿐 치료를 약속하지 않습니다.",
  },
  {
    q: "스트링이나 라켓을 바꾸면 도움이 되나요?",
    a: "AAOS는 라켓 스포츠에서 잘못된 스트로크 기술과 맞지 않는 장비를 위험 요인으로 보고, 의사가 장비가 몸에 맞는지 점검받으라고 권할 수 있다고 설명합니다. 구체적인 스트링 종류나 텐션 수치는 이 자료에 없으므로, 장비 전문점이나 코치와 상의하세요.",
  },
  {
    q: "얼마나 쉬면 다시 칠 수 있나요?",
    a: "NHS에 따르면 테니스 엘보는 보통 몇 주 쉬면 나아지지만 1년 넘게 갈 때도 있습니다. 복귀 시점은 사람마다 다르므로 통증이 계속되면 의사나 물리치료사와 정하세요.",
  },
];

export default function TennisElbowPreventionGuidePage() {
  const title = "테니스 엘보 관리 가이드 — 팔꿈치 바깥쪽 통증, 쉬는 기준과 진료 시점";
  const excerpt =
    "팔꿈치 바깥쪽이 아플 때 무엇을 점검하고, 집에서 무엇을 해 볼 수 있고, 언제 진료를 받아야 하는지 NHS와 AAOS 자료로 정리했습니다.";

  return (
    <Article
      title={title}
      excerpt={excerpt}
      date="2026-01-28"
      slug="tennis-elbow-prevention-guide"
      author="TennisFriends"
      ymylTopic="medical"
    >
      <div className="article-summary">
        <p>
          <strong>핵심 요약</strong>
        </p>
        <ul>
          <li>테니스 엘보는 팔꿈치 바깥쪽 통증이 주된 증상인 과사용 상태입니다.</li>
          <li>테니스에서는 스트로크 기술과 장비가 위험 요인으로 꼽히므로 둘 다 점검합니다.</li>
          <li>아프게 만드는 동작을 줄이고, 자가 관리를 2주 이상 해도 아프면 진료를 받습니다.</li>
        </ul>
        <p>
          이 글은 일반 건강 정보이며 진단이나 치료를 대신하지 않습니다. 아래 방법이 엘보를 막거나 낫게 한다고 약속하지
          않습니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="what-is-tennis-elbow" className="mt-12">
        <h2>1. 테니스 엘보는 어떤 상태인가</h2>
        <p>
          영국 국민보건서비스(NHS)는 테니스 엘보를 팔꿈치 바깥쪽 주변에 통증이 생기는 상태로 설명하고, 팔꿈치 힘줄에
          염증이 생긴 것이라고 안내합니다. 반복해서 쥐거나 손목·팔뚝을 비트는 동작과 관련이 있으며 타자, 바느질, 테니스가
          예로 나옵니다. 35~54세에게 더 흔하다고 합니다(
          <a href="https://www.nhs.uk/conditions/tennis-elbow/" target="_blank" rel="noopener noreferrer">
            NHS, 2024년 5월 31일 검토
          </a>
          ).
        </p>
        <p>NHS가 적은 증상은 다음과 같습니다.</p>
        <ul>
          <li>팔꿈치 바깥쪽 통증(주된 증상)</li>
          <li>팔을 들거나 굽힐 때, 물건을 쥘 때, 손목을 움직일 때 더 심해지는 통증</li>
          <li>팔꿈치의 압통이나 붓기, 팔뚝 통증, 팔을 끝까지 펴기 어려움</li>
        </ul>
        <p>
          미국정형외과학회(AAOS)의 환자용 자료도 테니스 엘보(외측상과염)를 과사용으로 생기는 팔꿈치 통증으로 설명하고,
          증상이 서서히 나타난다고 합니다(
          <a
            href="https://www.orthoinfo.org/en/diseases--conditions/tennis-elbow-lateral-epicondylitis/"
            target="_blank"
            rel="noopener noreferrer"
          >
            AAOS OrthoInfo
          </a>
          ). 다만 팔꿈치 통증의 원인은 여러 가지일 수 있어, 스스로 테니스 엘보라고 단정하지 않는 것이 좋습니다.
        </p>
      </section>

      <section id="tennis-factors" className="mt-12">
        <h2>2. 테니스에서 먼저 점검할 것</h2>
        <p>
          AAOS는 라켓 스포츠에서 잘못된 스트로크 기술과 맞지 않는 장비가 위험 요인일 수 있다고 설명하고, 라켓 스포츠를
          한다면 의사가 장비가 몸에 맞는지 점검받으라고 권할 수 있다고 합니다. 호주 스포츠의학회(Sports Medicine
          Australia)는 팔꿈치·어깨·손목 부상이 빠르고 반복적인 팔 동작 때문에 생기는 경우가 많다고 보고, 다음을
          권합니다(
          <a href="https://sma.org.au/resources-advice/tennis" target="_blank" rel="noopener noreferrer">
            Sports Medicine Australia
          </a>
          ).
        </p>
        <ul>
          <li>자기 경기 스타일과 신체 능력에 맞는 라켓을 쓰고, 라켓과 스트링 텐션을 고를 때 전문가 조언을 받기</li>
          <li>공인 코치에게 배워 올바른 기술 익히기</li>
          <li>한 가지 샷만 지나치게 반복하지 않기</li>
          <li>젖거나 바람 빠진 공 쓰지 않기</li>
        </ul>
        <p>
          이 자료들은 특정 스트링 종류, 텐션 수치, 그립 사이즈를 정해 주지 않습니다. 그래서 이 글도 숫자를 제시하지
          않습니다. 장비를 바꿀 때는 한 번에 하나만 바꾸고 아래 기록표에 남겨 두면, 무엇이 달라졌는지 코치나 의료진과
          이야기하기 쉽습니다.
        </p>
      </section>

      <section id="self-care" className="mt-12">
        <h2>3. 집에서 할 수 있는 관리</h2>
        <p>NHS가 테니스 엘보에 대해 스스로 해 볼 수 있다고 안내하는 것은 다음과 같습니다.</p>
        <ul>
          <li>증상을 악화시키는 활동을 피하거나 줄이기</li>
          <li>수건으로 감싼 온찜질 팩이나 냉찜질 팩을 2~3시간마다 최대 20분 대기</li>
          <li>팔을 굽혔다 펴는 것 같은 간단한 운동 해 보기</li>
          <li>약국에서 파는 팔뚝 스트랩이나 손목·팔꿈치 보호대 써 보기</li>
        </ul>
        <p>
          NHS는 진통제나 소염 젤도 언급하지만, 약은 이 글에서 권하지 않습니다. 약을 쓰려면 약사나 의사와 먼저
          상의하세요. NHS는 이부프로펜 젤을 쓰는 동안에는 불이 붙을 수 있으니 담배를 피우거나 불꽃 가까이 가지 말라고
          경고합니다.
        </p>
        <p>
          AAOS는 회복의 첫 단계로 팔을 제대로 쉬게 하라고 하고, 팔뚝 근육을 강화하는 특정 운동과 팔뚝 뒤쪽 중앙에 대는
          보호대가 도움이 될 수 있다고 설명합니다. 강화 운동의 종류와 양은 사람마다 다르므로 물리치료사에게 배우는 것이
          안전합니다.
        </p>
      </section>

      <section id="weekly-log" className="mt-12">
        <h2>4. 2주 통증 기록표</h2>
        <p>
          NHS는 쉬고 자가 관리를 최소 2주 해도 팔꿈치 통증이 남으면 GP(일반의)를 보라고 합니다. 그 2주를 막연히 보내지
          않도록 아래처럼 적어 두면, 진료 때 언제 어떤 동작에서 아픈지 설명하기 쉽습니다. 칸은 예시이며 점수나 판정 기준이
          아닙니다.
        </p>
        <table>
          <caption>테니스 엘보 의심 시 2주 기록 예시</caption>
          <thead>
            <tr>
              <th scope="col">날짜</th>
              <th scope="col">아픈 동작(쥐기, 들기, 손목 돌리기, 백핸드 등)</th>
              <th scope="col">그날 한 관리(휴식, 찜질, 보호대)</th>
              <th scope="col">테니스 여부와 시간</th>
              <th scope="col">바꾼 장비</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1일차</td>
              <td>예: 컵 들 때, 백핸드 임팩트</td>
              <td>예: 연습 쉼, 냉찜질 20분</td>
              <td>예: 안 침</td>
              <td>없음</td>
            </tr>
            <tr>
              <td>7일차</td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td>14일차</td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="see-a-doctor" className="mt-12">
        <h2>5. 이럴 땐 운동을 멈추고 진료를 받으세요</h2>
        <ul>
          <li>
            쉬고 자가 관리를 최소 2주 해도 팔꿈치 통증이 남아 있다면 진료를 받으세요(NHS). 국내에서는 정형외과나 재활의학과
            외래가 해당합니다.
          </li>
          <li>
            다음 중 하나라도 있으면 2주를 기다리지 말고 진료를 받으세요: 심한 통증이나 붓기나 멍이 있을 때, 며칠이 지나도
            통증과 붓기가 가라앉지 않을 때, 아픈 부위에 어떤 무게도 견디지 못할 때, 눈에 띄는 변형이 있을 때. 미국 국립관절염·근골격계·피부질환연구소(NIAMS)가 심각한 부상의 증상으로 드는 항목입니다(
            <a
              href="https://www.niams.nih.gov/health-topics/sports-injuries/diagnosis-treatment-and-steps-to-take"
              target="_blank"
              rel="noopener noreferrer"
            >
              NIAMS
            </a>
            ).
          </li>
          <li>NIAMS는 급성 부상이든 과사용 부상이든 통증을 참고 계속하지 말라고 합니다. 칠 때 아프면 그 자리에서 멈추세요.</li>
        </ul>
        <p>
          NHS에 따르면 GP는 소염제를 처방할 수 있고, 집에서 6주 관리해도 나아지지 않으면 물리치료(마사지, 스트레칭·강화
          운동 등)가 도움이 될 수 있으며, 6~12개월이 지나도 증상이 계속되면 수술이 선택지가 될 수 있습니다. AAOS는
          환자의 약 80~95%가 수술 없이 치료에 성공한다고 적고 있습니다. 어떤 치료가 맞는지는 진찰한 의료진이 정합니다.
        </p>
      </section>

      <section id="references" className="mt-12">
        <h2>참고한 자료</h2>
        <ul>
          <li>
            <a href="https://www.nhs.uk/conditions/tennis-elbow/" target="_blank" rel="noopener noreferrer">
              NHS, Tennis elbow
            </a>{" "}
            — 2024년 5월 31일 검토, 다음 검토 2027년 5월 31일. 증상, 원인, 자가 관리, GP 진료 기준, 치료 선택지.
          </li>
          <li>
            <a
              href="https://www.orthoinfo.org/en/diseases--conditions/tennis-elbow-lateral-epicondylitis/"
              target="_blank"
              rel="noopener noreferrer"
            >
              AAOS OrthoInfo, Tennis Elbow (Lateral Epicondylitis)
            </a>{" "}
            — 라켓 스포츠의 기술·장비 위험 요인, 휴식·강화 운동·보호대·장비 점검, 비수술 치료 성공 비율. 페이지에 검토
            날짜 표시가 없습니다.
          </li>
          <li>
            <a href="https://sma.org.au/resources-advice/tennis" target="_blank" rel="noopener noreferrer">
              Sports Medicine Australia, Tennis
            </a>{" "}
            — 라켓·스트링 텐션 전문가 조언, 코치 지도, 한 가지 샷 과다 반복 피하기.
          </li>
          <li>
            <a
              href="https://www.niams.nih.gov/health-topics/sports-injuries/diagnosis-treatment-and-steps-to-take"
              target="_blank"
              rel="noopener noreferrer"
            >
              NIAMS, Sports Injuries: Diagnosis, Treatment, and Steps to Take
            </a>{" "}
            — 심각한 부상 증상, 통증을 참고 계속하지 말 것.
          </li>
        </ul>
        <p>모든 자료는 2026년 12월 24일에 확인했습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
