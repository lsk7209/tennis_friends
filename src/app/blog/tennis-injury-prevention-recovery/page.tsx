import Article from '@/components/blog/Article';
import TOC from '@/components/blog/TOC';
import { FAQ } from '@/components/blog/FAQ';

export const metadata = {
  title: '테니스 중 삐끗했을 때 — 첫 2~3일 관리와 진료·복귀 기준',
  description: '코트에서 발목·손목 등을 삐끗했을 때 NHS의 PRICE 관리, 첫 며칠 피할 것, 119와 당일 진료가 필요한 신호, 복귀 전 확인할 것을 정리했습니다.',
  keywords: ['테니스 부상', '발목 염좌', 'PRICE', '테니스 부상 회복', '부상 후 복귀'],
  alternates: {
    canonical: 'https://tennisfrens.com/blog/tennis-injury-prevention-recovery',
  },
  openGraph: {
    title: '테니스 중 삐끗했을 때 — 첫 2~3일 관리와 진료·복귀 기준',
    description: 'NHS PRICE 관리, 피할 것, 119·진료 신호, 복귀 전 확인을 정리했습니다.',
    url: 'https://tennisfrens.com/blog/tennis-injury-prevention-recovery',
    siteName: 'TennisFriends',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '테니스 중 삐끗했을 때 — 첫 2~3일 관리와 진료·복귀 기준',
    description: 'NHS PRICE 관리, 피할 것, 119·진료 신호, 복귀 전 확인을 정리했습니다.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: 'on-court', text: '1. 다친 직후 코트에서', depth: 2 },
  { id: 'price', text: '2. 첫 2~3일: NHS의 PRICE', depth: 2 },
  { id: 'avoid', text: '3. 첫 며칠 피할 것', depth: 2 },
  { id: 'see-a-doctor', text: '4. 이럴 땐 운동을 멈추고 진료를 받으세요', depth: 2 },
  { id: 'return', text: '5. 복귀 전 확인할 것', depth: 2 },
  { id: 'references', text: '참고한 자료', depth: 2 },
];

const faqs = [
  {
    q: '발목을 삐었는데 다음 주 경기에 나가도 될까요?',
    a: 'NHS는 대부분의 염좌와 근육 손상이 2주 뒤에는 나아진다고 하면서도, 추가 손상 위험이 있으니 달리기 같은 힘든 운동은 최대 8주까지 피하라고 안내합니다. 심한 경우는 몇 달이 걸릴 수 있습니다. 복귀 시점은 진찰한 의료진과 정하세요.',
  },
  {
    q: '다친 날 찜질방이나 술자리는 괜찮나요?',
    a: 'NHS는 처음 며칠 동안 뜨거운 목욕이나 온찜질 같은 열, 술, 마사지를 피하라고 합니다.',
  },
  {
    q: '얼음은 얼마나 대나요?',
    a: 'NHS는 얼음팩이나 행주(수건)로 싼 냉동 채소 봉지를 2~3시간마다 최대 20분 대라고 안내합니다. 처음 2~3일 동안의 안내입니다.',
  },
];

export default function TennisInjuryPreventionRecoveryPage() {
  const title = '테니스 중 삐끗했을 때 — 첫 2~3일 관리와 진료·복귀 기준';
  const excerpt = '발목이나 손목을 삐끗한 뒤 무엇을 하고, 무엇을 피하고, 언제 119나 진료가 필요한지 NHS 등 공식 건강 자료로 정리했습니다.';

  return (
    <Article ymylTopic="medical"
      slug="tennis-injury-prevention-recovery" date="2024-01-01" title={title} excerpt={excerpt}>
      <div className="article-summary">
        <p><strong>핵심 요약</strong></p>
        <ul>
          <li>다치면 그 자리에서 경기를 멈춥니다. 참고 계속 치지 않습니다.</li>
          <li>가벼운 염좌·근육 손상은 첫 2~3일 NHS의 PRICE(보호·휴식·얼음·압박·올리기)로 관리합니다.</li>
          <li>다칠 때 뚝 하는 소리를 들었거나, 다친 부위의 모양이 바뀌었거나 이상한 각도로 꺾였거나, 감각이 없거나 저리거나 바늘로 찌르는 느낌이 있거나, 주변 피부가 파랗거나 회색으로 변했거나 만지면 차가우면 바로 119를 부르거나 응급실로 갑니다. 아래 4번의 네 신호 중 하나만 있어도 그렇습니다.</li>
        </ul>
        <p>이 글은 일반 건강 정보이며 진단이나 치료를 대신하지 않습니다. 무엇이 다쳤는지는 진찰로 확인해야 합니다.</p>
      </div>

      <TOC items={tocItems} />

      <section id="on-court" className="mt-12">
        <h2>1. 다친 직후 코트에서</h2>
        <p>
          호주 스포츠의학회(Sports Medicine Australia)는 다치거나 아프면 경기를 멈추고, 다친 선수는 자격을 갖춘 응급처치 담당자나 스포츠의학 전문가에게 빨리 도움을 받으라고 합니다(
          <a href="https://sma.org.au/resources-advice/tennis" target="_blank" rel="noopener noreferrer">Sports Medicine Australia</a>). 미국 국립관절염·근골격계·피부질환연구소(NIAMS)도 통증을 참고 계속하지 말라고 합니다(
          <a href="https://www.niams.nih.gov/health-topics/sports-injuries/diagnosis-treatment-and-steps-to-take" target="_blank" rel="noopener noreferrer">NIAMS</a>).
        </p>
        <p>
          NHS는 통증·압통·힘 빠짐(주로 발목, 발, 손목, 엄지, 무릎, 다리, 허리 주변), 붓기나 멍, 체중을 싣거나 평소처럼 쓰기 어려움, 근육 경련이 있으면 염좌나 근육 손상일 가능성이 있다고 설명합니다(
          <a href="https://www.nhs.uk/conditions/sprains-and-strains/" target="_blank" rel="noopener noreferrer">NHS, Sprains and strains</a>). 다만 같은 증상이 골절에서도 나타날 수 있어 아래 4번의 신호부터 먼저 확인하세요.
        </p>
      </section>

      <section id="price" className="mt-12">
        <h2>2. 첫 2~3일: NHS의 PRICE</h2>
        <p>NHS는 처음 2~3일 동안 다음 다섯 단계를 안내합니다.</p>
        <table>
          <caption>NHS PRICE 단계와 코트에서 바로 할 수 있는 것</caption>
          <thead>
            <tr>
              <th scope="col">단계</th>
              <th scope="col">NHS 안내</th>
              <th scope="col">동호인이 챙길 것</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">보호(Protection)</th>
              <td>보조대나 발·발목을 받쳐 주는 신발 등으로 다친 부위를 보호</td>
              <td>가방에 있는 보조대를 쓰고 무리하게 걷지 않기</td>
            </tr>
            <tr>
              <th scope="row">휴식(Rest)</th>
              <td>운동과 활동을 멈추고 다친 부위에 되도록 체중을 싣지 않기</td>
              <td>남은 게임은 빠지고 귀가 수단 정하기</td>
            </tr>
            <tr>
              <th scope="row">얼음(Ice)</th>
              <td>얼음팩이나 수건으로 싼 냉동 채소 봉지를 2~3시간마다 최대 20분</td>
              <td>얼음은 천으로 감싸 대기</td>
            </tr>
            <tr>
              <th scope="row">압박(Compression)</th>
              <td>낮 동안 붕대를 감아 다친 부위를 받치기</td>
              <td>너무 조이지 않게 감기</td>
            </tr>
            <tr>
              <th scope="row">올리기(Elevate)</th>
              <td>되도록 베개 위에 올려 두기</td>
              <td>집에 가서 누울 때 다친 다리를 베개에 올리기</td>
            </tr>
          </tbody>
        </table>
        <p>오른쪽 칸은 NHS 안내를 코트 상황에 옮긴 편집부 메모입니다. "너무 조이지 않게"는 NIAMS의 압박 설명을 따랐습니다.</p>
      </section>

      <section id="avoid" className="mt-12">
        <h2>3. 첫 며칠 피할 것</h2>
        <p>NHS는 처음 며칠 동안 다음을 피하라고 합니다.</p>
        <ul>
          <li>뜨거운 목욕이나 온찜질 같은 열</li>
          <li>술</li>
          <li>마사지</li>
        </ul>
        <p>경기 뒤 사우나나 뒤풀이 술자리가 이어지는 동호회라면, 다친 날만큼은 빠지는 편이 NHS 안내에 맞습니다.</p>
      </section>

      <section id="see-a-doctor" className="mt-12">
        <h2>4. 이럴 땐 운동을 멈추고 진료를 받으세요</h2>
        <h3>바로 119를 부르거나 응급실로 가야 할 때</h3>
        <p>NHS는 다음 중 하나라도 있으면 999(국내에서는 119)에 전화하거나 응급실로 가라고 하고, 응급실에 직접 운전해 가지 말라고 합니다.</p>
        <ul>
          <li>다칠 때 뚝 하는 소리를 들었다</li>
          <li>다친 부위의 모양이 바뀌었거나 이상한 각도로 꺾여 있다</li>
          <li>다친 부위가 감각이 없거나, 저리거나, 바늘로 찌르는 느낌이 있다</li>
          <li>다친 부위 주변 피부색이 파랗거나 회색으로 변했거나, 만지면 차갑다</li>
        </ul>
        <h3>당일 안에 진료를 받아야 할 때</h3>
        <p>NHS는 다쳤을 때 다음 중 하나가 있으면 111(긴급 상담)로 도움을 받으라고 합니다. 국내라면 당일 정형외과 진료나 응급실 상담에 해당합니다.</p>
        <ul>
          <li>매우 아프거나 통증이 점점 심해진다</li>
          <li>붓기나 멍이 크거나, 점점 심해진다</li>
          <li>체중을 전혀 싣지 못하거나 몇 걸음 넘게 걷지 못한다</li>
          <li>매우 뻣뻣하거나 움직이기 어렵다</li>
          <li>스스로 관리해도 나아지지 않는다</li>
          <li>열이 매우 높거나, 덥거나 춥거나 오한이 난다</li>
        </ul>
        <p>
          NHS는 또 염좌나 근육 손상이라고 생각되는데 스스로 관리한 뒤 더 나빠지거나 나아지지 않으면 GP(일반의)를 보라고 합니다. 국내에서는 999→119, 111→당일 진료로 옮겨 적은 것은 편집부의 대응입니다.
        </p>
      </section>

      <section id="return" className="mt-12">
        <h2>5. 복귀 전 확인할 것</h2>
        <p>
          NHS는 대부분의 염좌와 근육 손상이 2주 뒤에는 나아진다고 하지만, 추가 손상 위험이 있으므로 달리기 같은 힘든 운동은 최대 8주까지 피하라고 하고, 심한 경우 정상으로 돌아오는 데 몇 달이 걸릴 수 있다고 합니다. Sports Medicine Australia는 부상을 완전히 재활한 뒤에 복귀하라고 합니다. AAOS는 시즌 스포츠 부상의 상당수가 컨디션 회복을 서두르고 너무 빨리 너무 많이 할 때 생긴다고 경고합니다(
          <a href="https://www.orthoinfo.org/staying-healthy/fitness--exercise/safe-exercise" target="_blank" rel="noopener noreferrer">AAOS OrthoInfo, Safe Exercise</a>).
        </p>
        <p>복귀 날짜를 정할 때 아래를 스스로 적어 보고, 하나라도 "아니요"라면 진찰한 의료진이나 물리치료사와 다시 상의하세요. 이 질문은 편집부의 점검 메모이며 복귀 허가 기준이 아닙니다.</p>
        <ul>
          <li>평소처럼 걷고 계단을 오르내릴 때 아프지 않은가?</li>
          <li>의료진이나 물리치료사에게 복귀 시점을 물어봤는가?</li>
          <li>첫 복귀는 짧고 가볍게(예: 랠리만) 하기로 정했는가?</li>
          <li>치다가 다시 아프면 바로 멈추기로 정했는가?</li>
        </ul>
      </section>

      <section id="references" className="mt-12">
        <h2>참고한 자료</h2>
        <ul>
          <li>
            <a href="https://www.nhs.uk/conditions/sprains-and-strains/" target="_blank" rel="noopener noreferrer">NHS, Sprains and strains</a> — 증상, PRICE, 처음 며칠 피할 것, 999/111/GP 기준, 회복 기간. 2024년 4월 23일 검토, 다음 검토 2027년 4월 23일.
          </li>
          <li>
            <a href="https://www.niams.nih.gov/health-topics/sports-injuries/diagnosis-treatment-and-steps-to-take" target="_blank" rel="noopener noreferrer">NIAMS, Sports Injuries</a> — 통증을 참고 계속하지 않기, 너무 조이지 않는 압박.
          </li>
          <li>
            <a href="https://sma.org.au/resources-advice/tennis" target="_blank" rel="noopener noreferrer">Sports Medicine Australia, Tennis</a> — 다치면 경기 중단, 빠른 전문 도움, 완전 재활 후 복귀.
          </li>
          <li>
            <a href="https://www.orthoinfo.org/staying-healthy/fitness--exercise/safe-exercise" target="_blank" rel="noopener noreferrer">AAOS OrthoInfo, Safe Exercise</a> — 서둘러 복귀하는 위험.
          </li>
        </ul>
        <p>모든 자료는 2026년 12월 24일에 확인했습니다.</p>
      </section>

      <FAQ items={faqs} />
    </Article>
  );
}
