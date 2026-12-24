import Article from '@/components/blog/Article';
import TOC from '@/components/blog/TOC';
import { FAQ } from '@/components/blog/FAQ';

export const metadata = {
  title: '테니스 부상 예방 체크리스트 | 치기 전·치는 중·친 뒤 점검할 것',
  description: '미국정형외과학회(AAOS), 호주 스포츠의학회, NIAMS 자료로 정리한 동호인용 부상 예방 체크리스트입니다. 몸 데우기, 장비와 코트 점검, 멈춰야 할 신호를 다룹니다.',
  keywords: ['테니스 부상 예방', '테니스 워밍업', '테니스 쿨다운', '테니스화', '테니스 부상 체크리스트'],
  alternates: {
    canonical: 'https://tennisfrens.com/blog/tennis-injury-prevention-full-guide',
  },
  openGraph: {
    title: '테니스 부상 예방 체크리스트 | 치기 전·치는 중·친 뒤 점검할 것',
    description: '몸 데우기, 장비와 코트 점검, 멈춰야 할 신호를 공식 자료로 정리했습니다.',
    url: 'https://tennisfrens.com/blog/tennis-injury-prevention-full-guide',
    siteName: 'TennisFriends',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '테니스 부상 예방 체크리스트 | 치기 전·치는 중·친 뒤 점검할 것',
    description: '몸 데우기, 장비와 코트 점검, 멈춰야 할 신호를 공식 자료로 정리했습니다.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: 'before-court', text: '1. 코트에 가기 전', depth: 2 },
  { id: 'warmup', text: '2. 몸 데우기와 스트레칭', depth: 2 },
  { id: 'during-play', text: '3. 치는 동안', depth: 2 },
  { id: 'after-play', text: '4. 친 뒤', depth: 2 },
  { id: 'checklist-table', text: '5. 한 장 체크리스트', depth: 2 },
  { id: 'see-a-doctor', text: '6. 이럴 땐 운동을 멈추고 진료를 받으세요', depth: 2 },
  { id: 'references', text: '참고한 자료', depth: 2 },
];

const faqs = [
  {
    q: '워밍업은 몇 분 하면 되나요?',
    a: 'AAOS 테니스 부상 예방 자료는 팔 벌려 뛰기, 고정식 자전거, 제자리 달리기나 걷기로 3~5분 몸을 데운 뒤 천천히 스트레칭하고 각 스트레칭을 30초 유지하라고 안내합니다. 이것이 부상을 막아 준다는 약속은 아닙니다.',
  },
  {
    q: '하드코트에서 칠 때 따로 주의할 점이 있나요?',
    a: 'AAOS는 시멘트, 아스팔트, 합성 코트처럼 쿠션이 없는 하드코트에서의 경기를 되도록 피하라고 하고, 하드코트에서 허리 부상을 줄이려면 충격을 흡수하는 뒤꿈치 깔창을 쓰라고 합니다. 국내 동호인 코트 대부분이 하드코트라면, 신발과 깔창 상태를 더 자주 점검하세요.',
  },
  {
    q: '조금 아픈데 테이핑하고 치면 괜찮을까요?',
    a: '호주 스포츠의학회는 이미 아프거나 다친 상태에서 경기하지 말라고 하고, 관절 부상 이력이 있으면 테이핑이나 보호대에 대해 경기 전에 전문가 조언을 받으라고 합니다. 테이핑이 통증을 참고 치는 이유가 되면 안 됩니다.',
  },
];

export default function TennisInjuryPreventionFullGuidePage() {
  const title = '테니스 부상 예방 체크리스트 — 치기 전·치는 중·친 뒤 점검할 것';
  const excerpt = '부상을 완전히 막는 루틴은 없습니다. 대신 공식 자료가 공통으로 권하는 몸 데우기, 장비·코트 점검, 멈춰야 할 신호를 한 장으로 정리했습니다.';

  return (
    <Article ymylTopic="medical"
      slug="tennis-injury-prevention-full-guide" date="2024-01-01" title={title} excerpt={excerpt}>
      <div className="article-summary">
        <p><strong>핵심 요약</strong></p>
        <ul>
          <li>아프거나 아픈 데가 있는 날은 치지 않는 것이 첫 번째 점검입니다.</li>
          <li>3~5분 몸을 데운 뒤 스트레칭하고, 끝날 때는 천천히 강도를 낮춥니다.</li>
          <li>치다가 아프면 그 자리에서 멈춥니다. 통증을 참고 치지 않습니다.</li>
        </ul>
        <p>이 글은 일반 건강 정보입니다. 체크리스트를 지켜도 부상이 생길 수 있고, 진단이나 치료를 대신하지 않습니다.</p>
      </div>

      <TOC items={tocItems} />

      <section id="before-court" className="mt-12">
        <h2>1. 코트에 가기 전</h2>
        <p>
          호주 스포츠의학회(Sports Medicine Australia)는 테니스에서 발목·무릎·허벅지 같은 하체 부상이 가장 흔하고, 팔꿈치·어깨·손목 부상은 빠르고 반복적인 팔 동작 때문에 생기는 경우가 많으며, 허리 통증도 흔하다고 설명합니다. 그리고 경기 전에 다음을 권합니다(
          <a href="https://sma.org.au/resources-advice/tennis" target="_blank" rel="noopener noreferrer">Sports Medicine Australia</a>).
        </p>
        <ul>
          <li>이미 아프거나 다친 상태에서는 경기하지 않기</li>
          <li>적절한 체력을 유지하고 테니스에 맞는 컨디셔닝 운동하기</li>
          <li>신발은 전문가 조언을 받아 고르기</li>
          <li>관절 부상 이력이 있으면 테이핑이나 보호대를 경기 전에 전문가와 상의하기</li>
          <li>코트 표면에 맞는 공을 쓰고, 젖거나 바람 빠진 공은 쓰지 않기</li>
        </ul>
        <p>
          미국정형외과학회(AAOS)는 발목 부상을 막기 위해 지지력이 좋은 테니스화를 신고, 지지를 더하려면 양말을 두 켤레 신거나 패드가 있는 테니스 양말을 신으라고 합니다(
          <a href="https://www.orthoinfo.org/staying-healthy/tennis-injury-prevention/" target="_blank" rel="noopener noreferrer">AAOS OrthoInfo, Tennis Injury Prevention</a>).
        </p>
      </section>

      <section id="warmup" className="mt-12">
        <h2>2. 몸 데우기와 스트레칭</h2>
        <p>AAOS 테니스 부상 예방 자료의 순서는 단순합니다.</p>
        <ol>
          <li>팔 벌려 뛰기, 고정식 자전거, 제자리 달리기나 걷기로 3~5분 몸을 데웁니다.</li>
          <li>그다음 천천히 부드럽게 스트레칭하고, 각 스트레칭을 30초 유지합니다.</li>
        </ol>
        <p>
          AAOS의 안전한 운동 자료는 스트레칭보다 몸 데우기가 먼저라고 하고, 운동 프로그램은 천천히 시작해 빈도·강도·시간을 서서히 늘리라고 합니다(
          <a href="https://www.orthoinfo.org/staying-healthy/fitness--exercise/safe-exercise" target="_blank" rel="noopener noreferrer">AAOS OrthoInfo, Safe Exercise</a>). 오랜만에 복귀했다면 첫 주는 평소보다 짧고 가볍게 치는 것이 이 원칙에 맞습니다.
        </p>
      </section>

      <section id="during-play" className="mt-12">
        <h2>3. 치는 동안</h2>
        <ul>
          <li>서브나 스매시 때 허리를 필요 이상으로 젖히지 말고, 무릎을 굽히고 뒤꿈치를 들어 상체 무게가 고르게 실리게 합니다(AAOS).</li>
          <li>앞발 볼로 착지하는 것을 피합니다. AAOS는 아킬레스건 부상으로 이어질 수 있다고 설명합니다.</li>
          <li>손 물집을 막으려면 라켓 손잡이를 자주 닦아 말립니다(AAOS).</li>
          <li>한 가지 샷만 지나치게 반복하지 않고, 경기 전·중·후에 물을 마십니다(Sports Medicine Australia).</li>
          <li>더운 날에는 경기 전·중·후에 그늘을 찾고, 극심한 더위·습도나 젖고 추운 날씨에는 조심합니다(Sports Medicine Australia).</li>
        </ul>
      </section>

      <section id="after-play" className="mt-12">
        <h2>4. 친 뒤</h2>
        <p>
          AAOS 안전한 운동 자료는 정리 운동이 몸 데우기의 두 배 정도 걸려야 하고, 완전히 멈추기 전에 최소 10분 동안 동작을 늦추고 강도를 낮추라고 합니다. 또 정기적으로 쉬는 날을 두고 피곤할 때 쉬라고 하며, 피로, 심한 근육통, 통증은 운동하지 않을 좋은 이유라고 설명합니다.
        </p>
        <p>
          게임이 끝나자마자 바로 짐을 싸기보다 코트 주변을 천천히 걷고 가볍게 스트레칭하는 시간을 따로 잡아 두면 이 원칙을 지키기 쉽습니다.
        </p>
      </section>

      <section id="checklist-table" className="mt-12">
        <h2>5. 한 장 체크리스트</h2>
        <table>
          <caption>동호인 테니스 부상 예방 점검표(출처별 정리)</caption>
          <thead>
            <tr>
              <th scope="col">시점</th>
              <th scope="col">점검할 것</th>
              <th scope="col">근거 자료</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">출발 전</th>
              <td>오늘 아프거나 다친 곳이 있는가? 있으면 치지 않는다</td>
              <td>Sports Medicine Australia</td>
            </tr>
            <tr>
              <th scope="row">출발 전</th>
              <td>지지력 있는 테니스화, 코트에 맞는 공, 젖거나 바람 빠진 공은 빼기</td>
              <td>AAOS, Sports Medicine Australia</td>
            </tr>
            <tr>
              <th scope="row">시작</th>
              <td>3~5분 몸 데우기 후 스트레칭, 각 30초</td>
              <td>AAOS</td>
            </tr>
            <tr>
              <th scope="row">치는 중</th>
              <td>물 마시기, 한 가지 샷 과다 반복 피하기, 더운 날 그늘</td>
              <td>Sports Medicine Australia</td>
            </tr>
            <tr>
              <th scope="row">치는 중</th>
              <td>아프면 그 자리에서 멈추기</td>
              <td>NIAMS</td>
            </tr>
            <tr>
              <th scope="row">끝</th>
              <td>최소 10분 동안 동작을 늦추고 강도 낮추기</td>
              <td>AAOS</td>
            </tr>
            <tr>
              <th scope="row">다음 날까지</th>
              <td>피로·심한 근육통·통증이 있으면 쉬는 날로 잡기</td>
              <td>AAOS</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="see-a-doctor" className="mt-12">
        <h2>6. 이럴 땐 운동을 멈추고 진료를 받으세요</h2>
        <p>
          미국 국립관절염·근골격계·피부질환연구소(NIAMS)는 급성 부상이든 과사용 부상이든 통증을 참고 계속하지 말고, 아프게 하는 활동은 바로 멈추라고 합니다(
          <a href="https://www.niams.nih.gov/health-topics/sports-injuries/diagnosis-treatment-and-steps-to-take" target="_blank" rel="noopener noreferrer">NIAMS</a>). NIAMS가 의료진을 만나야 할 심각한 부상의 증상으로 드는 것은 다음과 같고, 하나만 있어도 해당합니다.
        </p>
        <ul>
          <li>심한 통증이나 붓기나 멍</li>
          <li>며칠이 지나도 가라앉지 않는 통증과 붓기</li>
          <li>다친 부위에 어떤 무게도 견딜 수 없음</li>
          <li>눈에 띄는 변형</li>
        </ul>
        <p>
          Sports Medicine Australia는 다치거나 아프면 경기를 멈추고, 다친 선수는 자격을 갖춘 응급처치 담당자나 스포츠의학 전문가에게 빨리 도움을 받으며, 부상은 완전히 재활한 뒤에 복귀하라고 합니다. 다친 직후 무엇을 하는지는 같은 사이트의 <em>테니스 부상 예방과 회복</em> 글에서 따로 다룹니다.
        </p>
      </section>

      <section id="references" className="mt-12">
        <h2>참고한 자료</h2>
        <ul>
          <li>
            <a href="https://www.orthoinfo.org/staying-healthy/tennis-injury-prevention/" target="_blank" rel="noopener noreferrer">AAOS OrthoInfo, Tennis Injury Prevention</a> — 3~5분 몸 데우기, 30초 스트레칭, 테니스화·양말, 하드코트·깔창, 서브 자세, 착지, 손잡이 말리기. 페이지에 검토 날짜 표시가 없습니다.
          </li>
          <li>
            <a href="https://www.orthoinfo.org/staying-healthy/fitness--exercise/safe-exercise" target="_blank" rel="noopener noreferrer">AAOS OrthoInfo, Safe Exercise</a> — 서서히 늘리기, 정리 운동 시간, 쉬는 날, 통증·피로를 쉬는 이유로 보기.
          </li>
          <li>
            <a href="https://sma.org.au/resources-advice/tennis" target="_blank" rel="noopener noreferrer">Sports Medicine Australia, Tennis</a> — 흔한 부상 부위, 아플 때 경기하지 않기, 장비·공, 물, 더위, 완전 재활 후 복귀.
          </li>
          <li>
            <a href="https://www.niams.nih.gov/health-topics/sports-injuries/diagnosis-treatment-and-steps-to-take" target="_blank" rel="noopener noreferrer">NIAMS, Sports Injuries</a> — 통증을 참고 계속하지 않기, 심각한 부상 증상.
          </li>
        </ul>
        <p>모든 자료는 2026년 12월 24일에 확인했습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
