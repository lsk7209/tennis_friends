import Article from '@/components/blog/Article';
import TOC from '@/components/blog/TOC';
import { FAQ } from '@/components/blog/FAQ';

export const metadata = {
  title: "테니스 경기 후 24시간 회복 루틴: 코트에서 다음 날까지 시점별 확인",
  description: "경기 직후, 집에 와서, 잠들기 전, 다음 날과 2~3일 뒤에 할 일과 확인할 것을 미국심장협회·Mayo Clinic·Cleveland Clinic·NHS·CDC 자료로 정리했습니다. 냉찜질은 다친 곳에 쓰는 방법으로만 소개하고, 회복 효과나 부상 예방은 약속하지 않습니다.",
  keywords: ['테니스 회복', '경기 후 루틴', '쿨다운', '근육통', '염좌', '수면'],
  alternates: {
    canonical: 'https://tennisfrens.com/blog/tennis-postmatch-recovery-routine',
  },
  openGraph: {
    title: "테니스 경기 후 24시간 회복 루틴: 코트에서 다음 날까지 시점별 확인",
    description: "경기 직후, 집에 와서, 잠들기 전, 다음 날과 2~3일 뒤에 할 일과 확인할 것을 미국심장협회·Mayo Clinic·Cleveland Clinic·NHS·CDC 자료로 정리했습니다. 냉찜질은 다친 곳에 쓰는 방법으로만 소개하고, 회복 효과나 부상 예방은 약속하지 않습니다.",
    url: 'https://tennisfrens.com/blog/tennis-postmatch-recovery-routine',
    siteName: 'TennisFriends',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "테니스 경기 후 24시간 회복 루틴: 코트에서 다음 날까지 시점별 확인",
    description: "경기 직후, 집에 와서, 잠들기 전, 다음 날과 2~3일 뒤에 할 일과 확인할 것을 미국심장협회·Mayo Clinic·Cleveland Clinic·NHS·CDC 자료로 정리했습니다. 냉찜질은 다친 곳에 쓰는 방법으로만 소개하고, 회복 효과나 부상 예방은 약속하지 않습니다.",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
  { id: "timeline", text: "24시간 시점별 표", depth: 2 },
  { id: "court", text: "경기 직후: 걷기와 물", depth: 2 },
  { id: "home", text: "집에 와서: 냉찜질은 다친 곳에", depth: 2 },
  { id: "night", text: "잠들기 전", depth: 2 },
  { id: "next-days", text: "다음 날과 2~3일 뒤", depth: 2 },
  { id: "red-flags", text: "이럴 땐 운동을 멈추고 진료를 받으세요", depth: 2 },
  { id: "sources", text: "참고한 공식 자료", depth: 2 },
];

const faqs = [
  {
    q: "경기 후 무조건 얼음찜질을 해야 하나요?",
    a: "이번에 확인한 공식 자료에서 냉찜질은 삐거나 근육을 다쳤을 때(NHS PRICE) 쓰는 방법으로 나옵니다. 근육통에는 Cleveland Clinic이 차가운 것은 통증과 염증을, 따뜻한 것은 뻣뻣함을 덜어 준다고 설명하므로, 다친 곳이 없다면 필수 단계는 아닙니다.",
  },
  {
    q: "경기 후 바로 샤워해도 되나요?",
    a: "샤워 시점을 정한 공식 기준은 찾지 못했습니다. 다만 경기 중 삐거나 근육을 다쳤다면 NHS는 처음 며칠 동안 뜨거운 목욕 같은 열을 피하라고 합니다.",
  },
  {
    q: "단백질은 경기 후 언제 먹어야 하나요?",
    a: "이번에 확인한 자료에서는 테니스 경기 후 섭취 시점이나 양의 공식 기준을 확인하지 못해 시간을 제시하지 않습니다. 잠들기 직전 큰 식사는 피하라고 CDC가 안내합니다.",
  },
  {
    q: "근육통이 있는데 다음 경기에 나가도 되나요?",
    a: "NHS inform은 근육통이 있으면 통증이 가라앉을 때까지 며칠 기다렸다가 운동하는 편이 대개 낫다고 합니다. 치는 도중 아프면 그날은 멈추세요(편집부 원칙). SMA는 부상이나 몸 이상이 생기면 경기를 멈추라고 합니다.",
  },
];

export default function TennisPostmatchRecoveryRoutinePage() {
  const title = "테니스 경기 후 24시간 회복 루틴: 코트에서 다음 날까지 시점별 확인";
  const excerpt = "경기 직후부터 다음 날, 2~3일 뒤까지 시점별로 할 일과 확인할 것을 공식 자료로 정리했습니다. 근육통과 다친 통증을 나누는 기준, 진료가 필요한 신호도 함께 담았습니다.";

  return (
    <Article slug="tennis-postmatch-recovery-routine" date="2024-01-01" title={title} excerpt={excerpt} ymylTopic="fitness">
      <div className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-950 dark:to-teal-950 p-6 rounded-lg mb-8">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          <strong>요약</strong> 경기가 끝난 뒤 24시간을 코트, 집, 잠들기 전, 다음 날, 2~3일 뒤로 나눠 할 일과 확인할 것을 정리했습니다. 근거는 미국심장협회(AHA), Mayo Clinic, 호주스포츠의학회(SMA), NHS, Cleveland Clinic, 미국 질병통제예방센터(CDC) 자료입니다. 이 루틴이 회복 속도를 높이거나 부상을 막아 준다고 확인해 준 자료는 없었으므로, 그런 효과는 약속하지 않습니다. 모든 자료는 2026년 12월 24일에 확인했습니다.
        </p>
      </div>

      <TOC items={tocItems} />

      <section id="timeline" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">24시간 시점별 표</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="mb-2 text-left text-sm text-gray-600 dark:text-gray-400">경기 후 24시간과 그 뒤 며칠의 시점별 할 일 (시점 구분은 편집부 정리, 근거 열은 확인한 자료)</caption>
            <thead>
              <tr>
                <th scope="col" className="border-b px-3 py-2">시점</th>
                <th scope="col" className="border-b px-3 py-2">할 일</th>
                <th scope="col" className="border-b px-3 py-2">근거</th>
                <th scope="col" className="border-b px-3 py-2">확인할 것</th>
              </tr>
            </thead>
            <tbody>
                <tr>
                  <th scope="row" className="border-b px-3 py-2 font-semibold">경기 직후 (코트)</th>
                  <td className="border-b px-3 py-2">5~10분 천천히 걷기, 아프지 않은 범위의 스트레칭, 물 마시기</td>
                  <td className="border-b px-3 py-2">AHA·Mayo Clinic: 걷기 5~10분 / SMA: 경기 후 물 마시기</td>
                  <td className="border-b px-3 py-2">치는 도중 다쳤다면 스트레칭 대신 멈추고 도움 받기(SMA)</td>
                </tr>
                <tr>
                  <th scope="row" className="border-b px-3 py-2 font-semibold">집에 와서</th>
                  <td className="border-b px-3 py-2">다친 곳이 있으면 PRICE(보호·휴식·냉찜질·압박·올리기). 다친 곳이 없으면 냉찜질은 필수가 아님</td>
                  <td className="border-b px-3 py-2">NHS: 염좌·근육 손상 첫 2~3일 PRICE, 냉찜질은 수건에 싸서 최대 20분씩 2~3시간마다</td>
                  <td className="border-b px-3 py-2">다친 곳은 처음 며칠 뜨거운 목욕·찜질, 술, 마사지 피하기(NHS)</td>
                </tr>
                <tr>
                  <th scope="row" className="border-b px-3 py-2 font-semibold">잠들기 전</th>
                  <td className="border-b px-3 py-2">평소 시간에 잠자리, 화면 끄기, 늦은 큰 식사와 술 피하기</td>
                  <td className="border-b px-3 py-2">CDC: 취침 최소 30분 전 전자기기 끄기, 큰 식사·술 피하기 / CDC: 성인(18~60세) 7시간 이상</td>
                  <td className="border-b px-3 py-2">잠자는 데 문제가 자주 있거나 흔한 수면장애의 징후나 증상이 보이면 의료진과 상담(CDC)</td>
                </tr>
                <tr>
                  <th scope="row" className="border-b px-3 py-2 font-semibold">다음 날</th>
                  <td className="border-b px-3 py-2">어디가, 언제부터 아팠는지 기록. 전체적인 뻐근함이면 가벼운 걷기·스트레칭</td>
                  <td className="border-b px-3 py-2">Cleveland Clinic: 근육통은 운동 뒤 1~3일 사이 시작, 아픈 근육에 또 힘든 운동은 피하기</td>
                  <td className="border-b px-3 py-2">치는 도중 바로 아팠던 곳은 근육통이 아니라 부상일 수 있음(NHS inform)</td>
                </tr>
                <tr>
                  <th scope="row" className="border-b px-3 py-2 font-semibold">2~3일 뒤 이후</th>
                  <td className="border-b px-3 py-2">근육통이 줄고 있는지 확인하고 다음 경기 일정 결정</td>
                  <td className="border-b px-3 py-2">NHS inform: 근육통은 보통 2~5일, 통증이 가라앉을 때까지 며칠 기다렸다 운동 / Cleveland Clinic: 5일 넘는 일은 드묾</td>
                  <td className="border-b px-3 py-2">5일 넘게 계속되거나 심해지면 진료(NHS inform)</td>
                </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="court" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">경기 직후: 걷기와 물</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          <a href="https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down" target="_blank" rel="noopener noreferrer">미국심장협회(AHA) 준비운동·정리운동 안내</a>는 운동을 갑자기 멈추면 심박과 혈압이 빠르게 떨어져 어지러울 수 있다며, 걷는 속도를 5~10분 동안 줄이라고 합니다. <a href="https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20045517" target="_blank" rel="noopener noreferrer">Mayo Clinic 정리운동 안내(2023년 8월 31일자)</a>도 빠르게 걸은 뒤 5~10분 천천히 걷기를 예로 듭니다. 스트레칭은 그다음, 근육이 따뜻할 때 아프지 않은 범위에서 반동 없이 합니다. <a href="https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931" target="_blank" rel="noopener noreferrer">Mayo Clinic 스트레칭 안내(2023년 11월 18일자)</a>는 스트레칭이 운동 뒤 근육통을 줄이지 못한다는 연구도 있다고 설명하므로, 스트레칭을 근육통 예방책으로 기대하지는 마세요.
        </p>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          <a href="https://sma.org.au/resources-advice/tennis" target="_blank" rel="noopener noreferrer">호주스포츠의학회(SMA) 테니스 안내</a>(1999년 작성, 2008년 개정)는 경기 전·중·후에 물을 마시라고 합니다. 마실 양은 자료에 없어 이 글도 정하지 않습니다. 같은 자료는 부상이나 몸 이상이 생기면 경기를 멈추고, 다친 선수는 자격을 갖춘 응급처치 인력이나 스포츠의학 전문가에게 빨리 도움을 받으라고 합니다.
        </p>
      </section>

      <section id="home" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">집에 와서: 냉찜질은 다친 곳에</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          경기 후 습관처럼 얼음찜질을 하는 분이 많지만, 이번에 확인한 공식 자료에서 냉찜질은 삐거나 근육을 다쳤을 때의 처치로 나옵니다. <a href="https://www.nhs.uk/conditions/sprains-and-strains/" target="_blank" rel="noopener noreferrer">NHS 염좌·근육 손상 안내(2024년 4월 23일 검토)</a>는 첫 2~3일 동안 다음 다섯 가지(PRICE)를 안내합니다.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300 mb-4">
            <li>보호(Protection): 보호대나 발·발목을 받쳐 주는 신발로 다친 곳을 보호합니다.</li>
            <li>휴식(Rest): 운동과 활동을 멈추고 다친 곳에 체중을 싣지 않도록 합니다.</li>
            <li>냉찜질(Ice): 얼음팩이나 수건에 싼 냉동 채소를 최대 20분씩, 2~3시간마다 댑니다.</li>
            <li>압박(Compression): 낮 동안 붕대를 감아 받쳐 줍니다.</li>
            <li>올리기(Elevate): 가능한 한 베개 위에 올려 둡니다.</li>
        </ul>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          같은 자료는 처음 며칠은 뜨거운 목욕이나 찜질 같은 열, 술, 마사지를 피하라고 하고, 통증 때문에 멈추지 않고 움직일 수 있게 되면 굳지 않도록 움직이되 달리기 같은 격한 운동은 최대 8주 동안 피하라고 합니다. 다친 곳 없이 전체적으로 뻐근하기만 하다면 <a href="https://my.clevelandclinic.org/health/diseases/delayed-onset-muscle-soreness" target="_blank" rel="noopener noreferrer">Cleveland Clinic 지연성 근육통(DOMS) 안내(2025년 12월 19일 갱신)</a>의 설명대로 휴식이 대개 가장 좋은 처치이고, 차가운 것은 통증과 염증을, 따뜻한 것은 뻣뻣함을 덜어 줄 수 있습니다.
        </p>
      </section>

      <section id="night" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">잠들기 전</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          <a href="https://cdc.gov/sleep/about/" target="_blank" rel="noopener noreferrer">미국 질병통제예방센터(CDC) 수면 안내(2024년 5월 15일자)</a>는 18~60세 성인에게 하룻밤 7시간 이상을 권하고, 매일 같은 시간에 자고 일어나기, 침실을 조용하고 시원하게, 취침 최소 30분 전 전자기기 끄기, 잠들기 전 큰 식사와 술 피하기, 오후·저녁 카페인 피하기를 건강한 수면 습관으로 꼽고, 수면 문제가 자주 있거나 흔한 수면장애의 징후나 증상이 보이면 의료진과 상담하라고 합니다. 이 자료는 운동 후 회복에 몇 시간이 더 필요한지는 말하지 않으므로, 이 글도 선수용 수면 시간을 따로 제시하지 않습니다.
        </p>
      </section>

      <section id="next-days" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">다음 날과 2~3일 뒤</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          Cleveland Clinic은 지연성 근육통이 힘든 운동 뒤 1~3일 사이에 시작되고, 보통 며칠 가며, 5일을 넘기는 일은 드물다고 설명합니다. 아픈 근육에 또 힘든 운동을 하지 말고, 짧은 걷기나 가벼운 스트레칭 정도를 권합니다. <a href="https://nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/pain-and-injuries-after-exercise" target="_blank" rel="noopener noreferrer">NHS inform 운동 후 통증과 부상 안내(2024년 4월 29일 갱신)</a>는 근육통은 보통 2~5일 안에 가라앉고, 부상은 보통 다친 부위에서 바로 알아차린다고 합니다. 그래서 다음 날 기록에는 '어디가 아픈가'와 함께 '치는 도중 바로 아팠는가, 다음 날 서서히 뻐근해졌는가'를 꼭 적어 두세요(편집부 권고).
        </p>
      </section>

      <section id="red-flags" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">이럴 땐 운동을 멈추고 진료를 받으세요</h2>
        <h3 className="font-bold text-gray-900 dark:text-white mb-2">근육통이 오래가거나 심해질 때</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-2 leading-relaxed">
          NHS inform은 통증이 5일 넘게 계속되거나, 더 심해지면 일반의(GP)에게 연락하라고 합니다. Cleveland Clinic은 쉬어도 나아지지 않는 근육통이면 진료를 받으라고 하고, 다음 중 하나라도 해당하면 진료를 받으라고 합니다.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300 mb-2">
            <li>통증이 일주일 넘게 간다</li>
            <li>통증이 날카롭고 계속된다</li>
            <li>근육 주변이 심하게 부었다</li>
            <li>소변이 평소와 달리 짙거나, 피가 섞여 있다</li>
        </ul>
        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
          같은 자료는 드물지만 구획증후군이나 횡문근융해증은 응급 상황이므로 그 증상이 의심되면 응급실로 가라고 합니다(한국은 119). 두 질환의 증상 목록은 이 자료에 따로 없습니다.
        </p>
        <h3 className="font-bold text-gray-900 dark:text-white mb-2">삐거나 근육을 다쳤을 때: 오늘 안에 진료(NHS 111 기준)</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-2 leading-relaxed">
          NHS 염좌·근육 손상 안내는 다음 중 하나라도 해당하면 111에 연락하거나 긴급 치료 센터에 가라고 합니다. 한국에는 같은 제도가 없으니 당일 진료가 가능한 의료기관을 찾으세요(편집부 안내).
        </p>
        <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300 mb-6">
            <li>많이 아프거나, 통증이 점점 심해진다</li>
            <li>붓기나 멍이 크거나, 붓기나 멍이 점점 심해진다</li>
            <li>다친 쪽에 체중을 전혀 싣지 못하거나, 몇 걸음 넘게 걷지 못한다</li>
            <li>매우 뻣뻣하거나, 움직이기 어렵다</li>
            <li>스스로 처치했는데도 나아지는 느낌이 없다</li>
            <li>다친 데다 체온이 매우 높거나, 덥거나 춥거나 떨린다(감염일 수 있음)</li>
        </ul>
        <h3 className="font-bold text-gray-900 dark:text-white mb-2">바로 119에 전화하거나 응급실로 갈 때(NHS 999 기준)</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-2 leading-relaxed">
          같은 자료는 다음 중 하나라도 해당하면 999에 전화하거나 응급실로 가라고 합니다(한국은 119).
        </p>
        <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300 mb-2">
            <li>다칠 때 '뚝' 하는 소리를 들었다</li>
            <li>다친 부위의 모양이 변했거나, 이상한 각도로 꺾여 있다</li>
            <li>다친 부위에 감각이 없거나, 따끔거리거나, 저린 느낌이 있다</li>
            <li>다친 부위 주변 피부색이 파랗거나 회색으로 변하는 등 달라졌거나, 만져서 차갑다</li>
        </ul>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          NHS는 이 경우 뼈가 부러졌을 수 있어 엑스레이가 필요하다고 덧붙입니다. 직접 운전해서 가지 말고 다른 사람에게 운전을 부탁하거나 구급차를 부르고, 복용 중인 약이 있으면 가져가라고 합니다.
        </p>
      </section>

      <FAQ items={faqs} />

      <section id="sources" className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">참고한 공식 자료</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
            <li><a href="https://www.heart.org/en/healthy-living/fitness/fitness-basics/warm-up-cool-down" target="_blank" rel="noopener noreferrer">미국심장협회(AHA), Warm Up, Cool Down</a>: 걷기 5~10분, 갑자기 멈추면 어지러울 수 있음(날짜 표기 없음)</li>
            <li><a href="https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20045517" target="_blank" rel="noopener noreferrer">Mayo Clinic, Aerobic exercise: How to warm up and cool down</a>: 걷기 5~10분 예시(2023년 8월 31일자)</li>
            <li><a href="https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20047931" target="_blank" rel="noopener noreferrer">Mayo Clinic, Stretching: Focus on flexibility</a>: 근육통 감소 근거가 엇갈림(2023년 11월 18일자)</li>
            <li><a href="https://sma.org.au/resources-advice/tennis" target="_blank" rel="noopener noreferrer">호주스포츠의학회(SMA), Tennis</a>: 물 마시기, 다치면 멈추고 도움 받기(1999년 작성, 2008년 개정)</li>
            <li><a href="https://www.nhs.uk/conditions/sprains-and-strains/" target="_blank" rel="noopener noreferrer">NHS, Sprains and strains</a>: PRICE, 피할 것, 111·999 기준(2024년 4월 23일 검토, 다음 검토 2027년 4월)</li>
            <li><a href="https://my.clevelandclinic.org/health/diseases/delayed-onset-muscle-soreness" target="_blank" rel="noopener noreferrer">Cleveland Clinic, Delayed Onset Muscle Soreness</a>: 근육통 시기, 휴식·냉온, 진료 기준(2025년 12월 19일 갱신)</li>
            <li><a href="https://nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/pain-and-injuries-after-exercise" target="_blank" rel="noopener noreferrer">NHS inform, Pain and injuries after exercise</a>: 근육통 2~5일, 부상은 바로 알아차림, 5일 기준(2024년 4월 29일 갱신)</li>
            <li><a href="https://cdc.gov/sleep/about/" target="_blank" rel="noopener noreferrer">CDC, About Sleep</a>: 성인 수면 시간, 수면 습관, 수면 문제가 잦을 때 의료진 상담(2024년 5월 15일자)</li>
        </ul>
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">모든 자료는 2026년 12월 24일에 확인했습니다. 시점 구분과 '편집부' 표시 문장은 편집부 정리입니다.</p>
      </section>
    </Article>
  );
}
