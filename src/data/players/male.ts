import { PlayerData } from '@/types/player';

export const MALE_PLAYERS: Record<string, PlayerData> = {
    'carlos-alcaraz': {
        name: '카를로스 알카라스', nameEn: 'Carlos Alcaraz', country: 'Spain', countryFlag: '🇪🇸', image: '/images/players/carlos-alcaraz.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '카를로스 알카라스는 스페인의 테니스 신동으로, 폭발적인 스피드와 강력한 포핸드로 코트를 지배합니다. 어린 나이에 그랜드슬램을 제패하며 차세대 테니스 황제로 불립니다.',
        detailedProfile: {
            oneLineSummary: '나달의 투지, 페더러의 공격, 조코비치의 수비를 모두 가진 "완성형 하이브리드" 천재.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👑 최연소 세계 1위의 신화</div>
                    <p>카를로스 알카라스는 <strong>만 19세 4개월의 나이로 ATP 세계 랭킹 1위</strong>에 등극하며 테니스 역사를 새로 썼습니다. 이는 1973년 랭킹 시스템 도입 이래 최연소 기록입니다.</p>
                </div>
                <p>단순히 '나달의 후계자'가 아닙니다. <span class="text-red-500 font-bold">빅3의 장점만을 흡수한 괴물</span>이라는 평가를 받습니다. 강력한 스트로크 싸움을 하다가도 기습적인 드롭샷으로 허를 찌르고, 네트 플레이까지 완벽하게 소화하는 올라운드 플레이어로 전 세계 팬들을 열광시키고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 올라운더 (Aggressive All-Rounder)"</strong></p>
                <p>알카라스는 약점이 없는 것이 특징입니다. 베이스라인에서 강력한 파워로 상대를 압도하다가도, 순식간에 네트로 대시하여 포인트를 끝냅니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">⚡ 알카라스의 3가지 "슈퍼 파워"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>마구(Magic) 드롭샷:</strong> 투어 역사상 최고의 드롭샷 구사 능력을 가졌습니다. 상대가 뒤로 물러나면 여지없이 네트 바로 앞에 공을 '툭' 떨어뜨려 얼어붙게 만듭니다.</li>
                        <li><strong>우사인 볼트급 스피드:</strong> "도저히 잡을 수 없는 공"을 기어코 쫓아가서 위너로 만듭니다. 그의 코트 커버 능력은 상대에게 '어디로 쳐야 하나'라는 절망감을 줍니다.</li>
                        <li><strong>대포알 포핸드:</strong> 몸 전체의 탄력을 이용해 때리는 포핸드는 스피드와 회전량 모두 압도적입니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '스피드 (Speed)', score: 10, description: '코트 끝에서 끝까지 순식간에 이동하는 순간적인 미친 스피드.' },
                { name: '포핸드 (Forehand)', score: 10, description: '어떤 위치에서도 위너를 만들어내는 파괴력.' },
                { name: '창의성 (Creativity)', score: 10, description: '드롭샷, 로브 등 예측 불가능한 샷 셀렉션.' },
                { name: '멘탈 (Mental)', score: 9.5, description: '중요한 포인트에서 더 과감해지는 강심장.' },
                { name: '네트 플레이 (Net)', score: 9.5, description: '발리와 스매싱 결정력이 매우 높음.' },
                { name: '서브 (Serve)', score: 9, description: '다양한 구질과 코스 공략이 뛰어남.' }
            ],
            growthStory: `
                <p>스페인 무르시아 출신으로, 4살 때 아버지에게 테니스 라켓을 선물 받으며 입문했습니다. 그의 재능을 알아본 <strong>후안 카를로스 페레로(전 세계 1위)</strong>가 코치를 자처하며 키워냈습니다.</p>
                <blockquote>
                    "그는 10대 때 이미 완성된 선수였다. 나는 그저 길을 안내했을 뿐이다." - 후안 카를로스 페레로
                </blockquote>
                <p>2022 US 오픈 우승으로 자신의 시대를 활짝 열었고, 2023 윔블던 결승에서 조코비치를 꺾으며 <span class="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 px-1 rounded">잔디 코트의 새로운 지배자</span>가 되었습니다. 2024년 롤랑가로스까지 제패하며 모든 코트(하드, 잔디, 클레이)에서 메이저 타이틀을 딴 최연소 선수가 되었습니다.</p>
            `,
            signatureMatch: {
                title: '2023 윔블던 결승 vs 노박 조코비치',
                date: '2023. 07. 16',
                description: '테니스 황제 대관식. 윔블던 5연패를 노리던 조코비치를 상대로 4시간 42분의 혈투 끝에 세트 스코어 3-2로 승리했습니다. 특히 5세트에서의 집중력과 체력은 그가 왜 차세대 황제인지를 증명했습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">😁 미소 짓는 암살자 (Smiling Assassin)</div>
                    <p>알카라스는 경기 도중 엄청난 슈퍼 플레이를 성공시키거나, 반대로 상대에게 멋진 샷을 맞았을 때도 활짝 웃습니다. 테니스 자체를 진심으로 즐기는 그의 순수한 열정은 보는 사람까지 기분 좋게 만듭니다.</p>
                </div>
                <p>승리 후 카메라에 렌즈에 <strong>"Brain, Heart, Balls(머리, 가슴, 배짱)"</strong>이라는 문구를 적는 세러머니가 유명한데, 이는 그의 할아버지가 강조한 테니스 철학이라고 합니다.</p>
            `,
            recentForm: `
                <p><strong>"부상만 없다면 천하무적"</strong></p>
                <p>잔부상이 간혹 발목을 잡지만, 건강하게 출전하는 대회에서는 <span class="underline decoration-wavy decoration-red-500 underline-offset-4">항상 우승 후보 0순위</span>입니다. 2024년 롤랑가로스와 윔블던을 연속 제패하는 '채널 슬램'을 달성하며 전성기를 구가하고 있습니다.</p>
            `,
            faq: [
                {
                    question: '카를로스 알카라스의 "가장 어린 세계 1위" 기록은 정확히 언제인가요?',
                    answer: '알카라스는 2022년 9월 12일, 만 19세 4개월의 나이로 ATP 단식 세계 랭킹 1위에 올랐습니다. 이는 레이튼 휴이트(호주)가 가지고 있던 종전 기록(20세 8개월)을 1년 넘게 앞당긴 대기록입니다.'
                },
                {
                    question: '알카라스와 라파엘 나달의 관계는 어떤가요?',
                    answer: '둘은 같은 스페인 출신으로 깊은 유대감을 가지고 있습니다. 나달은 알카라스의 우상이었고, 알카라스는 "나달의 후계자"로 불렸습니다. 2024 파리 올림픽에서는 두 선수가 복식 파트너("나달카라스")로 함께 출전하여 전 세계 테니스 팬들에게 감동을 선사했습니다.'
                },
                {
                    question: '알카라스가 자주 사용하는 "드롭샷"은 왜 강력한가요?',
                    answer: '보통 드롭샷은 폼에서 티가 나기 마련인데, 알카라스는 강력한 포핸드를 칠 것 같은 자세에서 마지막 순간에 힘을 빼고 툭 놓습니다. 상대 선수는 베이스라인 뒤로 물러나 있다가 완전히 속수무책으로 당하게 됩니다. 이 기술은 상대의 체력을 뺏고 멘탈을 흔드는 데 치명적입니다.'
                }
            ]
        }
    },
    'jannik-sinner': {
        name: '야닉 시너', nameEn: 'Jannik Sinner', country: 'Italy', countryFlag: '🇮🇹', image: '/images/players/jannik-sinner.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '이탈리아 최초의 로저스 컵 우승자이자 차세대 빅3 후보. 강력한 베이스라인 스트로크와 기복 없는 멘탈이 강점입니다. 스키 선수 출신다운 유연한 움직임이 돋보입니다.',
        detailedProfile: {
            oneLineSummary: '알프스의 스키 소년에서 세계 1위로. 가장 깨끗한 타구음을 가진 "볼 스트라이킹의 정점".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🏆 이탈리아 테니스 역사의 창조자</div>
                    <p>야닉 시너는 <strong>이탈리아 남자 테니스 역사상 최초로 ATP 랭킹 1위에 등극한 영웅</strong>입니다. 2024 호주 오픈에서 조코비치의 연승 기록을 깨고 생애 첫 메이저 우승을 차지하며, 명실공히 '시너의 시대'가 도래했음을 알렸습니다.</p>
                </div>
                <p>그는 카를로스 알카라스와 함께 향후 10년을 지배할 가장 강력한 라이벌리를 형성하고 있습니다. 흔들리지 않는 평정심과 냉철한 경기 운영으로 <span class="text-orange-600 font-bold">'The Fox(여우)'</span>라는 별명을 가지고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 베이스라이너 + 밸런스의 정석"</strong></p>
                <p>시너의 가장 큰 무기는 <strong>투어에서 가장 빠르고 묵직한 그라운드 스트로크</strong>입니다. 공을 때리는 임팩트 소리가 '펑'이 아닌 '짝' 소리가 날 정도로 정타율이 비현실적으로 높습니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🦊 시너의 3가지 "절대 무기"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>헤비급 펀치력:</strong> 포핸드와 백핸드 양쪽 날개 모두에서 대포알 같은 위닝샷을 때려냅니다. 스핀 양은 적지만 속도가 워낙 빨라 상대가 반응조차 못 합니다.</li>
                        <li><strong>스키 밸런스:</strong> 13세까지 촉망받는 스키 선수였습니다. 덕분에 급격한 방향 전환이나 미끄러운 코트에서도 중심을 잃지 않는 독보적인 하체 밸런스를 자랑합니다.</li>
                        <li><strong>리셋 버튼:</strong> 실수를 하거나 위기에 몰려도, 무표정한 얼굴로 금세 평정심을 되찾습니다. 멘탈 기복이 거의 없어 '로봇' 같다는 평가도 받습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '포핸드 (Forehand)', score: 9.5, description: '폭발적인 스피드와 파워를 겸비한 무기.' },
                { name: '백핸드 (Backhand)', score: 10, description: '투어 전체를 통틀어 가장 안정적이고 강력한 백핸드.' },
                { name: '스피드 (Speed)', score: 9, description: '긴 팔다리와 유연한 고관절을 이용한 수비.' },
                { name: '멘탈 (Mental)', score: 9.5, description: '나이답지 않은 냉철함과 침착한 승부사 기질.' },
                { name: '서브 (Serve)', score: 9, description: '폼 교정 후 비약적으로 발전하여 확실한 무기가 됨.' },
                { name: '체력 (Stamina)', score: 9, description: '5세트 접전도 표정 변화 없이 버텨내는 강인함.' }
            ],
            growthStory: `
                <p>이탈리아 북부 오스트리아 국경 근처의 산악 마을에서 태어났습니다. 어릴 적에는 테니스보다 <strong>스키 챔피언</strong>으로 더 유명했습니다.</p>
                <blockquote>
                    "스키는 한 번의 실수가 부상이나 탈락으로 이어지지만, 테니스는 실수를 해도 다음 포인트가 있다. 그래서 테니스를 택했다."
                </blockquote>
                <p>13세에 테니스로 전향하는 과감한 결단을 내렸고, 리카르도 피아티 코치의 지도를 받으며 급성장했습니다. 2019년 넥스트 제너레이션 파이널스 우승으로 혜성처럼 등장한 그는, 2024년 마침내 <span class="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-100 px-1 rounded">그랜드슬램 챔피언이자 세계 1위</span>의 자리에 올랐습니다.</p>
            `,
            signatureMatch: {
                title: '2024 호주 오픈 결승 vs 다닐 메드베데프',
                date: '2024. 01. 28',
                description: '그의 첫 그랜드슬램 우승 경기이자, 역대급 명승부. 처음 겪는 메이저 결승의 압박감 속에 세트 스코어 0-2로 뒤졌으나, 포기하지 않고 <strong>3-2로 대역전승</strong>을 거뒀습니다. 그의 챔피언 DNA를 전 세계에 각인시킨 순간입니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🥕 당근 소년단 (The Carota Boys)</div>
                    <p>시너는 경기 도중 힘을 내기 위해 당근을 통째로 씹어 먹는 모습이 포착되어 화제가 되었습니다. 이를 계기로 당근 코스튬을 입고 그를 응원하는 <strong>'Carota Boys(카로타 보이즈)'</strong>라는 공식 팬클럽이 생겼습니다.</p>
                </div>
                <p>또한 그는 명품 브랜드 <strong>구찌(Gucci)</strong>의 글로벌 앰버서더로 활동하며, 테니스 코트에 명품 보스턴백을 메고 들어오는 등 패션 아이콘으로서의 면모도 과시하고 있습니다.</p>
            `,
            recentForm: `
                <p><strong>"Sinner's Era (시너의 시대)"</strong></p>
                <p>2024 시즌은 '시너의 해'라고 해도 과언이 아닙니다. 호주 오픈 우승을 시작으로 로테르담, 마이애미, 할레, 신시내티 오픈 등 굵직한 대회를 휩쓸고 있습니다. 특히 도핑 논란이 있었음에도 흔들리지 않고 <span class="underline decoration-2 decoration-orange-400 underline-offset-2">US 오픈까지 제패</span>하며 실력으로 모든 것을 증명했습니다.</p>
            `,
            faq: [
                {
                    question: '야닉 시너는 왜 스키 선수에서 테니스 선수로 전향했나요?',
                    answer: '시너는 8세 때 이탈리아 스키 챔피언이었을 정도로 재능이 뛰어났습니다. 하지만 스키는 단 한 번의 실수로 경기가 끝나는 반면, 테니스는 경기 중 문제를 해결하고 역전할 기회가 있다는 점에 매력을 느껴 13세에 종목을 변경했습니다. 스키를 통해 다져진 하체 밸런스와 유연성은 지금 그의 가장 큰 무기가 되었습니다.'
                },
                {
                    question: '야닉 시너 응원단이 "당근(Carrot)" 옷을 입는 이유는 무엇인가요?',
                    answer: '2019년 비엔나 오픈 경기 도중, 벤치에서 바나나 대신 생당근을 아작아작 씹어 먹는 시너의 모습이 중계 카메라에 잡혔습니다. 이 독특하고 귀여운 모습에 반한 팬들이 자발적으로 당근 코스튬을 입고 응원하기 시작했고, 이제는 그를 상징하는 시그니처가 되었습니다.'
                },
                {
                    question: '야닉 시너가 이탈리아 테니스 역사에서 가지는 의미는?',
                    answer: '시너는 이탈리아 남자 테니스 역사상 최초의 세계 랭킹 1위이자, 1976년 이후 48년 만에 그랜드슬램 단식 우승을 차지한 남자 선수입니다. 축구에 열광하던 이탈리아에 테니스 붐을 일으킨 국민 영웅 대접을 받고 있습니다.'
                }
            ]
        }
    },
    // --- WTA Players ---
    'novak-djokovic': {
        name: '노박 조코비치', nameEn: 'Novak Djokovic', country: 'Serbia', countryFlag: '🇷🇸', image: '/images/players/novak-djokovic.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '테니스 역사상 가장 위대한 선수(GOAT). 무결점의 테크닉과 불굴의 정신력, 그리고 압도적인 유연성으로 그랜드슬램 최다 우승 기록을 보유하고 있습니다.',
        detailedProfile: {
            oneLineSummary: '테니스 150년 역사를 통틀어 가장 위대한 정복자, 숫자로 증명된 유일무이한 "GOAT".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🐐 반박 불가능한 역대 최강 (The GOAT)</div>
                    <p>노박 조코비치를 설명하는 데는 긴 말이 필요 없습니다. <strong>그랜드슬램 최다 우승(24회), 마스터스 1000 최다 우승(40회), ATP 파이널스 최다 우승(7회), 역대 최장기간 세계 랭킹 1위(428주 이상)</strong> 등 테니스의 거의 모든 주요 기록을 보유하고 있습니다.</p>
                </div>
                <p>페더러의 우아함과 나달의 투지 사이에서, 조코비치는 <span class="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-1 rounded font-bold">'완벽함(Perfection)'</span>이라는 단어로 정의됩니다. 어떤 상황에서도 무너지지 않는 강철 같은 멘탈과, 신체 능력을 극한으로 끌어올린 유연성은 그를 난공불락의 요새로 만들었습니다. 2024 파리 올림픽 금메달을 추가하며 마침내 <strong>커리어 골든 슬램</strong>을 완성했습니다.</p>
            `,
            playStyle: `
                <p><strong>"육각형의 정점 (Complete Player)"</strong></p>
                <p>조코비치는 뚜렷한 약점이 없는 '무결점 플레이어'입니다. 공격과 수비의 완벽한 조화, 정교한 리턴, 그리고 코트 구석구석을 찌르는 정밀함은 타의 추종을 불허합니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🧱 조코비치의 3가지 "절대 방어" 기술</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>신이 내린 리턴 (God-mode Return):</strong> 역사상 최고의 리터너로 꼽힙니다. 240km/h의 광속 서브조차 발 밑으로 떨어뜨려 공격권 자체를 무력화시킵니다.</li>
                        <li><strong>고무 인간 (Elastic Man):</strong> 발목이 꺾일 듯한 각도에서도 미끄러지며(Sliding) 공을 받아냅니다. 스파이더맨을 연상시키는 이 유연성은 수비 범위를 비현실적으로 넓혀줍니다.</li>
                        <li><strong>락 다운 모드 (Lock-down Mode):</strong> 중요한 순간이 오면 실수를 아예 하지 않는 로봇 모드로 변신합니다. 타이브레이크 승률 역대 1위가 이를 증명합니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '리턴 (Return)', score: 10, description: '역사상 최고의 리턴 능력 (만점 그 이상).' },
                { name: '백핸드 (Backhand)', score: 10, description: '수비와 공격 모두 완벽한 투어 최고의 투핸드.' },
                { name: '멘탈 (Mental)', score: 10, description: '관중 2만 명이 야유해도 흔들리지 않는 강심장.' },
                { name: '체력 (Stamina)', score: 10, description: '글루텐 프리로 완성된, 5시간을 뛰어도 지치지 않는 신체.' },
                { name: '수비 (Defense)', score: 10, description: '코트의 모든 공을 받아내는 통곡의 벽.' },
                { name: '서브 (Serve)', score: 9.5, description: '나이가 들수록 더욱 정교하고 강력해진 에이스 제조기.' }
            ],
            growthStory: `
                <p>세르비아 베오그라드에서 태어난 조코비치는 어린 시절 <span class="text-red-600 font-bold">전쟁의 공포(나토 공습)</span> 속에서 테니스를 배웠습니다. 방공호에서 대피하며 키운 생존 본능은 훗날 코트 위에서 누구에게도 지지 않는 불굴의 정신력이 되었습니다.</p>
                <blockquote>
                    "나는 전쟁통에서 자랐다. 죽음의 공포보다 더 두려운 것은 테니스 코트에 없다."
                </blockquote>
                <p>2010년, 원인을 알 수 없는 체력 저하로 고생하던 그는 글루텐 알레르기 진단을 받고 <span class="underline decoration-wavy decoration-green-500 underline-offset-4">식단을 완전히 바꿨습니다</span>. 그 후 2011년 시즌 43연승이라는 대기록과 함께 '페더러-나달'의 양강 체제를 깨뜨리며 1인 독재 시대를 열었습니다.</p>
            `,
            signatureMatch: {
                title: '2019 윔블던 결승 vs 로저 페더러',
                date: '2019. 07. 14',
                description: '테니스 역사상 가장 위대한 결승전 중 하나. 페더러의 우승을 바라는 관중들의 일방적인 응원 속에서, 조코비치는 <strong>매치 포인트 위기(15-40)를 두 번이나 극복</strong>하고 마지막 세트 타이브레이크 끝에 기적 같은 역전승을 거뒀습니다. 멘탈이 기술을 이긴 대표적인 경기입니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🃏 유쾌한 장난꾸러기 "Djoker"</div>
                    <p>조코비치의 별명 '조커(Djoker)'는 그의 이름과 유머러스한 성격을 합친 말입니다. 동료 선수들의 폼을 흉내 내거나, 볼키즈와 장난을 치는 등 코트 밖에서는 쇼맨십이 넘칩니다.</p>
                </div>
                <p>또한 그는 <strong>5개 국어(세르비아어, 영어, 이탈리아어, 독일어, 프랑스어)</strong>를 유창하게 구사하는 지성인이기도 합니다. 팬들을 위해 우승 소감을 현지 언어로 준비하는 그의 노력은 많은 존경을 받고 있습니다. 때로 백신 문제 등으로 논란의 중심에 서기도 하지만, 자신의 신념을 굽히지 않는 솔직함 또한 그의 매력입니다.</p>
            `,
            recentForm: `
                <p><strong>"나이는 숫자에 불과하다"</strong></p>
                <p>30대 후반의 나이에도 여전히 세계 최정상급 기량을 유지하고 있습니다. 2023년 메이저 3승을 휩쓸었고, 2024년에는 마지막 퍼즐이었던 <span class="text-yellow-600 font-bold">올림픽 금메달</span>까지 목에 걸며 커리어의 정점을 찍었습니다. 이제는 기록 경쟁을 넘어 '자신과의 싸움'을 하고 있습니다.</p>
            `,
            faq: [
                {
                    question: '노박 조코비치는 왜 "GOAT(역대 최고)"라고 불리나요?',
                    answer: '조코비치는 테니스 역사상 가장 중요한 기록들을 모두 보유하고 있기 때문입니다. 그랜드슬램 최다 우승(24회), 마스터스 1000 최다 우승(40회), ATP 파이널스 최다 우승(7회), 그리고 세계 랭킹 1위 유지 기간(428주) 등 모든 지표에서 경쟁자들을 압도합니다.'
                },
                {
                    question: '조코비치의 "글루텐 프리" 식단은 무엇인가요?',
                    answer: '조코비치는 밀가루 등에 포함된 글루텐을 섭취하면 체력이 급격히 떨어지는 체질입니다. 2010년 이를 발견한 후 빵, 피자, 파스타 등을 끊는 철저한 식단 관리를 시작했고, 이후 체력과 집중력이 비약적으로 상승하여 지금의 무적 모드를 완성했습니다. 그의 저서 "이기는 식단" 베스트셀러가 되기도 했습니다.'
                },
                {
                    question: '조코비치가 달성한 "커리어 골든 슬램"이란 무엇인가요?',
                    answer: '4대 메이저 대회(호주 오픈, 롤랑가로스, 윔블던, US 오픈) 우승과 올림픽 금메달을 모두 획득하는 것을 말합니다. 남자 단식 역사상 안드레 애거시, 라파엘 나달에 이어 조코비치가 역대 3번째로 이 위업을 달성했습니다 (2024 파리 올림픽).'
                }
            ]
        }
    },
    'daniil-medvedev': {
        name: '다닐 메드베데프', nameEn: 'Daniil Medvedev', country: 'Russia', countryFlag: '🇷🇺', image: '/images/players/daniil-medvedev.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '코트 위의 체스 마스터. 198cm의 장신에서 나오는 강력한 서브와 투어 최고의 수비력, 그리고 상대를 질식시키는 지능적인 경기 운영으로 빅3의 독주를 막아선 차세대 황제입니다.',
        detailedProfile: {
            oneLineSummary: '상대를 질식시키는 "코트 위의 체스 마스터", 빅3 시대를 끝낸 가장 지능적인 승부사.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🏆 빅3의 독주를 멈춰 세운 난공불락의 벽</div>
                    <p>다닐 메드베데프는 2021년 <strong>US 오픈 결승에서 노박 조코비치를 3-0으로 완파</strong>하며, 조코비치의 '캘린더 그랜드슬램' 대기록 달성을 저지한 주인공입니다. 이는 2000년대 이후 테니스 역사상 가장 충격적인 결승전 중 하나로 꼽힙니다.</p>
                </div>
                <p>그는 단순히 공을 세게 치는 것이 아니라, <span class="px-1 rounded bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 font-bold">'코트 위의 체스 마스터'</span>라는 별명처럼 상대의 수를 미리 읽고 가장 까다로운 코스로 공을 보내 실수를 유발합니다. 198cm의 큰 키에도 불구하고 투어 최고의 수비 범위와 유연성을 자랑하며, 2022년에는 조코비치, 페더러, 나달, 머레이 이외의 선수로는 18년 만에 세계 랭킹 1위에 등극했습니다.</p>
            `,
            playStyle: `
                <p><strong>"비정통적 수비형 카운터 펀처 (Unorthodox Counter Puncher)"</strong></p>
                <p>메드베데프의 테니스는 교과서와는 거리가 멉니다. 하지만 그 **비정통성(Unorthodox)**이 바로 그의 가장 큰 무기입니다. 베이스라인에서 5m 이상 뒤로 물러나 수비하다가, 기회가 오면 긴 팔을 이용해 채찍 같은 플랫 샷을 날립니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🐙 메드베데프의 3가지 "사기 유닛" 기술</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>딥 리턴 포지션 (Deep Return Position):</strong> 중계 화면 밖으로 나갈 정도로 뒤에서 리턴을 준비합니다. 이는 서브가 강한 선수들에게 시각적 압박을 주며, 물리적으로도 공을 끝까지 보고 칠 수 있게 해줍니다.</li>
                        <li><strong>문어 (The Octopus):</strong> 긴 팔다리로 코트 구석구석을 커버하는 능력 덕분에 붙은 별명입니다. 도저히 닿을 수 없을 것 같은 공을 받아넘겨 상대를 지치게 만듭니다.</li>
                        <li><strong>초저공 플랫 스트로크:</strong> 현대 테니스의 주류인 탑스핀 대신, 네트를 스치듯 낮게 깔리는 '레이저 샷'을 구사합니다. 바운드 후 깔려서 오기 때문에 상대가 공격 타이밍을 잡기 매우 어렵습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '수비 (Defense)', score: 10, description: '투어 역사상 가장 넓은 수비 범위를 자랑하는 통곡의 벽.' },
                { name: '전술 (Tactics)', score: 10, description: '상대의 멘탈과 전략을 완전히 무너뜨리는 두뇌 플레이.' },
                { name: '서브 (Serve)', score: 9.5, description: '200km/h를 쉽게 넘기는 플랫 서브와 예측 불가능한 세컨 서브.' },
                { name: '백핸드 (Backhand)', score: 9.5, description: '공격과 수비 밸런스가 완벽한, 그의 가장 믿을 수 있는 무기.' },
                { name: '포핸드 (Forehand)', score: 8.5, description: '폼은 특이하지만 타점 잡기가 까다롭고 실수 유발이 높음.' },
                { name: '멘탈 (Mental)', score: 9, description: '관중의 야유조차 에너지로 바꾸는 강철 멘탈 (가끔 폭주함).' }
            ],
            growthStory: `
                <p>러시아 모스크바에서 태어난 메드베데프는 어릴 적부터 승부욕이 남달랐습니다. <span class="font-semibold text-blue-700 dark:text-blue-400">수학 영재 학교(Lyceum of Physics and Mathematics)</span>를 다녔을 정도로 명석한 두뇌를 자랑하는데, 이는 그의 지능적인 플레이 스타일의 바탕이 되었습니다.</p>
                <blockquote>
                    "나는 재능이 없었다. 그래서 머리를 써야만 했다."
                </blockquote>
                <p>더 큰 무대에서 성장하기 위해 프랑스로 건너가 <strong>질 세바라(Gilles Cervara)</strong> 코치를 만난 것이 인생의 전환점이 되었습니다. 세바라 코치는 메드베데프의 독특한 폼을 고치려 하기보다 <span class="underline decoration-wavy decoration-blue-400 underline-offset-4">장점으로 승화시켰고</span>, 멘탈적인 성숙을 도왔습니다. 그 결과 2019년부터 기량이 만개하여 US 오픈 결승에 진출했고, 결국 <span class="bg-yellow-100 dark:bg-yellow-900/30 px-1 rounded">세계 1위의 자리</span>까지 올랐습니다.</p>
            `,
            signatureMatch: {
                title: '2021 US 오픈 결승 vs 노박 조코비치',
                date: '2021. 09. 12',
                description: '테니스 역사를 바꾼 경기. 당시 조코비치는 한 해 4개 메이저를 모두 우승하는 "캘린더 그랜드슬램" 달성을 눈앞에 두고 있었습니다. 하지만 메드베데프는 전 세계의 예상을 뒤엎고 <strong>세트 스코어 3-0 (6-4, 6-4, 6-4) 완승</strong>을 거뒀습니다. 서브와 스트로크, 멘탈 모든 면에서 "무결점" 조코비치를 압도한 완벽한 승리였습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">😈 미워할 수 없는 "솔직한 빌런"</div>
                    <p>메드베데프는 테니스 코트 위에서 가장 솔직한 선수입니다. 관중과 싸우고, 심판에게 따지지만, 경기 후 인터뷰에서는 누구보다 유쾌하고 논리정연하게 자신의 감정을 설명합니다.</p>
                </div>
                <p>그의 매력 포인트는 바로 <strong>'반전 매력'</strong>입니다. 코트 위에서는 냉철한 승부사지만, 코트 밖에서는 딸 바보 아빠이자 게임을 좋아하는 평범한 청년의 모습을 보여줍니다. 넷플릭스 다큐멘터리 '브레이크 포인트'를 통해 보여준 그의 지적이고 유머러스한 면모는 전 세계 수많은 팬들을 '입덕'시켰습니다.</p>
            `,
            recentForm: `
                <p><strong>"하드 코트의 지배자, 다시 정상을 노리다"</strong></p>
                <p>2023-2024 시즌에도 여전히 <span class="font-bold text-indigo-600 dark:text-indigo-400">강력한 우승 후보</span>입니다. 특히 2024년 호주 오픈에서 결승에 진출하며 하드 코트에서만큼은 누구에게도 지지 않는 경쟁력을 과시했습니다. 최근에는 자신의 약점이었던 클레이 코트와 잔디 코트에서도 성적을 내며 <span class="underline decoration-2 decoration-green-400 underline-offset-2">'올라운더'로 진화</span>하고 있습니다.</p>
            `,
            faq: [
                {
                    question: '다닐 메드베데프는 언제, 얼마나 오랫동안 세계 랭킹 1위를 유지했나요?',
                    answer: '다닐 메드베데프는 2022년 2월 28일, 노박 조코비치를 제치고 생애 최초로 ATP 세계 랭킹 1위에 등극했습니다. 이는 2004년 이후 18년 동안 지속된 이른바 "빅4(페더러, 나달, 조코비치, 머레이)"의 독주 체제를 깬 역사적인 사건이었습니다. 그는 총 16주 동안 1위 자리를 유지하며 차세대 황제의 자격을 증명했습니다.'
                },
                {
                    question: '다닐 메드베데프가 경기에서 실제로 사용하는 라켓 모델은 무엇인가요?',
                    answer: '메드베데프는 프랑스의 라켓 브랜드인 테크니화이버(Tecnifibre)의 "T-Fight 305 Isoflex" 모델을 사용합니다. 이 라켓은 컨트롤과 안정성에 특화되어 있어, 그의 플랫성 스트로크와 정교한 코스 공략을 완벽하게 뒷받침합니다. 그는 이 브랜드와 장기 계약을 맺고 있는 대표적인 메인 모델입니다.'
                },
                {
                    question: '다닐 메드베데프의 실제 키는 몇 cm이고, 플레이에 어떤 장점이 있나요?',
                    answer: '공식 프로필상 다닐 메드베데프의 키는 198cm (6피트 6인치)입니다. 테니스 선수 중에서도 장신에 속하지만, 큰 키에 비해 믿을 수 없을 정도로 유연한 움직임과 코트 커버 능력을 보여줍니다. 높은 타점에서 내리꽂는 서브와 긴 팔다리(윙스팬)를 이용한 "문어 수비"는 그의 신체 조건을 100% 활용한 결과입니다.'
                },
                {
                    question: '다닐 메드베데프는 메이저 대회(그랜드슬램)에서 우승한 적이 있나요?',
                    answer: '네, 메드베데프는 2021년 US 오픈 남자 단식 챔피언입니다. 결승에서 노박 조코비치를 세트 스코어 3-0으로 완파하며 생애 첫 메이저 타이틀을 획득했습니다. 이 외에도 호주 오픈 준우승 3회(2021, 2022, 2024), US 오픈 준우승 2회(2019, 2023)를 기록하는 등 하드 코트 메이저 대회에서 특히 강력한 모습을 보여주고 있습니다.'
                }
            ]
        }
    },
    'alexander-zverev': {
        name: '알렉산더 즈베레프', nameEn: 'Alexander Zverev', country: 'Germany', countryFlag: '🇩🇪', image: '/images/players/alexander-zverev.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '큰 키에서 나오는 강력한 서브와 세계 최고 수준의 투핸드 백핸드를 보유했습니다. 올림픽 금메달리스트이자 꾸준히 정상권을 지키는 독일의 에이스입니다.',
        detailedProfile: {
            oneLineSummary: '지옥에서 돌아온 "불굴의 사자", 올림픽 금메달리스트이자 가장 완벽한 백핸드의 소유자.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🦁 올림픽 금메달리스트 & 인간 승리의 아이콘</div>
                    <p>알렉산더 즈베레프는 2021 도쿄 올림픽에서 노박 조코비치의 골든 슬램을 저지하고 <strong>금메달</strong>을 목에 걸며 전성기를 맞이했습니다.</p>
                </div>
                <p>2022 롤랑가로스 4강전에서 입은 끔찍한 발목 부상으로 선수 생명이 위태로웠으나, 1년도 채 되지 않아 투어 최상위권으로 복귀하는 기적을 보여주었습니다. 또한 <strong>제1형 당뇨병</strong>을 앓고 있음에도 불구하고 경기 중 인슐린 주사를 맞아가며 세계 정상급 기량을 유지하는 그의 모습은 수많은 당뇨 환우들에게 희망이 되고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"빅 서버 + 공격적 베이스라이너"</strong></p>
                <p>198cm의 큰 키에서 뿜어져 나오는 220km/h 대의 강서브와, 투어 최고 수준의 양손 백핸드가 그의 확실한 무기입니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🛡️ 즈베레프의 3가지 "철벽" 기술</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>레이저 백핸드:</strong> 즈베레프의 백핸드는 공격과 수비 모든 면에서 완벽에 가깝습니다. 특히 크로스 코트 깊숙이 찌르는 앵글 샷은 알고도 못 막는 필살기입니다.</li>
                        <li><strong>스카이스크래퍼 서브:</strong> 2미터에 가까운 타점에서 내리꽂는 서브는 속도와 각도 모두 위협적입니다. 첫 서브가 터지는 날에는 브레이크가 거의 불가능합니다.</li>
                        <li><strong>무한 체력:</strong> 장신 선수임에도 불구하고 5세트 접전을 즐길 만큼 체력이 뛰어납니다. 긴 랠리 싸움에서 좀처럼 지치지 않습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '백핸드 (Backhand)', score: 10, description: '투어 최고의 양손 백핸드 중 하나 (월드 클래스).' },
                { name: '서브 (Serve)', score: 9.5, description: '압도적인 타점과 스피드 (단, 세컨 서브 기복 있음).' },
                { name: '체력 (Stamina)', score: 9.5, description: '부상 복귀 후 더욱 강해진 피지컬 괴물.' },
                { name: '포핸드 (Forehand)', score: 8.5, description: '강력하지만 가끔 빗맞는 경우가 있음.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '부상을 이겨내며 멘탈 또한 한 단계 성숙함.' },
                { name: '네트 플레이 (Net)', score: 8, description: '장신을 이용한 커버 범위가 넓음.' }
            ],
            growthStory: `
                <p>구소련 테니스 선수 출신 부모님 밑에서 자란 '테니스 금수저'입니다. 형 미샤 즈베레프 역시 프로 선수로 활약한 테니스 가문 출신입니다.</p>
                <p>주니어 시절부터 세계 1위를 달리며 엘리트 코스를 밟았고, 20세에 마스터스 1000 우승을 차지하며 일찌감치 차세대 주자로 낙점받았습니다. 그랜드슬램 결승 문턱에서 번번이 좌절하는 아픔도 겪었지만, 부상을 극복하고 돌아온 지금은 그 어느 때보다 우승에 근접해 있습니다.</p>
            `,
            signatureMatch: {
                title: '2021 도쿄 올림픽 4강 vs 노박 조코비치',
                date: '2021. 07. 30',
                description: '그 누구도 막을 수 없을 것 같았던 조코비치의 골든 슬램 꿈을 무너뜨린 경기입니다. 세트 스코어 0-1로 뒤지던 상황에서 믿을 수 없는 경기력으로 2-1 역전승을 거두며 <span class="text-yellow-500 font-bold">독일 테니스의 영웅</span>으로 등극했습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🐕 사자 머리의 "샤샤(Sascha)"</div>
                    <p>즈베레프의 애칭은 '샤샤'입니다. 흡사 사자의 갈기 같은 금발 머리와 훤칠한 외모 덕분에 여성 팬이 매우 많습니다. 코트장 밖에서는 반려견 '뢰빅'을 끔찍이 아끼는 애견인으로도 유명합니다.</p>
                </div>
                <p>팬 서비스가 좋기로 유명하며, 승리 후 카메라 렌즈에 하트나 감사의 메시지를 적는 것을 즐깁니다.</p>
            `,
            recentForm: `
                <p><strong>"완벽한 부활, 다시 정상을 향해"</strong></p>
                <p>부상 복귀 후 랭킹 10위권 밖으로 밀려났었으나, 무서운 속도로 랭킹 포인트를 쌓으며 다시 <span class="bg-blue-100 dark:bg-blue-900 px-1 rounded font-bold">Top 4</span>에 안착했습니다. 로마 마스터스 우승 등을 통해 클레이 코트에서도 강한 면모를 보이고 있어 언제든 메이저 우승이 가능한 상태입니다.</p>
            `,
            faq: [
                {
                    question: '알렉산더 즈베레프는 당뇨병을 앓고 있나요?',
                    answer: '네, 즈베레프는 3살 때부터 "제1형 당뇨병"을 앓고 있습니다. 경기 도중 벤치에서 혈당을 체크하고 인슐린 주사를 놓는 모습이 종종 포착됩니다. 그는 당뇨병 환자도 세계 최고의 운동선수가 될 수 있다는 것을 보여주기 위해 "알렉산더 즈베레프 재단"을 설립하여 당뇨 환우들을 돕고 있습니다.'
                },
                {
                    question: '즈베레프의 발목 부상은 어느 정도였나요?',
                    answer: '2022 롤랑가로스 나달과의 4강전에서 입은 부상은 오른쪽 발목 인대 3개가 모두 파열되는 심각한 부상이었습니다. 선수 생명이 끝날 수도 있다는 우려가 있었지만, 7개월간의 혹독한 재활 끝에 복귀하여 다시 세계 랭킹 2위까지 오르는 기적을 썼습니다.'
                },
                {
                    question: '즈베레프가 올림픽에서 획득한 메달은 무엇인가요?',
                    answer: '2020 도쿄 올림픽(2021년 개최) 남자 단식 "금메달"입니다. 4강에서 조코비치를 꺾고, 결승에서 카렌 하차노프를 완파하며 독일 남자 테니스 역사상 1992년 보리스 베커(복식) 이후 첫 금메달을 조국에 안겼습니다.'
                }
            ]
        }
    },
    'andrey-rublev': {
        name: '안드레이 루블레프', nameEn: 'Andrey Rublev', country: 'Russia', countryFlag: '🇷🇺', image: '/images/players/andrey-rublev.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '투어에서 가장 강력한 포핸드를 가진 선수 중 한 명. "Bweh"라는 기합 소리와 함께 매 포인트 전력을 다하는 파워풀한 공격 테니스를 구사합니다.',
        detailedProfile: {
            oneLineSummary: '영혼을 실어 치는 포핸드, 코트 위의 "인간 대포"이자 가장 순수한 열정의 아이콘.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🔥 "Bweh!" 기합 소리의 주인</div>
                    <p>안드레이 루블레프는 샷을 칠 때마다 내지르는 특유의 <strong>"Bweh(붸! or 뽜!)"</strong> 기합 소리로 유명합니다. 이는 그가 매 샷에 얼마나 많은 에너지를 쏟아붓는지를 보여주는 상징과도 같습니다.</p>
                </div>
                <p>루블레프의 경기를 볼 때는 포핸드로 공격을 시작하는 위치와 랠리의 템포를 살펴보세요. 우승 기록은 아래의 대회별 공식 자료에서 확인할 수 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"전력 투구 공격 테니스 (Full Power Aggression)"</strong></p>
                <p>루블레프의 테니스는 복잡하지 않습니다. <strong>"공이 오면, 부러질 듯 세게 친다."</strong> 이 단순한 전략을 세계 최고 수준으로 수행합니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">💣 루블레프의 3가지 "파괴 본능"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>기관총 포핸드:</strong> 쉴 새 없이 몰아치는 빠른 템포의 포핸드는 마치 기관총과 같습니다. 특히 인사이드-아웃 포핸드는 코트 구석을 정확히 찌르며 상대를 무너뜨립니다.</li>
                        <li><strong>좀비 체력:</strong> 매 포인트 100%의 힘을 쓰면서도 경기 내내 지치지 않는 엄청난 에너지 레벨을 유지합니다.</li>
                        <li><strong>직진 본능:</strong> 드롭샷이나 로브 같은 변칙 기술보다는, 정직하고 강력한 스트로크 대결을 선호합니다. 이는 상대에게 엄청난 압박감을 줍니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [],
            growthStory: `
                <p>러시아 모스크바에서 복싱 선수 출신 아버지와 테니스 코치 어머니 사이에서 태어났습니다. 테니스 레전드인 <strong>마라트 사핀</strong>을 동경하며 자랐고, 주니어 세계 랭킹 1위를 기록하며 일찍부터 재능을 인정받았습니다.</p>
                <p>2023년 4월 16일 몬테카를로 결승에서 홀게르 루네를 5-7, 6-2, 7-5로 꺾고 첫 ATP 마스터스 1000 우승을 차지했습니다. 이 기록은 해당 대회의 성적이며 현재 랭킹이나 이후 모든 시즌의 성적을 뜻하지 않습니다. <a href="https://www.atptour.com/en/news/rublev-rune-monte-carlo-2023-sunday-final" target="_blank" rel="noopener noreferrer">ATP의 2023년 결승 기록</a>에서 확인할 수 있습니다.</p>
            `,
            signatureMatch: {
                title: '2023 몬테카를로 마스터스 결승 vs 홀게르 루네',
                date: '2023. 04. 16',
                description: '생애 첫 마스터스 1000 시리즈 우승을 차지한 감동적인 경기. 3세트 1-4로 뒤지고 있던 절망적인 상황에서 포기하지 않고 끈질기게 따라붙어 대역전승을 거뒀습니다. 우승 직후 코트에 쓰러져 펑펑 우는 모습은 많은 팬들의 눈시울을 붉혔습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👶 코트 밖의 "순둥이"</div>
                    <p>경기 중에는 라켓을 부수고 소리를 지르는 '광전사' 같지만, 코트 밖에서는 팬들에게 한없이 친절하고 수줍음 많은 성격입니다. 원디렉션 멤버를 닮은 외모와 특유의 순수한 웃음소리 덕분에 아이돌급 인기를 누리고 있습니다.</p>
                </div>
                <p>다닐 메드베데프와는 절친한 사이이며, 메드베데프 딸의 대부(Godfather)이기도 합니다.</p>
            `,
            recentForm: `
                <p><strong>"마스터스 챔피언으로 진화"</strong></p>
                <p>이 문단은 실시간 경기력 평가가 아니라 과거 대회 기록입니다. 2023년 몬테카를로에서 첫 ATP 마스터스 1000 우승을 거뒀습니다. 현재 랭킹과 이후 경기 결과는 <a href="https://www.atptour.com/players/andrey-rublev/re44/overview" target="_blank" rel="noopener noreferrer">ATP 공식 선수 프로필</a>에서 확인하세요.</p>
            `,
            faq: [
                {
                    question: '루블레프의 "Bweh" 소리는 무엇인가요?',
                    answer: '루블레프가 공을 칠 때 내는 특유의 기합 소리입니다. 의도적으로 내는 것은 아니고 힘을 쓸 때 자연스럽게 나오는 소리라고 하는데, 팬들 사이에서는 그를 상징하는 시그니처 사운드가 되어 "Bweh"라는 밈(Meme)이 탄생했습니다.'
                },
                {
                    question: '루블레프의 "8강 징크스"란 무엇인가요?',
                    answer: '과거 메이저 대회 8강 성적을 두고 쓰인 표현입니다. 이를 선수의 현재 성적이나 심리 상태에 대한 진단으로 보지 않습니다. 최신 라운드별 기록은 ATP와 각 대회의 공식 결과를 확인해야 합니다.'
                },
                {
                    question: '루블레프와 메드베데프는 얼마나 친한가요?',
                    answer: '둘은 어릴 때부터 함께 테니스를 치며 자란 러시아 국가대표 절친입니다. 루블레프는 메드베데프의 첫째 딸 알리사의 대부(Godfather)가 되어주었을 정도로 가족 같은 사이입니다.'
                }
            ]
        }
    },
    'stefanos-tsitsipas': {
        name: '스테파노스 치치파스', nameEn: 'Stefanos Tsitsipas', country: 'Greece', countryFlag: '🇬🇷', image: '/images/players/stefanos-tsitsipas.png', gender: 'male', plays: 'Right-handed', backhand: 'One-handed',
        longBio: '그리스의 테니스 신. 우아한 원핸드 백핸드와 공격적인 포핸드, 그리고 네트 플레이까지 갖춘 올라운드 플레이어입니다.',
        detailedProfile: {
            oneLineSummary: '그리스 조각상 같은 외모와 우아한 원핸드 백핸드, 스타성을 겸비한 "그리스의 신".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🏛️ 원핸드 백핸드의 자존심 </div>
                    <p>스테파노스 치치파스는 현대 테니스에서 멸종 위기에 처한 <strong>'원핸드 백핸드'</strong>의 명맥을 잇는 대표적인 스타입니다. 로저 페더러를 연상시키는 우아한 폼과 공격적인 네트 플레이로 '가장 아름다운 테니스를 하는 선수' 중 한 명으로 꼽힙니다.</p>
                </div>
                <p>193cm의 큰 키와 긴 머리카락, 조각 같은 외모로 <strong>'그리스의 신(Greek God)'</strong>이라는 별명을 가지고 있습니다. 코트 안에서는 파워풀한 올라운더이며, 코트 밖에서는 철학적인 생각을 즐기는 유튜브 크리에이터로서 독특한 매력을 발산합니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 올코트 플레이어 (Aggressive All-Court Player)"</strong></p>
                <p>강력한 포핸드를 바탕으로 네트 점령을 즐기는 호쾌한 스타일입니다. 베이스라인에 머물기보다, 기회가 오면 앞으로 전진하여 발리로 끝내는 것을 선호합니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🔱 치치파스의 3가지 "신성한 무기"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>헤비 톱스핀 포핸드:</strong> 치치파스의 주득점원입니다. 높은 타점에서 감아치는 묵직한 포핸드는 특히 클레이 코트에서 엄청난 바운드를 만들어내며 상대를 괴롭힙니다.</li>
                        <li><strong>네트 러시:</strong> 복식을 병행하며 다져진 발리 감각이 일품입니다. 서브 앤 발리나 어프로치 샷 후 네트 대시는 그의 트레이드마크입니다.</li>
                        <li><strong>예술적인 백핸드:</strong> 그의 원핸드 백핸드는 보는 이들의 탄성을 자아냅니다. 다운더라인 백핸드 위너가 터지는 날에는 그 누구도 그를 막을 수 없습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '포핸드 (Forehand)', score: 9.5, description: '가장 강력하고 믿을 수 있는 주무기.' },
                { name: '서브 (Serve)', score: 9, description: '190cm가 넘는 키에서 나오는 위력적인 서브.' },
                { name: '네트 플레이 (Net)', score: 9, description: '과감한 대시와 부드러운 터치 (복식 랭커급).' },
                { name: '체력 (Stamina)', score: 8.5, description: '5세트 접전도 버텨내지만 후반 집중력이 아쉬움.' },
                { name: '멘탈 (Mental)', score: 7.5, description: '중요한 순간에 흔들리거나 부모님 코칭 이슈가 있음.' },
                { name: '백핸드 (Backhand)', score: 8, description: '아름답지만 타점이 높거나 빠른 공에 취약함.' }
            ],
            growthStory: `
                <p>그리스인 아버지와 러시아 테니스 선수 출신 어머니(율리아 살니코바) 사이에서 태어났습니다. 3살 때부터 라켓을 잡았으며, 어릴 적 바다에서 익사할 뻔한 위기를 겪은 뒤 "테니스를 칠 수 있는 매 순간이 신의 축복"이라는 마인드를 갖게 되었다고 합니다.</p>
                <p>2018년 넥스트 제너레이션 파이널스 우승을 시작으로, 2019년 ATP 파이널스 최연소 우승을 차지하며 세계적인 스타로 발돋움했습니다. 2021년 롤랑가로스 결승에 진출하며 그리스 테니스 역사를 새로 썼습니다.</p>
            `,
            signatureMatch: {
                title: '2019 호주 오픈 16강 vs 로저 페더러',
                date: '2019. 01. 20',
                description: '치치파스의 이름을 전 세계에 알린 경기. 자신의 우상인 "테니스 황제" 페더러를 상대로 4세트 타이브레이크 접전 끝에 3-1 역전승을 거두며 세대교체의 신호탄을 쏘아 올렸습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">📹 "테니스 철학자"이자 유튜버</div>
                    <p>치치파스는 유튜브 채널을 직접 운영하며 여행 브이로그와 자신의 철학이 담긴 영상을 올리는 것으로 유명합니다. 팬들은 그의 영상미와 독특한 감성에 열광합니다.</p>
                </div>
                <p>동료 선수인 파울라 바도사와의 공개 연애(커플명: Tsitsidosa)로도 화제를 모았으며, 테니스계의 '비주얼 커플'로 많은 사랑과 관심을 받고 있습니다.</p>
            `,
            recentForm: `
                <p><strong>"부활을 꿈꾸는 그리스 신"</strong></p>
                <p>한동안 부상과 폼 저하로 랭킹 10위권 밖으로 밀려나기도 했으나, 2024년 <strong>몬테카를로 마스터스 우승</strong>으로 화려하게 부활했습니다. 자신이 가장 좋아하는 클레이 코트 시즌에 특히 강한 모습을 보이며 다시금 메이저 우승에 도전하고 있습니다.</p>
            `,
            faq: [
                {
                    question: '치치파스는 왜 "원핸드 백핸드"를 사용하나요?',
                    answer: '치치파스는 8살 때 코치와 상의 끝에 원핸드 백핸드를 선택했습니다. 그는 "원핸드 백핸드가 투핸드보다 더 자연스럽고 아름답게 느껴졌다"고 말했습니다. 그의 우상인 로저 페더러와 피트 샘프라스의 영향도 컸다고 합니다.'
                },
                {
                    question: '치치파스의 어머니도 테니스 선수였나요?',
                    answer: '네, 그의 어머니 율리아 살니코바(Julia Salnikova)는 소련 국가대표 테니스 선수 출신입니다. 그녀 역시 원핸드 백핸드를 구사했으며, 치치파스의 테니스 재능은 어머니로부터 물려받았다고 해도 과언이 아닙니다. 할아버지인 세르게이 살니코프는 올림픽 금메달을 딴 소련의 전설적인 축구 선수였습니다.'
                },
                {
                    question: '치치파스의 유튜브 채널에는 어떤 영상이 올라오나요?',
                    answer: '그는 테니스 훈련 영상보다는 주로 여행 브이로그, 드론 촬영 영상, 그리고 자신의 인생 철학을 담은 독백 형식의 영상을 올립니다. 영상 편집 실력이 수준급이며, 테니스 선수가 아닌 "크리에이터 스테파노스"로서의 면모를 볼 수 있습니다.'
                }
            ]
        }
    },
    'casper-ruud': {
        name: '카스페르 루드', nameEn: 'Casper Ruud', country: 'Norway', countryFlag: '🇳🇴', image: '/images/players/casper-ruud.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '노르웨이 테니스의 새 역사를 쓰고 있는 선수. 나달 아카데미 출신답게 클레이 코트에서 특히 강하며, 엄청난 회전량의 포핸드 탑스핀이 주무기입니다.',
        detailedProfile: {
            oneLineSummary: '나달의 수제자이자 성실함의 아이콘, 클레이 코트 위의 "북유럽 신사".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🤴 노르웨이의 국민 영웅</div>
                    <p>카스페르 루드는 테니스 불모지였던 노르웨이에서 혜성처럼 등장한 슈퍼스타입니다. 노르웨이 역사상 최초의 ATP 투어 우승, 그랜드슬램 결승 진출, 세계 랭킹 2위 등 <strong>조국의 모든 테니스 기록을 혼자서 경신</strong>하고 있습니다.</p>
                </div>
                <p>라파엘 나달 아카데미 출신답게 나달을 연상시키는 <strong>헤비 탑스핀 포핸드</strong>를 구사하며, 투어에서 가장 매너 좋은 선수에게 수여하는 '스테판 에드베리 스포츠맨십 상'을 수상할 정도로 인성 또한 훌륭한 "무결점 신사"입니다.</p>
            `,
            playStyle: `
                <p><strong>"클레이 스페셜리스트 + 베이스라이너"</strong></p>
                <p>루드의 가장 큰 무기는 단연 <strong>포핸드</strong>입니다. 나달 다음으로 많은 분당 회전수(RPM)를 기록할 정도로 공이 묵직하게 튀어 올라 상대를 괴롭힙니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🌪️ 루드의 3가지 "승리 공식"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>헤비 탑스핀 포핸드:</strong> 그의 트레이드마크입니다. 높은 탄도로 베이스라인 깊숙이 떨어지는 공은 상대방을 뒤로 밀어내며 공격 기회를 만듭니다.</li>
                        <li><strong>강철 체력:</strong> 클레이 코트 특성상 긴 랠리가 많은데, 루드는 5세트 내내 지치지 않는 엄청난 지구력을 자랑합니다.</li>
                        <li><strong>자신감 있는 서브:</strong> 스피드만 빠른 것이 아니라, 킥 서브를 적절히 섞어 상대를 코트 밖으로 밀어내는 지능적인 서브 게임을 운영합니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '포핸드 (Forehand)', score: 10, description: '나달의 향기가 느껴지는 강력한 헤비 탑스핀.' },
                { name: '체력 (Stamina)', score: 9.5, description: '5세트 랠리 싸움에서 절대 밀리지 않는 강철 체력.' },
                { name: '멘탈 (Mental)', score: 9, description: '심판에게 항의조차 잘 하지 않는 침착함의 대명사.' },
                { name: '스피드 (Speed)', score: 8.5, description: '클레이 코트에서의 풋워크는 최상급.' },
                { name: '서브 (Serve)', score: 8.5, description: '파워보다는 높은 성공률과 코스 선택이 돋보임.' },
                { name: '백핸드 (Backhand)', score: 8, description: '안정적이지만 결정력은 포핸드에 비해 평범함.' }
            ],
            growthStory: `
                <p>전직 프로 테니스 선수(최고 랭킹 39위)였던 아버지 크리스티안 루드의 지도를 받으며 '테니스 DNA'를 물려받았습니다. 더 큰 성장을 위해 스페인 마요르카의 <strong>라파엘 나달 아카데미</strong>로 유학을 떠났고, 그곳에서 나달과 함께 훈련하며 기량이 급성장했습니다.</p>
                <p>초기에는 "클레이 코트에서만 잘한다"는 편견이 있었으나, 2022 US 오픈(하드 코트) 준우승을 차지하며 코트를 가리지 않는 올라운드 플레이어로서의 가능성을 입증했습니다.</p>
            `,
            signatureMatch: {
                title: '2022 프랑스 오픈 4강 vs 마린 칠리치',
                date: '2022. 06. 03',
                description: '노르웨이 선수 최초로 그랜드슬램 결승 진출을 확정 지은 역사적인 경기. 베테랑 칠리치의 강력한 공격을 끈질긴 수비와 포핸드 역습으로 무력화시키며 3-1 역전승을 거두고, 자신의 우상 나달과 결승에서 만날 자격을 얻었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">⛳ 골프를 사랑하는 테니스 선수</div>
                    <p>루드는 투어 내에서 소문난 '골프광'입니다. "은퇴 후에는 프로 골퍼가 되고 싶다"고 농담할 정도로 골프 실력이 수준급이며, 인스타그램 계정을 따로 운영할 정도입니다.</p>
                </div>
                <p>잘생긴 외모와 젠틀한 매너 덕분에 여성 팬이 많으며, 넷플릭스 다큐멘터리에서도 성실하고 가정적인 모습으로 호감도를 높였습니다.</p>
            `,
            recentForm: `
                <p><strong>"클레이의 제왕을 향해"</strong></p>
                <p>2022, 2023 프랑스 오픈 2년 연속 준우승을 차지하며 '나달 옆자리'를 위협하는 클레이 강자로 자리 잡았습니다. 2024년 바르셀로나 오픈에서 생애 가장 큰 타이틀(ATP 500)을 획득하며 커리어 하이를 경신했고, 늘 메이저 우승 후보로 거론됩니다.</p>
            `,
            faq: [
                {
                    question: '카스페르 루드는 라파엘 나달 아카데미 출신인가요?',
                    answer: '네, 루드는 2018년부터 스페인 마요르카에 있는 "라파엘 나달 아카데미"에서 훈련하고 있습니다. 나달과 자주 연습 경기를 하며 그의 강력한 탑스핀과 멘탈 관리법을 전수받았고, 이를 통해 세계적인 선수로 성장할 수 있었습니다.'
                },
                {
                    question: '루드는 왜 클레이 코트에서 강한가요?',
                    answer: '그의 주무기인 "헤비 탑스핀 포핸드"가 클레이 코트와 완벽한 궁합을 자랑하기 때문입니다. 클레이 코트는 공이 바닥에 닿은 후 높이 튀어 오르는데, 루드의 회전 많은 공은 상대의 어깨 높이까지 튀어 올라 리턴하기 매우 어렵게 만듭니다.'
                },
                {
                    question: '루드의 아버지도 유명한 선수였나요?',
                    answer: '네, 아버지 크리스티안 루드는 1990년대에 활동한 노르웨이 테니스의 전설입니다. 세계 랭킹 39위까지 올랐던 훌륭한 선수였지만, 아들인 카스페르가 그 모든 기록을 넘어서며 "청출어람"의 표본이 되었습니다. 현재는 아들의 코치로 함께 투어를 다니고 있습니다.'
                }
            ]
        }
    },
    'alex-de-minaur': {
        name: '알렉스 드 미노', nameEn: 'Alex de Minaur', country: 'Australia', countryFlag: '🇦🇺', image: '/images/players/alex-de-minaur.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '스피드 데몬(Speed Demon)이라는 별명처럼 투어에서 가장 빠른 발을 가진 선수로 평가받으며, 끈질긴 수비와 카운터 펀치로 상대를 지치게 만듭니다.',
        detailedProfile: {
            oneLineSummary: '그랜드슬램 우승 후보들을 사냥하는 "거인 킬러", 코트 위에서 가장 빠른 사나이.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🏎️ "스피드 데몬(Speed Demon)"</div>
                    <p>알렉스 드 미노의 트레이드마크는 <strong>타의 추종을 불허하는 스피드</strong>입니다. 도저히 잡을 수 없을 것 같은 공을 기어코 쫓아가 받아넘기는 그의 플레이는 상대방에게 "벽을 상대하는 것 같다"는 절망감을 줍니다.</p>
                </div>
                <p>183cm, 69kg의 왜소한 체격에도 불구하고 조코비치, 나달, 알카라스 등 거물급 선수들을 차례로 격파하며 <strong>'거인 킬러(Giant Killer)'</strong>로서 명성을 떨치고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"최고의 수비형 카운터 펀처"</strong></p>
                <p>드 미노의 테니스는 '발'로 합니다. 탁월한 코트 커버리지를 바탕으로 상대의 실수를 유도하고, 기습적인 카운터 샷으로 득점합니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">😈 드 미노의 3가지 "악마적 능력"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>미친 발빠름:</strong> 농담이 아니라 정말 투어에서 제일 빠릅니다. 드롭샷 수비, 좌우 커버 모든 면에서 만점입니다.</li>
                        <li><strong>플랫 샷:</strong> 네트를 스치듯 낮게 깔리는 플랫성 스트로크는 바운드 후에도 낮게 깔려, 키 큰 선수들이 치기 매우 까다롭습니다.</li>
                        <li><strong>리턴 에이스:</strong> 빠른 반사 신경으로 서브를 예측하고, 리턴부터 공격적으로 밀어붙여 상대의 서브 게임을 브레이크합니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '스피드 (Speed)', score: 10, description: 'ATP 투어 공식 "가장 빠른 선수" 중 한 명.' },
                { name: '체력 (Stamina)', score: 9.5, description: '5세트 내내 전력 질주가 가능한 무한 동력.' },
                { name: '멘탈 (Mental)', score: 9, description: '절대 포기하지 않는 끈질긴 승부 근성.' },
                { name: '리턴 (Return)', score: 9, description: '상대의 서브 게임을 가장 잘 깨는 선수 중 하나.' },
                { name: '백핸드 (Backhand)', score: 8.5, description: '안정적이고 견고한 수비의 핵심.' },
                { name: '파워 (Power)', score: 7, description: '스피드로 커버하지만 결정적인 한 방 파워는 아쉬움.' }
            ],
            growthStory: `
                <p>우루과이인 아버지와 스페인인 어머니 사이에서 호주 시드니에서 태어났습니다. 어릴 적 스페인으로 이주하여 클레이와 하드 코트를 모두 경험하며 자랐습니다.</p>
                <p>주니어 시절 왜소한 체격 때문에 "프로에서 성공하기 힘들 것"이라는 편견이 있었지만, 호주의 전설 <strong>레이튼 휴이트</strong>가 그의 재능을 알아보고 멘토를 자처하며 급성장했습니다. 휴이트의 투지와 끈기를 그대로 물려받아 '리틀 휴이트'로 불리기도 합니다.</p>
            `,
            signatureMatch: {
                title: '2023 유나이티드 컵 vs 라파엘 나달',
                date: '2023. 01. 02',
                description: '자신의 홈 그라운드인 호주에서 "클레이의 황제" 나달을 꺾은 인생 경기. 1세트를 내주었지만 포기하지 않고 끈질기게 물고 늘어져 2-1 역전승을 거두며 전 세계에 자신의 이름을 각인시켰습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">💕 테니스계의 공식 커플</div>
                    <p>영국의 미녀 테니스 스타 <strong>케이티 볼터(Katie Boulter)</strong>와 공개 연애 중입니다. 윔블던 등 주요 대회에서 서로의 경기를 응원하는 모습이 자주 포착되며 팬들의 부러움을 사고 있습니다.</p>
                </div>
                <p>경기 중에는 표정 변화 없는 '악마(Demon)' 같지만, 팬 서비스가 매우 좋고 인터뷰에서는 늘 겸손한 태도를 보여 '호감형 선수'로 통합니다.</p>
            `,
            recentForm: `
                <p><strong>"Top 10의 자격 증명"</strong></p>
                <p>2024년 들어 더욱 공격적인 테니스를 장착하며 커리어 하이(세계 랭킹 10위 진입)를 경신했습니다. 프랑스 오픈 8강, 윔블던 8강 등 메이저 대회에서도 꾸준히 성적을 내며 '반짝 스타'가 아님을 증명했습니다.</p>
            `,
            faq: [
                {
                    question: '알렉스 드 미노의 별명 "Demon"은 무슨 뜻인가요?',
                    answer: '그의 성 "de Minaur"의 발음이 "Demon(악마)"과 비슷해서 붙여진 별명입니다. 또한 코트 위에서 지치지 않고 상대를 끈질기게 괴롭히는 플레이 스타일과도 잘 어울려 팬들이 애칭으로 부르고 있습니다.'
                },
                {
                    question: '드 미노와 케이티 볼터는 언제부터 사귀었나요?',
                    answer: '두 선수는 2020년부터 교제를 시작한 것으로 알려져 있습니다. 드 미노가 우승 후 카메라 렌즈에 볼터의 이니셜 "KT"를 적는 등 남다른 애정을 과시하며 테니스계의 대표적인 장수 커플로 사랑받고 있습니다.'
                },
                {
                    question: '드 미노는 호주 선수인가요 스페인 선수인가요?',
                    answer: '국적은 "호주(Australia)"입니다. 하지만 스페인 마드리드에서 오랜 기간 거주하며 훈련했기 때문에 스페인어에도 능통하고 클레이 코트에도 익숙합니다. 데이비스 컵 등 국가대항전에는 항상 호주 대표로 출전하여 엄청난 애국심을 보여줍니다.'
                }
            ]
        }
    },
    'taylor-fritz': {
        name: '테일러 프리츠', nameEn: 'Taylor Fritz', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/taylor-fritz.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '미국 남자 테니스의 에이스. 강력한 서브와 파워풀한 포핸드를 앞세운 전형적인 공격형 스타일로, 홈 그라운드인 미국 대회에서 특히 강합니다.',
        detailedProfile: {
            oneLineSummary: '미국 테니스의 자존심이자 에이스, 강력한 서브와 포핸드로 무장한 "미스터 아메리카".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇺🇸 미국 테니스의 부활을 이끄는 에이스</div>
                    <p>앤디 로딕 이후 끊겼던 '미국 남자 테니스 챔피언'의 계보를 잇는 선두주자입니다. 2022년 인디언 웰스 결승에서 부상을 안고도 라파엘 나달을 꺾으며 우승, 미국 팬들에게 강렬한 희망을 선사했습니다.</p>
                </div>
                <p>큰 키와 수려한 외모, 그리고 넷플릭스 다큐멘터리 '브레이크 포인트'의 주역으로 활약하며 대중적인 인지도가 매우 높습니다. 그의 경기는 항상 홈 관중의 열광적인 응원과 함께합니다.</p>
            `,
            playStyle: `
                <p><strong>"전형적인 아메리칸 하드 히터"</strong></p>
                <p>강력한 서브와 포핸드 한 방으로 경기를 끝내는 화끈한 스타일입니다. 과거에는 수비가 약점이었으나, 최근에는 백핸드 랠리와 수비력도 크게 향상되었습니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🔨 프리츠의 3가지 "스매싱 포인트"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>레이저 포핸드:</strong> 플랫하게 쫙 깔려 나가는 포핸드 위너는 그의 트레이드마크입니다. 타점이 잡히면 주저 없이 때립니다.</li>
                        <li><strong>캐논 서브:</strong> 시속 220km를 넘나드는 서브는 위기 순간마다 에이스를 만들어냅니다.</li>
                        <li><strong>백핸드 크로스:</strong> 랠리 싸움에서 버티는 힘이 좋아졌으며, 상대의 실수를 유도하는 견고함을 갖췄습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '포핸드 (Forehand)', score: 9.5, description: '미국 선수 특유의 파워풀한 포핸드.' },
                { name: '서브 (Serve)', score: 9.5, description: '투어 최상위권의 서브 능력.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '부상을 참고 뛰는 투혼과 집중력.' },
                { name: '백핸드 (Backhand)', score: 8.5, description: '약점에서 준수한 무기로 성장.' },
                { name: '네트 플레이 (Net)', score: 7.5, description: '아직은 발전이 필요한 부분.' },
                { name: '스피드 (Speed)', score: 8, description: '체격에 비해 나쁘지 않은 기동력.' }
            ],
            growthStory: `
                <p>전 테니스 선수였던 어머니(캐시 메이, 전 세계 10위)의 영향으로 자연스럽게 테니스를 접했습니다. 주니어 시절부터 미국 내 랭킹 1위를 다투며 엘리트 코스를 밟았습니다.</p>
                <p>2015년 US 오픈 주니어 우승 이후 프로에 데뷔했으나, 잠시 정체기를 겪기도 했습니다. 하지만 2022년 인디언 웰스 우승을 기점으로 기량이 만개하여 Top 5까지 진입했습니다.</p>
            `,
            signatureMatch: {
                title: '2022 인디언 웰스 마스터스 결승 vs 라파엘 나달',
                date: '2022. 03. 20',
                description: '발목 부상 때문에 코치진이 기권을 권유했으나, "이 경기를 뛰지 않으면 평생 후회할 것 같다"며 출전을 강행했습니다. 결국 전승 행진을 달리던 나달을 2-0으로 꺾고 우승하며 영화 같은 스토리를 완성했습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">📸 최고의 "인플루언서 커플"</div>
                    <p>그의 여자친구 <strong>모건 리들(Morgan Riddle)</strong>은 유명한 패션 인플루언서로, 테니스 투어의 비하인드 스토리를 SNS에 공유하며 젊은 층을 테니스로 끌어들이는 데 큰 공을 세우고 있습니다. 프리츠와 함께 '테니스계의 바비 & 켄'으로 불립니다.</p>
                </div>
                <p>넷플릭스 다큐멘터리에서 보여준 솔직한 모습과 게임(e스포츠)을 좋아하는 '너드' 같은 반전 매력도 인기 요인입니다.</p>
            `,
            recentForm: `
                <p><strong>"메이저 우승을 향한 도전"</strong></p>
                <p>하드 코트에서는 그 누구와 붙어도 이길 수 있는 경쟁력을 갖췄습니다. 2024년 호주 오픈 8강 진출 등 메이저 대회에서 꾸준히 성적을 내고 있으며, 이제는 우승 트로피를 노리고 있습니다.</p>
            `,
            faq: [
                {
                    question: '프리츠는 인디언 웰스 결승 때 정말 부상이었나요?',
                    answer: '네, 사실입니다. 결승 당일 아침 발목 통증이 너무 심해 걷기조차 힘들었다고 합니다. 코치진은 기권을 강력히 권했지만 프리츠가 고집을 부려 진통제를 맞고 출전했고, 기적 같은 승리를 거뒀습니다.'
                },
                {
                    question: '프리츠의 여자친구는 누구인가요?',
                    answer: '그의 여자친구는 모건 리들(Morgan Riddle)입니다. 틱톡과 유튜브에서 테니스 패션과 투어 라이프를 소개하는 콘텐츠로 유명하며, 테니스를 잘 모르는 젊은 세대에게 테니스를 알리는 홍보대사 역할을 톡톡히 하고 있습니다.'
                },
                {
                    question: '프리츠는 게임을 좋아하나요?',
                    answer: '네, 그는 소문난 "게이머"입니다. 훈련이 없을 때는 리그 오브 레전드, 포트나이트 등 비디오 게임을 즐기며 스트레스를 푼다고 합니다. 심지어 대회 중에도 게임 장비를 챙겨 다닐 정도입니다.'
                }
            ]
        }
    },
    'hubert-hurkacz': {
  "name": "후베르트 후르카츠",
  "nameEn": "Hubert Hurkacz",
  "country": "Poland",
  "countryFlag": "🇵🇱",
  "gender": "male",
  "plays": "Right-handed",
  "backhand": "Two-handed",
  "longBio": "후베르트 후르카츠는 폴란드의 테니스 선수입니다. 2021년 마이애미·2023년 상하이 우승과 2021년 윔블던 4강을 살펴보고, 두 결승의 구체적인 전환 장면을 공식 대회 기록으로 읽습니다.",
  "detailedProfile": {
    "oneLineSummary": "마이애미와 상하이 결승의 전환 장면, 윔블던 4강으로 읽는 후르카츠의 주요 경력.",
    "whyNotable": "<p>후베르트 후르카츠의 주요 경력은 마스터스급 대회 우승과 그랜드슬램 4강으로 나누어 볼 수 있습니다. 마스터스 우승을 그랜드슬램 우승으로 바꾸어 읽지 않는 것이 첫 출발입니다. 아래에서는 확인 가능한 세 대회 기록과 두 결승의 전환 장면을 연결합니다.</p><p>대회 기록은 성적을 확인하는 자료이고, 한 장면에 대한 해석은 별도입니다. 결정적인 포인트가 있었다는 사실만으로 선수의 성격이나 모든 경기에서의 위기 대응 능력을 수치화하지 않습니다.</p>",
    "playStyle": "<p>2021년 마이애미 결승은 최종 스코어만으로는 보이지 않는 장면을 보여줍니다. <a href=\"https://www.miamiopen.com/latest-news/hurkacz-keeps-shining-in-florida-with-miami-open-title/\" target=\"_blank\" rel=\"noopener noreferrer\">대회 공식 결승 보도</a>에 따르면 첫 세트 6-5에서 시너가 세트를 마무리할 서브 게임을 맞았지만, 후르카츠가 브레이크로 6-6을 만들고 타이브레이크를 가져갔습니다.</p><p>이 기록으로 확인할 수 있는 것은 그 세트의 흐름입니다. 어떤 리턴 코스와 랠리 선택이 효과적이었는지는 해당 포인트를 직접 보아야 합니다. “강한 서브로 모든 위기를 해결했다”는 식으로 경기 전체의 특징을 덧붙이지 않습니다.</p><p>경기 영상을 볼 때는 첫 세트 5-6 리턴 게임과 뒤의 타이브레이크를 나누어 관찰해 보세요. 리턴이 들어간 위치, 다음 타구를 만난 위치, 상대 실수 또는 자신의 득점으로 끝났는지를 기록합니다. 이는 특정 장면을 다시 읽는 방법이며 이 페이지가 전체 포인트를 분석한 통계 결과는 아닙니다.</p>",
    "hexagonStats": [],
    "growthStory": "<div class=\"table-wrapper\" role=\"region\" aria-label=\"후르카츠 주요 대회 기록\" tabindex=\"0\"><table><caption class=\"sr-only\">확인한 주요 대회 기록</caption><thead><tr><th scope=\"col\">시기·대회</th><th scope=\"col\">확인한 성적</th><th scope=\"col\">구분할 의미</th></tr></thead><tbody><tr><th scope=\"row\">2021년 마이애미</th><td>시너와의 결승에서 7-6(4), 6-4 승리</td><td>첫 마스터스급 단식 우승</td></tr><tr><th scope=\"row\">2021년 윔블던</th><td>페더러와의 8강 통과 후 4강 진출</td><td>이 대회의 우승 경력과 구분</td></tr><tr><th scope=\"row\">2023년 상하이</th><td>루블레프와의 결승에서 6-3, 3-6, 7-6(8) 승리</td><td>당시 두 번째 마스터스 1000 단식 우승</td></tr></tbody></table></div><p><a href=\"https://www.miamiopen.com/latest-news/hurkacz-keeps-shining-in-florida-with-miami-open-title/\" target=\"_blank\" rel=\"noopener noreferrer\">마이애미 오픈 공식 보도</a>, <a href=\"https://assets.wimbledon.com/archive/draws/pdfs/draws/2021_MS_A4.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">윔블던 2021 공식 대진표</a>, <a href=\"https://en.rolexshanghaimasters.com/en/media/news/hurkacz-delayed-title-defence\" target=\"_blank\" rel=\"noopener noreferrer\">상하이 마스터스의 2023 결승 회고</a>를 대조했습니다. 이 표는 경력 전체의 목록이나 현재 보유 타이틀 수가 아니라 위 세 대회의 성적입니다.</p><p>마이애미 공식 보도는 같은 대회에서 치치파스를 8강, 루블레프를 4강에서 이긴 과정도 기록합니다. 따라서 결승 상대 한 명만 보는 대신 대진의 라운드를 나누어 읽을 수 있습니다. 서로 다른 대회에서 같은 선수를 만났다는 사실이 모든 맞대결의 우세를 의미하지는 않습니다.</p>",
    "signatureMatch": {
      "title": "2023 상하이 마스터스 결승 vs 안드레이 루블레프",
      "date": "2023년 결승",
      "description": "후르카츠가 6-3, 3-6, 7-6(8)로 이긴 결승입니다. <a href=\"https://en.rolexshanghaimasters.com/en/media/news/hurkacz-delayed-title-defence\" target=\"_blank\" rel=\"noopener noreferrer\">상하이 마스터스 공식 회고</a>는 그가 상대의 매치 포인트 한 번을 막아낸 뒤 두 번째 마스터스 1000 타이틀을 얻었다고 기록합니다. 첫 두 세트를 한 세트씩 나눈 뒤의 결승이라는 점과, 매치 포인트를 막아낸 사실을 함께 읽을 수 있습니다. 최종 승리만으로 경기 내내 우세했다고 해석하지 않도록 돕는 사례입니다."
    },
    "fanAppeal": "<p>두 결승에서 서로 다른 전환 장면을 비교해 보는 관람 노트를 제안합니다. 마이애미에서는 첫 세트 5-6 리턴 게임, 상하이에서는 상대 매치 포인트가 있던 장면을 기준으로 잡습니다. 먼저 공식 기록으로 상황을 확인하고 영상에서 직접 본 선택만 적습니다.</p><p>노트 형식: 대회·연도 / 세트·게임 점수 / 서브 또는 리턴 / 다음 타구의 위치 / 포인트 결과 / 다시 확인할 질문. 가상 메모: “마이애미 첫 세트 5-6의 리턴 게임을 다시 보고, 리턴이 들어간 뒤 준비 위치를 확인하겠다.” 이 문장은 실제 분석 결과를 채운 것이 아니라 관찰할 질문의 예입니다. 하이라이트에 그 장면이 없으면 관찰하지 못한 것으로 남기세요.</p><p>패배 직전 장면에서 이겼다는 결과만으로 개인의 성격이나 다른 경기의 승부를 예측하기보다, 실제 포인트를 함께 보는 데 의미를 둡니다.</p>",
    "recentForm": "<p><strong>자료 확인: 2026년 12월 12일. 경기 기록의 연도: 2021·2023년. 2024년 이후 흐름은 게시일이 있는 공식 자료 기준입니다.</strong></p><p>마이애미 결승 보도와 윔블던 대진표는 2021년 기록입니다. 상하이 자료는 2026년 10월 7일에 게시된 글에서 2023년 결승을 회고하는 부분을 사용했습니다. 게시일과 경기 연도를 구분해 읽으세요.</p><h3>공식 프로필의 기본 정보</h3><p>키는 공식 자료마다 1cm 차이가 납니다. <a href=\"https://ausopen.com/players/poland/hubert-hurkacz\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 프로필</a>은 196cm, <a href=\"https://www.rolandgarros.com/en-us/players/31976-h.hurkacz\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 1.95m로 적습니다. 두 프로필 모두 폴란드 브로츠와프 출생, 오른손잡이, 단식 최고 순위 6위로 표기합니다. 호주오픈 프로필이 2026년 12월 9일(멜버른 시간) 갱신 기준으로 표기한 단식 순위는 30위입니다.</p><h3>2023년 상하이 우승 이후</h3><p><a href=\"https://en.rolexshanghaimasters.com/en/media/news/hurkacz-delayed-title-defence\" target=\"_blank\" rel=\"noopener noreferrer\">상하이 마스터스의 2026년 10월 7일 기사</a>에 따르면 2023년 상하이 이후 그의 단식 타이틀은 2024년 에스토릴 오픈 하나입니다. 같은 기사는 그가 2024년 윔블던에서 처음 다친 오른쪽 무릎 때문에 2025년 7월 수술을 받았다고 전합니다. 2026년에는 폴란드의 유나이티드컵 우승에 힘을 보탰고, 기사 게시 시점에는 청두 결승과 베이징 4강을 거쳐 2025년 4월 이후 처음으로 톱30 복귀를 앞두고 있었습니다.</p><p>이 내용은 게시일이 있는 기사와 갱신일이 있는 프로필을 옮긴 것이며, 현재 몸 상태나 다음 대회 출전 여부를 뜻하지 않습니다. 이후 결과와 현재 정보는 <a href=\"https://www.atptour.com/en/players/hubert-hurkacz/hb71/overview\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 프로필</a>에서 따로 확인하세요. 이 링크는 최신 정보 확인 경로이며, 위 사실은 실제로 읽은 대회 자료와 그랜드슬램 대회 프로필을 근거로 삼았습니다.</p>",
    "faq": [
      {
        "question": "후르카츠의 마스터스 우승과 윔블던 성적은 어떻게 다른가요?",
        "answer": "이 소개가 다루는 마스터스 우승은 2021년 마이애미와 2023년 상하이입니다. 윔블던에서는 2021년 8강을 통과해 4강에 올랐으며, 이 성적을 그랜드슬램 우승이라고 부르지 않습니다."
      },
      {
        "question": "마이애미 첫 세트와 상하이 결승에서 확인할 전환 장면은?",
        "answer": "마이애미 공식 보도는 첫 세트 6-5에서 서브하던 시너를 후르카츠가 브레이크한 과정을 기록합니다. 상하이 공식 회고는 2023년 결승에서 상대 매치 포인트 한 번을 막아낸 사실을 기록합니다. 구체적인 샷 선택은 경기 영상을 별도로 보아야 합니다."
      },
      {
        "question": "이 소개로 현재 경기력과 순위를 알 수 있나요?",
        "answer": "아니요. 여기서는 연도를 명시한 대회 결과와 그 장면을 읽는 방법을 다룹니다. 현재 순위·출전·부상 정보는 최신 공식 자료가 필요합니다."
      }
    ]
  }
},
    'holger-rune': {
        name: '홀게르 루네', nameEn: 'Holger Rune', country: 'Denmark', countryFlag: '🇩🇰', image: '/images/players/holger-rune.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '덴마크의 악동이자 슈퍼 루키. 폭발적인 에너지와 다재다능한 기술, 그리고 거침없는 승부욕으로 단숨에 톱 랭커로 도약했습니다.',
        detailedProfile: {
            oneLineSummary: '코트 위의 악동이자 천재, 승부욕으로 무장한 덴마크의 "다이너마이트".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🧨 "덴마크 다이너마이트"의 폭발력</div>
                    <p>홀게르 루네는 2022 파리 마스터스 결승에서 '테니스 황제' <strong>노박 조코비치</strong>를 꺾고 19세의 나이로 우승을 차지하며 전 세계를 충격에 빠뜨렸습니다. 이 대회에서만 5명의 Top 10 선수를 연달아 격파하는 도장 깨기를 보여주었습니다.</p>
                </div>
                <p>거침없는 언행과 불같은 성격으로 '악동' 이미지가 있지만, 그 이면에는 누구보다 테니스에 진심인 열정과 승부욕이 숨어 있습니다. 알카라스, 시너와 함께 남자 테니스의 미래를 이끌 차세대 '빅3' 후보로 꼽힙니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 올라운더 (Aggressive All-Rounder)"</strong></p>
                <p>루네는 빠른 발과 강력한 샷을 바탕으로 상대를 끊임없이 압박합니다. 베이스라인 뒤에 머물기보다는 기회가 생기면 과감하게 네트로 대시하는 플레이를 즐깁니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">⚡ 루네의 3가지 "폭주 모드"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>백핸드 다운더라인:</strong> 그의 필살기입니다. 투어 통틀어 가장 위협적인 백핸드 중 하나로 평가받으며, 언제 어디서든 위너를 꽂아 넣습니다.</li>
                        <li><strong>예측 불허 드롭샷:</strong> 강력한 스트로크 대결 중에 갑자기 툭 떨어뜨리는 드롭샷은 상대의 타이밍을 완벽하게 뺏습니다.</li>
                        <li><strong>쇼맨십 에너지:</strong> 관중의 호응을 유도하고 분위기를 자신의 것으로 가져오는 능력이 탁월합니다. 미친 듯이 뛰어다니며 에너지를 발산합니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '백핸드 (Backhand)', score: 10, description: '조코비치급의 완벽한 백핸드.' },
                { name: '스피드 (Speed)', score: 9, description: '폭발적인 순간 스피드와 민첩성.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '지기 싫어하는 엄청난 승부욕(가끔 과열됨).' },
                { name: '창의성 (Creativity)', score: 9, description: '드롭샷, 넷 플레이 등 다양한 옵션 보유.' },
                { name: '포핸드 (Forehand)', score: 8.5, description: '강력하지만 가끔 기복이 있음.' },
                { name: '서브 (Serve)', score: 8, description: '계속 발전하고 있는 무기.' }
            ],
            growthStory: `
                <p>덴마크 코펜하겐 출신으로, 누나를 따라 6살 때 테니스를 시작했습니다. 어릴 때부터 '세계 1위'가 되겠다는 목표가 확고했습니다. 심지어 어릴 때 자신의 방에 나달과 페더러의 사진을 붙여놓고 그들을 이기는 상상을 했다고 합니다.</p>
                <p>주니어 세계 1위를 거쳐 프로 데뷔 후에도 빠르게 랭킹을 올렸습니다. 2022년 프랑스 오픈 8강, 파리 마스터스 우승 등으로 단숨에 Top 10에 진입했습니다.</p>
            `,
            signatureMatch: {
                title: '2022 파리 마스터스 결승 vs 노박 조코비치',
                date: '2022. 11. 06',
                description: '루네의 이름을 전 세계에 알린 인생 경기. 디펜딩 챔피언 조코비치를 상대로 3세트 접전 끝에 2-1 역전승을 거뒀습니다. 마지막 게임에서 무려 6번의 브레이크 포인트를 막아내며 우승을 확정 짓는 장면은 대회의 하이라이트였습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🧢 거꾸로 쓴 모자와 반바지</div>
                    <p>항상 모자를 거꾸로 쓰고, 짧은 반바지를 걷어 올리며 열정적으로 뛰는 모습은 그의 트레이드마크입니다. 젊고 반항적인 이미지 덕분에 10대, 20대 팬들에게 인기가 많습니다.</p>
                </div>
                <p>SNS를 통해 자신의 훈련 영상이나 일상을 자주 공유하며 팬들과 활발하게 소통합니다.</p>
            `,
            recentForm: `
                <p><strong>"성장통과 재도약"</strong></p>
                <p>최근 잦은 코치진 교체(베커, 무라토글루 등)로 다소 불안정한 모습을 보였으나, 2024년 들어 다시 안정을 찾고 있습니다. 여전히 최고의 재능을 가진 선수임에는 의심의 여지가 없으며, 멘탈적인 성숙이 더해진다면 언제든 메이저 우승을 노릴 수 있습니다.</p>
            `,
            faq: [
                {
                    question: '루네는 왜 "배드 보이"라고 불리나요?',
                    answer: '경기 중 심판 판정에 거칠게 항의하거나 감정을 여과 없이 표출하는 모습, 그리고 과거 라커룸에서의 작은 언쟁 등으로 인해 그런 이미지가 생겼습니다. 하지만 이는 승리에 대한 집착과 열정의 표현이기도 하여, 호불호가 갈리지만 확실한 스타성을 보여줍니다.'
                },
                {
                    question: '루네의 코치는 누구인가요?',
                    answer: '루네는 패트릭 무라토글루, 보리스 베커 등 전설적인 코치들과 함께 일했습니다. 코치진 교체가 잦은 편인데, 이는 자신에게 가장 잘 맞는 최적의 지도 방식을 찾기 위한 과정이라고 밝힌 바 있습니다.'
                },
                {
                    question: '루네의 백핸드는 왜 특별한가요?',
                    answer: '그의 투핸드 백핸드는 매우 플랫하고 정확하며, 타이밍이 빠릅니다. 특히 다운더라인으로 꽂아 넣는 백핸드는 예측이 거의 불가능해 상대방이 꼼짝없이 당하는 경우가 많습니다. 조코비치 이후 최고의 백핸드라는 평가도 있습니다.'
                }
            ]
        }
    },
    'grigor-dimitrov': {
        name: '그리고르 디미트로프', nameEn: 'Grigor Dimitrov', country: 'Bulgaria', countryFlag: '🇧🇬', image: '/images/players/grigor-dimitrov.png', gender: 'male', plays: 'Right-handed', backhand: 'One-handed',
        longBio: '베이비 페더러라는 별명처럼 가장 아름다운 폼을 가진 선수 중 하나. 유려한 원핸드 백핸드와 다채로운 기술로 제2의 전성기를 맞이했습니다.',
        detailedProfile: {
            oneLineSummary: '제2의 전성기를 맞이한 "베이비 페더러", 가장 우아하고 기술적인 원핸드 백핸더.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🦢 코트 위의 "우아한 백조"</div>
                    <p>로저 페더러를 연상시키는 부드러운 폼과 우아한 <strong>원핸드 백핸드</strong> 덕분에 '베이비 페더러'라는 별명으로 불렸습니다. 30대에 접어들어 신체 능력과 경험이 조화를 이루며 '회춘 모드'를 발동, 다시 Top 10에 복귀하여 제2의 전성기를 누리고 있습니다.</p>
                </div>
                <p>투어에서 가장 잘생긴 선수 중 한 명으로 꼽히며, 코트 안팎에서의 매너와 스타일리시한 외모로 많은 팬을 보유하고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"올라운드 테크니션 (All-round Technician)"</strong></p>
                <p>코트 위의 모든 기술을 최상급으로 구사할 수 있습니다. 강력한 서브, 날카로운 슬라이스, 파워풀한 탑스핀, 그리고 섬세한 발리까지 모든 샷이 교과서적입니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🎨 디미트로프의 3가지 "예술적 터치"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>명품 원핸드 백핸드:</strong> 그의 상징입니다. 직선으로 뻗어나가는 다운더라인과 낮게 깔리는 슬라이스를 자유자재로 구사하여 상대의 타이밍을 뺏습니다.</li>
                        <li><strong>곡예사 수비:</strong> 유연한 신체를 이용해 믿기 힘든 수비 장면을 연출하곤 합니다. 다이빙 샷이나 스플릿 스텝은 하나의 예술 동작 같습니다.</li>
                        <li><strong>강력한 서브:</strong> 부드러운 폼에서 나오는 시속 210km 이상의 서브는 그의 숨겨진 필살기입니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '테크닉 (Technique)', score: 10, description: '모든 샷을 완벽한 폼으로 구사.' },
                { name: '백핸드 (Backhand)', score: 9.5, description: '가장 아름답고 위협적인 원핸드 백핸드.' },
                { name: '운동신경 (Athleticism)', score: 9.5, description: '유연성과 탄력이 최상급.' },
                { name: '서브 (Serve)', score: 8.5, description: '기복이 있지만 터지면 막을 수 없음.' },
                { name: '멘탈 (Mental)', score: 8, description: '경험이 쌓이며 위기관리 능력이 좋아짐.' },
                { name: '체력 (Stamina)', score: 8.5, description: '나이가 무색할 만큼 철저한 자기관리.' }
            ],
            growthStory: `
                <p>불가리아 하스코보 출신으로, 주니어 시절부터 '천재'로 불렸습니다. 2008년 윔블던, US 오픈 주니어 우승을 휩쓸며 혜성처럼 등장했습니다.</p>
                <p>2017년 ATP 파이널스 우승으로 세계 3위까지 올랐으나 이후 부진과 부상으로 랭킹이 하락했습니다. 하지만 포기하지 않고 폼을 교정하고 체력을 보완하여 2023-2024 시즌 화려하게 부활했습니다.</p>
            `,
            signatureMatch: {
                title: '2017 ATP 파이널스 결승 vs 다비드 고팽',
                date: '2017. 11. 19',
                description: '디미트로프 커리어의 정점. 왕중왕전인 파이널스에서 전승 우승을 차지하며 세계 3위를 확정 지었습니다. 이 대회 우승으로 그는 "Big 3" 다음가는 실력자임을 증명했습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🕴️ 테니스계의 "패션 아이콘"</div>
                    <p>나이키 등 주요 브랜드의 모델로 활동할 만큼 뛰어난 패션 감각과 외모를 자랑합니다. 마리아 샤라포바 등 유명 스타들과의 연애로도 화제를 모았지만, 지금은 테니스에 집중하며 '멋있게 늙어가는 선수'의 표본이 되었습니다.</p>
                </div>
                <p>인터뷰할 때의 중저음 목소리와 젠틀한 매너는 여심을 저격하는 포인트입니다.</p>
            `,
            recentForm: `
                <p><strong>"회춘한 베테랑"</strong></p>
                <p>2024년 마이애미 오픈에서 알카라스, 즈베레프 등 젊은 강자들을 연파하고 결승에 오르는 기염을 토했습니다. 전성기 못지않은 몸놀림과 더욱 노련해진 경기 운영으로 투어의 다크호스로 군림하고 있습니다.</p>
            `,
            faq: [
                {
                    question: '디미트로프는 왜 "베이비 페더러"라고 불리나요?',
                    answer: '프로 데뷔 초기, 서브 준비 동작부터 포핸드, 그리고 원핸드 백핸드까지 로저 페더러의 폼과 매우 흡사했습니다. 페더러의 우아함을 빼닮았다는 의미에서 "베이비 페더러"라는 별명이 붙었지만, 이제는 자신만의 스타일을 확립했습니다.'
                },
                {
                    question: '디미트로프의 원핸드 백핸드는 장점인가요?',
                    answer: '현대 테니스에서 원핸드 백핸드는 높은 공 처리에 불리하여 사라지는 추세지만, 디미트로프는 이를 완벽한 슬라이스와 타이밍으로 극복했습니다. 오히려 예측하기 힘든 샷 앵글과 다양성을 만들어내는 그의 가장 강력한 무기입니다.'
                },
                {
                    question: '디미트로프는 결혼했나요?',
                    answer: '아직 결혼하지 않았습니다. 과거 마리아 샤라포바, 니콜 셰르징거 등 유명인들과 교제하며 화제를 모았으나, 현재는 공식적으로 알려진 연인은 없으며 테니스 커리어에 집중하고 있습니다.'
                }
            ]
        }
    },
    'ben-shelton': {
        name: '벤 쉘튼', nameEn: 'Ben Shelton', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/ben-shelton.png', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: '미국 대학 테니스 출신의 괴물 신인. 230km/h를 넘나드는 왼손 폭탄 서브와 다이내믹한 플레이, 그리고 전화기 세리머니로 스타성을 입증했습니다.',
        detailedProfile: {
            oneLineSummary: '240km/h 서브를 꽂아 넣는 미국의 "슈퍼 루키", 코트 위의 에너자이저.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">📞 "전화를 받아라(Hang up the phone)!"</div>
                    <p>벤 쉘튼은 2023 US 오픈 4강 신화를 쓰며 전 세계에 이름을 알렸습니다. 승리 후 수화기를 내려놓는 듯한 <strong>'전화기 세리머니'</strong>는 그의 시그니처가 되었고, 조코비치가 이를 따라 할 정도로 큰 화제가 되었습니다.</p>
                </div>
                <p>미국 대학(NCAA) 챔피언 출신으로, 프로 데뷔 1년 만에 Top 20에 진입한 괴물 신인입니다. 왼손잡이 특유의 각도 큰 서브와 폭발적인 포핸드는 보는 이들에게 짜릿한 쾌감을 줍니다.</p>
            `,
            playStyle: `
                <p><strong>"빅 서버 & 하드 히터 (Big Server & Hard Hitter)"</strong></p>
                <p>쉘튼의 테니스는 '화력' 그 자체입니다. 엄청난 피지컬에서 나오는 서브와 포핸드는 그 어떤 수비도 뚫어버립니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">💣 쉘튼의 3가지 "다이너마이트 화력"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>왼손 폭탄 서브:</strong> 최고 시속 241km의 서브를 구사합니다. 왼손잡이 슬라이스 서브는 코트 밖으로 도망가는 궤적을 그려 리턴하기 불가능에 가깝습니다.</li>
                        <li><strong>점프 스매싱:</strong> 미식축구 선수 출신다운 엄청난 점프력으로 코트 어디서든 스매싱을 꽂아 넣습니다.</li>
                        <li><strong>포핸드 위너:</strong> 라켓을 채찍처럼 휘두르는 빠른 스윙 스피드로 베이스라인 뒤에서도 위너를 만들어냅니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '서브 (Serve)', score: 9.5, description: '투어 최고 수준의 구속과 파워 (왼손 이점).' },
                { name: '포핸드 (Forehand)', score: 9, description: '맞으면 터지는 듯한 타격감.' },
                { name: '파워 (Power)', score: 10, description: '압도적인 힘 그 자체.' },
                { name: '운동신경 (Athleticism)', score: 9.5, description: '폭발적인 점프력과 스피드.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '큰 무대를 즐기는 강심장.' },
                { name: '리턴 (Return)', score: 7, description: '아직은 다듬어야 할 부분.' }
            ],
            growthStory: `
                <p>전 프로 테니스 선수이자 대학 코치인 브라이언 쉘튼의 아들입니다. 어릴 때는 미식축구(쿼터백)에 더 관심이 많았으나, 12세 때 "아빠처럼 되고 싶지 않다"며 테니스를 시작했습니다(반전).</p>
                <p>플로리다 대학 시절 NCAA 단식 우승으로 대학 무대를 평정한 뒤 프로로 전향했습니다. 놀랍게도 2023년 호주 오픈 출전 전까지는 미국 밖을 나가본 적도 없는 '토종 미국인'이었으나, 첫 해외 원정에서 8강에 오르는 기적을 썼습니다.</p>
            `,
            signatureMatch: {
                title: '2023 US 오픈 8강 vs 프란시스 티아포',
                date: '2023. 09. 06',
                description: '미국 테니스의 신구 대결. 선배 티아포를 상대로 압도적인 화력을 뽐내며 3-1 승리를 거두고 4강에 진출했습니다. 이 경기 승리 후 보여준 전화기 세리머니는 대회의 하이라이트였습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">😁 미소가 아름다운 "스마일 맨"</div>
                    <p>경기 중 실수를 해도 씩 웃어넘기는 긍정적인 태도가 매력적입니다. 인터뷰에서도 항상 유쾌하고 자신감 넘치는 모습을 보여주며, MZ세대 테니스 팬들의 절대적인 지지를 받고 있습니다.</p>
                </div>
                <p>그의 폭발적인 플레이 스타일은 하이라이트 필름 제조기라 불릴 만큼 볼거리가 풍성합니다.</p>
            `,
            recentForm: `
                <p><strong>"다듬어지는 원석"</strong></p>
                <p>2023년 재팬 오픈에서 생애 첫 투어 우승을 차지하며 상승세를 탔습니다. 2024년 텍사스 오픈 등에서 우승하며 클레이 코트에서도 우승할 수 있음을 증명했습니다. 경험만 더 쌓인다면 무서운 괴물이 될 것입니다.</p>
            `,
            faq: [
                {
                    question: '벤 쉘튼의 서브 속도는 얼마나 빠른가요?',
                    answer: '그는 2023 US 오픈에서 시속 149마일(약 240km)의 서브를 기록했습니다. 이는 대회 최고 기록 중 하나였으며, 단순히 빠르기만 한 것이 아니라 왼손잡이 특유의 회전이 걸려 있어 받기가 매우 까다롭습니다.'
                },
                {
                    question: '전화기 세리머니의 진짜 의미는 무엇인가요?',
                    answer: '쉘튼은 친구이자 육상 선수인 그랜트 할로웨이의 세리머니를 따라 한 것이라고 밝혔습니다. "내가 연결되었다(I\'m dialed in)", 즉 "완전히 집중했다"는 의미입니다. 조코비치와의 4강전 후 조코비치가 이를 패러디하여 화제가 되기도 했습니다.'
                },
                {
                    question: '쉘튼은 대학을 졸업했나요?',
                    answer: '아니요, 플로리다 대학교 재학 중 프로로 전향했습니다. 하지만 현재도 온라인으로 경영학 수업을 들으며 학업을 병행하고 있다고 합니다. 그의 아버지 브라이언 쉘튼이 대학 감독이었던 만큼 학업의 중요성을 강조했다고 합니다.'
                }
            ]
        }
    },
    'tommy-paul': {
        name: '토미 폴', nameEn: 'Tommy Paul', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/tommy-paul.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '빠른 발과 뛰어난 운동 신경을 가진 미국의 톱 랭커. 수비에서 공격으로 전환하는 능력이 탁월하며, 그랜드슬램 4강에 오르는 등 꾸준한 상승세입니다.',
        detailedProfile: {
            oneLineSummary: '빠른 발과 조코비치도 인정한 운동신경, "육각형 플레이어"의 정석.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👟 "발이 보이지 않는 스피드"</div>
                    <p>토미 폴은 폭발적인 파워보다는 탁월한 밸런스와 빠른 발을 이용한 <strong>올라운드 플레이</strong>로 승부합니다. 2023년 호주 오픈에서 미국 남자 선수로는 14년 만에 4강에 진출하며 자신의 시대를 알렸습니다.</p>
                </div>
                <p>코트 위에서는 냉정하지만 밖에서는 자유분방한 성격의 소유자입니다. 자신만의 의류 브랜드를 런칭하는 등 힙한 감성으로 팬들의 사랑을 받고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 카운터 펀처 (Aggressive Counter Puncher)"</strong></p>
                <p>수비력이 뛰어나지만 수비에만 치중하지 않습니다. 기회가 오면 지체 없이 네트로 대시하거나 포핸드로 공격 전환을 시도합니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🏃‍♂️ 토미 폴의 3가지 "무한 동력"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>미친 풋워크:</strong> 투어 최상위권의 스텝을 자랑합니다. 어떤 공이든 쫓아가 받아내는 능력은 조코비치조차 혀를 내두를 정도입니다.</li>
                        <li><strong>역크로스 포핸드:</strong> 코트 중앙으로 돌아서서 치는 역크로스 포핸드는 그의 주득점원이며, 상대의 백핸드 쪽을 집요하게 공략합니다.</li>
                        <li><strong>빠른 공수 전환:</strong> 수비를 하다가도 상대의 짧은 공을 놓치지 않고 바로 공격으로 태세 전환하는 속도가 매우 빠릅니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '스피드 (Speed)', score: 9.5, description: '코트 커버리지가 매우 넓음.' },
                { name: '운동신경 (Athleticism)', score: 9.5, description: '타고난 신체 밸런스.' },
                { name: '포핸드 (Forehand)', score: 8.5, description: '정확하고 날카로운 역크로스.' },
                { name: '백핸드 (Backhand)', score: 8, description: '안정적인 연결 중심.' },
                { name: '네트 플레이 (Net)', score: 8.5, description: '복식 경험이 풍부해 발리가 좋음.' },
                { name: '서브 (Serve)', score: 7.5, description: '파워보다는 코스 공략 위주.' }
            ],
            growthStory: `
                <p>주니어 시절 롤랑가로스 주니어 우승과 US 오픈 주니어 준우승을 차지하며 일찌감치 유망주로 꼽혔습니다. 테일러 프리츠, 라일리 오펠카와 함께 '미국 테니스 황금세대'의 일원입니다.</p>
                <p>한동안 부상과 정체기를 겪었으나, 꾸준히 랭킹을 끌어올려 2023년에 생애 첫 Top 20, 그리고 Top 15 진입에 성공했습니다. 대기만성형으로 전성기를 맞이하고 있습니다.</p>
            `,
            signatureMatch: {
                title: '2023 호주 오픈 8강 vs 벤 쉘튼',
                date: '2023. 01. 25',
                description: '미국 테니스의 현재와 미래의 대결. 쉘튼의 강력한 서브와 파워를 노련한 경기 운영과 빠른 발로 무력화시키며 3-1 승리를 거두고 생애 첫 메이저 4강에 올랐습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👕 "힙한 동네 형" 바이브</div>
                    <p>경기 중에도 모자를 거꾸로 쓰거나 편안한 표정을 짓는 등 특유의 여유로움이 매력입니다. SNS를 통해 보여주는 일상은 마치 '힙한 미국 대학생' 같은 느낌을 주어 친근함을 더합니다.</p>
                </div>
                <p>자신과 친구들의 라이프스타일을 담은 의류 브랜드를 운영할 정도로 패션에 관심이 많습니다.</p>
            `,
            recentForm: `
                <p><strong>"꾸준함의 대명사"</strong></p>
                <p>2024년 댈러스 오픈 우승, 델레이 비치 준우승 등 시즌 초반부터 좋은 흐름을 이어가고 있습니다. 퀸즈 클럽 우승으로 잔디 코트 타이틀까지 추가하며 '올코트 플레이어'임을 입증했습니다.</p>
            `,
            faq: [
                {
                    question: '토미 폴은 주니어 시절 얼마나 잘했나요?',
                    answer: '그는 2015년 프랑스 오픈 주니어 우승자 출신입니다. 결승에서 테일러 프리츠를 꺾고 우승을 차지했는데, 이는 그가 클레이 코트에서도 뛰어난 실력을 갖췄음을 증명하는 기록입니다.'
                },
                {
                    question: '토미 폴의 플레이 스타일은 누구와 비슷한가요?',
                    answer: '많은 전문가들이 그의 플레이를 보며 앤디 로딕과 레이튼 휴이트를 섞어놓은 것 같다고 평가합니다. 로딕의 모자 스타일과 휴이트의 끈질긴 발놀림을 모두 갖추고 있기 때문입니다.'
                },
                {
                    question: '토미 폴은 올림픽에 나간 적이 있나요?',
                    answer: '네, 2021년 도쿄 올림픽과 2024년 파리 올림픽에 미국 국가대표로 출전했습니다. 특히 파리 올림픽에서는 복식 동메달(프리츠와 파트너)을 획득하며 국위를 선양했습니다.'
                }
            ]
        }
    },
    'frances-tiafoe': {
        name: '프란시스 티아포', nameEn: 'Frances Tiafoe', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/frances-tiafoe.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '빅 포(Big Foe). 독특한 포핸드 폼과 쇼맨십, 그리고 관중과 호흡하는 에너지 넘치는 플레이로 US 오픈 4강 신화를 쓴 미국의 스타입니다.',
        detailedProfile: {
            oneLineSummary: '관중을 미치게 만드는 "Big Foe", 독특한 폼과 쇼맨십으로 무장한 엔터테이너.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇺🇸 "아메리칸 드림"의 주인공</div>
                    <p>시에라리온 이민자 가정 출신으로, 아버지가 관리인으로 일하던 테니스 센터 창고에서 잠을 자며 라켓을 잡기 시작한 이야기는 한 편의 영화 같습니다. 2022년 US 오픈에서 나달을 꺾고 흑인 남성 선수로는 아서 애시 이후 16년 만에 4강에 오르며 미국의 새로운 영웅으로 떠올랐습니다.</p>
                </div>
                <p>경기 중 관중의 호응을 유도하고 화려한 세리머니를 펼치는 등 투어 최고의 <strong>쇼맨십</strong>을 자랑합니다.</p>
            `,
            playStyle: `
                <p><strong>"창의적 공격형 올라운더"</strong></p>
                <p>티아포의 테니스는 변칙적이고 자유롭습니다. 정석적인 폼보다는 자신만의 감각과 리듬으로 상대를 공략합니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🤡 티아포의 3가지 "서커스 샷"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>채찍 포핸드:</strong> 테이크백이 매우 짧고 독특하지만, 임팩트 순간 채찍처럼 휘두르는 포핸드는 타이밍을 뺏기 좋고 스핀이 많이 걸립니다.</li>
                        <li><strong>재치 있는 발리:</strong> 복식 경기에서도 두각을 나타낼 만큼 손맛이 좋고 네트 앞에서의 센스가 탁월합니다. 노룩(No-look) 샷도 종종 보여줍니다.</li>
                        <li><strong>변칙 서브:</strong> 토스 높이나 위치를 조절하며 상대의 리턴 타이밍을 뺏는 지능적인 서브를 구사합니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '쇼맨십 (Showmanship)', score: 10, description: '관중을 조련하는 마에스트로.' },
                { name: '포핸드 (Forehand)', score: 9, description: '독특하지만 파괴적인 샷.' },
                { name: '네트 플레이 (Net)', score: 9, description: '감각적인 터치 발리.' },
                { name: '운동신경 (Athleticism)', score: 9.5, description: '탄력과 유연성이 뛰어남.' },
                { name: '서브 (Serve)', score: 8, description: '평균 이상이지만 기복이 있음.' },
                { name: '백핸드 (Backhand)', score: 8, description: '안정적으로 버티는 역할.' }
            ],
            growthStory: `
                <p>메릴랜드주 칼리지파크의 테니스 센터에서 5살 때부터 형과 함께 테니스를 쳤습니다. 어려운 가정 형편 속에서도 재능을 인정받아 코치들의 후원을 받으며 성장했습니다. 그의 성공 스토리는 많은 흑인 아이들에게 테니스에 대한 꿈을 심어주고 있습니다.</p>
                <p>2018년 델레이 비치 우승으로 첫 투어 타이틀을 따냈고, 2022년 US 오픈 4강으로 커리어 하이를 찍으며 세계적인 선수로 발돋움했습니다.</p>
            `,
            signatureMatch: {
                title: '2022 US 오픈 16강 vs 라파엘 나달',
                date: '2022. 09. 05',
                description: '티아포의 인생 경기. 그랜드슬램 22회 우승자인 나달을 상대로 3-1 승리를 거두며 전 세계를 충격에 빠뜨렸습니다. 강력한 스트로크와 흔들리지 않는 멘탈로 나달을 압도했고, 경기 후 인터뷰에서 눈물을 흘리며 "세상을 다 가진 기분"이라고 말했습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🏀 NBA 스타들도 사랑하는 선수</div>
                    <p>르브론 제임스, 브래들리 빌 등 NBA 슈퍼스타들이 그의 경기를 보러 올 정도로 스포츠계 마당발입니다. 농구 유니폼을 입고 연습하거나 농구 세리머니를 하는 등 테니스와 농구 문화를 잇는 아이콘입니다.</p>
                </div>
                <p>항상 웃는 얼굴과 긍정적인 에너지로 'Big Foe'라는 애칭으로 불리며 사랑받고 있습니다.</p>
            `,
            recentForm: `
                <p><strong>"Top 10 재진입을 노리는 강자"</strong></p>
                <p>2023년 슈투트가르트와 휴스턴 우승으로 잔디와 클레이 코트에서도 경쟁력을 증명했습니다. 2024년 신시내티오픈 결승까지 오르며 다시 한번 상승세를 타고 있습니다.</p>
            `,
            faq: [
                {
                    question: '티아포의 별명 "Big Foe"는 무슨 뜻인가요?',
                    answer: '그의 성 "Tiafoe"의 뒷부분 발음과 "Foe(적, 상대)"를 합친 라임입니다. "거대한 적"이라는 뜻처럼 코트 위에서 상대하기 힘든 선수가 되겠다는 자신감의 표현이자, 친구들이 부르는 애칭입니다.'
                },
                {
                    question: '티아포는 부모님이 어느 나라 분인가요?',
                    answer: '부모님 두 분 모두 아프리카의 시에라리온 출신 이민자입니다. 내전을 피해 미국으로 건너와 힘든 시기를 겪었지만, 아들을 훌륭한 테니스 선수로 키워낸 감동적인 사연의 주인공들입니다.'
                },
                {
                    question: '티아포가 좋아하는 농구 팀은 어디인가요?',
                    answer: '그는 워싱턴 D.C. 인근 출신이라 워싱턴 위저즈의 열렬한 팬입니다. NBA 경기장을 자주 찾으며, 르브론 제임스를 자신의 롤 모델로 꼽기도 했습니다.'
                }
            ]
        }
    },
    'ugo-humbert': {
        name: '우고 움베르', nameEn: 'Ugo Humbert', country: 'France', countryFlag: '🇫🇷', image: '/images/players/ugo-humbert.png', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: '프랑스의 현재이자 미래. 왼손잡이 특유의 각도 깊은 서브와 빠른 템포의 공격적인 테니스로 실내 하드 코트에서 특히 강한 면모를 보입니다.',
        detailedProfile: {
            oneLineSummary: '피아노 치는 테니스 선수, 실내 하드 코트의 절대 강자 "The Commander".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🎹 "피아니스트 테니스 선수"</div>
                    <p>우고 움베르는 수준급의 피아노 실력을 갖춘 것으로 유명합니다. 코트 위에서의 플레이도 마치 건반을 두드리듯 리듬감 있고 박자가 빠릅니다. <strong>실내 하드 코트</strong>에서 승률이 매우 높아 '인도어 킹(Indoor King)'이라는 별명도 가지고 있습니다.</p>
                </div>
                <p>프랑스 테니스의 계보를 잇는 왼손잡이 에이스로, 공격적인 성향과 화끈한 위너로 팬들을 즐겁게 합니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 올코트 플레이어 (Aggressive All-Courter)"</strong></p>
                <p>베이스라인에 붙어서 공을 라이징으로 처리하는 능력이 탁월합니다. 상대에게 시간을 주지 않고 몰아붙이는 속전속결 스타일입니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🎼 움베르의 3가지 "빠른 박자"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>라이징 샷:</strong> 공이 바운드되자마자 치는 타이밍이 기가 막힙니다. 상대는 준비할 틈도 없이 당하게 됩니다.</li>
                        <li><strong>왼손 슬라이스 서브:</strong> 듀스 코트에서 와이드로 빠져나가는 왼손잡이 특유의 서브는 그의 가장 확실한 득점 루트입니다.</li>
                        <li><strong>플랫 포핸드:</strong> 낮고 빠르게 깔리는 포핸드는 실내 코트에서 위력이 배가됩니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '공격성 (Aggression)', score: 9.5, description: '물러서지 않고 먼저 때리는 스타일.' },
                { name: '서브 (Serve)', score: 9, description: '코스 선택이 탁월한 왼손 서브.' },
                { name: '리턴 (Return)', score: 8.5, description: '빠른 반사신경으로 공격적인 리턴.' },
                { name: '멘탈 (Mental)', score: 8, description: '분위기를 타면 무서우나 기복이 있음.' },
                { name: '수비 (Defense)', score: 7.5, description: '공격에 비해 수비 전환은 아쉬움.' },
                { name: '네트 플레이 (Net)', score: 8.5, description: '과감하게 들어와서 끝내는 결정력.' }
            ],
            growthStory: `
                <p>프랑스 메츠 출신으로 5살 때 테니스를 시작했습니다. 12세 때 잠시 부상으로 위기가 있었으나, 프랑스 테니스 협회의 체계적인 육성 시스템 속에서 성장했습니다.</p>
                <p>2020년 첫 투어 우승을 차지한 이후 꾸준히 랭킹을 올려 2024년 두바이 오픈 우승으로 Top 15 진입에 성공, 프랑스 넘버원 자리를 굳건히 했습니다.</p>
            `,
            signatureMatch: {
                title: '2024 두바이 챔피언십 결승 vs 알렉산더 부블릭',
                date: '2024. 03. 02',
                description: 'ATP 500 대회 결승에서 부블릭을 2-0으로 완파하고 우승을 차지했습니다. 특히 준결승에서 메드베데프를 꺾는 파란을 일으키며 자신의 커리어 하이 시즌을 알린 대회였습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇫🇷 "프랑스 신사"</div>
                    <p>코트 밖에서는 조용하고 예술적인 감수성을 지닌 '모범생' 이미지입니다. 피아노 연주 영상을 SNS에 올리며 팬들과 소통하는 등 부드러운 매력을 발산합니다.</p>
                </div>
                <p>하지만 경기장에서는 관중의 엄청난 응원을 등에 업고 폭발적인 에너지를 뿜어내는 반전 매력이 있습니다.</p>
            `,
            recentForm: `
                <p><strong>"커리어 하이 경신 중"</strong></p>
                <p>2024년은 움베르에게 최고의 해입니다. 마르세유와 두바이에서 연속 우승을 차지하며 하드 코트 강자로서의 입지를 다졌습니다. 이제는 마스터스 이상의 큰 무대 우승을 노리고 있습니다.</p>
            `,
            faq: [
                {
                    question: '움베르는 정말 피아노를 잘 치나요?',
                    answer: '네, 수준급입니다. 어릴 때부터 피아노를 배웠으며, 투어 중에도 호텔 로비 등에 피아노가 있으면 연주하곤 합니다. 음악적인 리듬감이 테니스 플레이에도 긍정적인 영향을 준다고 믿습니다.'
                },
                {
                    question: '왜 실내 코트에서 강한가요?',
                    answer: '바람의 영향이 없고 공이 일정하게 튀는 실내 코트는 그의 빠르고 낮은 플랫 샷이 위력을 발휘하기 가장 좋은 환경입니다. 실제로 그의 투어 우승 대부분이 실내 하드 코트 대회에서 나왔습니다.'
                },
                {
                    question: '움베르의 코치는 누구인가요?',
                    answer: '그는 제레미 샤르디(전 프랑스 테니스 선수)의 지도를 받고 있습니다. 샤르디의 경험과 전략이 더해지면서 움베르의 경기 운영 능력이 한 단계 성장했다는 평가를 받습니다.'
                }
            ]
        }
    },
    'sebastian-baez': {
        name: '세바스티안 바에즈', nameEn: 'Sebastian Baez', country: 'Argentina', countryFlag: '🇦🇷', image: '/images/players/sebastian-baez.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '작은 고추가 맵다. 단신이지만 엄청난 활동량과 끈질긴 랠리 능력, 그리고 강력한 포핸드로 클레이 코트에서 무서운 저력을 보여주는 선수입니다.',
        detailedProfile: {
            oneLineSummary: '170cm의 "작은 거인", 지치지 않는 체력과 포핸드로 상대를 제압하는 클레이 전사.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🐜 "작은 거인"의 반란</div>
                    <p>170cm라는 테니스 선수치고 매우 작은 키에도 불구하고, 자신보다 20~30cm 큰 선수들을 압도합니다. 디에고 슈와르츠만의 뒤를 잇는 아르헨티나의 단신 에이스로, <strong>불굴의 투지</strong>와 엄청난 발놀림이 트레이드마크입니다.</p>
                </div>
                <p>클레이 코트에서 특히 강하며, 2023-2024 시즌에만 투어 4회 우승을 쓸어 담으며 '우승 청부사'로 떠올랐습니다.</p>
            `,
            playStyle: `
                <p><strong>"그라운드 스트로크 스페셜리스트"</strong></p>
                <p>전형적인 클레이 코트 스타일입니다. 베이스라인 뒤에서 톱스핀이 많이 걸린 포핸드로 상대를 좌우로 흔들고, 기회를 엿보다가 강력한 다운더라인으로 끝냅니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🔥 바에즈의 3가지 "무한 동력"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>전광석화 풋워크:</strong> 키가 작은 대신 누구보다 빠릅니다. 코트 커버리지가 워낙 좋아 수비 상황을 공격으로 바꿔버립니다.</li>
                        <li><strong>헤비 탑스핀 포핸드:</strong> 작은 체구에서 나온다고 믿기 힘든 묵직한 포핸드를 구사합니다. 바운드 후 높게 튀어 올라 상대를 괴롭힙니다.</li>
                        <li><strong>강철 멘탈:</strong> 포인트마다 "Vamos!"를 외치며스스로를 채찍질하고, 어떤 상황에서도 포기하지 않는 끈기를 보여줍니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '체력 (Stamina)', score: 10, description: '지치지 않는 에너자이저.' },
                { name: '스피드 (Speed)', score: 9.5, description: '투어에서 가장 빠른 발 중 하나.' },
                { name: '포핸드 (Forehand)', score: 9, description: '클레이에서 가장 위력적인 무기.' },
                { name: '멘탈 (Mental)', score: 9, description: '끝까지 물고 늘어지는 근성.' },
                { name: '서브 (Serve)', score: 6.5, description: '신체 조건상 약점이 될 수밖에 없음.' },
                { name: '네트 플레이 (Net)', score: 7, description: '주로 베이스라인 플레이를 선호함.' }
            ],
            growthStory: `
                <p>아르헨티나 부에노스아이레스 출신으로 2살 때 라켓을 잡았습니다. 유년 시절 코치였던 칸테로와의 인연을 지금까지 이어오고 있습니다.</p>
                <p>주니어 세계 랭킹 1위 출신으로 일찍이 재능을 인정받았으며, 프로 데뷔 후에도 챌린저 투어를 빠르게 평정하고 ATP 투어에 안착했습니다.</p>
            `,
            signatureMatch: {
                title: '2024 리우 오픈 500 결승 vs 마리아노 나보네',
                date: '2024. 02. 25',
                description: '자신의 커리어 중 가장 큰 타이틀(ATP 500)을 획득한 경기. 같은 아르헨티나 동료를 상대로 압도적인 경기력을 보여주며 2-0 완승을 거뒀습니다. 이 우승으로 남미 클레이 시즌의 최강자로 등극했습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🗣️ "Vamos!" 파이팅 맨</div>
                    <p>경기 내내 파이팅 넘치는 모습으로 관중에게 에너지를 전달합니다. 카메라 렌즈에 "나 왜 이렇게 잘해?(Why not me?)" 같은 문구를 적으며 자신감을 표현하기도 합니다.</p>
                </div>
                <p>단신 선수들에게 '할 수 있다'는 희망을 주는 롤 모델이기도 합니다.</p>
            `,
            recentForm: `
                <p><strong>"클레이의 왕자"</strong></p>
                <p>2024년 초반 리우 오픈과 산티아고 오픈을 연속 제패하며 10연승 이상을 달렸습니다. 클레이 코트 시즌에는 그 누구도 만나고 싶어 하지 않는 까다로운 상대입니다.</p>
            `,
            faq: [
                {
                    question: '바에즈의 키는 정말 170cm인가요?',
                    answer: '네, 프로필상 170cm(5피트 7인치)로 투어 최단신 그룹에 속합니다. 하지만 이를 극복하기 위해 엄청난 하체 훈련과 풋워크 연습을 소화했다고 합니다.'
                },
                {
                    question: '바에즈는 델 포트로와 관련이 있나요?',
                    answer: '후안 마르틴 델 포트로는 바에즈의 멘토이자 우상입니다. 델 포트로가 은퇴 전 바에즈와 함께 훈련하며 많은 조언을 해주었고, 아르헨티나 테니스의 계보를 잇도록 격려했다고 합니다.'
                },
                {
                    question: '하드 코트에서는 약한가요?',
                    answer: '과거에는 클레이 전문이라는 인식이 강했으나, 2023년 윈스턴-세일럼 오픈(하드 코트)에서 우승하며 하드 코트 경쟁력도 입증했습니다. 점점 올라운드 플레이어로 진화하고 있습니다.'
                }
            ]
        }
    },
    'lorenzo-musetti': {
        name: '로렌조 무세티', nameEn: 'Lorenzo Musetti', country: 'Italy', countryFlag: '🇮🇹', image: '/images/players/lorenzo-musetti.png', gender: 'male', plays: 'Right-handed', backhand: 'One-handed',
        longBio: '이탈리아의 예술가. 화려한 원핸드 백핸드와 창의적인 샷 메이킹으로 보는 이들을 매료시키는 스타일리시한 플레이어입니다.',
        detailedProfile: {
            oneLineSummary: '코트 위의 예술가, 낭만적인 원핸드 백핸드와 창의성으로 승부하는 테크니션.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🎨 "다 빈치의 후예" 테니스 예술가</div>
                    <p>로렌조 무세티는 아름다운 <strong>원핸드 백핸드</strong>와 마법 같은 샷 메이킹으로 '코트 위의 예술가'라 불립니다. 승패를 떠나 플레이 스타일 자체가 아름다워, 로저 페더러의 우아함을 그리워하는 팬들에게 큰 사랑을 받고 있습니다.</p>
                </div>
                <p>2024년 윔블던 4강, 파리 올림픽 동메달을 획득하며 야닉 시너와 함께 이탈리아 테니스의 부흥기를 이끄는 핵심 멤버로 성장했습니다.</p>
            `,
            playStyle: `
                <p><strong>"올코트 크리에이터 (All-court Creator)"</strong></p>
                <p>정형화된 플레이를 거부합니다. 베이스라인 뒤에서 엄청난 양의 스핀을 건 샷을 날리다가도, 기습적인 드롭샷이나 네트 대시로 득점합니다. 창의성이 그의 무기입니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🪄 무세티의 3가지 "매직 핸드"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>클래식 원핸드 백핸드:</strong> 가스케, 바브린카의 뒤를 잇는 명품 백핸드입니다. 다운더라인 위너가 터질 때의 쾌감은 최고입니다.</li>
                        <li><strong>예술적인 드롭샷:</strong> 손목 감각(Touch)이 타의 추종을 불허합니다. 상대가 예측하지 못한 타이밍에 공을 네트 앞에 툭 떨어뜨립니다.</li>
                        <li><strong>다양한 스핀:</strong> 슬라이스, 롭, 앵글 샷 등 회전을 자유자재로 다루며 상대를 혼란에 빠뜨립니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '창의성 (Creativity)', score: 10, description: '예측 불가능한 샷 셀렉션.' },
                { name: '테크닉 (Technique)', score: 9.5, description: '모든 구질을 자유자재로 구사.' },
                { name: '백핸드 (Backhand)', score: 9.5, description: '원핸드 백핸드의 로망 그 자체.' },
                { name: '멘탈 (Mental)', score: 7.5, description: '감정 기복이 경기력에 영향을 줌.' },
                { name: '서브 (Serve)', score: 8, description: '코스는 좋으나 파워는 평범함.' },
                { name: '포핸드 (Forehand)', score: 8.5, description: '회전량이 많아 까다로움.' }
            ],
            growthStory: `
                <p>이탈리아 카라라 출신으로, 어릴 때부터 나이답지 않은 노련한 플레이로 주목받았습니다. 2019년 호주 오픈 주니어 우승을 차지하며 세계 주니어 1위에 올랐습니다.</p>
                <p>프로 데뷔 후 클레이 코트에서 강점을 보이다가, 2024년 잔디 코트(윔블던 4강)에서의 맹활약으로 모든 코트에서 통하는 선수임을 증명했습니다. 어린 나이에 아빠가 된 후 책임감이 더해져 멘탈이 강해졌다는 평입니다.</p>
            `,
            signatureMatch: {
                title: '2024 파리 올림픽 동메달 결정전 vs 펠릭스 오제-알리아심',
                date: '2024. 08. 04',
                description: '이탈리아 테니스 역사상 100년 만의 올림픽 메달을 안긴 경기. 3세트 접전 끝에 승리하며 조국에 동메달을 바쳤습니다. 승리가 확정된 순간 코트에 누워 보여준 기쁨은 전 세계에 감동을 주었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👶 "아빠가 된 소년"</div>
                    <p>2024년 초 득남하여 아버지가 되었습니다. "아들을 위해 이긴다"는 인터뷰는 많은 팬들의 심금을 울렸고, 책임감 있는 가장의 모습이 더해져 호감도가 급상승했습니다.</p>
                </div>
                <p>잘생긴 이탈리아 미남형 얼굴에 스타일리시한 플레이가 더해져 화보 같은 장면을 자주 연출합니다.</p>
            `,
            recentForm: `
                <p><strong>"커리어 하이 시즌"</strong></p>
                <p>2024년 중반부터 기량이 만개했습니다. 특히 잔디 시즌 퀸즈 클럽 준우승, 윔블던 4강에 이어 올림픽 메달까지 획득하며 최고의 상승세를 타고 있습니다.</p>
            `,
            faq: [
                {
                    question: '무세티는 왜 원핸드 백핸드를 치나요?',
                    answer: '어릴 때 코치가 "너는 투핸드보다 원핸드가 더 자연스럽다"고 권유하여 바꾸게 되었습니다. 지금은 그의 가장 큰 자부심이자 정체성이 되었습니다.'
                },
                {
                    question: '무세티 문신의 의미는 무엇인가요?',
                    answer: '그의 팔에는 심장 박동 그래프 안에 테니스 라켓이 들어있는 문신이 있습니다. "테니스는 내 심장이다"라는 의미로, 테니스에 대한 그의 열정을 보여줍니다.'
                },
                {
                    question: '야닉 시너와 라이벌 관계인가요?',
                    answer: '선의의 경쟁자이자 동료입니다. 시너가 좀 더 앞서 나가고 있지만, 무세티 역시 자극을 받아 성장하고 있습니다. 두 선수는 이탈리아 테니스의 부흥을 이끄는 쌍두마차로 불립니다.'
                }
            ]
        }
    },

    'cameron-norrie': {
        name: '카메론 노리', nameEn: 'Cameron Norrie', country: 'United Kingdom', countryFlag: '🇬🇧', image: '/images/players/cameron-norrie.png', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: '영국의 철인. 지치지 않는 체력과 독특한 플랫 백핸드, 그리고 엄청난 회전량의 포핸드를 섞어 상대를 까다롭게 만드는 왼손잡이 전략가입니다.',
        detailedProfile: {
            oneLineSummary: '지칠 줄 모르는 "영국의 철인", 가장 까다로운 왼손잡이 전략가.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🔋 무한 배터리 "노리 머신"</div>
                    <p>카메론 노리는 투어에서 가장 체력이 좋은 선수 중 한 명입니다. 화려함보다는 <strong>지독한 꾸준함</strong>으로 상대를 질식시키는 플레이가 일품입니다. 평범해 보이지만 막상 상대해보면 공이 너무 까다로워 선수들이 기피하는 상대 1순위입니다.</p>
                </div>
                <p>뉴질랜드에서 자라 영국으로 귀화한 독특한 이력을 가졌으며, 인디언 웰스 우승으로 마스터스 챔피언 타이틀을 보유한 숨은 실력자입니다.</p>
            `,
            playStyle: `
                <p><strong>"지능형 카운터 펀처 (Intelligent Counter Puncher)"</strong></p>
                <p>상대의 힘을 역이용하고, 코트의 기하학적인 각도를 활용해 상대를 끊임없이 뛰어다니게 만듭니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🛠️ 노리의 3가지 "작업 도구"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>플랫 백핸드:</strong> 남들과 다르게 백핸드 테이크백이 매우 짧고 공을 밀어치듯 때립니다. 이로 인해 공 궤적이 낮고 빨라 타이밍을 맞추기 어렵습니다.</li>
                        <li><strong>헤비 스핀 포핸드:</strong> 백핸드와 정반대로 포핸드는 엄청난 양의 스핀을 걸어 높게 튀어 오르게 합니다. 이 극단적인 구질 차이가 상대를 혼란스럽게 합니다.</li>
                        <li><strong>강철 체력:</strong> 5세트 접전이 되어도 지친 기색이 없습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '체력 (Stamina)', score: 10, description: '타의 추종을 불허하는 심장.' },
                { name: '멘탈 (Mental)', score: 9.5, description: '어떤 상황에서도 평정심 유지.' },
                { name: '전술 (Tactics)', score: 9, description: '상대 약점을 파고드는 지능 플레이.' },
                { name: '리턴 (Return)', score: 8.5, description: '안정적이고 끈질긴 리턴.' },
                { name: '서브 (Serve)', score: 7.5, description: '파워보다는 코스 공략 위주.' },
                { name: '파워 (Power)', score: 7, description: '한 방보다는 연타 능력.' }
            ],
            growthStory: `
                <p>남아공에서 태어나 뉴질랜드에서 자랐고, 테니스 커리어를 위해 16세 때 영국으로 건너왔습니다. 이후 미국 TCU 대학에서 대학 테니스를 경험하며 기량을 닦았습니다.</p>
                <p>프로 데뷔 후 매년 조금씩 성장하여 2021년 인디언 웰스 우승, 2022년 윔블던 4강이라는 성과를 거두며 영국 테니스의 에이스로 자리 잡았습니다.</p>
            `,
            signatureMatch: {
                title: '2021 인디언 웰스 결승 vs 니콜로즈 바실라쉬빌리',
                date: '2021. 10. 17',
                description: '노리의 인생 역전 드라마. 첫 세트를 내주고도 끈질기게 따라붙어 역전 우승을 차지했습니다. 이 우승으로 "그랜드슬램 다음으로 큰 대회"인 마스터스 1000 시리즈 챔피언이 되었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">💂 "성실함의 아이콘"</div>
                    <p>화려한 스타성은 없지만, 묵묵히 자신의 길을 가는 성실함이 매력입니다. 인터뷰에서도 항상 겸손하고 침착한 모습을 보여주며, "노력은 배신하지 않는다"는 것을 몸소 증명하는 선수입니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"꾸준함의 대명사"</strong></p>
                <p>Top 20 내외를 꾸준히 유지하며 언제나 제 몫을 해내는 선수입니다. 클레이, 하드, 잔디를 가리지 않고 일정 수준 이상의 성적을 내는 '올 코터'입니다.</p>
            `,
            faq: [
                {
                    question: '노리는 영국 선수인가요, 뉴질랜드 선수인가요?',
                    answer: '현재는 영국 국적(GBR)으로 뛰고 있습니다. 부모님은 영국인(스코틀랜드, 웨일스)이며, 남아공에서 태어나 뉴질랜드에서 자랐습니다. 주니어 시절에는 뉴질랜드 대표였으나 2013년에 영국으로 테니스 국적을 옮겼습니다.'
                },
                {
                    question: '백핸드 폼이 왜 특이한가요?',
                    answer: '백핸드 테이크백이 거의 없이 바로 공을 밀어 치는 독특한 메커니즘을 가지고 있습니다. 이는 상대가 샷의 방향을 예측하기 어렵게 만들고, 빠른 템포로 공을 돌려보내는 장점이 있습니다.'
                },
                {
                    question: '노리의 대학 경력이 도움이 되었나요?',
                    answer: '네, 그는 미국 TCU(텍사스 크리스천 대학교)에서 대학 테니스를 경험했습니다. 이 기간 동안 많은 실전 경험을 쌓고 정신적으로 성숙해진 것이 프로 생활에 큰 밑거름이 되었다고 밝혔습니다.'
                }
            ]
        }
    },
    'tallon-griekspoor': {
        name: '탈론 크리에크스푸르', nameEn: 'Tallon Griekspoor', country: 'Netherlands', countryFlag: '🇳🇱', image: '/images/players/tallon-griekspoor.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '네덜란드 테니스의 에이스. 네덜란드 역대 최다 우승 기록을 갱신하고 있으며, 강력한 서브와 포핸드를 앞세운 공격적인 플레이가 특징입니다.',
        detailedProfile: {
            oneLineSummary: '네덜란드 테니스의 자존심, 홈 코트에서 무적에 가까운 "플라잉 더치맨".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇳🇱 "오렌지 군단의 에이스"</div>
                    <p>리하르트 크라이첵, 로빈 하세의 뒤를 잇는 네덜란드 테니스의 간판스타입니다. 특히 <strong>홈(네덜란드)에서 열리는 대회</strong>에서 유독 강한 모습을 보여주며 '홈 강자'의 면모를 과시합니다.</p>
                </div>
                <p>2023년 한 해에만 투어 2승을 거두며 세계 랭킹 20위권에 진입하며 당시 커리어 하이를 기록했습니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 베이스라이너 (Aggressive Baseliner)"</strong></p>
                <p>큰 키에서 나오는 강력한 서브와 시원한 포핸드가 주무기입니다. 수비보다는 공격으로 주도권을 잡는 스타일입니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🍊 탈론의 3가지 "오렌지 파워"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>강력한 서브:</strong> 첫 서브 성공률과 득점률이 매우 높습니다. 그의 서비스 게임을 브레이크하는 것은 쉽지 않습니다.</li>
                        <li><strong>포핸드 역크로스:</strong> 찬스 볼이 오면 주저 없이 포핸드로 돌아서서 역크로스 위너를 꽂습니다.</li>
                        <li><strong>홈 버프:</strong> 네덜란드 관중들의 응원을 받으면 경기력이 120% 상승하는 독특한 특징이 있습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '서브 (Serve)', score: 9, description: '매우 강력하고 안정적임.' },
                { name: '포핸드 (Forehand)', score: 9, description: '결정구 능력이 탁월함.' },
                { name: '멘탈 (Mental)', score: 7.5, description: '다혈질적인 면이 있어 감정 조절 필요.' },
                { name: '네트 플레이 (Net)', score: 7.5, description: '기복이 있지만 준수한 편.' },
                { name: '백핸드 (Backhand)', score: 8, description: '안정적인 랠리 가능.' },
                { name: '움직임 (Movement)', score: 8, description: '큰 키에 비해 준수한 스피드.' }
            ],
            growthStory: `
                <p>테니스 가족(형들도 테니스 선수)에서 자라 자연스럽게 라켓을 잡았습니다. 챌린저 무대에서 '챌린저의 왕'이라 불릴 만큼 압도적인 성적(단일 시즌 8회 우승)을 거두고 ATP 투어에 입성했습니다.</p>
            `,
            signatureMatch: {
                title: '2023 로즈말렌 오픈 결승 vs 조던 톰슨',
                date: '2023. 06. 18',
                description: '홈인 네덜란드 잔디 코트에서 열린 대회. 결승에서 접전 끝에 우승을 차지하며 자국 팬들을 열광시켰습니다. 이 우승으로 그는 하드, 잔디 코트 모두에서 우승 타이틀을 보유하게 되었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🦁 "사자후" 세리머니</div>
                    <p>중요한 포인트를 따거나 승리했을 때 포효하는 모습이 사자를 연상시킵니다. 열정적인 제스처와 파이팅으로 경기장 분위기를 뜨겁게 만듭니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"Top 20 안착을 노린다"</strong></p>
                <p>꾸준히 시드권(32위 이내)을 유지하며 그랜드슬램 3회전 이상을 노리고 있습니다. 강자들과 대등한 경기를 펼치며 '자이언트 킬러'의 본능을 보여주고 있습니다.</p>
            `,
            faq: [
                {
                    question: '이름 발음이 어렵습니다.',
                    answer: '네덜란드어 발음이라 까다롭습니다. 한국에서는 "탈론 그릭스푸어" 또는 "크리에크스푸르"로 표기는 하지만, 현지 발음은 "크리크스푸어"에 가깝습니다.'
                },
                {
                    question: '챌린저 투어 기록은 무엇인가요?',
                    answer: '그는 2021년 한 해 동안 챌린저 대회에서 무려 8번이나 우승하며 단일 시즌 최다 우승 기록을 세웠습니다. 이는 그가 ATP 투어 레벨로 올라갈 준비가 완벽히 되었음을 증명하는 사건이었습니다.'
                },
                {
                    question: '형제가 모두 테니스 선수인가요?',
                    answer: '네, 쌍둥이 형제인 스콧과 형 케빈 모두 테니스 선수 활동을 했습니다. 테니스 집안의 DNA를 물려받았습니다.'
                }
            ]
        }
    },
    'nicolas-jarry': {
        name: '니콜라스 자리', nameEn: 'Nicolas Jarry', country: 'Chile', countryFlag: '🇨🇱', image: '/images/players/nicolas-jarry.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "칠레 산티아고 출신 오른손잡이 선수(키 2.0m)입니다. 2018년 3월 상파울루에서 첫 ATP 투어 단식 결승에 올랐고(파비오 포니니에게 패배), 2019년 바스타드, 2023년 산티아고·제네바에서 ATP 투어 단식 타이틀을 땄습니다. 2024년 로마 마스터스 1000 결승에 올라 같은 달 커리어 최고 16위를 기록했습니다. ATP 투어 단식 결승은 모두 7번으로 3번 우승, 4번 결승 진출입니다. 복식에서는 2018년 키토(한스 포들리프니크-카스티요와)와 2019년 리우데자네이루(막시모 곤살레스와)에서 ATP 투어 복식 타이틀 2개를 땄습니다. 출처: ATP 바이오·결승 기사, 2019 ATP 미디어 가이드, 롤랑가로스 공식 선수 페이지.",
        detailedProfile: {"oneLineSummary":"2024년 로마 마스터스 1000 결승에 오르고 ATP 투어 단식 타이틀 3개를 딴 칠레의 니콜라스 자리.","whyNotable":"<p>니콜라스 자리(Nicolas Jarry)는 칠레 산티아고 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/32019-n.jarry\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키 2.0m, 최고 단식 순위 16위, 최고 복식 순위 40위를 표시합니다(2026년 12월 20일 확인).</p><ul><li><a href=\"https://www.atptour.com/en/players/nicolas-jarry/j551/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 2024년 5월 단식 커리어 최고 16위에 올랐고, 2007년 페르난도 곤살레스 이후 처음으로 마스터스 1000 결승(로마)에 오른 칠레 선수가 되었습니다.</li><li>2024년 로마 결승에서는 알렉산더 즈베레프(Alexander Zverev)에게 4-6, 5-7로 졌습니다(<a href=\"https://www.atptour.com/en/news/zverev-jarry-rome-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>).</li><li>ATP 투어 단식 결승은 7번입니다. 2019년 바스타드, 2023년 산티아고와 제네바에서 우승(3번)했고, 2018년 상파울루, 2019년 제네바, 2024년 부에노스아이레스, 2024년 로마에서는 결승에서 졌습니다(4번). 아래 표에 상대와 점수를 정리했습니다.</li></ul>","playStyle":"<p>이 페이지는 자리의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 기본 정보는 오른손잡이, 키 2.0m입니다(롤랑가로스 공식 선수 페이지).</p><p>ATP 바이오는 2019년 바스타드 타이틀을 한 세트도 내주지 않고 땄다고 적었습니다.</p><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>내 서비스 게임에서 첫 서비스가 들어갔을 때와 아닐 때 포인트를 따로 세기</li><li>랠리를 4회 이하, 5~8회, 9회 이상으로 나눠 누가 이겼는지 표시하기</li><li>브레이크 포인트 상황에서 어느 쪽으로 서비스를 넣었는지 적기</li></ul><p>이 항목은 관찰 기준의 예시일 뿐 선수를 평가한 결과가 아닙니다. 같은 표를 동호회 경기에 쓰면 내가 어디서 점수를 잃는지 알 수 있습니다.</p>","growthStory":"<p>ATP 바이오에 따르면 할아버지 하이메 피욜(Jaime Fillol)은 톱20에 들었던 선수로, 그에게 첫 라켓을 주고 어린 그를 윔블던과 US오픈에 데려갔습니다. 부모 모두 칠레에서 프로 배구 선수로 뛰었고, 그는 주니어 시절 최고 8위까지 올랐습니다.</p><h3>2018년: 첫 투어 결승과 톱50 마무리</h3><p>2018년 3월 4일(일) 브라질 오픈(상파울루) 결승이 자리의 첫 ATP 투어 단식 결승이었습니다. 첫 세트를 6-1로 땄지만 파비오 포니니(Fabio Fognini)에게 1-6, 6-1, 6-4로 역전패했습니다. <a href=\"https://www.atptour.com/en/news/fognini-jarry-sao-paulo-2018-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>는 당시 22세였던 그가 이 대회 포인트로 다음 날 개인 최고 61위에 오른다고 적었습니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2019/2019-atp-media-guide-player-bios-e-to-k.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2019 ATP 미디어 가이드 선수 소개</a>에 따르면 그는 2018년을 43위로 마쳤고, 2009년 곤살레스(11위) 이후 처음으로 연말 톱50에 든 칠레 선수가 되었습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"니콜라스 자리 ATP 투어 단식 결승 7회: 우승 3, 결승 진출 4(ATP 바이오·결승 기사·미디어 가이드 기준, 2026년 12월 20일 확인)\" tabindex=\"0\"><table><caption>니콜라스 자리 ATP 투어 단식 결승 7회: 우승 3, 결승 진출 4(ATP 바이오·결승 기사·미디어 가이드 기준, 2026년 12월 20일 확인)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">대회</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">2018년</th><td>상파울루</td><td>결승 진출(첫 ATP 투어 결승), 2018년 3월 4일 파비오 포니니에게 6-1, 1-6, 4-6 패배</td></tr><tr><th scope=\"row\">2019년</th><td>바스타드</td><td>우승(첫 ATP 투어 타이틀, 무실세트), 결승에서 후안 이그나시오 론데로(Juan Ignacio Londero)에게 7-6(7), 6-4 승리</td></tr><tr><th scope=\"row\">2019년</th><td>제네바</td><td>결승 진출(무실세트로 결승 진출), 2019년 5월 25일 알렉산더 즈베레프에게 패배(즈베레프가 챔피언십 포인트 2개를 막음)</td></tr><tr><th scope=\"row\">2023년</th><td>산티아고</td><td>우승, 결승에서 토마스 마르틴 에체베리(Tomas Martin Etcheverry)에게 6-7(5), 7-6(5), 6-2 승리(2023년 3월 5일)</td></tr><tr><th scope=\"row\">2023년</th><td>제네바</td><td>우승, 결승에서 그리고르 디미트로프(Grigor Dimitrov)에게 7-6(1), 6-1 승리(2023년 5월 27일)</td></tr><tr><th scope=\"row\">2024년</th><td>부에노스아이레스</td><td>결승 진출, 파쿤도 디아스 아코스타(Facundo Diaz Acosta)에게 3-6, 4-6 패배(2024년 2월 18일)</td></tr><tr><th scope=\"row\">2024년</th><td>로마 마스터스 1000</td><td>결승 진출, 알렉산더 즈베레프에게 4-6, 5-7 패배</td></tr></tbody></table></div><h3>ATP 투어 복식 결승</h3><p><a href=\"https://www.rolandgarros.com/en-us/players/32019-n.jarry\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 ATP 복식 타이틀 2개, 복식 최고 순위 40위를 표시합니다(2026년 12월 20일 확인). ATP 공식 자료에서 확인한 복식 결승은 아래와 같습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"니콜라스 자리 ATP 투어 복식 결승(ATP 미디어 가이드·기사 기준, 2026년 12월 20일 확인)\" tabindex=\"0\"><table><caption>니콜라스 자리 ATP 투어 복식 결승(ATP 미디어 가이드·기사 기준, 2026년 12월 20일 확인)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">대회</th><th scope=\"col\">파트너</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">2018년</th><td>키토</td><td>한스 포들리프니크-카스티요(Hans Podlipnik-Castillo, 칠레)</td><td>우승(첫 ATP 투어 복식 결승이자 첫 타이틀), 결승에서 오스틴 크라이첵(Austin Krajicek)·잭슨 위드로(Jackson Withrow) 조에 7-6(6), 6-3 승리</td></tr><tr><th scope=\"row\">2019년</th><td>리우데자네이루</td><td>막시모 곤살레스(Maximo Gonzalez)</td><td>우승, 결승에서 토마스 벨루치(Thomaz Bellucci)·호제리우 두트라 시우바(Rogerio Dutra Silva) 조에 6-7(3), 6-3, [10-7] 승리</td></tr></tbody></table></div><p>2018년 키토 우승의 상대와 점수는 <a href=\"https://www.atptour.com/-/media/files/media-guide/2019/2019-atp-media-guide-records-results.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2019 ATP 미디어 가이드 기록·결과편</a>에, 첫 복식 결승이었다는 점은 <a href=\"https://www.atptour.com/-/media/files/media-guide/2019/2019-atp-media-guide-player-bios-e-to-k.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">같은 해 선수 소개</a>에 나옵니다. 2019년 리우데자네이루 우승은 <a href=\"https://www.atptour.com/-/media/2caea5639e064d65908217fc203c597d.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2019 바스타드 ATP 미디어 노트</a>(곤살레스와 두 번째 투어 복식 타이틀, 벨루치·두트라 시우바 조 상대)와 <a href=\"https://www.rioopen.com/en/rio-open/campeoes-anteriores\" target=\"_blank\" rel=\"noopener noreferrer\">리우 오픈 공식 역대 우승자 목록</a>, 점수가 실린 <a href=\"https://www.atptour.com/-/media/407f82a27cbc4db19ecc5f60ab6506ff.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 미디어 노트의 리우 복식 역대 결승 표</a>로 확인했습니다.</p><h3>그랜드슬램 단식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"니콜라스 자리 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 20일 확인)\" tabindex=\"0\"><table><caption>니콜라스 자리 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 20일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2023</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4회전</td><td>2023</td></tr><tr><th scope=\"row\">윔블던</th><td>4회전</td><td>2025</td></tr><tr><th scope=\"row\">US오픈</th><td>3회전</td><td>2023</td></tr></tbody></table></div><h3>그랜드슬램 복식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"니콜라스 자리 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 20일 확인)\" tabindex=\"0\"><table><caption>니콜라스 자리 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 20일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2019</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>8강</td><td>2018</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2018</td></tr><tr><th scope=\"row\">US오픈</th><td>8강</td><td>2018</td></tr></tbody></table></div>","signatureMatch":{"title":"2024 로마 마스터스 1000 결승 vs 알렉산더 즈베레프","date":"2024년 5월 19일","description":"자리는 첫 마스터스 1000 결승인 로마에서 알렉산더 즈베레프(Alexander Zverev)에게 4-6, 5-7로 졌습니다(ATP 기사). ATP 바이오는 이 결승으로 그가 2007년 페르난도 곤살레스 이후 처음 마스터스 1000 결승에 오른 칠레 선수가 되었고, 같은 달 커리어 최고 16위에 올랐다고 적었습니다. 영상을 볼 때는 2세트 후반 서비스 게임에서 첫 서비스 성공 여부를 세어 보세요(편집부 제안).","sourceUrl":"https://www.atptour.com/en/news/zverev-jarry-rome-2024-final"},"fanAppeal":"<p>테니스 집안에서 자랐다는 점이 자주 소개됩니다. ATP 바이오에 따르면 할아버지 하이메 피욜과 작은할아버지 알바로 피욜도 프로 선수였고, 이모 카탈리나 피욜은 산티아고 ATP 250 대회의 토너먼트 디렉터입니다.</p><p>함께 볼 만한 프로필: <a href=\"/players/alexander-zverev\">알렉산더 즈베레프</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 20일.</strong></p><ul><li>2025년 윔블던에서 단식 4회전에 올랐습니다(ATP 바이오, 롤랑가로스 공식 선수 페이지).</li><li>2026년 2월 23일(월) 산티아고 1회전에서 디노 프리즈미치(Dino Prizmic)에게 3-6, 7-5, 2-6으로 졌습니다. <a href=\"https://www.atptour.com/en/news/santiago-2026-report-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 그가 2025년 7월 윔블던에서 주앙 폰세카(Joao Fonseca)를 꺾고 4회전에 오른 뒤 투어 레벨 승리를 노리고 있었다고 적었습니다.</li><li>롤랑가로스 공식 선수 페이지(2026년 12월 20일 확인)는 현재 단식·복식 순위를 표시하지 않고, 2026년 그랜드슬램 기록도 없습니다.</li></ul><p>현재 순위와 출전 일정은 <a href=\"https://www.atptour.com/en/players/nicolas-jarry/j551/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 사이트</a>에서 확인하세요.</p>","faq":[{"question":"니콜라스 자리의 ATP 투어 단식 결승과 타이틀은 몇 번인가요?","answer":"결승 7번에 우승 3번입니다. 2019년 바스타드, 2023년 산티아고와 제네바에서 우승했고, 2018년 상파울루, 2019년 제네바, 2024년 부에노스아이레스, 2024년 로마에서는 결승에서 졌습니다. 출처는 ATP 바이오와 결승 기사입니다."},{"question":"첫 ATP 투어 결승은 언제였나요?","answer":"2018년 3월 4일 상파울루(브라질 오픈) 결승입니다. 첫 세트를 6-1로 땄지만 파비오 포니니에게 1-6, 6-1, 6-4로 졌습니다(ATP 결승 기사, 2019 ATP 미디어 가이드)."},{"question":"2024년 로마 결승 결과는요?","answer":"알렉산더 즈베레프에게 4-6, 5-7로 졌습니다. 그의 첫 마스터스 1000 결승이었습니다(ATP 결승 기사)."},{"question":"커리어 최고 순위는요?","answer":"ATP 바이오 기준 단식 16위(2024년 5월)입니다. 롤랑가로스 공식 선수 페이지는 복식 최고 40위를 표시합니다."},{"question":"그랜드슬램 단식 최고 성적은요?","answer":"롤랑가로스 4회전(2023년)과 윔블던 4회전(2025년)입니다. US오픈은 2023년 3회전, 호주오픈은 2023년 2회전이 최고입니다(롤랑가로스 공식 선수 페이지)."},{"question":"복식 타이틀도 있나요?","answer":"네, ATP 투어 복식 타이틀이 2개 있습니다. 2018년 키토에서 한스 포들리프니크-카스티요와 오스틴 크라이첵·잭슨 위드로 조를 7-6(6), 6-3으로 꺾고 첫 복식 타이틀을 땄고, 2019년 리우데자네이루에서 막시모 곤살레스와 토마스 벨루치·호제리우 두트라 시우바 조를 6-7(3), 6-3, [10-7]로 꺾었습니다. 출처는 2019 ATP 미디어 가이드, ATP 미디어 노트, 리우 오픈 공식 사이트이며, 롤랑가로스 공식 선수 페이지의 복식 타이틀 수도 2개입니다."},{"question":"2019년 제네바 결승은 어땠나요?","answer":"2019년 5월 25일 알렉산더 즈베레프에게 졌습니다. 즈베레프가 챔피언십 포인트 2개를 막고 우승했습니다(ATP 기사)."}]}
    },
    'alejandro-davidovich-fokina': {
        name: '알레한드로 다비도비치 포키나', nameEn: 'Alejandro Davidovich Fokina', country: 'Spain', countryFlag: '🇪🇸', image: '/images/players/alejandro-davidovich-fokina.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '다이빙 샷의 장인. 코트 위에서 몸을 아끼지 않는 허슬 플레이와 팬들을 열광시키는 쇼맨십으로 유명한 스페인의 재능입니다.',
        detailedProfile: {
            oneLineSummary: '코트 위를 날아다니는 "다이빙 샷"의 달인, 예측 불가능한 스페인의 야생마.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🐬 "코트 위의 돌고래"</div>
                    <p>다른 선수들은 포기할 공을 몸을 날려 받아내는 <strong>다이빙 샷</strong>이 그의 트레이드마크입니다. 클레이 코트뿐만 아니라 하드 심지어 잔디 코트에서도 다이빙을 서슴지 않는 열정을 보여줍니다. "Foki"라는 애칭으로 불리며 팬들에게 즐거움을 선사합니다.</p>
                </div>
                <p>주니어 윔블던 챔피언 출신으로, 2022년 몬테카를로 마스터스에서 조코비치를 꺾고 결승에 오르며 잠재력을 폭발시켰습니다.</p>
            `,
            playStyle: `
                <p><strong>"창의적 공격형 베이스라이너"</strong></p>
                <p>정형화되지 않은, 날것 그대로의 테니스를 구사합니다. 드롭샷을 매우 자주 시도하며, 언더암 서브도 기습적으로 사용합니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🎭 포키의 3가지 "서프라이즈"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>무한 드롭샷:</strong> 투어에서 드롭샷을 가장 사랑하는 선수 중 한 명입니다. 상대가 베이스라인 뒤로 물러나면 여지없이 짧은 공을 놓습니다.</li>
                        <li><strong>곡예사 수비:</strong> 몸을 사리지 않는 다이빙과 슬라이딩으로 믿을 수 없는 수비 장면을 만들어냅니다. 하이라이트 필름 제조기입니다.</li>
                        <li><strong>감정 표현:</strong> 기쁠 때나 화날 때나 감정을 숨기지 않습니다. 라켓을 던지거나 포효하는 등 다혈질적인 면모도 있습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '창의성 (Creativity)', score: 9.5, description: '뻔한 샷을 거부함.' },
                { name: '운동신경 (Athleticism)', score: 9.5, description: '다이빙 샷이 가능한 유연성.' },
                { name: '백핸드 (Backhand)', score: 8.5, description: '다운더라인이 매우 날카로움.' },
                { name: '멘탈 (Mental)', score: 6.5, description: '감정 기복이 심해 자멸하기도 함.' },
                { name: '서브 (Serve)', score: 7.5, description: '평균적인 수준.' },
                { name: '체력 (Stamina)', score: 8, description: '마라톤 매치를 자주 함.' }
            ],
            growthStory: `
                <p>스페인 말라가에서 러시아인 아버지와 스웨덴인 어머니 사이에서 태어났습니다. 2017년 윔블던 주니어 우승을 차지하며 스페인 테니스의 유망주로 떠올랐습니다.</p>
                <p>프로 전향 후 꾸준히 성장하여 2022년 몬테카를로 준우승으로 세계적인 주목을 받았습니다. 동물 애호가로도 유명하며 유기견 입양 캠페인 'Adoptas.org'를 운영하고 있습니다.</p>
            `,
            signatureMatch: {
                title: '2022 몬테카를로 마스터스 2회전 vs 노박 조코비치',
                date: '2022. 04. 12',
                description: '그의 이름을 전 세계에 알린 경기. 세계 1위 조코비치를 상대로 끊임없는 드롭샷과 변칙 플레이로 괴롭힌 끝에 2-1 승리를 거뒀습니다. 이 승리를 발판으로 결승까지 진출하는 기염을 토했습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🐶 "동물 사랑꾼"</div>
                    <p>유기 동물을 돕는 재단(Adoptas.org)을 직접 설립하여 운영할 정도로 동물을 사랑합니다. 코트 밖에서의 따뜻한 마음씨가 팬들에게 큰 감동을 줍니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"안정감을 찾는 중"</strong></p>
                <p>폭발력은 입증되었으나 기복을 줄이는 것이 과제입니다. 2023년 캐나다 마스터스 4강 등 굵직한 성적을 내고 있으며, 멘탈만 잡히면 탑 10도 가능한 재능입니다.</p>
            `,
            faq: [
                {
                    question: '왜 하드 코트에서도 다이빙을 하나요?',
                    answer: '그는 "공을 살리기 위해서라면 본능적으로 몸이 먼저 반응한다"고 말합니다. 부상의 위험이 있지만, 그의 트레이드마크가 된 플레이 스타일입니다.'
                },
                {
                    question: '국적은 스페인인데 이름이 러시아식인가요?',
                    answer: '아버지가 러시아 출신 복서였고, 어머니도 러시아계 스웨덴인입니다. 부모님이 스페인에 정착하여 그를 낳았기 때문에 스페인 국적을 가지게 되었습니다.'
                },
                {
                    question: '언더암 서브를 자주 하나요?',
                    answer: '네, 닉 키리오스, 알렉산더 부블릭과 함께 투어에서 언더암 서브를 가장 잘 활용하는 선수 중 한 명입니다. 상대의 리턴 위치가 멀리 떨어져 있을 때 기습적으로 구사합니다.'
                }
            ]
        }
    },
    'alex-michelsen': {
        name: '알렉스 미첼슨', nameEn: 'Alex Michelsen', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/alex-michelsen.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "미국 캘리포니아주 라구나힐스 출신의 오른손잡이 ATP 선수(키 1.93m)입니다. 2026년 US오픈에서 처음 그랜드슬램 8강에 올랐고, 커리어 최고 순위는 2025년 7월의 30위입니다. 단식 투어 결승에는 2023년 뉴포트, 2024년 뉴포트·윈스턴세일럼에서 올랐습니다(ATP·롤랑가로스·US오픈 공식 자료).",
        detailedProfile: {"oneLineSummary":"2026년 US오픈에서 처음 그랜드슬램 8강에 오른 미국의 알렉스 미첼슨, 커리어 최고 30위(2025년 7월).","whyNotable":"<p>알렉스 미첼슨(Alex Michelsen)은 미국 캘리포니아주 라구나힐스 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/49300-a.michelsen\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.93m로 적고 있습니다.</p><ul><li>2026년 US오픈 4회전에서 27번 시드 토마스 마르틴 에체베리를 7-6, 6-4, 6-4로 이기고 처음 그랜드슬램 8강에 올랐습니다(<a href=\"https://www.usopen.org/amp/en_US/news/articles/2026-09-06/alex_michelsen_vs_tomas_martin_etcheverry_at_the_2026_us_open.html\" target=\"_blank\" rel=\"noopener noreferrer\">US오픈 공식 기사, 2026년 9월 6일</a>). 8강에서는 프랜시스 티아포에게 5세트 끝에 졌습니다(<a href=\"https://www.atptour.com/en/news/michelsen-us-open-2026-qf-reaction\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</li><li>2023년 뉴포트에서 첫 투어 경기 승리부터 결승 진출까지 해냈고, ATP 바이오는 2016년 멤피스의 테일러 프리츠 이후 가장 어린 미국인 투어 결승 진출자라고 적었습니다(<a href=\"https://www.atptour.com/en/players/alex-michelsen/m0qi/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>).</li><li>커리어 최고 순위는 2025년 7월의 30위입니다(ATP 바이오). 롤랑가로스 공식 선수 페이지도 최고 단식 순위를 30위로 표시합니다. 단식 투어 타이틀은 아직 없습니다(같은 페이지 0개).</li><li>2022년 윔블던 주니어 남자 복식에서 세바스천 고르즈니(Sebastian Gorzny)와 함께 정상에 올랐습니다. 본인은 ATP 바이오에서 이 순간을 가장 좋아하는 테니스 순간으로 꼽았습니다.</li></ul><p>외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 미첼슨의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 정보는 오른손잡이, 키 1.93m입니다(롤랑가로스 공식 선수 페이지).</p><ul><li>ATP 바이오에서 본인은 백핸드를 가장 좋아하는 샷으로, 하드코트를 가장 좋아하는 코트로 꼽았습니다. 본인 응답이며 경기력 평가가 아닙니다.</li><li>2026년 US오픈 중 ATP 기사는 그가 4경기를 치르는 동안 한 세트도 내주지 않은 유일한 생존 선수였고, 타이브레이크까지 간 세트는 두 번뿐이었다고 적었습니다(<a href=\"https://www.atptour.com/en/news/vliegen-us-open-2026-coaches-corner\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 9월 8일</a>).</li><li>같은 기사에서 크리스토프 플리겐(Kristof Vliegen)은 “He wants to be a champion”이라며 그의 승부욕을 설명했습니다.</li></ul><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>타이브레이크에서 첫 서비스 성공 여부를 포인트마다 표시하기</li><li>백핸드 쪽으로 온 공을 돌아서 포핸드로 친 횟수 세기</li><li>5세트 경기에서 세트별 실수 수 비교하기</li></ul><p>이 항목은 관찰 예시일 뿐입니다. 내 경기에서도 긴 경기 후반 실수가 늘어나는지 같은 표로 확인할 수 있습니다.</p>","growthStory":"<p>ATP 바이오에 따르면 미첼슨은 세 살에 테니스를 시작했습니다. 2024년 8월 처음 50위 안에 들었고, 2024년 로스카보스에서 당시 9위 알렉스 드 미노를 이겨 첫 톱10 상대 승리를 거뒀습니다. 2025년 호주오픈에서는 스테파노스 치치파스를 이기는 등 처음 그랜드슬램 4회전에 올랐고, 2025년 토론토에서 10위 무세티를 이기고 첫 마스터스 1000 8강에 올랐습니다. 2026년 인디언웰스에서는 7위 테일러 프리츠를 이기고 4회전에 올랐습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"알렉스 미첼슨 ATP 투어 결승(ATP 공식 바이오)\" tabindex=\"0\"><table><caption>알렉스 미첼슨 ATP 투어 결승(ATP 공식 바이오)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">대회</th><th scope=\"col\">종목</th></tr></thead><tbody><tr><th scope=\"row\">2023년</th><td>뉴포트</td><td>단식 결승 진출</td></tr><tr><th scope=\"row\">2024년</th><td>뉴포트</td><td>단식 결승 진출(지론에게 매치 포인트를 잡았으나 패배)</td></tr><tr><th scope=\"row\">2024년</th><td>윈스턴세일럼</td><td>단식 결승 진출</td></tr><tr><th scope=\"row\">2024년</th><td>신시내티 마스터스 1000</td><td>복식 결승 진출(맥도널드와 함께)</td></tr><tr><th scope=\"row\">2025년</th><td>상하이 마스터스 1000</td><td>복식 결승 진출(예란손과 함께)</td></tr></tbody></table></div><h3>그랜드슬램 단식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"알렉스 미첼슨 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>알렉스 미첼슨 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>4회전(16강)</td><td>2025년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2026년</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2024년, 2025년, 2026년</td></tr><tr><th scope=\"row\">US오픈</th><td>8강</td><td>2026년</td></tr></tbody></table></div><h3>그랜드슬램 복식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"알렉스 미첼슨 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지)\" tabindex=\"0\"><table><caption>알렉스 미첼슨 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2024년, 2025년</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2022년, 2024년</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/en/players/alex-michelsen/m0qi/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오(2026년 8월 27일 갱신본)</a>, <a href=\"https://www.rolandgarros.com/en-us/players/49300-a.michelsen\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>. 롤랑가로스 공식 선수 페이지의 최고 복식 순위는 67위입니다. 복식 결승 파트너는 ATP 바이오가 성만 적어 성만 표기했습니다.</p>","signatureMatch":{"title":"2026 US오픈 4회전 vs 토마스 마르틴 에체베리","date":"2026년 9월 6일","description":"미첼슨은 US오픈 4회전에서 27번 시드 토마스 마르틴 에체베리(Tomas Martin Etcheverry)를 7-6, 6-4, 6-4로 이기고 처음 그랜드슬램 8강에 올랐습니다(US오픈 공식 기사 표기, 타이브레이크 점수는 기사에 없음). 이어진 8강에서는 프랜시스 티아포에게 4시간 39분, 5세트 끝에 졌습니다(ATP 기사 2026년 9월 9일). 영상을 볼 때는 1세트 타이브레이크의 포인트마다 누가 랠리를 먼저 끝냈는지 적어 보세요(편집부 제안).","sourceUrl":"https://www.usopen.org/amp/en_US/news/articles/2026-09-06/alex_michelsen_vs_tomas_martin_etcheverry_at_the_2026_us_open.html"},"fanAppeal":"<p>2026년 US오픈 8강에서 진 뒤 티아포는 미첼슨을 투어의 좋은 친구라고 부르며 위로했고, 미첼슨은 “He's a great guy for consoling me in that moment.”라고 말했습니다(<a href=\"https://www.atptour.com/en/news/michelsen-us-open-2026-qf-reaction\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 9월 9일</a>).</p><p>ATP 바이오에 따르면 그의 테니스 우상은 가엘 몽피스이고, 가장 좋아하는 대회는 윔블던입니다.</p><p>함께 볼 만한 프로필: 2026년 US오픈 상대 <a href=\"/players/tomas-martin-etcheverry\">토마스 마르틴 에체베리</a>·<a href=\"/players/frances-tiafoe\">프랜시스 티아포</a>, 2026년 브뤼셀 상대 <a href=\"/players/david-goffin\">다비드 고핀</a>·<a href=\"/players/arthur-fils\">아서 필스</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li>2026년 그랜드슬램 단식: 호주오픈 1회전, 롤랑가로스 3회전, 윔블던 1회전, US오픈 8강(롤랑가로스 공식 선수 페이지, US오픈 공식 기사).</li><li>2026년 9월 9일 ATP 기사는 그를 ATP 라이브 랭킹 33위로 적었습니다(<a href=\"https://www.atptour.com/en/news/michelsen-us-open-2026-qf-reaction\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</li><li>2026년 10월 22일 브뤼셀에서 다비드 고핀을 6-3, 6-4로 이겼고, 이 경기가 고핀의 마지막 경기였습니다(<a href=\"https://www.atptour.com/en/news/brussels-2026-report-thursday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 다음 경기에서 아서 필스에게 져 8강에서 멈췄습니다(<a href=\"https://www.atptour.com/en/news/fils-pif-atp-live-race-to-turin-26-october-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 10월 26일</a>).</li></ul><p>현재 순위는 매주 바뀌므로 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"미첼슨의 그랜드슬램 단식 최고 성적은요?","answer":"2026년 US오픈 8강입니다. 호주오픈은 2025년 4회전, 롤랑가로스는 2026년 3회전, 윔블던은 1회전이 최고입니다(롤랑가로스 공식 선수 페이지)."},{"question":"ATP 투어 단식 타이틀이 있나요?","answer":"아직 없습니다. 2023년 뉴포트, 2024년 뉴포트와 윈스턴세일럼에서 단식 결승에 올랐습니다(ATP 공식 바이오)."},{"question":"커리어 최고 순위는요?","answer":"2025년 7월의 30위입니다(ATP 공식 바이오)."},{"question":"키는 얼마인가요?","answer":"롤랑가로스 공식 선수 페이지 기준 1.93m이며 오른손잡이입니다."},{"question":"복식 기록도 있나요?","answer":"2024년 신시내티와 2025년 상하이 마스터스 1000에서 복식 결승에 올랐고, 2022년 윔블던 주니어 남자 복식에서 정상에 올랐습니다(ATP 공식 바이오)."}]}
    },
    'arthur-rinderknech': {
        name: '아르튀르 랑데르크네슈', nameEn: 'Arthur Rinderknech', country: 'France', countryFlag: '🇫🇷', image: '/images/players/arthur-rinderknech.png', gender: 'male',
        plays: 'Right-handed', backhand: 'One-handed',
        longBio: "프랑스 가생 출신의 오른손잡이 ATP 선수(키 1.95m)입니다. 텍사스 A&M 대학에서 4년을 뛴 뒤 투어에 나섰고, 2025년 상하이 마스터스 1000 단식 결승에 올랐으며, 커리어 최고 순위는 2026년 5월의 24위입니다(ATP·롤랑가로스 공식 자료).",
        detailedProfile: {"oneLineSummary":"2025년 상하이 마스터스 1000 결승에 오른 프랑스의 아르튀르 랑데르크네슈, 커리어 최고 24위(2026년 5월).","whyNotable":"<p>아르튀르 랑데르크네슈(Arthur Rinderknech)는 프랑스 가생 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/29969-a.rinderknech\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.95m로 적고 있습니다.</p><ul><li>2025년 상하이 마스터스 1000에서 단식 결승에 올라 사촌 발랑탱 바슈로(Valentin Vacherot)에게 6-4, 3-6, 3-6으로 졌습니다(<a href=\"https://www.atptour.com/en/news/shanghai-2025-results\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결과 기사, 2025년 10월 12일</a>). ATP 바이오는 그를 시리즈 역사상 아홉 번째 프랑스인 마스터스 1000 결승 진출자로 적었습니다.</li><li>커리어 최고 순위는 2026년 5월의 24위입니다(<a href=\"https://www.atptour.com/en/players/arthur-rinderknech/rc91/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>). 롤랑가로스 공식 선수 페이지도 최고 단식 순위를 24위로 표시합니다. ATP 투어 단식 타이틀은 아직 없습니다(같은 페이지 0개).</li><li>미국 텍사스 A&amp;M 대학에서 2015~2018년 4년 동안 뛰었고, 단식 3회·복식 2회 올아메리칸에 뽑혔습니다(ATP 바이오).</li><li>2025년 US오픈에서 그의 19번째 메이저 대회 만에 처음 4회전에 올랐고, 그 대회 챔피언 카를로스 알카라스에게 졌습니다(<a href=\"https://www.atptour.com/en/news/rinderknech-five-things-to-know-us-open-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</li></ul><p>외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 랑데르크네슈의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 정보는 오른손잡이, 키 1.95m입니다(롤랑가로스 공식 선수 페이지).</p><ul><li>ATP 바이오에서 본인은 포핸드를 가장 좋아하는 샷으로, 하드코트를 가장 좋아하는 코트로 꼽았고, 자신의 장점으로 코트에서 끝까지 싸우는 자세를 들었습니다. 본인 응답이며 경기력 평가가 아닙니다.</li><li>ATP 바이오는 2022년 가을 실내 대회에서 그가 슈와르츠만전 1개, 카레뇨 부스타전 9개, 칠리치전 2개의 매치 포인트를 막고 이겼다고 적었습니다.</li><li>복식에도 나서며, 2026년 인디언웰스에서는 바슈로와 복식 결승에 올랐습니다(<a href=\"https://www.atptour.com/en/news/andreozzi-guinard-indian-wells-2026-doubles-final-saturday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 3월 15일</a>).</li></ul><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>상대 매치 포인트에서 어떤 샷으로 포인트를 시작하는지 적기</li><li>포핸드로 끝난 포인트와 백핸드로 끝난 포인트 나눠 세기</li><li>복식 경기에서 리턴 뒤 두 선수의 위치가 어떻게 바뀌는지 그려 보기</li></ul><p>이 항목은 관찰 예시일 뿐입니다. 동호회 복식에서도 같은 방식으로 우리 팀의 위치 변화를 적어 볼 수 있습니다.</p>","growthStory":"<p>ATP 바이오에 따르면 랑데르크네슈는 여섯 살에 부모와 함께 테니스를 시작했습니다. 아버지 파스칼(Pascal)은 파리에서 테니스 클럽을 운영하고, 어머니 비르지니(Virginie)는 WTA 208위까지 올랐던 선수입니다. ATP 기사는 어머니가 1986년 롤랑가로스에서 한 경기를 이겼다고 적었습니다(<a href=\"https://www.atptour.com/en/news/rinderknech-five-things-to-know-us-open-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 그는 텍사스 A&amp;M 대학을 마치고 2018년 메이스 경영대학을 졸업했습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"아르튀르 랑데르크네슈 ATP 투어 결승과 챌린저 타이틀(ATP 공식 자료)\" tabindex=\"0\"><table><caption>아르튀르 랑데르크네슈 ATP 투어 결승과 챌린저 타이틀(ATP 공식 자료)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">대회</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">2020년</th><td>렌, 캘거리(챌린저)</td><td>챌린저 단식 정상</td></tr><tr><th scope=\"row\">2021년</th><td>이스탄불(챌린저)</td><td>예선 통과 뒤 챌린저 단식 정상</td></tr><tr><th scope=\"row\">2022년</th><td>포즈난(챌린저)</td><td>챌린저 단식 정상</td></tr><tr><th scope=\"row\">2022년</th><td>애들레이드 2(ATP 투어)</td><td>첫 투어 단식 결승 진출</td></tr><tr><th scope=\"row\">2023년</th><td>추크(챌린저)</td><td>챌린저 단식 정상</td></tr><tr><th scope=\"row\">2024년</th><td>릴(챌린저)</td><td>챌린저 단식 정상</td></tr><tr><th scope=\"row\">2025년</th><td>상하이 마스터스 1000</td><td>단식 결승 진출, 발랑탱 바슈로에게 6-4, 3-6, 3-6 패배</td></tr><tr><th scope=\"row\">2026년</th><td>인디언웰스 마스터스 1000</td><td>복식 결승 진출(바슈로와 함께), 안드레오치·기나르에게 6-7(3), 3-6 패배</td></tr></tbody></table></div><ul><li>2025년 퀸스클럽 1회전에서 럭키 루저로 나서 10위 벤 셸턴을 이겨, 15번째 도전 만에 첫 톱10 상대 승리를 거뒀습니다(ATP 바이오).</li><li>같은 해 윔블던 1회전에서 3위 알렉산더 즈베레프를 이겼습니다(ATP 바이오).</li></ul><h3>그랜드슬램 단식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"아르튀르 랑데르크네슈 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>아르튀르 랑데르크네슈 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2022년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2023년, 2024년, 2026년</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2025년, 2026년</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전(16강)</td><td>2025년</td></tr></tbody></table></div><h3>그랜드슬램 복식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"아르튀르 랑데르크네슈 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지)\" tabindex=\"0\"><table><caption>아르튀르 랑데르크네슈 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>8강</td><td>2023년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2022년, 2023년, 2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2021년, 2023년</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/en/players/arthur-rinderknech/rc91/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오(2026년 8월 27일 갱신본)</a>, <a href=\"https://www.rolandgarros.com/en-us/players/29969-a.rinderknech\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>, <a href=\"https://www.atptour.com/en/news/andreozzi-guinard-indian-wells-2026-doubles-final-saturday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 인디언웰스 복식 결승 기사</a>. 롤랑가로스 공식 선수 페이지의 최고 복식 순위는 95위, 복식 타이틀은 0개입니다.</p>","signatureMatch":{"title":"2025 상하이 마스터스 1000 결승 vs 발랑탱 바슈로","date":"2025년 10월 12일","description":"랑데르크네슈는 상하이 결승에서 사촌 발랑탱 바슈로(Valentin Vacherot)에게 6-4, 3-6, 3-6으로 졌습니다. 첫 세트를 따냈지만 바슈로가 두 세트를 연달아 가져갔습니다(ATP 결과 기사). ATP 기사는 그가 이 결승으로 다음 랭킹에서 26계단 올라 당시 최고인 28위가 된다고 적었습니다. 영상을 볼 때는 2세트부터 두 선수의 첫 서비스 성공 여부를 게임마다 표시해 보세요(편집부 제안).","sourceUrl":"https://www.atptour.com/en/news/shanghai-2025-results"},"fanAppeal":"<p>상하이 결승 뒤 그는 “I was thinking about stopping tennis at some points, because I wasn't seeing the point anymore.”라고 털어놓았습니다(<a href=\"https://www.atptour.com/en/news/rinderknech-shanghai-2025-final-reaction\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2025년 10월 12일</a>). 한때 그만둘 생각까지 했던 선수가 30대에 커리어 최고 기록을 세운 과정이 이 선수를 응원할 이유가 됩니다(편집부 정리).</p><p>사촌과 같은 결승 무대에 선 이야기도 화제가 됐습니다.</p><p>함께 볼 만한 프로필: 사촌이자 2025년 상하이 결승 상대 <a href=\"/players/valentin-vacherot\">발랑탱 바슈로</a>, 2025년 US오픈 4회전 상대 <a href=\"/players/carlos-alcaraz\">카를로스 알카라스</a>, 2025년 윔블던에서 이긴 <a href=\"/players/alexander-zverev\">알렉산더 즈베레프</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li>2026년 3월 인디언웰스에서 바슈로와 함께 복식 결승에 올랐고, 기도 안드레오치·마뉘엘 기나르 조에 6-7(3), 3-6으로 졌습니다(<a href=\"https://www.atptour.com/en/news/andreozzi-guinard-indian-wells-2026-doubles-final-saturday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 3월 15일</a>).</li><li>2026년 5월 커리어 최고 24위에 올랐습니다(ATP 바이오).</li><li>2026년 그랜드슬램 단식: 호주오픈 1회전, 롤랑가로스 2회전, 윔블던 3회전, US오픈 3회전(롤랑가로스 공식 선수 페이지).</li><li>2026년 4월 ATP 기사는 아서 필스가 그를 대신해 프랑스 1위가 될 것이라고 적었습니다(<a href=\"https://www.atptour.com/en/news/fils-rublev-barcelona-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 4월 19일</a>). 그 전까지 그가 프랑스 남자 1위였다는 뜻입니다.</li></ul><p>현재 순위는 매주 바뀌므로 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"랑데르크네슈의 ATP 투어 단식 타이틀이 있나요?","answer":"아직 없습니다. 2022년 애들레이드 2와 2025년 상하이 마스터스 1000에서 단식 결승에 올랐습니다. 챌린저 대회에서는 단식 6번 정상에 올랐습니다(ATP 공식 바이오)."},{"question":"커리어 최고 순위는요?","answer":"2026년 5월의 24위입니다(ATP 공식 바이오)."},{"question":"그랜드슬램 단식 최고 성적은요?","answer":"2025년 US오픈 4회전(16강)입니다. 윔블던은 2025년·2026년 3회전, 호주오픈은 2022년 2회전, 롤랑가로스는 2023년·2024년·2026년 2회전이 최고입니다."},{"question":"발랑탱 바슈로와 어떤 관계인가요?","answer":"사촌입니다. 2025년 상하이 단식 결승에서 맞붙었고, 2026년 인디언웰스에서는 함께 복식 결승에 올랐습니다."},{"question":"대학 테니스를 했나요?","answer":"네. ATP 공식 바이오에 따르면 2015~2018년 텍사스 A&M 대학에서 뛰었고 2018년 졸업했습니다."}]}
    },
    'brandon-nakashima': {
        name: '브랜든 나카시마', nameEn: 'Brandon Nakashima', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/brandon-nakashima.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "미국 샌디에이고 출신의 오른손잡이 ATP 선수입니다. 2022년 샌디에이고에서 첫 ATP 투어 단식 타이틀과 넥스트 젠 ATP 파이널스 우승을 거뒀고, 2026년 몬트리올에서 첫 마스터스 1000 결승에 올랐습니다(ATP 공식 자료). 롤랑가로스 공식 선수 페이지 기준 단식 최고 순위는 16위입니다.",
        detailedProfile: {"oneLineSummary":"미국의 브랜든 나카시마, 2022년 샌디에이고에서 첫 ATP 투어 우승, 2026년 몬트리올에서 첫 마스터스 1000 결승.","whyNotable":"<p>브랜든 나카시마(Brandon Nakashima)는 미국 캘리포니아 샌디에이고 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/41418-b.nakashima\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키 1.87m, 단식 타이틀 1개, 복식 타이틀 1개, 단식 최고 순위 16위로 표시합니다(2026년 12월 19일 열람).</p><ul><li>2022년 9월 고향 샌디에이고에서 같은 미국의 마커스 지론(Marcos Giron)을 6-4, 6-4로 이기고 첫 ATP 투어 단식 타이틀을 땄습니다. <a href=\"https://www.atptour.com/en/news/nakashima-giron-san-diego-2022-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사(2022년 9월 26일)</a>는 이 경기가 그의 세 번째 ATP 투어 결승이었다고 적었습니다.</li><li>같은 해 밀라노에서 열린 넥스트 젠 ATP 파이널스에서 5전 전승으로 우승했습니다(<a href=\"https://www.atptour.com/en/players/brandon-nakashima/n0ae/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>, 2026년 8월 27일 갱신).</li><li>2026년 8월 몬트리올에서 첫 마스터스 1000 결승에 올랐지만 벤 쉘튼(Ben Shelton)에게 3-6, 6-7(4)로 졌습니다(<a href=\"https://www.atptour.com/en/news/shelton-nakashima-montreal-2026-thursday-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2026년 8월 14일</a>). 준결승 기사는 이 결승을 그의 다섯 번째 투어 레벨 결승이자 ATP 250보다 높은 등급의 첫 결승으로 적었습니다(<a href=\"https://www.atptour.com/en/news/jodar-nakashima-montreal-2026-wednesday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2026년 8월 13일</a>).</li></ul><p>ATP 바이오는 그가 2026년 몬트리올 결승과 신시내티 4강에 연속으로 올라, 2011년 피시(Fish) 이후 한 시즌에 두 대회 모두 4강에 든 첫 미국 남자 선수가 됐다고 적었습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"나카시마 ATP 투어 단식 결승 기록\" tabindex=\"0\"><table><caption>브랜든 나카시마 ATP 투어 단식 결승 기록(ATP 공식 바이오·ATP 공식 기사 기준, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">결과</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2021년 로스카보스</th><td>결승 진출</td><td>ATP 바이오</td></tr><tr><th scope=\"row\">2021년 애틀랜타</th><td>결승 진출</td><td>ATP 바이오</td></tr><tr><th scope=\"row\">2022년 샌디에이고</th><td>우승(상대 마커스 지론, 6-4, 6-4)</td><td>ATP 기사 2022년 9월 26일</td></tr><tr><th scope=\"row\">2026년 브리즈번</th><td>결승 진출(다닐 메드베데프에게 2-6, 6-7(1) 패)</td><td>ATP 기사 2026년 1월 11일</td></tr><tr><th scope=\"row\">2026년 몬트리올(마스터스 1000)</th><td>결승 진출(벤 쉘튼에게 3-6, 6-7(4) 패)</td><td>ATP 기사 2026년 8월 14일</td></tr></tbody></table></div>","playStyle":"<p>이 페이지는 나카시마의 기술을 점수로 매기지 않습니다. 공식 자료로 확인되는 것은 <a href=\"https://www.rolandgarros.com/en-us/players/41418-b.nakashima\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 오른손잡이, 키 1.87m라는 기본 정보와 아래 경기 기록입니다.</p><ul><li>2026년 브리즈번 결승에서 다닐 메드베데프(Daniil Medvedev)에게 2-6, 6-7(1)로 졌습니다(<a href=\"https://www.atptour.com/en/news/medvedev-nakashima-brisbane-2026-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2026년 1월 11일</a>).</li><li>2026년 몬트리올 결승 두 번째 세트는 타이브레이크(4-7)로 끝났습니다(ATP 결승 기사 점수 기준).</li><li>복식에서는 2025년 2월 델레이비치에서 미오미르 케크마노비치(Miomir Kecmanovic)와 짝을 이뤄 크리스천 해리슨(Christian Harrison)·에반 킹(Evan King) 조를 7-6(3), 1-6, 10-3으로 이기고 우승했습니다. <a href=\"https://www.atptour.com/en/news/kecmanovic-nakashima-delray-beach-2025-doubles-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사(2025년 2월 17일)</a>는 이것이 그의 첫 ATP 투어 복식 결승이었다고 적었습니다.</li></ul><h3>경기를 볼 때 확인할 점(편집부 정리)</h3><ul><li>세트가 타이브레이크로 갈 때 첫 두 포인트를 누가 가져가는지 기록해 보세요.</li><li>결승처럼 큰 경기에서 첫 서비스 게임을 지키는지 따로 적어 두면 경기 흐름을 읽기 쉽습니다.</li><li>단식과 복식에 함께 출전한 주간에는 일정 부담이 어떻게 달라지는지 대진표로 확인해 보세요.</li></ul><p>위 항목은 관찰 방법의 제안이며, 이 선수의 경기를 수치로 분석한 결과가 아닙니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/brandon-nakashima/n0ae/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 아버지는 캘리포니아에서 태어났고, 어머니는 베트남에서 자라 5살 때 캘리포니아로 이주했습니다. 2019년 버지니아대학교에서 ACC 올해의 신입생으로 뽑힌 뒤 프로로 전향했습니다.</p><p>2021년 19살에 로스카보스와 애틀랜타에서 연속으로 ATP 투어 결승에 올랐고, ATP 바이오는 이를 2001~2002년 로딕(Roddick) 이후 여러 차례 결승에 오른 가장 어린 미국 선수라고 적었습니다. 2022년에는 윔블던 4회전에 올랐고, 2024년 US오픈에서도 4회전에 진출했습니다.</p><h3>그랜드슬램 단식 본선 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"나카시마 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>브랜든 나카시마 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2026년 12월 19일 열람)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전</td><td>2022년, 2023년, 2025년, 2026년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2022년, 2026년</td></tr><tr><th scope=\"row\">윔블던</th><td>4회전</td><td>2022년</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전</td><td>2024년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/41418-b.nakashima\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 기록(2020~2026년). 복식은 같은 페이지 기준으로 윔블던 1회전(2023년), US오픈 1회전(2021년, 2024년, 2026년)이 최고 성적이며, 호주오픈과 롤랑가로스 복식 기록은 없습니다.</p>","signatureMatch":{"title":"2022년 샌디에이고 결승: 브랜든 나카시마 vs 마커스 지론(Marcos Giron)","date":"2022년 9월 (ATP 공식 기사 2022년 9월 26일 게시)","description":"나카시마가 6-4, 6-4로 이기고 첫 ATP 투어 단식 타이틀을 땄습니다. <a href=\"https://www.atptour.com/en/news/nakashima-giron-san-diego-2022-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사</a>는 당시 21살이던 그가 고향 샌디에이고에서 세 번째 ATP 투어 결승이자 그해 첫 결승을 치렀고, 상대 지론은 3번 시드였다고 적었습니다. 2026년 12월 기준 공식 페이지에 표시된 그의 단식 타이틀은 이 한 개입니다.","sourceUrl":"https://www.atptour.com/en/news/nakashima-giron-san-diego-2022-final"},"fanAppeal":"<p>공식 자료에서 확인되는 팬 포인트는 다음과 같습니다.</p><ul><li>고향 샌디에이고에서 첫 타이틀을 땄다는 이야기(ATP 2022년 9월 26일 기사).</li><li>2026년 9월 레이버컵에서 팀 월드로 나서 야쿠프 멘시크(Jakub Mensik)를 6-1, 3-6, 10-7로 이겼습니다(<a href=\"https://www.atptour.com/en/news/ruud-cerundolo-mensik-nakashima-laver-cup-2026-friday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2026년 9월 25일</a>). 이 승리로 팀 점수가 1-1이 됐습니다.</li><li>몬트리올 결승 진출 뒤 \"It is a great time to be part of American tennis\"라고 말했습니다(ATP 2026년 8월 13일 기사).</li></ul><p>성격이나 표정에 대한 별명은 공식 자료로 확인하지 못해 이 페이지에서 다루지 않습니다.</p><p>같은 레이버컵 경기의 상대 선수 페이지: <a href=\"/players/jakub-mensik\">야쿠프 멘시크</a>, 몬트리올 결승 상대: <a href=\"/players/ben-shelton\">벤 쉘튼</a>.</p>","recentForm":"<p>2026년 공식 기록을 시간 순서로 정리했습니다.</p><ul><li>2026년 1월: 브리즈번 결승 진출(메드베데프에게 패). 기사 당시 ATP 라이브 랭킹 31위(ATP 2026년 1월 11일 기사).</li><li>2026년 그랜드슬램: 호주오픈 1회전, 롤랑가로스 3회전, 윔블던 2회전, US오픈 2회전(롤랑가로스 공식 선수 페이지).</li><li>2026년 8월: 몬트리올 결승 진출, 이어서 신시내티 4강. ATP 바이오는 8월에 톱20에 들었다고 적었습니다.</li><li>2026년 9월: 레이버컵 팀 월드로 출전해 단식 승리(ATP 2026년 9월 25일 기사).</li></ul><p>2026년 12월 19일 열람한 <a href=\"https://www.rolandgarros.com/en-us/players/41418-b.nakashima\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 현재 단식 순위 19위를 표시합니다. 순위는 매주 바뀌므로 최신 값은 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"나카시마의 ATP 투어 단식 우승은 몇 번인가요?","answer":"2026년 12월 19일 열람한 롤랑가로스 공식 선수 페이지는 단식 타이틀 1개로 표시합니다. 2022년 9월 샌디에이고에서 마커스 지론을 6-4, 6-4로 이긴 우승입니다. 결승에는 2021년 로스카보스, 2021년 애틀랜타, 2022년 샌디에이고, 2026년 브리즈번, 2026년 몬트리올까지 다섯 번 올랐습니다."},{"question":"넥스트 젠 ATP 파이널스에서 우승했나요?","answer":"네. ATP 공식 바이오는 2022년 밀라노 넥스트 젠 ATP 파이널스에서 5전 전승으로 우승했다고 적었습니다. 2021년에는 같은 대회 4강에 올랐습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"롤랑가로스 공식 선수 페이지는 단식 최고 순위를 16위로 표시합니다(2026년 12월 19일 열람). 이 페이지에는 달성 날짜가 없고, ATP 공식 바이오는 2026년 8월에 톱20에 들었다고 적었습니다."},{"question":"복식 우승 기록도 있나요?","answer":"있습니다. 2025년 2월 델레이비치에서 미오미르 케크마노비치와 함께 크리스천 해리슨·에반 킹 조를 7-6(3), 1-6, 10-3으로 이겼고, ATP 기사는 이것이 그의 첫 ATP 투어 복식 결승이었다고 적었습니다."}]}
    },
    'corentin-moutet': {
        name: '코랑탱 무테', nameEn: 'Corentin Moutet', country: 'France', countryFlag: '🇫🇷', image: '/images/players/corentin-moutet.png', gender: 'male',
        plays: 'Left-handed', backhand: 'Two-handed',
        longBio: "프랑스 파리 출신의 왼손잡이 ATP 선수입니다. 2020년 도하, 2025년 마요르카와 알마티에서 ATP 투어 결승에 올랐고(모두 준우승), 2022년 US오픈에서 럭키 루저로 4회전에 진출했습니다. 커리어 최고 순위는 2026년 4월의 30위입니다(ATP 공식 바이오).",
        detailedProfile: {"oneLineSummary":"프랑스 왼손잡이 코랑탱 무테, ATP 투어 결승 세 번(2020 도하·2025 마요르카·2025 알마티), 2026년 4월 최고 30위.","whyNotable":"<p>코랑탱 무테(Corentin Moutet)는 프랑스 파리 출신의 왼손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/36358-c.moutet\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키 1.80m, 단식 최고 순위 30위, 투어 단식·복식 타이틀 0개로 표시합니다(2026년 12월 19일 열람). <a href=\"https://www.atptour.com/en/players/corentin-moutet/mw02/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 27일 갱신)는 커리어 최고 30위를 2026년 4월로 적었습니다.</p><ul><li>ATP 바이오는 2020년 도하에서 20살에 첫 ATP 투어 결승에 올라, 2006년 리옹의 가스케(Gasquet) 이후 가장 어린 프랑스 결승 진출자가 됐다고 적었습니다. 결승 상대는 안드레이 루블레프(Andrey Rublev)였고 무테가 졌습니다(ATP 2025년 6월 27일 기사).</li><li>2022년 US오픈에서 럭키 루저로 본선에 들어가 바브린카(Wawrinka)를 꺾는 등 4회전까지 올랐고, ATP 바이오는 그가 기록상 이 라운드에 오른 첫 남자 럭키 루저라고 적었습니다.</li><li>2025년에는 로마에서 당시 10위 홀게르 루네(Holger Rune), 퀸스클럽에서 매치 포인트를 막고 당시 4위 테일러 프리츠(Taylor Fritz)를 이겨 첫 톱10 승리를 거뒀습니다(ATP 바이오, ATP 2026년 1월 22일 기사).</li></ul><div class=\"table-wrapper\" role=\"region\" aria-label=\"무테 ATP 투어 단식 결승 기록\" tabindex=\"0\"><table><caption>코랑탱 무테 ATP 투어 단식 결승 기록(ATP 공식 바이오·ATP 공식 기사 기준, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">결과</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2020년 도하</th><td>결승 진출(안드레이 루블레프에게 패)</td><td>ATP 기사 2025년 6월 27일</td></tr><tr><th scope=\"row\">2025년 마요르카</th><td>결승 진출(탈론 크리에크스푸르에게 5-7, 6-7(3) 패)</td><td>ATP 기사 2025년 6월 28일</td></tr><tr><th scope=\"row\">2025년 알마티</th><td>결승 진출(다닐 메드베데프에게 5-7, 6-4, 3-6 패)</td><td>ATP 기사 2025년 10월 19일</td></tr></tbody></table></div><p>알마티 결승 기사는 이 경기를 그의 세 번째 투어 레벨 결승으로 적었고, 세 결승 모두 준우승이었습니다.</p>","playStyle":"<p>이 페이지는 무테의 기술을 점수로 매기지 않습니다. <a href=\"https://www.atptour.com/en/news/moutet-australian-open-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사(2026년 1월 22일)</a>는 무테를 예측하기 어려운 플레이를 즐기는 왼손잡이로 소개하며, 언더암 서비스(공을 아래에서 쳐 넣는 서비스)에 대한 본인의 설명을 실었습니다.</p><ul><li>2026년 호주오픈 1회전 트리스탄 스쿨케이트(Tristan Schoolkate)전 매치 포인트를 언더암 서비스로 끝냈고, 계획한 것은 아니었다고 말했습니다.</li><li>2025년 6월 마요르카의 한 경기에서는 이 서비스를 여섯 번 썼다고 기사는 적었습니다.</li><li>본인은 \"For myself, I do it when I think I can win the point\"라고 말했고, 상대를 무시하려는 뜻은 없다고 밝혔습니다.</li></ul><h3>경기를 볼 때 확인할 점(편집부 정리)</h3><ul><li>상대 리턴 위치가 베이스라인 뒤로 멀어질 때 무테의 서비스 선택이 바뀌는지 보세요.</li><li>긴 경기의 마지막 세트에서 포인트 사이 시간을 어떻게 쓰는지 기록해 보세요.</li><li>왼손잡이 선수의 서비스가 듀스 코트와 애드 코트에서 어디로 향하는지 나눠 적어 보세요.</li></ul><p>위 항목은 관찰 방법의 제안이며, 이 선수의 경기를 수치로 분석한 결과가 아닙니다.</p>","growthStory":"<p>ATP 바이오는 2017년 브레스트에서 18살 와일드카드로 치치파스(Tsitsipas)를 이기고 첫 챌린저 단식 타이틀을 땄다고 적었습니다. 2020년 도하에서 첫 투어 결승, 2022년 US오픈 4회전을 거쳐 2022년을 51위로 마쳤습니다.</p><p>2024년에는 롤랑가로스 4회전과 파리 올림픽 3회전에 올랐고, 2025년 7월 처음 톱50에 들었습니다(ATP 바이오).</p><h3>그랜드슬램 단식 본선 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"무테 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>코랑탱 무테 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2026년 12월 19일 열람)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2025년, 2026년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4회전</td><td>2024년</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2019년, 2023년, 2025년</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전</td><td>2022년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/36358-c.moutet\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 기록(2018~2026년). 복식은 같은 페이지 기준으로 호주오픈 2회전(2026년), 롤랑가로스 2회전(2017년), 윔블던 2회전(2026년)이 최고 성적이고, US오픈 복식 기록은 없습니다.</p>","signatureMatch":{"title":"2025년 알마티 결승: 코랑탱 무테 vs 다닐 메드베데프(Daniil Medvedev)","date":"2025년 10월 (ATP 공식 기사 2025년 10월 19일 게시)","description":"무테는 첫 투어 타이틀에 도전했지만 메드베데프에게 5-7, 6-4, 3-6으로 졌습니다(2시간 29분). <a href=\"https://www.atptour.com/en/news/medvedev-moutet-almaty-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사</a>는 이것이 그의 세 번째 투어 레벨 결승이었고, 결승까지 한 세트도 내주지 않았으며, 대회 뒤 커리어 하이 순위에 오를 예정이었다고 적었습니다.","sourceUrl":"https://www.atptour.com/en/news/medvedev-moutet-almaty-2025-final"},"fanAppeal":"<p>공식 기사에서 확인되는 팬 포인트는 다음과 같습니다.</p><ul><li>언더암 서비스를 숨기지 않고 쓰며 그 이유를 직접 설명한다는 점(ATP 2026년 1월 22일 기사).</li><li>2026년 10월 리옹에서 손목 부상 복귀전으로 우고 엄베르(Ugo Humbert)를 6-2, 6-7(5), 7-6(4)로 이긴 3시간 21분 경기 뒤 \"I just played with my heart\"라고 말했습니다(<a href=\"https://www.atptour.com/en/news/humbert-moutet-lyon-2026-tuesday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2026년 10월 20일</a>).</li></ul><p>관련 선수 페이지: <a href=\"/players/daniil-medvedev\">다닐 메드베데프</a>, <a href=\"/players/tallon-griekspoor\">탈론 크리에크스푸르</a>, <a href=\"/players/andrey-rublev\">안드레이 루블레프</a>.</p>","recentForm":"<p>2026년 공식 기록을 시간 순서로 정리했습니다.</p><ul><li>2026년 1월 호주오픈: 1회전 트리스탄 스쿨케이트, 2회전 마이클 정(Michael Zheng)을 이기고 3회전에 올랐습니다. 기사 당시 순위 37위(ATP 2026년 1월 22일 기사, 롤랑가로스 페이지 기록표).</li><li>2026년 4월: 커리어 최고 30위(ATP 바이오).</li><li>2026년 롤랑가로스·윔블던·US오픈: 모두 1회전(롤랑가로스 공식 선수 페이지).</li><li>2026년 8월: US오픈 첫 경기를 손목 부상으로 중단했고, 10월 리옹이 그 뒤 첫 대회였습니다. 이 기사 시점 순위는 94위, 2026년 승패는 9승 19패였습니다(ATP 2026년 10월 20일 기사).</li></ul><p>2026년 12월 19일 열람한 <a href=\"https://www.rolandgarros.com/en-us/players/36358-c.moutet\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 현재 단식 순위 110위를 표시합니다. 순위는 매주 바뀌므로 최신 값은 ATP 공식 사이트에서 확인하세요. 부상 상태에 대한 추가 공식 발표는 이 페이지 작성 시점에 확인하지 못해 다루지 않습니다.</p>","faq":[{"question":"무테는 ATP 투어 단식 우승이 있나요?","answer":"2026년 12월 19일 열람한 롤랑가로스 공식 선수 페이지는 투어 단식 타이틀을 0개로 표시합니다. 결승에는 2020년 도하, 2025년 마요르카, 2025년 알마티에서 세 번 올랐습니다. 챌린저 단식에서는 ATP 바이오가 2017년 브레스트를 첫 우승으로 소개합니다."},{"question":"언더암 서비스는 왜 쓰나요?","answer":"2026년 1월 22일 ATP 기사에서 무테는 포인트를 딸 수 있다고 생각할 때 쓰며, 상대를 무시하려는 뜻은 없다고 말했습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오는 2026년 4월의 30위로 적고 있고, 롤랑가로스 공식 선수 페이지도 최고 순위 30위를 표시합니다."},{"question":"2026년 하반기에는 왜 경기가 적었나요?","answer":"2026년 10월 20일 ATP 기사에 따르면 8월 US오픈 첫 경기를 손목 부상으로 중단했고, 10월 리옹이 그 뒤 첫 대회였습니다."}]}
    },
    'flavio-cobolli': {
        name: '플라비오 코볼리', nameEn: 'Flavio Cobolli', country: 'Italy', countryFlag: '🇮🇹', image: '/images/players/flavio-cobolli.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "이탈리아 피렌체 출신의 오른손잡이 ATP 선수입니다. 2025년 부쿠레슈티·함부르크, 2026년 아카풀코에서 투어 타이틀을 땄고, 2026년 롤랑가로스 결승에 올랐습니다. 커리어 최고 순위는 2026년 8월의 6위입니다(ATP 공식 바이오).",
        detailedProfile: {"oneLineSummary":"이탈리아 피렌체 출신 플라비오 코볼리, 2026년 롤랑가로스 결승에 오르고 같은 해 8월 커리어 최고 6위에 올랐습니다.","whyNotable":"<p>플라비오 코볼리(Flavio Cobolli)는 이탈리아 피렌체 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/42928-f.cobolli\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키 1.82m, 단식 타이틀 3개, 단식 최고 순위 6위로 표시합니다(2026년 12월 19일 열람). <a href=\"https://www.atptour.com/en/players/flavio-cobolli/c0e9/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 11월 16일 갱신)는 2026년 6월 톱10에 들고 8월 커리어 최고 6위에 올랐다고 적었습니다.</p><ul><li>2026년 롤랑가로스에서 10번 시드로 첫 그랜드슬램 결승에 올랐고, 알렉산더 즈베레프(Alexander Zverev)에게 1-6, 6-4, 4-6, 7-6(5), 1-6으로 졌습니다(<a href=\"https://www.rolandgarros.com/en-us/article/2026-edition-zverev-cobolli-final-report\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 기사, 2026년 6월 7일</a>).</li><li>2026년 3월 아카풀코에서 프란시스 티아포(Frances Tiafoe)를 7-6(4), 6-4로 이기고 세 번째 투어 타이틀이자 첫 하드코트 타이틀을 땄습니다. <a href=\"https://www.atptour.com/en/news/cobolli-tiafoe-acapulco-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사</a>는 그가 2000년대에 태어난 선수 가운데 서로 다른 코트에서 ATP 500 타이틀을 딴 네 번째 선수(알카라스·시너·피스와 함께)라고 적었습니다.</li><li>2026년 11월 처음 출전한 니토 ATP 파이널스에서는 라운드로빈 3패로 탈락했습니다(<a href=\"https://www.atptour.com/en/news/alcaraz-cobolli-nitto-atp-finals-2026-friday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2026년 11월 20일</a>).</li></ul><div class=\"table-wrapper\" role=\"region\" aria-label=\"코볼리 단식 결승 기록\" tabindex=\"0\"><table><caption>플라비오 코볼리 단식 결승 기록(ATP 공식 바이오·ATP·롤랑가로스 공식 기사 기준, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">결과</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2024년 워싱턴</th><td>결승 진출(첫 ATP 투어 결승)</td><td>ATP 바이오</td></tr><tr><th scope=\"row\">2025년 부쿠레슈티(ATP 250)</th><td>우승(첫 투어 타이틀)</td><td>ATP 바이오, ATP 2025년 5월 24일 기사</td></tr><tr><th scope=\"row\">2025년 함부르크(ATP 500)</th><td>우승(안드레이 루블레프에게 6-2, 6-4)</td><td>ATP 기사 2025년 5월 24일</td></tr><tr><th scope=\"row\">2026년 아카풀코(ATP 500)</th><td>우승(프란시스 티아포에게 7-6(4), 6-4)</td><td>ATP 기사 2026년 3월 1일</td></tr><tr><th scope=\"row\">2026년 뮌헨</th><td>결승 진출(벤 쉘튼에게 2-6, 5-7 패)</td><td>ATP 기사 2026년 4월 19일</td></tr><tr><th scope=\"row\">2026년 롤랑가로스</th><td>결승 진출(알렉산더 즈베레프에게 1-6, 6-4, 4-6, 7-6(5), 1-6 패)</td><td>롤랑가로스 기사 2026년 6월 7일</td></tr></tbody></table></div>","playStyle":"<p>이 페이지는 코볼리의 기술을 점수로 매기지 않습니다. 공식 자료로 확인되는 것은 오른손잡이, 키 1.82m(롤랑가로스 공식 선수 페이지)와 아래 경기 기록입니다.</p><ul><li>투어 타이틀 3개는 2025년 부쿠레슈티와 함부르크, 2026년 아카풀코에서 나왔습니다. ATP 함부르크 결승 기사는 부쿠레슈티 우승을 그의 첫 클레이 타이틀로, ATP 아카풀코 결승 기사는 아카풀코 우승을 그의 첫 하드코트 타이틀로 적었습니다.</li><li>2025년과 2026년 윔블던에서 연속으로 8강에 올랐습니다(롤랑가로스 공식 선수 페이지).</li><li>2026년 롤랑가로스 결승은 4시간 16분 동안 다섯 세트까지 이어졌습니다(롤랑가로스 공식 기사).</li></ul><h3>경기를 볼 때 확인할 점(편집부 정리)</h3><ul><li>다섯 세트 경기에서 4세트 이후 첫 서비스 게임을 지키는지 기록해 보세요.</li><li>같은 시즌에 클레이코트와 하드코트 대회 결과를 나란히 적으면 일정 선택이 성적과 어떻게 이어지는지 보입니다.</li><li>라운드로빈 대회처럼 매 경기가 중요한 일정에서 첫 세트 결과와 최종 결과를 함께 적어 보세요.</li></ul><p>위 항목은 관찰 방법의 제안이며, 이 선수의 경기를 수치로 분석한 결과가 아닙니다.</p>","growthStory":"<p>ATP 바이오에 따르면 코볼리는 2020년 롤랑가로스 남자 주니어 복식에서 스트리커(Stricker)와 함께 우승하며 주니어 생활을 마쳤고, 주니어 최고 순위는 8위였습니다. 2021년 파르마에서 429위 와일드카드로 ATP 본선에 데뷔해 매치 포인트 세 개를 막고 이겼고, 2023년 10월 처음 톱100에 들었습니다.</p><p>2024년에는 호주오픈 3회전(예선 통과), 제네바 첫 ATP 4강, 워싱턴 첫 ATP 결승, US오픈 3회전(31번 시드)을 기록했습니다(ATP 바이오). 2025년에는 부쿠레슈티와 함부르크에서 우승했고 윔블던 8강에 올랐습니다.</p><p>2025년 11월 데이비스컵 결승에서는 스페인의 자우메 무나르(Jaume Munar)를 1-6, 7-6(5), 7-5로 이겼고, 이탈리아는 3년 연속 우승했습니다(<a href=\"https://www.atptour.com/en/news/italy-spain-davis-cup-finals-2025-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2025년 11월 23일</a>). 무나르의 기록은 <a href=\"/players/jaume-munar\">자우메 무나르 페이지</a>에서 볼 수 있습니다.</p><h3>그랜드슬램 단식 본선 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"코볼리 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>플라비오 코볼리 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2026년 12월 19일 열람)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2024년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>결승 진출</td><td>2026년</td></tr><tr><th scope=\"row\">윔블던</th><td>8강</td><td>2025년, 2026년</td></tr><tr><th scope=\"row\">US오픈</th><td>3회전</td><td>2024년, 2025년, 2026년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/42928-f.cobolli\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 기록(2023~2026년). 복식은 같은 페이지 기준으로 호주오픈 1회전(2025년), 롤랑가로스 1회전(2024년), 윔블던 1회전(2024년, 2025년), US오픈 2회전(2024년)이 최고 성적입니다.</p>","signatureMatch":{"title":"2026년 롤랑가로스 남자 단식 결승: 플라비오 코볼리 vs 알렉산더 즈베레프(Alexander Zverev)","date":"2026년 6월 7일","description":"10번 시드 코볼리가 첫 그랜드슬램 결승에서 즈베레프와 다섯 세트, 4시간 16분을 싸웠고 1-6, 6-4, 4-6, 7-6(5), 1-6으로 졌습니다. <a href=\"https://www.rolandgarros.com/en-us/article/2026-edition-zverev-cobolli-final-report\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 기사</a>는 결승 진출로 그의 톱10 데뷔가 확정됐고, 그가 아드리아노 파나타와 야닉 시너에 이어 그랜드슬램 단식 우승을 노린 이탈리아 남자 선수였다고 적었습니다.","sourceUrl":"https://www.rolandgarros.com/en-us/article/2026-edition-zverev-cobolli-final-report"},"fanAppeal":"<p>공식 기사에서 확인되는 팬 포인트는 다음과 같습니다.</p><ul><li>주니어 복식 우승을 거둔 롤랑가로스에서 6년 뒤 남자 단식 결승에 올랐다는 연결(ATP 바이오, 롤랑가로스 기사).</li><li>2025년 데이비스컵 결승에서 이탈리아의 우승에 힘을 보탠 단식 승리(ATP 2025년 11월 23일 기사).</li><li>2026년 니토 ATP 파이널스에 처음 출전했다는 점(ATP 2026년 11월 20일 기사).</li></ul><p>관련 선수 페이지: <a href=\"/players/alexander-zverev\">알렉산더 즈베레프</a>, <a href=\"/players/ben-shelton\">벤 쉘튼</a>, <a href=\"/players/frances-tiafoe\">프란시스 티아포</a>.</p>","recentForm":"<p>2026년 공식 기록을 시간 순서로 정리했습니다.</p><ul><li>2026년 3월: 아카풀코 우승(ATP 2026년 3월 1일 기사).</li><li>2026년 4월: 뮌헨 결승에서 벤 쉘튼(Ben Shelton)에게 2-6, 5-7로 패. 4강에서 즈베레프를 이겼습니다(ATP 2026년 4월 19일 기사).</li><li>2026년 6월: 롤랑가로스 결승 진출, 톱10 진입(롤랑가로스 기사, ATP 바이오).</li><li>2026년 윔블던 8강, US오픈 3회전(롤랑가로스 공식 선수 페이지). 8월 커리어 최고 6위(ATP 바이오).</li><li>2026년 11월: 니토 ATP 파이널스 라운드로빈 3패, 마지막 경기에서 카를로스 알카라스(Carlos Alcaraz)에게 4-6, 1-6 패(ATP 2026년 11월 20일 기사).</li></ul><p>2026년 12월 19일 열람한 <a href=\"https://www.rolandgarros.com/en-us/players/42928-f.cobolli\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 현재 단식 순위 7위를 표시합니다. 순위는 매주 바뀌므로 최신 값은 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"코볼리의 ATP 투어 단식 우승은 몇 번인가요?","answer":"롤랑가로스 공식 선수 페이지는 단식 타이틀 3개로 표시합니다(2026년 12월 19일 열람). 2025년 부쿠레슈티(ATP 250), 2025년 함부르크(ATP 500), 2026년 아카풀코(ATP 500)입니다. 결승 진출은 이 셋을 포함해 2024년 워싱턴, 2026년 뮌헨, 2026년 롤랑가로스까지 여섯 번입니다."},{"question":"2026년 롤랑가로스 결승 결과는 어땠나요?","answer":"2026년 6월 7일 결승에서 알렉산더 즈베레프에게 1-6, 6-4, 4-6, 7-6(5), 1-6으로 졌습니다. 경기 시간은 4시간 16분이었습니다(롤랑가로스 공식 기사)."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오는 2026년 8월 커리어 최고 6위에 올랐다고 적었고, 롤랑가로스 공식 선수 페이지도 최고 순위 6위를 표시합니다."},{"question":"니토 ATP 파이널스에 나간 적이 있나요?","answer":"2026년 11월 처음 출전했고, 라운드로빈 3경기를 모두 져 탈락했습니다(ATP 2026년 11월 20일 기사)."}]}
    },
    'francisco-cerundolo': {
        name: '프란시스코 세룬돌로', nameEn: 'Francisco Cerundolo', country: 'Argentina', countryFlag: '🇦🇷', image: '/images/players/francisco-cerundolo.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '아르헨티나 No.1. 남미 특유의 클레이 코트 강점은 물론 하드 코트에서도 강력한 포핸드 위너를 쏟아내는 전천후 플레이어입니다.',
        detailedProfile: {
            oneLineSummary: '아르헨티나의 "포핸드 머신", 남미 선수는 클레이에만 강하다는 편견을 깬 올라운더.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇦🇷 "탱고보다 강렬한 포핸드"</div>
                    <p>후안 마르틴 델 포트로 이후 아르헨티나 최고의 포핸드를 가졌다는 평가를 받습니다. 동생인 후안 마누엘 세룬돌로와 함께 '형제 테니스 선수'로도 유명합니다. 남미 선수로는 드물게 잔디 코트(이스트본)에서도 우승하며 <strong>모든 코트에서 통하는 실력</strong>을 입증했습니다.</p>
                </div>
                <p>25세의 나이에 아르헨티나 에이스로 등극하며 남미 테니스의 자존심을 지키고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 올라운더 (Aggressive All-Rounder)"</strong></p>
                <p>베이스라인에서 물러나지 않고 적극적으로 공격을 시도합니다. 특히 포핸드 쪽으로 공이 오면 위너를 낼 확률이 매우 높습니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🥩 세룬돌로의 3가지 "맛있는 샷"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>인사이드-아웃 포핸드:</strong> 그의 전매특허입니다. 코트 중앙에서 바깥쪽으로 휘어져 나가는 궤적은 상대가 쫓아가기 힘듭니다.</li>
                        <li><strong>드롭샷:</strong> 강력한 포핸드를 의식해 뒤로 물러난 상대를 드롭샷으로 요리합니다. 힘과 기교를 겸비했습니다.</li>
                        <li><strong>하드 코트 적응력:</strong> 클레이 코트 베이스지만, 빠른 템포의 하드 코트 테니스도 완벽하게 소화합니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '포핸드 (Forehand)', score: 9.5, description: '투어 최상급 파괴력.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '침착하고 끈기 있음.' },
                { name: '적응력 (Adaptability)', score: 9, description: '잔디/하드/클레이 모두 우승 경험.' },
                { name: '백핸드 (Backhand)', score: 8, description: '안정적인 받침대 역할.' },
                { name: '서브 (Serve)', score: 8, description: '평균 이상의 위력.' },
                { name: '이동 (Movement)', score: 8, description: '준수한 풋워크.' }
            ],
            growthStory: `
                <p>부에노스아이레스의 스포츠 가족(부모님 모두 테니스 코치)에서 태어났습니다. 미국 사우스캐롤라이나 대학에서 잠시 공부하다가 프로에 전념하기 위해 돌아왔습니다.</p>
                <p>2022년 마이애미 마스터스 4강에 오르며 혜성처럼 등장했고, 이후 바스타드 우승으로 첫 투어 타이틀을 획득했습니다.</p>
            `,
            signatureMatch: {
                title: '2023 이스트본 인터내셔널 결승 vs 토미 폴',
                date: '2023. 07. 01',
                description: '아르헨티나 선수로는 28년 만에 잔디 코트 대회 우승을 차지한 역사적인 경기. "남미 선수는 잔디에 약하다"는 편견을 깨부수고 윔블던 직전 대회 챔피언에 올랐습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">📚 "공부하는 선수"</div>
                    <p>프로 선수 생활을 하면서도 부에노스아이레스 대학에서 경제학을 공부하고 있습니다(온라인 수강). 은퇴 후에는 기업가가 되고 싶다는 야망을 가진 지적인 선수입니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"아르헨티나 1옵션"</strong></p>
                <p>Top 20~30위권을 꾸준히 유지하며 아르헨티나 테니스를 이끌고 있습니다. 그랜드슬램 16강 이상의 성적을 목표로 하고 있습니다.</p>
            `,
            faq: [
                {
                    question: '동생도 테니스 선수인가요?',
                    answer: '네, 3살 어린 동생 후안 마누엘 세룬돌로 역시 투어 선수입니다. 동생은 2021년 코르도바 오픈에서 우승하며 형보다 먼저 투어 타이틀을 땄지만, 랭킹은 현재 형이 더 높습니다.'
                },
                {
                    question: '델 포트로와 비슷한가요?',
                    answer: '강력한 포핸드가 주무기라는 점은 비슷하지만, 세룬돌로가 좀 더 기동력이 좋고 다양한 코트 커버 능력을 보여줍니다. 물론 파괴력 면에서는 델 포트로가 전설적입니다.'
                },
                {
                    question: '왜 경제학을 공부하나요?',
                    answer: '테니스, 운동 말고 다른 삶에 대해서도 배우고 싶어서라고 합니다. 학업은 그에게 테니스 스트레스에서 벗어나게 해주는 또 다른 즐거움이라고 합니다.'
                }
            ]
        }
    },
    'jakub-mensik': {
        name: '야쿠프 멘시크', nameEn: 'Jakub Mensik', country: 'Czech Republic', countryFlag: '🇨🇿', image: '/images/players/jakub-mensik.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "체코 프로스테요프 출신의 오른손잡이 ATP 선수입니다. 2025년 마이애미에서 노박 조코비치를 꺾고 첫 투어 타이틀을, 2026년 오클랜드에서 두 번째 타이틀을 땄고, 2026년 롤랑가로스 4강에 올랐습니다. 커리어 최고 순위는 2026년 3월의 12위입니다(ATP 공식 바이오).",
        detailedProfile: {"oneLineSummary":"체코 프로스테요프 출신 야쿠프 멘시크, 2025년 마이애미에서 조코비치를 꺾고 첫 투어 타이틀을 땄고 2026년 롤랑가로스 4강에 올랐습니다.","whyNotable":"<p>야쿠프 멘시크(Jakub Mensik)는 체코 프로스테요프 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/47921-j.mensik\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키 1.95m, 단식 타이틀 2개, 단식 최고 순위 12위로 표시합니다(2026년 12월 19일 열람). <a href=\"https://www.atptour.com/en/players/jakub-mensik/m0ni/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 26일 갱신)는 2026년 도하에서 당시 2위 시너를 꺾고 4강에 오른 뒤 2026년 3월 커리어 최고 12위가 됐다고 적었습니다.</p><ul><li>2025년 3월 마이애미 결승에서 노박 조코비치(Novak Djokovic)를 7-6(4), 7-6(4)로 이기고 첫 ATP 투어 타이틀을 땄습니다. <a href=\"https://www.atptour.com/en/news/djokovic-mensik-miami-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사</a>는 당시 19살이던 그가 대회 역사상 두 번째로 어린 우승자가 됐다고 적었습니다.</li><li>2026년 1월 오클랜드에서 세바스티안 바에스(Sebastian Baez)를 6-3, 7-6(7)로 이기고 두 번째 투어 타이틀을 땄습니다(<a href=\"https://www.atptour.com/en/news/mensik-baez-auckland-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2026년 1월 17일</a>).</li><li>2026년 롤랑가로스 8강에서 주앙 폰세카(Joao Fonseca)를 이기고 4강에 올랐고, 알렉산더 즈베레프에게 5-7, 2-6, 6-3, 3-6으로 졌습니다(<a href=\"https://www.atptour.com/en/news/zverev-mensik-roland-garros-2026-friday-sf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2026년 6월 5일</a>).</li></ul><div class=\"table-wrapper\" role=\"region\" aria-label=\"멘시크 ATP 투어 단식 결승 기록\" tabindex=\"0\"><table><caption>야쿠프 멘시크 ATP 투어 단식 결승 기록(ATP 공식 기사 기준, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">결과</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2024년 도하</th><td>결승 진출(카렌 하차노프에게 6-7(12), 4-6 패)</td><td>ATP 기사 2024년 2월 24일</td></tr><tr><th scope=\"row\">2025년 마이애미(마스터스 1000)</th><td>우승(노박 조코비치에게 7-6(4), 7-6(4))</td><td>ATP 기사 2025년 3월 31일</td></tr><tr><th scope=\"row\">2026년 오클랜드(ATP 250)</th><td>우승(세바스티안 바에스에게 6-3, 7-6(7))</td><td>ATP 기사 2026년 1월 17일</td></tr></tbody></table></div>","playStyle":"<p>이 페이지는 멘시크의 기술을 점수로 매기지 않습니다. 공식 자료로 확인되는 것은 오른손잡이, 키 1.95m(롤랑가로스 공식 선수 페이지)와 아래 경기 기록입니다.</p><ul><li>두 번의 투어 타이틀 결승에서 모두 타이브레이크 세트를 이겼습니다. 마이애미 결승은 두 세트 모두 7-6(4), 오클랜드 결승 두 번째 세트는 7-6(7)이었습니다(ATP 기사 점수 기준).</li><li>2024년 도하에서는 18살에 결승까지 가며 앤디 머레이, 1번 시드 안드레이 루블레프, 가엘 몽피스 등 전 우승자 세 명을 이겼습니다(ATP 2024년 2월 24일 기사).</li></ul><h3>경기를 볼 때 확인할 점(편집부 정리)</h3><ul><li>타이브레이크에서 첫 미니 브레이크가 누구에게 먼저 나오는지 기록해 보세요.</li><li>다섯 세트 경기에서 세트별 첫 서비스 게임 결과를 나란히 적으면 흐름 변화가 보입니다.</li><li>같은 상대와 다시 만났을 때 이전 경기 점수와 비교해 보세요.</li></ul><p>위 항목은 관찰 방법의 제안이며, 이 선수의 경기를 수치로 분석한 결과가 아닙니다.</p>","growthStory":"<p>ATP 바이오에 따르면 멘시크는 2022년 호주오픈 남자 주니어 단식 결승에 올랐고, 2023년 프라하에서 첫 챌린저 타이틀을 땄습니다. 같은 해 US오픈에서 예선을 거쳐 투어 레벨 데뷔를 했고 3회전까지 올랐습니다.</p><p>2024년 2월 도하에서 첫 ATP 투어 결승에 올랐고, 카렌 하차노프(Karen Khachanov)에게 6-7(12), 4-6으로 졌습니다(<a href=\"https://www.atptour.com/en/news/mensik-khachanov-doha-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2024년 2월 24일</a>). 2025년 마이애미 우승 기사는 그가 그 2년 전에는 세계 390위였다고 적었습니다.</p><h3>그랜드슬램 단식 본선 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"멘시크 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>야쿠프 멘시크 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2026년 12월 19일 열람)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>4회전</td><td>2026년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4강</td><td>2026년</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">US오픈</th><td>3회전</td><td>2023년, 2024년, 2026년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/47921-j.mensik\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 기록(2023~2026년). 복식은 같은 페이지 기준으로 윔블던 1회전(2025년)만 기록돼 있습니다.</p>","signatureMatch":{"title":"2025년 마이애미 결승: 야쿠프 멘시크 vs 노박 조코비치(Novak Djokovic)","date":"2025년 3월 (ATP 공식 기사 2025년 3월 31일 게시)","description":"19살 멘시크가 조코비치를 7-6(4), 7-6(4)로 이기고 첫 ATP 투어 타이틀을 마스터스 1000 대회에서 땄습니다. <a href=\"https://www.atptour.com/en/news/djokovic-mensik-miami-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사</a>는 이 우승으로 그가 커리어 하이 24위에 오르게 됐고, 2년 전에는 390위였다고 적었습니다.","sourceUrl":"https://www.atptour.com/en/news/djokovic-mensik-miami-2025-final"},"fanAppeal":"<p>공식 기사에서 확인되는 팬 포인트는 다음과 같습니다.</p><ul><li>2년 사이 세계 390위에서 마스터스 1000 우승자가 된 성장 속도(ATP 2025년 3월 31일 기사).</li><li>결승 두 번을 모두 타이브레이크 세트로 마무리한 점(ATP 기사 점수 기준).</li><li>2026년 9월 레이버컵에 팀 유럽으로 출전했습니다. 단식에서는 브랜든 나카시마에게 1-6, 6-3, 7-10으로 졌습니다(ATP 2026년 9월 25일 기사).</li></ul><p>관련 선수 페이지: <a href=\"/players/novak-djokovic\">노박 조코비치</a>, <a href=\"/players/karen-khachanov\">카렌 하차노프</a>, <a href=\"/players/brandon-nakashima\">브랜든 나카시마</a>.</p>","recentForm":"<p>2026년 공식 기록을 시간 순서로 정리했습니다.</p><ul><li>2026년 1월: 오클랜드 우승, 호주오픈 4회전(ATP 기사, 롤랑가로스 공식 선수 페이지).</li><li>2026년 도하: 당시 2위 야닉 시너(Jannik Sinner)를 이기고 4강, 3월 커리어 최고 12위(ATP 바이오).</li><li>2026년 롤랑가로스 4강, 윔블던 2회전, US오픈 3회전(롤랑가로스 공식 선수 페이지).</li><li>2026년 9월: 레이버컵 팀 유럽 출전(ATP 2026년 9월 25일 기사).</li><li>2026년 11월: 데이비스컵 파이널스 준결승 이탈리아전에서 로렌조 무세티(Lorenzo Musetti)에게 3-6, 4-6으로 졌습니다(<a href=\"https://www.atptour.com/en/news/italy-czechia-davis-cup-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사, 2026년 11월 27일</a>).</li></ul><p>2026년 12월 19일 열람한 <a href=\"https://www.rolandgarros.com/en-us/players/47921-j.mensik\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 현재 단식 순위 15위를 표시합니다. 순위는 매주 바뀌므로 최신 값은 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"멘시크의 ATP 투어 단식 우승은 몇 번인가요?","answer":"롤랑가로스 공식 선수 페이지는 단식 타이틀 2개로 표시합니다(2026년 12월 19일 열람). 2025년 마이애미(마스터스 1000)와 2026년 오클랜드(ATP 250)입니다. 2024년 도하에서는 결승에 올라 카렌 하차노프에게 졌습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2026년 롤랑가로스 4강입니다. 4강에서 알렉산더 즈베레프에게 5-7, 2-6, 6-3, 3-6으로 졌습니다(ATP 2026년 6월 5일 기사)."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오는 2026년 3월의 12위로 적었고, 롤랑가로스 공식 선수 페이지도 최고 순위 12위를 표시합니다."},{"question":"주니어 시절 성적은 어땠나요?","answer":"ATP 공식 바이오에 따르면 2022년 호주오픈 남자 주니어 단식 결승에 올랐습니다."}]}
    },
    'jaume-munar': {
        name: '자우메 무나르', nameEn: 'Jaume Munar', country: 'Spain', countryFlag: '🇪🇸', image: '/images/players/jaume-munar.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "스페인 마요르카 산타니 출신의 오른손잡이 ATP 선수입니다. 2015년 롤랑가로스 주니어 복식 우승, 2021년 마르베야 ATP 투어 결승을 거쳐 2025년 US오픈에서 첫 그랜드슬램 4회전에 올랐습니다. 커리어 최고 순위는 2025년 12월의 33위입니다(ATP 공식 바이오).",
        detailedProfile: {"oneLineSummary":"스페인 마요르카 산타니 출신 자우메 무나르, 2025년 US오픈에서 첫 그랜드슬램 4회전에 오르고 같은 해 12월 최고 33위가 됐습니다.","whyNotable":"<p>자우메 무나르(Jaume Munar)는 스페인 마요르카 산타니 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/33529-j.munar\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키 1.82m, 단식 최고 순위 33위, 투어 단식·복식 타이틀 0개로 표시합니다(2026년 12월 19일 열람). <a href=\"https://www.atptour.com/en/players/jaume-munar/mu94/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 27일 갱신)는 커리어 최고 33위를 2025년 12월로 적었습니다.</p><ul><li>ATP 바이오는 2021년 마르베야에서 첫 ATP 투어 결승에 올라, 같은 스페인의 카레뇨 부스타(Carreno Busta)에게 졌다고 적었습니다. 이 대회에서 알카라스(Alcaraz)를 이겼습니다.</li><li>2019년 마라케시 2회전에서 당시 3위 즈베레프, 2022년 도쿄 1회전에서 당시 3위 루드(Ruud)를 이겼습니다(ATP 바이오).</li><li>2025년 US오픈에서 처음 그랜드슬램 4회전에 올랐습니다. <a href=\"https://www.atptour.com/en/news/munar-us-open-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사(2025년 8월 31일)</a>는 그 전까지 그랜드슬램 2회전에서 11번 모두 졌다고 적었습니다.</li></ul><p>챌린저 투어에서는 ATP 바이오 기준 결승 10승 8패를 기록했고, 가장 최근의 클레이 챌린저 우승은 2024년 바트 발터스도르프입니다.</p>","playStyle":"<p>이 페이지는 무나르의 기술을 점수로 매기지 않습니다. <a href=\"https://www.atptour.com/en/news/munar-us-open-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사(2025년 8월 31일)</a>에서 무나르는 최근 2년 동안 더 적극적으로 공격하는 플레이에 집중했고, 두려움도 경기의 일부라고 말했습니다. <a href=\"https://www.atptour.com/en/news/alcaraz-munar-tokyo-2026-sf-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사(2026년 10월 5일)</a>는 도쿄 4강에서 그가 수비로 알카라스를 괴롭히다 기회를 찾아 랠리 흐름을 뒤집었다고 묘사했습니다.</p><p>위 설명은 각 기사 속 본인 발언과 기자의 경기 묘사이며, 모든 경기에 같은 방식으로 적용된다는 뜻은 아닙니다.</p><h3>경기를 볼 때 확인할 점(편집부 정리)</h3><ul><li>긴 랠리 끝에 누가 먼저 방향을 바꾸는지 기록해 보세요.</li><li>세트를 먼저 따낸 뒤 다음 세트 첫 서비스 게임을 지키는지 따로 적어 보세요.</li><li>단식과 복식 기록을 함께 보면 한 시즌의 출전 부담이 보입니다.</li></ul><p>위 항목은 관찰 방법의 제안이며, 이 선수의 경기를 수치로 분석한 결과가 아닙니다.</p>","growthStory":"<p>ATP 바이오에 따르면 무나르는 2014년 롤랑가로스 남자 주니어 단식 결승에 올랐고, 2015년에는 같은 스페인의 로페스 산마르틴(Lopez San Martin)과 롤랑가로스 남자 주니어 복식에서 우승했습니다. 2018년 넥스트 젠 ATP 파이널스 4강, 2019년 52위를 거쳐 2025년 7월 처음 톱50에 들었습니다.</p><p>2025년 8월 31일 ATP 기사에 따르면 그는 어릴 때 의사가 될 것이라고 생각했고 과학과 생물학에 관심이 많았지만, 지금은 \"for sure I will not be a doctor, I am a tennis player now\"라고 말합니다. 같은 기사는 그가 최근 안도라로 거처를 옮겼다고 적었습니다.</p><h3>그랜드슬램 단식 본선 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"무나르 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>자우메 무나르 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2026년 12월 19일 열람)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2020년, 2024년, 2026년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2018년, 2021년, 2022년, 2024년, 2025년</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2025년, 2026년</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전</td><td>2025년</td></tr></tbody></table></div><h3>그랜드슬램 복식 본선 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"무나르 그랜드슬램 복식 최고 성적\" tabindex=\"0\"><table><caption>자우메 무나르 그랜드슬램 복식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2026년 12월 19일 열람)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">복식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2023년</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2021년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2022년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/33529-j.munar\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 단식·복식 기록(2018~2026년).</p>","signatureMatch":{"title":"2026년 도쿄 4강: 자우메 무나르 vs 카를로스 알카라스(Carlos Alcaraz)","date":"2026년 10월 (ATP 공식 기사 2026년 10월 5일 게시)","description":"예선을 거쳐 올라온 당시 64위 무나르가 1세트를 7-5로 가져갔지만 알카라스에게 7-5, 3-6, 1-6으로 졌습니다. <a href=\"https://www.atptour.com/en/news/alcaraz-munar-tokyo-2026-sf-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 기사</a>는 무나르가 1세트 3-5에서 16포인트를 연속으로 따내 세트를 가져갔고, 수비로 알카라스를 괴롭히다 기회를 찾아 랠리 흐름을 뒤집었다고 적었습니다.","sourceUrl":"https://www.atptour.com/en/news/alcaraz-munar-tokyo-2026-sf-monday"},"fanAppeal":"<p>공식 기사에서 확인되는 팬 포인트는 다음과 같습니다.</p><ul><li>의사를 꿈꾸던 학생에서 투어 선수가 된 배경(ATP 2025년 8월 31일 기사).</li><li>그랜드슬램 2회전 11연패 끝에 2025년 US오픈 4회전에 오른 이야기(같은 기사).</li><li>2025년 11월 데이비스컵 결승에서 스페인 대표로 플라비오 코볼리와 접전을 벌였고, 6-1, 6-7(5), 5-7로 졌습니다(ATP 2025년 11월 23일 기사).</li></ul><p>관련 선수 페이지: <a href=\"/players/flavio-cobolli\">플라비오 코볼리</a>, <a href=\"/players/carlos-alcaraz\">카를로스 알카라스</a>.</p>","recentForm":"<p>2025~2026년 공식 기록을 시간 순서로 정리했습니다.</p><ul><li>2025년: 윔블던 3회전(1회전에서 부블리크(Bublik)를 이김), US오픈 4회전, 12월 커리어 최고 33위(ATP 바이오).</li><li>2025년 11월: 데이비스컵 결승 단식에서 코볼리에게 패(ATP 2025년 11월 23일 기사).</li><li>2026년 그랜드슬램: 호주오픈 2회전, 롤랑가로스 1회전, 윔블던 3회전, US오픈 2회전(롤랑가로스 공식 선수 페이지).</li><li>2026년 10월: 도쿄에서 예선 통과 후 4강, 알카라스에게 패(ATP 2026년 10월 5일 기사).</li></ul><p>2026년 12월 19일 열람한 <a href=\"https://www.rolandgarros.com/en-us/players/33529-j.munar\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 현재 단식 순위 70위를 표시합니다. 순위는 매주 바뀌므로 최신 값은 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"무나르는 ATP 투어 단식 우승이 있나요?","answer":"롤랑가로스 공식 선수 페이지는 투어 단식 타이틀 0개로 표시합니다(2026년 12월 19일 열람). ATP 바이오는 2021년 마르베야 결승에서 카레뇨 부스타에게 졌다고 적었고, 챌린저 결승 기록은 10승 8패입니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"단식은 2025년 US오픈 4회전입니다. 복식은 2025년 호주오픈 3회전과 2021년 윔블던 3회전이 최고입니다(롤랑가로스 공식 선수 페이지)."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오는 2025년 12월의 33위로 적었고, 롤랑가로스 공식 선수 페이지도 최고 순위 33위를 표시합니다."},{"question":"이름은 하우메인가요, 자우메인가요?","answer":"이 사이트는 카탈루냐어 이름 Jaume를 자우메로 적습니다. 검색에서는 하우메 무나르로도 많이 쓰입니다(편집부 표기 기준)."}]}
    },
    'jiri-lehecka': {
        name: '이리 레헤츠카', nameEn: 'Jiri Lehecka', country: 'Czech Republic', countryFlag: '🇨🇿', image: '/images/players/jiri-lehecka.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "체코 믈라다볼레슬라프 출신 ATP 선수입니다. 2024년 애들레이드와 2025년 브리즈번에서 단식 타이틀을 땄고, 2026년 3월 마이애미에서 첫 마스터스 1000 결승에 올랐습니다. 그랜드슬램 단식 최고 성적은 2023년 호주오픈과 2025년 US오픈 8강이며, 커리어 최고 순위는 2026년 5월 12위입니다.",
        detailedProfile: {"oneLineSummary":"2024 애들레이드·2025 브리즈번 우승, 2026 마이애미 결승에 오른 체코 선수입니다.","whyNotable":"<p>이리 레헤츠카(Jiri Lehecka)는 체코 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/43155-J.%20Lehecka\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 체코 믈라다볼레슬라프, 키 1.85m, 오른손잡이로 적고 있습니다.</p><ul><li>ATP 투어 단식 우승 2회: 2024년 애들레이드, 2025년 브리즈번(<a href=\"https://www.atptour.com/en/players/jiri-lehecka/l0bv/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>).</li><li>2026년 3월 마이애미에서 첫 마스터스 1000 결승. 바이오에 따르면 결승까지 서비스 게임 56개를 모두 지켰습니다.</li><li>그랜드슬램 단식 최고 성적은 2023년 호주오픈과 2025년 US오픈 8강입니다.</li></ul><p>커리어 최고 단식 순위는 2026년 5월 12위입니다(ATP 공식 바이오, 롤랑가로스 페이지도 최고 12위). <a href=\"https://www.atptour.com/en/news/lehecka-vacherot-basel-2026-final-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 11월 1일 ATP 바젤 결승 기사</a>는 그가 다음 날 발표 순위에서 15위로 오를 예정이라고 적었습니다.</p>","playStyle":"<p>공식 자료에서 확인되는 특징은 서비스 게임 유지입니다. <a href=\"https://www.atptour.com/en/players/jiri-lehecka/l0bv/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 2026년 마이애미에서 결승까지 서비스 게임 56개를 모두 지켰다고 적고 있습니다. 다만 결승에서는 <a href=\"https://www.atptour.com/en/news/sinner-lehecka-miami-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">야닉 시너(Jannik Sinner)에게 4-6 4-6으로 졌습니다</a>.</p><p>복식 경험도 있습니다. 2023년 퀸스클럽에서 테일러 프리츠(Taylor Fritz)와 짝을 이뤄 결승에 올랐고, 2019년에는 윔블던 남자 주니어 복식에서 우승했습니다(ATP 바이오).</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>결승 6경기 중 첫 세트를 먼저 가져간 경기와 내준 경기에서 흐름이 어떻게 달랐는지 비교해 보세요.</li><li>서비스 게임에서 첫 서비스가 들어가지 않을 때 어떤 선택을 하는지 보세요.</li></ul>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/jiri-lehecka/l0bv/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 2022년 로테르담에서 예선 통과 선수로 첫 투어 4강에 올랐고, 같은 해 넥스트젠 ATP 파이널스에서 준우승했습니다. 2024년 인디언웰스에서 첫 마스터스 1000 8강, 같은 해 마드리드에서 첫 마스터스 1000 4강에 올랐고, 2025년 9월 톱20에 진입했습니다.</p><h3>ATP 투어 단식 결승</h3><div class=\"table-wrapper\"><table><caption>이리 레헤츠카 ATP 투어 단식 결승 (우승 2, 결승 진출 4)</caption><thead><tr><th scope=\"col\">날짜</th><th scope=\"col\">대회</th><th scope=\"col\">상대</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">2024년 1월 13일</th><td>애들레이드 (ATP 250)</td><td>잭 드레이퍼(Jack Draper)</td><td>우승 4-6 6-4 6-3</td></tr><tr><th scope=\"row\">2025년 1월 5일</th><td>브리즈번 (ATP 250)</td><td>라일리 오펠카(Reilly Opelka)</td><td>우승 (1세트 4-1에서 상대 기권)</td></tr><tr><th scope=\"row\">2025년 6월 22일</th><td>런던 퀸스클럽</td><td>카를로스 알카라스(Carlos Alcaraz)</td><td>결승 진출 5-7 7-6(5) 2-6</td></tr><tr><th scope=\"row\">2026년 3월 29일</th><td>마이애미 (마스터스 1000)</td><td>야닉 시너(Jannik Sinner)</td><td>결승 진출 4-6 4-6</td></tr><tr><th scope=\"row\">2026년 10월 6일</th><td>도쿄 (ATP 500)</td><td>카를로스 알카라스(Carlos Alcaraz)</td><td>결승 진출 6-7(4) 4-6</td></tr><tr><th scope=\"row\">2026년 11월 1일</th><td>바젤 (ATP 500)</td><td>발랑탱 바슈로(Valentin Vacherot)</td><td>결승 진출 6-2 3-6 3-6</td></tr></tbody></table></div><h3>ATP 투어 복식 결승</h3><div class=\"table-wrapper\"><table><caption>이리 레헤츠카 ATP 투어 복식 결승</caption><thead><tr><th scope=\"col\">날짜</th><th scope=\"col\">대회</th><th scope=\"col\">파트너</th><th scope=\"col\">상대</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">2023년 6월 25일</th><td>런던 퀸스클럽</td><td>테일러 프리츠(Taylor Fritz)</td><td>이반 도디그(Ivan Dodig)·오스틴 크라이첵(Austin Krajicek)</td><td>결승 진출 4-6 7-6(5) 3-10</td></tr></tbody></table></div><h3>그랜드슬램 최고 성적</h3><div class=\"table-wrapper\"><table><caption>이리 레헤츠카 그랜드슬램 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 최고 (연도)</th><th scope=\"col\">복식 최고 (연도)</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>8강 (2023)</td><td>3회전 (2023)</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전 (2025)</td><td>본선 기록 없음</td></tr><tr><th scope=\"row\">윔블던</th><td>4회전 (2023, 2026)</td><td>본선 기록 없음</td></tr><tr><th scope=\"row\">US오픈</th><td>8강 (2025)</td><td>1회전 (2022)</td></tr></tbody></table></div><p>롤랑가로스 공식 페이지 기준 복식 커리어 최고 순위는 133위, 복식 타이틀은 없습니다.</p>","signatureMatch":{"title":"2024 애들레이드 결승 vs 잭 드레이퍼","date":"2024년 1월 13일","description":"7번 시드 레헤츠카가 잭 드레이퍼(Jack Draper)에게 첫 세트를 내준 뒤 4-6 6-4 6-3으로 역전해 첫 ATP 투어 타이틀을 땄습니다. ATP 기사에 따르면 2020년 푸네의 이리 베셀리 이후 첫 체코 선수 ATP 투어 우승이었고, 다음 주 순위에서 커리어 최고 23위로 오를 예정이었습니다.","sourceUrl":"https://www.atptour.com/en/news/lehecka-draper-adelaide-2024-saturday-final"},"fanAppeal":"<p>체코 남자 테니스를 따라가는 팬에게 레헤츠카는 꾸준히 큰 대회 후반에 이름을 올리는 선수입니다. 2026년에는 마이애미, 도쿄, 바젤에서 결승에 올랐습니다. <a href=\"https://www.atptour.com/en/news/alcaraz-lehecka-london-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">2025년 퀸스클럽 결승 뒤</a> 그는 \"가진 것을 다 쏟았지만 충분하지 않았다\"는 취지로 말했습니다.</p><p>2025년 1월 브리즈번 우승은 라데크 슈테파네크에 이은 두 번째 체코 선수 브리즈번 우승이었습니다(<a href=\"https://www.atptour.com/en/news/lehecka-opelka-brisbane-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</p>","recentForm":"<p>2026년 공식 기록을 정리하면 다음과 같습니다.</p><ul><li>3월 마이애미 결승 진출(<a href=\"https://www.atptour.com/en/news/sinner-lehecka-miami-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>)</li><li>그랜드슬램: 호주오픈·롤랑가로스 1회전, 윔블던 4회전, US오픈 3회전(<a href=\"https://www.rolandgarros.com/en-us/players/43155-J.%20Lehecka\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>)</li><li>10월 6일 도쿄 결승 진출(<a href=\"https://www.atptour.com/en/news/alcaraz-lehecka-tokyo-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>)</li><li>11월 1일 바젤 결승 진출, 11월 2일 발표 순위 15위 예정(<a href=\"https://www.atptour.com/en/news/lehecka-vacherot-basel-2026-final-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>)</li></ul>","faq":[{"question":"레헤츠카는 ATP 투어에서 몇 번 우승했나요?","answer":"단식 2회입니다. 2024년 1월 애들레이드와 2025년 1월 브리즈번입니다. 결승에서 진 것은 2025년 퀸스클럽, 2026년 마이애미·도쿄·바젤 등 4번입니다. 복식 타이틀은 없고, 2023년 퀸스클럽 복식 결승에 올랐습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"단식 8강으로, 2023년 호주오픈과 2025년 US오픈에서 기록했습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2026년 5월 12위입니다. 롤랑가로스 공식 선수 페이지도 최고 12위로 표기합니다."}]}
    },
    'joao-fonseca': {
        name: '주앙 폰세카', nameEn: 'Joao Fonseca', country: 'Brazil', countryFlag: '🇧🇷', image: '/images/players/joao-fonseca.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "브라질 리우데자네이루 출신 오른손잡이 선수(키 1.87m). 2023년 US오픈 주니어 단식 우승, 2024년 넥스트젠 ATP 파이널스 우승 뒤 2025년 부에노스아이레스와 바젤에서 ATP 투어 단식 타이틀을 땄고, 2026년 리우데자네이루 복식 타이틀을 땄습니다. 커리어 최고 단식 24위(2025년 11월), 그랜드슬램 최고 성적은 2026년 롤랑가로스 8강입니다.",
        detailedProfile: {"oneLineSummary":"2025년 부에노스아이레스와 바젤에서 ATP 투어 단식 타이틀 2개를 딴 브라질 리우데자네이루 출신 주앙 폰세카.","whyNotable":"<p>주앙 폰세카(Joao Fonseca)는 브라질 리우데자네이루 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/48336-j.fonseca\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.87m로 적고 있습니다.</p><p><a href=\"https://www.atptour.com/en/players/joao-fonseca/f0fv/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 그는 2023년 US오픈 남자 주니어 단식에서 우승하고 주니어 세계 1위에 올랐습니다. 2024년에는 넥스트젠 ATP 파이널스에서 5전 전승으로 우승해 이 대회 첫 남미 출신 챔피언이 됐습니다.</p><ul><li>ATP 투어 단식 타이틀 2개: 2025년 부에노스아이레스, 2025년 바젤</li><li>ATP 투어 복식 타이틀 1개: 2026년 리우데자네이루(마르셀루 멜루와 함께)</li><li>커리어 최고 단식 순위 24위(ATP 바이오: 2025년 11월, 바젤 우승 뒤)</li><li>그랜드슬램 단식 최고 성적: 2026년 롤랑가로스 8강</li></ul>","playStyle":"<p>공식 자료는 폰세카의 기술을 점수로 매기지 않습니다. 그래서 이 페이지도 샷별 평가를 하지 않고, 공식 기록에 나온 내용만 옮깁니다.</p><p><a href=\"https://www.atptour.com/en/news/cerundolo-fonseca-buenos-aires-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 부에노스아이레스 결승 기사</a>는 2025년 결승에서 그가 위너 26개를 쳐 상대(16개)보다 많았다고 적었습니다. <a href=\"https://www.atptour.com/en/players/joao-fonseca/f0fv/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>는 그가 어린 시절 리우데자네이루 컨트리클럽의 클레이 코트에서 훈련했다고 소개합니다.</p><h3>경기 관전 기록표(편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 기록표\" tabindex=\"0\"><table><caption>폰세카 경기를 볼 때 쓰는 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">위너와 실수</th><td>세트마다 위너와 범실 수를 따로 세기</td></tr><tr><th scope=\"row\">포인트 길이</th><td>4구 이하, 5~8구, 9구 이상으로 나눠 득실 적기</td></tr><tr><th scope=\"row\">중요한 점수</th><td>브레이크 포인트에서 어떤 샷을 골랐는지 적기</td></tr></tbody></table></div><p>이 표는 기록 방법을 정리한 것으로, 실제 분석 결과가 아닙니다. 동호회 경기에도 그대로 쓸 수 있습니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/joao-fonseca/f0fv/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>에 따르면 폰세카는 리우 오픈 대회장에서 약 10분 거리에서 자랐고, 이 대회를 해마다 관중으로 찾았습니다. 2022년 주니어 데이비스컵에서 단식 6전 전승으로 브라질의 첫 우승을 이끌었고, 2023년 리우에서 ATP 투어에 데뷔했습니다. 2024년 리우에서는 아르튀르 피스(Arthur Fils)와 크리스티안 가린(Christian Garin)을 꺾고 첫 ATP 투어 8강에 올랐습니다.</p><p>2025년 1월 호주오픈에서는 예선 통과자로 1회전에서 9번 시드 안드레이 루블레프(Andrey Rublev)를 이겼고, 2026년에는 몬테카를로에서 첫 ATP 마스터스 1000 8강에 올랐습니다.</p><h3>ATP 투어 결승 기록</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"폰세카 ATP 투어 결승 기록\" tabindex=\"0\"><table><caption>주앙 폰세카 ATP 투어 결승(단식·복식, 2026년 12월 20일 확인)</caption><thead><tr><th scope=\"col\">날짜</th><th scope=\"col\">대회·종목</th><th scope=\"col\">상대</th><th scope=\"col\">결과·점수</th></tr></thead><tbody><tr><th scope=\"row\">2025년 2월 16일</th><td>부에노스아이레스(ATP 250) 단식</td><td>프란시스코 세룬돌로(Francisco Cerundolo)</td><td>우승 6-4, 7-6(1)</td></tr><tr><th scope=\"row\">2025년 10월 26일</th><td>바젤(ATP 500) 단식</td><td>알레한드로 다비도비치 포키나(Alejandro Davidovich Fokina)</td><td>우승 6-3, 6-4</td></tr><tr><th scope=\"row\">2026년 2월 22일</th><td>리우데자네이루(ATP 500) 복식, 파트너 마르셀루 멜루(Marcelo Melo)</td><td>콘스탄틴 프란첸(Constantin Frantzen)·로빈 하세(Robin Haase)</td><td>우승 4-6, 6-3, 10-8</td></tr></tbody></table></div><p>근거: <a href=\"https://www.atptour.com/en/news/cerundolo-fonseca-buenos-aires-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">부에노스아이레스 결승 기사(2025년 2월 16일)</a>, <a href=\"https://www.atptour.com/en/news/davidovich-fokina-fonseca-basel-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">바젤 결승 기사(2025년 10월 26일)</a>, <a href=\"https://www.atptour.com/en/news/rio-de-janeiro-delray-beach-2026-doubles-finals\" target=\"_blank\" rel=\"noopener noreferrer\">리우데자네이루 복식 결승 기사(2026년 2월 22일)</a>. 롤랑가로스 공식 선수 페이지도 단식 타이틀 2개, 복식 타이틀 1개로 적고 있습니다.</p><h3>그랜드슬램 기록</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"폰세카 그랜드슬램 단식 기록\" tabindex=\"0\"><table><caption>주앙 폰세카 그랜드슬램 단식 연도별 성적(롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">2025년</th><th scope=\"col\">2026년</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>1회전</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>8강</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>3회전</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>출전하지 않음(기권)</td></tr></tbody></table></div><p>그랜드슬램 복식 본선 기록은 롤랑가로스 공식 선수 페이지에 나오지 않습니다.</p>","signatureMatch":{"title":"2025 바젤 결승 vs 알레한드로 다비도비치 포키나","date":"2025년 10월 26일","description":"폰세카가 6-3, 6-4(86분)로 이겨 ATP 투어 두 번째 타이틀이자 첫 ATP 500 타이틀을 딴 경기입니다. ATP 기사는 그가 2001년 신시내티 마스터스 1000의 구스타보 쿠에르텐(Gustavo Kuerten) 이후 ATP 250보다 높은 등급 대회에서 우승한 첫 브라질 선수가 됐다고 적었습니다.","sourceUrl":"https://www.atptour.com/en/news/davidovich-fokina-fonseca-basel-2025-final"},"fanAppeal":"<p><a href=\"https://www.atptour.com/en/news/cerundolo-fonseca-buenos-aires-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 2025년 부에노스아이레스 우승 당시 그를 18세로 소개하며, ATP 투어 체제(1990년 이후)에서 가장 어린 남미 출신 챔피언이라고 적었습니다. 고향 리우 대회를 관중석에서 보던 소년이 2026년 같은 대회 복식에서 우승했다는 이야기도 <a href=\"https://www.atptour.com/en/players/joao-fonseca/f0fv/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>와 <a href=\"https://www.atptour.com/en/news/rio-de-janeiro-delray-beach-2026-doubles-finals\" target=\"_blank\" rel=\"noopener noreferrer\">복식 결승 기사</a>로 확인할 수 있습니다.</p>","recentForm":"<p><strong>2026년 12월 20일 확인 기준입니다.</strong></p><p><a href=\"https://www.atptour.com/en/news/fonseca-us-open-2026-withdrawal\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 8월 24일 기사</a>에 따르면 폰세카는 복부 부상을 이유로 2026년 US오픈에 나서지 않았습니다. 이어 <a href=\"https://www.atptour.com/en/news/fonseca-basel-paris-2026-withdrawals\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 10월 17일 기사</a>는 그가 부상으로 바젤과 파리 대회를 기권해 2026 시즌을 일찍 마쳤고, 이 시즌 성적이 20승 13패, 가장 좋은 성적은 롤랑가로스 8강이었다고 전했습니다. 롤랑가로스 8강에서는 야쿠프 멘시크(Jakub Mensik)에게 졌습니다. 부상의 정도나 복귀 시점은 공식 발표를 확인하세요.</p>","faq":[{"question":"주앙 폰세카의 ATP 투어 타이틀은 몇 개인가요?","answer":"단식 2개(2025년 부에노스아이레스, 2025년 바젤)와 복식 1개(2026년 리우데자네이루, 마르셀루 멜루와 함께)입니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"단식 24위입니다. ATP 바이오는 2025년 11월 바젤 우승 뒤 이 순위에 올랐다고 적고 있습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2026년 롤랑가로스 8강입니다. 3회전에서 노박 조코비치를 이겼고 8강에서 야쿠프 멘시크에게 졌습니다."},{"question":"2026년 하반기에는 왜 경기에 나오지 않았나요?","answer":"ATP 기사에 따르면 복부 부상으로 US오픈을 기권했고, 10월에는 부상으로 바젤과 파리를 기권해 시즌을 마쳤습니다."}]}
    },
    'karen-khachanov': {
        name: '카렌 하차노프', nameEn: 'Karen Khachanov', country: 'Russia', countryFlag: '🇷🇺', image: '/images/players/karen-khachanov.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '파리의 마스터스 챔피언. 198cm의 장신에서 나오는 강력한 서브와 두꺼운 그립의 포핸드로 상대를 힘으로 압박하는 파워 히터입니다.',
        detailedProfile: {
            oneLineSummary: '파리를 정복했던 "러시안 탱크", 강력한 웨스턴 포핸드와 빅 서브로 무장한 올림픽 은메달리스트.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🥈 "올림픽 은메달리스트 & 마스터스 챔피언"</div>
                    <p>카렌 하차노프는 2018 파리 마스터스 결승에서 <strong>노박 조코비치</strong>를 꺾고 우승하며 세계를 놀라게 했습니다. 또한 2020 도쿄 올림픽에서 은메달을 획득하며 러시아 테니스의 자존심을 지켰습니다. 큰 체구와 묵직한 구질로 상대를 힘으로 짓누르는 플레이가 일품입니다.</p>
                </div>
                <p>안드레이 루블레프, 다닐 메드베데프와 함께 '러시아 삼총사'로 불리며 투어를 이끌고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"어그레시브 베이스라이너 (Power Baseliner)"</strong></p>
                <p>두꺼운 웨스턴 그립을 잡고 치는 포핸드는 엄청난 톱스핀과 파워를 겸비하고 있습니다. 198cm의 키에서 뿜어져 나오는 서브 또한 위력적입니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🚜 하차노프의 3가지 "중장비 기술"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>헤비 포핸드:</strong> 그의 포핸드는 묵직함(Heavy) 그 자체입니다. 바운드 후 높게 튀어 오르며 상대를 베이스라인 뒤로 밀어냅니다.</li>
                        <li><strong>백핸드 다운더라인:</strong> 포핸드뿐만 아니라 양손 백핸드도 매우 강력합니다. 특히 다운더라인 위너는 그의 위기 탈출 넘버원 옵션입니다.</li>
                        <li><strong>서브 파워:</strong> 첫 서브가 들어가는 날에는 브레이크가 거의 불가능할 정도로 압도적인 서브 게임을 운영합니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '포핸드 (Forehand)', score: 9.5, description: '투어에서 가장 무거운 구질 중 하나.' },
                { name: '서브 (Serve)', score: 9, description: '타점과 파워 모두 최상급.' },
                { name: '백핸드 (Backhand)', score: 8.5, description: '안정적이고 강력함.' },
                { name: '멘탈 (Mental)', score: 8, description: '큰 경기에 강한 편.' },
                { name: '이동 (Movement)', score: 7.5, description: '장신치고는 준수함.' },
                { name: '네트 (Net)', score: 7.5, description: '점차 발전하고 있음.' }
            ],
            growthStory: `
                <p>모스크바 출신으로 3세 때 테니스를 시작했습니다. 의사 집안에서 자랐지만 테니스에 대한 열정으로 프로 선수가 되었습니다. 2018년 파리 마스터스 우승으로 정점에 올랐으며, 2019년 7월에는 개인 최고 세계 8위에 올랐습니다(ATP 선수 소개 기준).</p>
            `,
            signatureMatch: {
                title: '2018 파리 마스터스 결승 vs 노박 조코비치',
                date: '2018. 11. 04',
                description: '그의 커리어 하이라이트. 당시 무적의 포스를 뽐내던 조코비치를 상대로 스트로크 싸움에서 완벽하게 압도하며 2-0 승리를 거뒀습니다. 하차노프의 잠재력이 폭발한 경기입니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🐻 "팬더 혹은 곰"</div>
                    <p>커다란 덩치와 덥수룩한 수염 때문에 곰을 연상시킨다는 팬들이 많습니다. 외모와 달리 코트 밖에서는 매우 가정적이며(아이 아빠), 동료들과 장난치는 것을 좋아하는 유쾌한 성격입니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"메이저 4강의 단골손님"</strong></p>
                <p>2022 US 오픈과 2023 호주 오픈에서 4강에 오르며 그랜드슬램에서도 경쟁력을 보여주었습니다. 최신 성적과 랭킹은 ATP 공식 프로필에서 확인하세요.</p>
            `,
            faq: [
                {
                    question: '그립이 특이하지 않나요?',
                    answer: '네, 그는 포핸드를 칠 때 그립을 매우 두껍게 잡는 "익스트림 웨스턴 그립"을 사용합니다. 이 덕분에 엄청난 톱스핀을 만들 수 있지만, 낮은 공을 처리하는 데는 다소 불리할 수 있습니다.'
                },
                {
                    question: '미국 국적인가요?',
                    answer: '아니요, 러시아 국적입니다. 아르메니아계 혈통을 가지고 있어 아르메니아 팬들의 응원도 많이 받습니다. 이름인 "Khachanov"는 아르메니아 성씨입니다.'
                }
            ]
        }
    },
    'linner-tien': {
        name: "러너 티엔", nameEn: 'Learner Tien', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/linner-tien.png', gender: 'male',
        plays: 'Left-handed', backhand: 'Two-handed',
        longBio: "미국 캘리포니아 어바인 출신 왼손잡이 선수(키 1.80m). 2025년 베이징에서 첫 ATP 투어 결승에 올랐고, 2025년 메스와 2026년 제네바에서 단식 타이틀을 땄습니다. 2025년 넥스트젠 ATP 파이널스 우승, 커리어 최고 단식 12위(2026년 8월), 그랜드슬램 최고 성적은 2026년 호주오픈 8강입니다.",
        detailedProfile: {"oneLineSummary":"2025년 메스, 2026년 제네바에서 ATP 투어 단식 타이틀을 딴 미국 캘리포니아 어바인 출신 왼손잡이 러너 티엔.","whyNotable":"<p>러너 티엔(Learner Tien)은 미국 캘리포니아 어바인 출신의 왼손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/49322-l.tien\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.80m로 적고 있습니다.</p><ul><li>ATP 투어 단식 타이틀 2개: 2025년 메스, 2026년 제네바</li><li>ATP 투어 단식 결승 진출 1회: 2025년 베이징(첫 투어 결승)</li><li>넥스트젠 ATP 파이널스: 2024년 결승 진출, 2025년 우승(ATP 바이오는 이 대회 첫 왼손잡이 챔피언이라고 적음)</li><li>커리어 최고 단식 순위 12위(ATP 바이오: 2026년 8월, 몬트리올 4강 뒤)</li><li>그랜드슬램 단식 최고 성적: 2026년 호주오픈 8강</li></ul>","playStyle":"<p><a href=\"https://www.atptour.com/en/players/learner-tien/t0ha/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>에서 티엔은 가장 자신 있는 샷으로 백핸드를, 좋아하는 코트로 하드 코트를 꼽았습니다. 이는 선수 본인의 답변이며, 기술을 점수로 매긴 평가는 아닙니다.</p><p><a href=\"https://www.atptour.com/en/news/tien-norrie-metz-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 메스 결승 기사</a>는 2025년 결승 마지막 세트 타이브레이크에서 그가 1-5로 뒤지다 역전했다고 적었습니다.</p><h3>경기 관전 기록표(편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 기록표\" tabindex=\"0\"><table><caption>티엔 경기를 볼 때 쓰는 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">백핸드 방향</th><td>백핸드 크로스와 다운더라인 횟수를 따로 세기</td></tr><tr><th scope=\"row\">타이브레이크</th><td>타이브레이크에서 뒤질 때 어떤 샷을 골랐는지 적기</td></tr><tr><th scope=\"row\">왼손잡이 상대법</th><td>상대가 티엔의 백핸드 쪽과 포핸드 쪽 중 어디로 많이 보내는지 세기</td></tr></tbody></table></div><p>이 표는 기록 방법을 정리한 것으로, 실제 분석 결과가 아닙니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/learner-tien/t0ha/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>에 따르면 티엔은 어바인의 동네 코트에서 테니스를 시작했고, 10~11세 무렵 USTA 선수 육성 프로그램에 들어가기 전까지 아버지에게 배웠습니다. 2023년 호주오픈 주니어 단식 결승(알렉산더 블록스에게 패)과 US오픈 주니어 단식 결승(주앙 폰세카에게 패)에 올랐고, 같은 해 호주오픈 남자 주니어 복식에서 우승했습니다. USC에서 한 학기를 보낸 뒤 2023년 여름 프로로 전향했습니다.</p><p>2024년 5~7월에는 28연승을 거두며 ITF와 챌린저 대회에서 우승했고(첫 챌린저 타이틀은 블룸필드힐스), 2025년 1월 100위, 같은 해 8월 50위 안에 들었습니다.</p><h3>ATP 투어 결승 기록</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"티엔 ATP 투어 결승 기록\" tabindex=\"0\"><table><caption>러너 티엔 ATP 투어 단식 결승(2026년 12월 20일 확인)</caption><thead><tr><th scope=\"col\">날짜</th><th scope=\"col\">대회</th><th scope=\"col\">상대</th><th scope=\"col\">결과·점수</th></tr></thead><tbody><tr><th scope=\"row\">2025년 10월 1일</th><td>베이징(ATP 500)</td><td>야닉 시너(Jannik Sinner)</td><td>결승 진출(패) 2-6, 2-6</td></tr><tr><th scope=\"row\">2025년 11월 8일</th><td>메스(ATP 250)</td><td>캐머런 노리(Cameron Norrie)</td><td>우승 6-3, 3-6, 7-6(6)</td></tr><tr><th scope=\"row\">2026년 5월</th><td>제네바(ATP 250)</td><td>마리아노 나보네(Mariano Navone)</td><td>우승 3-6, 6-3, 7-5</td></tr></tbody></table></div><p>근거: <a href=\"https://www.atptour.com/en/news/sinner-tien-beijing-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">베이징 결승 기사</a>, <a href=\"https://www.atptour.com/en/news/tien-norrie-metz-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">메스 결승 기사(2025년 11월 8일 토요일 경기)</a>, <a href=\"https://www.atptour.com/en/news/navone-tien-geneva-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">제네바 결승 기사(2026년 5월 23일 게재)</a>. 메스 결승 기사는 베이징을 그의 첫 투어 결승으로 적었습니다. 롤랑가로스 공식 선수 페이지도 단식 타이틀 2개, 복식 타이틀 0개로 적고 있습니다.</p><h3>그랜드슬램 기록</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"티엔 그랜드슬램 단식 기록\" tabindex=\"0\"><table><caption>러너 티엔 그랜드슬램 단식 연도별 성적(롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">2022년</th><th scope=\"col\">2023년</th><th scope=\"col\">2024년</th><th scope=\"col\">2025년</th><th scope=\"col\">2026년</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>-</td><td>-</td><td>-</td><td>4회전</td><td>8강</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>-</td><td>-</td><td>-</td><td>1회전</td><td>3회전</td></tr><tr><th scope=\"row\">윔블던</th><td>-</td><td>-</td><td>-</td><td>2회전</td><td>2회전</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>1회전</td><td>1회전</td><td>1회전</td><td>4회전</td></tr></tbody></table></div><div class=\"table-wrapper\" role=\"region\" aria-label=\"티엔 그랜드슬램 복식 기록\" tabindex=\"0\"><table><caption>러너 티엔 그랜드슬램 복식 성적(롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">2025년</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>-</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td></tr></tbody></table></div>","signatureMatch":{"title":"2025 메스 결승 vs 캐머런 노리","date":"2025년 11월 8일","description":"티엔이 6-3, 3-6, 7-6(6)으로 이겨 첫 ATP 투어 타이틀을 딴 경기입니다. ATP 기사에 따르면 마지막 세트 타이브레이크에서 1-5로 뒤지다 역전했고, 2002년 앤디 로딕 이후 ATP 투어 타이틀을 딴 첫 미국 10대 선수가 됐습니다.","sourceUrl":"https://www.atptour.com/en/news/tien-norrie-metz-2025-final"},"fanAppeal":"<p><a href=\"https://www.atptour.com/en/news/navone-tien-geneva-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 제네바 결승 기사</a>는 2026년 제네바 우승으로 그가 1989년 롤랑가로스의 마이클 창 이후 유럽 클레이 코트에서 투어 타이틀을 딴 가장 어린 미국 남자 선수가 됐다고 적었습니다. 같은 기사는 마이클 창을 그의 코치로 소개합니다. 어린 시절 아버지에게 배우던 동네 코트에서 시작해 그랜드슬램 8강까지 오른 과정은 ATP 바이오에서 따라가 볼 수 있습니다.</p>","recentForm":"<p><strong>2026년 12월 20일 확인 기준입니다.</strong></p><p>2026년에 티엔은 호주오픈에서 처음 그랜드슬램 8강에 올랐고, 인디언웰스에서 첫 ATP 마스터스 1000 8강, 5월 제네바에서 투어 두 번째 타이틀을 땄습니다(<a href=\"https://www.atptour.com/en/players/learner-tien/t0ha/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>). 같은 바이오는 그가 8월 몬트리올 4강 뒤 커리어 최고 12위에 올랐다고 적었습니다. US오픈에서는 4회전까지 올랐습니다(<a href=\"https://www.rolandgarros.com/en-us/players/49322-l.tien\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>). 롤랑가로스 공식 선수 페이지는 2026년 12월 20일 확인 시점의 단식 순위를 22위로 표시합니다.</p>","faq":[{"question":"러너 티엔의 ATP 투어 타이틀은 몇 개인가요?","answer":"단식 2개입니다. 2025년 메스와 2026년 제네바에서 우승했고, 2025년 베이징에서는 결승에 올라 야닉 시너에게 졌습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"단식 12위입니다. ATP 바이오는 2026년 8월 몬트리올 4강 뒤 이 순위에 올랐다고 적고 있습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2026년 호주오픈 8강입니다. 같은 해 US오픈에서는 4회전에 올랐습니다."},{"question":"넥스트젠 ATP 파이널스 성적은 어떤가요?","answer":"2024년 결승에 올랐고 2025년에는 알렉산더 블록스를 꺾고 우승했습니다."}]}
    },
    'luciano-darderi': {
        name: '루치아노 다르데리', nameEn: 'Luciano Darderi', country: 'Italy', countryFlag: '🇮🇹', image: '/images/players/luciano-darderi.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "아르헨티나 비야 헤셀에서 태어난 이탈리아의 오른손잡이 ATP 선수(키 1.82m)입니다. ATP 투어 단식 타이틀 5개를 땄고(2025년 마라케시·바스타드·우마그 포함), 2026년 5월 커리어 최고 16위에 올랐습니다. 아버지가 코치를 맡고 있습니다(ATP·롤랑가로스 공식 자료).",
        detailedProfile: {"oneLineSummary":"아르헨티나 비야 헤셀 출신의 이탈리아 선수, ATP 투어 단식 타이틀 5개와 2026년 5월 커리어 최고 16위의 루치아노 다르데리.","whyNotable":"<p>루치아노 다르데리(Luciano Darderi)는 아르헨티나 비야 헤셀에서 태어나 이탈리아 대표로 뛰는 오른손잡이 선수이며, <a href=\"https://www.rolandgarros.com/en-us/players/45420-l.darderi\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.82m로 적고 있습니다.</p><ul><li>롤랑가로스 공식 선수 페이지의 ATP 투어 단식 타이틀 수는 5개입니다. <a href=\"https://www.atptour.com/en/players/luciano-darderi/d0fj/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 27일 갱신)는 그중 코르도바(첫 타이틀, 예선 통과자끼리 맞붙은 결승에서 파쿤도 바그니스(Facundo Bagnis)를 꺾음)와 2025년 마라케시, 바스타드, 우마그를 적고 있습니다.</li><li>커리어 최고 단식 순위는 2026년 5월의 16위입니다. ATP 공식 바이오는 그 무렵 로마에서 매치포인트 4개를 막고 당시 3위 알렉산더 즈베레프(Alexander Zverev)를 꺾은 것을 커리어 최고의 승리로 적었고, 로마에서 첫 마스터스 1000 4강에 올랐습니다.</li></ul><h3>ATP 투어 단식 결승 기록</h3><p>ATP는 2026년 산티아고 결승 기사에서 이 우승을 다르데리의 다섯 번째 ATP 투어 타이틀로 적었습니다. 2026년에는 부에노스아이레스와 바스타드 결승에서 졌습니다.</p><div class=\"table-wrapper\"><table><caption>루치아노 다르데리 ATP 투어 단식 결승 (ATP 공식 자료 기준)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">대회</th><th scope=\"col\">결과</th><th scope=\"col\">상대</th><th scope=\"col\">점수</th></tr></thead><tbody><tr><th scope=\"row\">2024</th><td>코르도바</td><td>우승</td><td>파쿤도 바그니스(Facundo Bagnis)</td><td>6-1, 6-4</td></tr><tr><th scope=\"row\">2025</th><td>마라케시</td><td>우승</td><td>탈론 그릭스푸르(Tallon Griekspoor)</td><td>7-6(3), 7-6(4)</td></tr><tr><th scope=\"row\">2025</th><td>바스타드</td><td>우승</td><td>예스퍼 더용(Jesper de Jong)</td><td>6-4, 3-6, 6-3</td></tr><tr><th scope=\"row\">2025</th><td>우마그</td><td>우승</td><td>카를로스 타베르너(Carlos Taberner)</td><td>6-3, 6-3</td></tr><tr><th scope=\"row\">2026</th><td>부에노스아이레스</td><td>결승 패배</td><td>프란시스코 세룬돌로(Francisco Cerundolo)</td><td>4-6, 2-6</td></tr><tr><th scope=\"row\">2026</th><td>산티아고</td><td>우승</td><td>야닉 한프만(Yannick Hanfmann)</td><td>7-6(6), 7-5</td></tr><tr><th scope=\"row\">2026</th><td>바스타드</td><td>결승 패배</td><td>안드레이 루블료프(Andrey Rublev)</td><td>4-6, 3-6</td></tr></tbody></table></div><p>출처: <a href=\"https://www.atptour.com/en/players/luciano-darderi/d0fj/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2024~2025년 타이틀), <a href=\"https://www.atptour.com/en/news/cerundolo-darderi-buenos-aires-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 부에노스아이레스 결승 기사</a>, <a href=\"https://www.atptour.com/en/news/darderi-hanfmann-santiago-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 산티아고 결승 기사</a>, <a href=\"https://www.atptour.com/en/news/rublev-darderi-bastad-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 바스타드 결승 기사</a>.</p><p>2024년 2월 11일 코르도바 결승은 <a href=\"https://www.atptour.com/en/news/darderi-bagnis-cordoba-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>에 따르면 첫 ATP 투어 타이틀이었고, 2025년 4월 6일 마라케시 결승은 <a href=\"https://www.atptour.com/en/news/griekspoor-darderi-marrakech-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>가 두 번째 타이틀로 적었습니다. 2025년 7월 20일 바스타드 우승은 세 번째 타이틀(<a href=\"https://www.atptour.com/en/news/darderi-de-jong-bastad-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>, 투어 결승 3전 전승), 2025년 7월 26일 우마그 우승은 네 번째 타이틀이었고 ATP는 이때 그의 투어 결승 전적을 4승 0패로 적었습니다(<a href=\"https://www.atptour.com/en/news/darderi-taberner-umag-2025-final-report\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 2026년 7월 19일 바스타드 결승에서는 안드레이 루블료프에게 4-6, 3-6으로 졌습니다(<a href=\"https://www.atptour.com/en/news/rublev-darderi-bastad-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</p><p>2026년 3월 1일 산티아고 우승 뒤 <a href=\"https://www.atptour.com/en/news/darderi-hanfmann-santiago-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 그의 투어 결승 전적을 5승 1패(모두 클레이, 모두 2024년 이후)로 적었습니다. 복식에서는 <a href=\"https://www.rolandgarros.com/en-us/players/45420-l.darderi\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 복식 타이틀 수가 0개이고, <a href=\"https://www.atptour.com/en/players/luciano-darderi/d0fj/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 27일 갱신)에도 ATP 투어 복식 결승은 나오지 않습니다.</p>","playStyle":"<p>이 페이지는 선수의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 기본 정보는 오른손잡이, 키 1.82m입니다(<a href=\"https://www.rolandgarros.com/en-us/players/45420-l.darderi\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>).</p><p>ATP 공식 바이오에 따르면 아버지 루치아노 엔리케 다르데리(Luciano Enrique Darderi)는 선수 출신 코치이며, 지금까지 그의 코치를 맡고 있습니다. ATP의 <a href=\"https://www.atptour.com/en/news/darderi-challenger-feature-2024-june\" target=\"_blank\" rel=\"noopener noreferrer\">2024년 6월 18일 소개 기사</a>는 그가 아르헨티나 비야 헤셀에서 태어나 11살에 이탈리아로 옮겼고, 여섯, 일곱 살 무렵 아버지와 자전거를 타고 가서 함께 공을 쳤던 기억을 직접 이야기했다고 전했습니다. 같은 기사는 그가 아버지를 코치로 두고 톱40에 올랐다고 적었습니다.</p>","growthStory":"<ul><li>2020년: 시즌 초 주니어 단식 3개·복식 3개 대회 우승, 2월 주니어 랭킹 최고 8위</li><li>2023년: 토디, 리마 챌린저 우승</li><li>2024년: 톱100·톱50 진입, 페루자 챌린저 우승</li><li>2025년: 마라케시, 바스타드, 우마그 ATP 투어 우승, 제노바 챌린저 우승</li><li>2026년: 로마 마스터스 1000 첫 8강·4강, 5월 커리어 최고 16위</li></ul><p>출처: <a href=\"https://www.atptour.com/en/players/luciano-darderi/d0fj/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>.</p>","fanAppeal":"<p>아버지와 함께 주니어 시절부터 투어 우승까지 걸어온 과정은 자녀와 함께 테니스를 하는 동호인 가정에 특히 흥미로운 이야기입니다(편집부 정리).</p>","recentForm":"<p>롤랑가로스 공식 선수 페이지는 현재 단식 순위를 21위로 표시합니다(2026년 12월 20일 확인). 2026년 그랜드슬램 단식은 호주오픈 4회전, 롤랑가로스 2회전, 윔블던 1회전, US오픈 4회전이었습니다.</p><div class=\"table-wrapper\"><table><caption>루치아노 다르데리 그랜드슬램 단식 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>4회전</td><td>2026</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2024, 2026</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2025</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전</td><td>2026</td></tr></tbody></table></div><div class=\"table-wrapper\"><table><caption>루치아노 다르데리 그랜드슬램 복식 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2025</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전</td><td>2024, 2025</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2024</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2024, 2026</td></tr></tbody></table></div>","faq":[{"question":"루치아노 다르데리는 ATP 투어에서 몇 번 우승했나요?","answer":"롤랑가로스 공식 선수 페이지 기준 단식 5번입니다. ATP 공식 바이오는 그중 코르도바, 2025년 마라케시, 바스타드, 우마그를 적고 있습니다."},{"question":"다르데리는 왜 아르헨티나 출신인데 이탈리아 선수인가요?","answer":"공식 선수 페이지에 따르면 아르헨티나 비야 헤셀에서 태어났고, ATP와 롤랑가로스 사이트는 그를 이탈리아 선수로 표기합니다. 귀화 경위는 이 페이지에서 다루지 않습니다."},{"question":"루치아노 다르데리의 현재 순위는 어디서 확인하나요?","answer":"순위는 매주 바뀝니다. 롤랑가로스 공식 선수 페이지는 2026년 12월 20일 확인 시점에 단식 21위로 표시했으며, 최신 순위는 ATP 공식 사이트에서 확인하세요."}],"signatureMatch":{"title":"2026년 산티아고 결승: 다섯 번째 ATP 투어 타이틀","date":"2026년 3월 1일","description":"칠레 오픈(산티아고) 결승에서 야닉 한프만(Yannick Hanfmann)을 7-6(6), 7-5로 꺾고 다섯 번째 ATP 투어 타이틀을 땄습니다. 출처: <a href=\"https://www.atptour.com/en/news/darderi-hanfmann-santiago-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>.","sourceUrl":"https://www.atptour.com/en/news/darderi-hanfmann-santiago-2026-final"}}
    },
    'tomas-machac': {
        name: '토마스 마하츠', nameEn: 'Tomas Machac', country: 'Czech Republic', countryFlag: '🇨🇿', image: '/images/players/tomas-machac.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "체코 베로운 출신의 오른손잡이 ATP 선수(키 1.82m)입니다. 2025년 아카풀코와 2026년 애들레이드에서 ATP 투어 단식 타이틀을 땄고, 2024년 파리 올림픽 혼합복식에서 카테리나 시니아코바와 금메달을 땄습니다. 커리어 최고 단식 순위는 2025년 3월의 20위입니다(ATP·롤랑가로스 공식 자료).",
        detailedProfile: {"oneLineSummary":"체코 베로운 출신, 2025년 아카풀코·2026년 애들레이드 ATP 투어 단식 2승과 2024 파리 올림픽 혼합복식 금메달.","whyNotable":"<p>토마스 마하츠(Tomas Machac)는 체코 베로운 출신의 오른손잡이 선수이며, <a href=\"https://www.rolandgarros.com/en-us/players/40499-t.machac\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.82m로 적고 있습니다.</p><ul><li><a href=\"https://www.atptour.com/en/players/tomas-machac/m0fh/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)에 따르면 2025년 아카풀코에서 첫 ATP 투어 단식 타이틀, 2026년 애들레이드에서 두 번째 타이틀을 땄습니다. 롤랑가로스 공식 선수 페이지의 단식 타이틀 수도 2개입니다.</li><li>2024년 제네바에서 첫 ATP 투어 결승에 올랐고, 그 대회에서 당시 1위 노바크 조코비치(Novak Djokovic)를 꺾었습니다(ATP 공식 바이오).</li><li>2024년 파리 올림픽 혼합복식에서 카테리나 시니아코바(Katerina Siniakova)와 짝을 이뤄 체코에 금메달을 안겼습니다(ATP 공식 바이오).</li><li>커리어 최고 단식 순위는 2025년 3월의 20위입니다(ATP 공식 바이오). 복식 최고 순위는 46위입니다(롤랑가로스 공식 선수 페이지).</li></ul><h3>ATP 투어 단식 결승 기록</h3><p>ATP는 2026년 애들레이드 결승 기사에서 이 경기가 마하츠의 세 번째 투어 결승이며 결승 전적이 2승 1패가 됐다고 적었습니다.</p><div class=\"table-wrapper\"><table><caption>토마스 마하츠 ATP 투어 단식 결승 (ATP 공식 기사 기준)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">대회</th><th scope=\"col\">결과</th><th scope=\"col\">상대</th><th scope=\"col\">점수</th></tr></thead><tbody><tr><th scope=\"row\">2024</th><td>제네바</td><td>결승 패배</td><td>카스페르 루드(Casper Ruud)</td><td>5-7, 3-6</td></tr><tr><th scope=\"row\">2025</th><td>아카풀코</td><td>우승</td><td>알레한드로 다비도비치 포키나(Alejandro Davidovich Fokina)</td><td>7-6(6), 6-2</td></tr><tr><th scope=\"row\">2026</th><td>애들레이드</td><td>우승</td><td>위고 앙베르(Ugo Humbert)</td><td>6-4, 6-7(2), 6-2</td></tr></tbody></table></div><p>출처: <a href=\"https://www.atptour.com/en/news/ruud-machac-geneva-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 제네바 결승 기사</a>, <a href=\"https://www.atptour.com/en/news/davidovich-fokina-machac-acapulco-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 아카풀코 결승 기사</a>, <a href=\"https://www.atptour.com/en/news/humbert-machac-adelaide-2026-final-saturday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 애들레이드 결승 기사</a>.</p><p>복식에서는 2024년 2월 11일 마르세유에서 장즈전(Zhang Zhizhen)과 짝을 이뤄 파트리크 니클라스살미넨(Patrik Niklas-Salminen)·에밀 루수부오리(Emil Ruusuvuori) 조를 6-3, 6-4로 꺾고 ATP 투어 복식 타이틀을 땄습니다. <a href=\"https://www.rolandgarros.com/en-us/players/40499-t.machac\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 복식 타이틀 수도 1개입니다(<a href=\"https://www.atptour.com/en/news/cordoba-dallas-marseille-2024-week-6-doubles-report\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 복식 결산 기사</a>).</p>","playStyle":"<p>이 페이지는 선수의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 기본 정보는 오른손잡이, 키 1.82m입니다(<a href=\"https://www.rolandgarros.com/en-us/players/40499-t.machac\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>). ATP의 <a href=\"https://www.atptour.com/en/news/machac-united-cup-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">2025년 1월 2일 기사</a>에서 코치 다니엘 바체크(Daniel Vacek)는 가장 큰 발전이 정신적인 부분이라며 그가 예전보다 훨씬 자신을 믿게 됐다고 말했고, 마하츠 본인은 약한 면이 많지 않은 것이 자신의 강점이라고 말했습니다. 첫 우승 직후의 <a href=\"https://www.atptour.com/en/news/machac-first-time-winner-spotlight-march-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 3월 2일 기사</a>에서는 상황에 따라 경기 운영을 바꿀 수 있어 상대가 자신의 경기를 예측하기 어렵다고 스스로 설명했습니다. 모두 선수와 코치 본인의 말이며, 이 페이지가 내린 평가는 아닙니다.</p><p>단식과 복식을 함께 뛰는 선수라는 점은 기록에서 보입니다. 2024년 호주오픈 복식 4강, 2024년 롤랑가로스 복식 8강, 2025년 US오픈 복식 8강을 기록했습니다(<a href=\"https://www.rolandgarros.com/en-us/players/40499-t.machac\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>).</p>","growthStory":"<ul><li>2022년: 연말 순위로 톱100 진입. 4월부터 8월까지 갈비뼈 부상으로 결장</li><li>2023년: 10월 오를레앙, 무이유롱르캅티프 챌린저 연속 우승</li><li>2024년: 제네바 첫 ATP 투어 결승, 상하이 마스터스 4강, 파리 올림픽 혼합복식 금메달</li><li>2025년: 아카풀코 첫 ATP 투어 타이틀, 3월 커리어 최고 20위</li><li>2026년: 애들레이드 두 번째 ATP 투어 타이틀</li></ul><p>출처: <a href=\"https://www.atptour.com/en/players/tomas-machac/m0fh/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>. <a href=\"https://www.atptour.com/en/news/machac-first-time-winner-spotlight-march-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2025년 3월 2일 기사</a>에 따르면 그는 ATP 투어 타이틀이 없는 선수 가운데 가장 높은 순위로 아카풀코에 왔고, 토마시 베르디흐(Tomas Berdych)와 라데크 스테파네크(Radek Stepanek)에 이어 ATP 500 타이틀을 딴 세 번째 체코 선수가 됐습니다.</p>","fanAppeal":"<p>단식 타이틀과 올림픽 혼합복식 금메달을 모두 가진 선수라, 복식을 즐기는 동호인이라면 단식과 복식 기록을 나란히 비교해 보는 재미가 있습니다(편집부 정리).</p>","recentForm":"<p>롤랑가로스 공식 선수 페이지는 2026년 12월 20일 확인 시점에 현재 단식 순위를 58위로 표시합니다. 2026년 그랜드슬램 단식은 호주오픈 3회전, 롤랑가로스 2회전, US오픈 1회전이었고 윔블던 단식 기록은 없습니다.</p><div class=\"table-wrapper\"><table><caption>토마스 마하츠 그랜드슬램 단식 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2024, 2025, 2026</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2024</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2024, 2025</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전</td><td>2024, 2025</td></tr></tbody></table></div><div class=\"table-wrapper\"><table><caption>토마스 마하츠 그랜드슬램 복식 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>4강</td><td>2024</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>8강</td><td>2024</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2024</td></tr><tr><th scope=\"row\">US오픈</th><td>8강</td><td>2025</td></tr></tbody></table></div>","faq":[{"question":"토마스 마하츠는 ATP 투어에서 몇 번 우승했나요?","answer":"단식 2번입니다. 2025년 아카풀코와 2026년 애들레이드입니다(ATP 공식 바이오, 롤랑가로스 공식 선수 페이지). 복식에서는 2024년 마르세유에서 장즈전과 ATP 투어 복식 타이틀을 땄습니다(ATP 기사, 롤랑가로스 공식 선수 페이지 복식 타이틀 1개)."},{"question":"토마스 마하츠의 올림픽 메달은?","answer":"2024년 파리 올림픽 혼합복식에서 카테리나 시니아코바와 함께 금메달을 땄습니다(ATP 공식 바이오)."},{"question":"토마스 마하츠의 현재 순위는 어디서 확인하나요?","answer":"순위는 매주 바뀝니다. 롤랑가로스 공식 선수 페이지는 2026년 12월 20일 확인 시점에 단식 58위로 표시했으며, 최신 순위는 ATP 공식 사이트에서 확인하세요."}],"signatureMatch":{"title":"2025년 아카풀코 결승: 첫 ATP 투어 타이틀","date":"2025년 3월 1일","description":"아카풀코 결승에서 알레한드로 다비도비치 포키나(Alejandro Davidovich Fokina)를 7-6(6), 6-2로 꺾고 첫 ATP 투어 타이틀을 땄습니다. 출처: <a href=\"https://www.atptour.com/en/news/davidovich-fokina-machac-acapulco-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>.","sourceUrl":"https://www.atptour.com/en/news/davidovich-fokina-machac-acapulco-2025-final"}}
    },
    'valentin-vacherot': {
        name: '발랑탱 바슈로', nameEn: 'Valentin Vacherot', country: 'Monaco', countryFlag: '🇲🇨', image: '/images/players/valentin-vacherot.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "모나코의 ATP 선수입니다. 2025년 10월 상하이 마스터스에서 세계 204위로 첫 ATP 투어 타이틀을 땄고, 2026년 11월 바젤(ATP 500)에서 두 번째 타이틀을 추가했습니다. 그랜드슬램 단식 최고 성적은 2026년 호주오픈과 US오픈 3회전입니다.",
        detailedProfile: {"oneLineSummary":"2025 상하이 마스터스와 2026 바젤에서 ATP 투어 단식 우승 2회를 거둔 모나코 선수입니다.","whyNotable":"<p>발랑탱 바슈로(Valentin Vacherot)는 모나코 국적의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/37843-v.vacherot\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 모나코, 키 1.93m, 오른손잡이로 적고 있습니다.</p><ul><li>2025년 10월 12일 상하이 마스터스(ATP 마스터스 1000) 우승. <a href=\"https://www.atptour.com/en/players/valentin-vacherot/va25/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 그가 세계 204위로 이 대회를 우승했고, 모나코 선수의 첫 ATP 투어 타이틀이었다고 적고 있습니다.</li><li>2026년 11월 1일 바젤(ATP 500) 우승. <a href=\"https://www.atptour.com/en/news/lehecka-vacherot-basel-2026-final-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>에 따르면 두 번째 ATP 투어 타이틀이며, 2009년 ATP 500 시리즈가 시작된 뒤 모나코 선수가 이 등급에서 거둔 첫 우승입니다.</li></ul><p>단식 커리어 최고 순위는 자료마다 표기가 다릅니다. ATP 공식 바이오(2026년 8월 26일 갱신)는 2026년 5월 16위, 롤랑가로스 공식 선수 페이지(2026년 12월 20일 열람)는 최고 14위로 적고 있습니다. 같은 롤랑가로스 페이지의 현재 단식 순위는 26위입니다. 순위는 매주 바뀌므로 경기 전 공식 프로필에서 다시 확인하세요.</p>","playStyle":"<p>공식 자료가 바슈로의 경기 방식을 수치로 정리한 것은 많지 않습니다. 확인되는 기록은 2026년 바젤 결승입니다. <a href=\"https://www.atptour.com/en/news/lehecka-vacherot-basel-2026-final-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 그가 첫 세트에서 서비스 게임을 세 번 잃고도 2, 3세트에서 맞은 브레이크 포인트 5개를 모두 지켜 역전했다고 전합니다. 같은 기사는 그의 2026년 실내 경기 성적을 9승 1패로 적었습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>첫 세트를 내준 뒤 서비스 게임에서 무엇을 바꾸는가?</li><li>브레이크 포인트를 맞았을 때 첫 서비스를 넣는가, 랠리로 버티는가?</li></ul><p>동호회 경기에서도 세트를 잃은 직후 자기 서비스 게임 결과를 따로 적어 두면 흐름을 돌아보는 데 도움이 됩니다. 이는 관찰 방법의 제안이며 바슈로의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/valentin-vacherot/va25/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 실린 주요 단계입니다.</p><div class=\"table-wrapper\"><table><caption>발랑탱 바슈로 연도별 주요 기록 (ATP 공식 바이오 기준)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">기록</th></tr></thead><tbody><tr><th scope=\"row\">2022</th><td>논타부리-1 챌린저 우승</td></tr><tr><th scope=\"row\">2023</th><td>몬테카를로에서 와일드카드로 ATP 투어 데뷔</td></tr><tr><th scope=\"row\">2024</th><td>예선을 통과해 롤랑가로스 본선 데뷔, 논타부리-1·논타부리-2·푸네 챌린저 우승</td></tr><tr><th scope=\"row\">2025</th><td>몬테카를로에서 스트루프(Struff)를 꺾고 투어 첫 승, 상하이 마스터스 우승</td></tr><tr><th scope=\"row\">2026</th><td>호주오픈 3회전, 몬테카를로 4강</td></tr></tbody></table></div><h3>ATP 투어 단식 결승</h3><div class=\"table-wrapper\"><table><caption>발랑탱 바슈로 ATP 투어 단식 결승</caption><thead><tr><th scope=\"col\">날짜</th><th scope=\"col\">대회</th><th scope=\"col\">상대</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">2025년 10월 12일</th><td>상하이 (마스터스 1000)</td><td>아르튀르 랭데르크네슈(Arthur Rinderknech)</td><td>우승 4-6 6-3 6-3</td></tr><tr><th scope=\"row\">2026년 11월 1일</th><td>바젤 (ATP 500)</td><td>이리 레헤츠카(Jiri Lehecka)</td><td>우승 2-6 6-3 6-3</td></tr></tbody></table></div><h3>그랜드슬램 최고 성적</h3><div class=\"table-wrapper\"><table><caption>발랑탱 바슈로 그랜드슬램 단식 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2026</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2026</td></tr><tr><th scope=\"row\">US오픈</th><td>3회전</td><td>2026</td></tr></tbody></table></div><p>같은 페이지에서 윔블던 단식 본선 기록은 보이지 않습니다. 그랜드슬램 복식은 2026년 호주오픈 1회전이 유일한 기록이며, 복식 커리어 최고 순위는 104위입니다.</p>","signatureMatch":{"title":"2025 상하이 마스터스 결승 vs 아르튀르 랭데르크네슈","date":"2025년 10월 12일","description":"예선을 거쳐 본선에 오른 바슈로가 사촌인 프랑스의 아르튀르 랭데르크네슈(Arthur Rinderknech)를 4-6 6-3 6-3으로 꺾고 첫 ATP 투어 타이틀을 땄습니다. ATP 공식 바이오는 그가 세계 204위로 우승했으며 모나코 선수의 첫 ATP 투어 타이틀이라고 적고 있습니다.","sourceUrl":"https://www.atptour.com/en/news/shanghai-2025-results"},"fanAppeal":"<p>바슈로의 이야기는 챌린저 무대에서 오래 뛰다 큰 대회에서 터진 경우입니다. <a href=\"https://www.atptour.com/en/players/valentin-vacherot/va25/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 그의 챌린저 통산 성적은 64승 45패, 결승 4승 1패입니다. 2023년 ATP 투어 데뷔 뒤 2년 만에 마스터스 1000 우승까지 간 과정을 연도별로 따라가 보는 재미가 있습니다.</p><p>2025년 상하이 결승 상대가 사촌이었다는 점도 많이 회자됐습니다(<a href=\"https://www.atptour.com/en/news/shanghai-2025-results\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 상하이 결과 기사</a>).</p>","recentForm":"<p>2026년 기록(ATP 공식 자료 기준)을 정리하면 다음과 같습니다.</p><ul><li>호주오픈 3회전, 몬테카를로 4강(<a href=\"https://www.atptour.com/en/players/valentin-vacherot/va25/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>)</li><li>롤랑가로스 2회전, US오픈 3회전(<a href=\"https://www.rolandgarros.com/en-us/players/37843-v.vacherot\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>)</li><li>2026년 11월 1일 바젤 우승. 결승 기사 시점의 ATP 순위는 31위(<a href=\"https://www.atptour.com/en/news/lehecka-vacherot-basel-2026-final-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>)</li></ul>","faq":[{"question":"바슈로는 ATP 투어에서 몇 번 우승했나요?","answer":"ATP 투어 단식 타이틀은 2개입니다. 2025년 10월 상하이 마스터스와 2026년 11월 바젤(ATP 500)입니다. 롤랑가로스 공식 선수 페이지도 단식 2회, 복식 0회로 표기합니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오(2026년 8월 26일 갱신)는 2026년 5월 16위, 롤랑가로스 공식 선수 페이지(2026년 12월 20일 열람)는 최고 14위로 적고 있습니다. 최신 값은 ATP 공식 프로필에서 확인하세요."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"롤랑가로스 공식 선수 페이지 기준으로 2026년 호주오픈과 US오픈 3회전이 최고 성적입니다. 롤랑가로스는 2026년 2회전이 최고입니다."}]}
    },
    'alexei-popyrin': {
        name: '알렉세이 포피린', nameEn: 'Alexei Popyrin', country: 'Australia', countryFlag: '🇦🇺', image: '/images/players/alexei-popyrin.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "호주 시드니 출신의 오른손잡이 ATP 선수(키 1.95m)입니다. 2021 싱가포르, 2023 우마그, 2024 몬트리올 마스터스 1000에서 ATP 투어 단식 타이틀 3개를 땄고, 2024년 US오픈에서 노박 조코비치를 이기고 4회전에 올랐습니다. 커리어 최고 순위는 2025년 8월의 19위입니다(ATP 공식 바이오).",
        detailedProfile: {"oneLineSummary":"ATP 투어 단식 타이틀 3개(2024년 몬트리올 마스터스 1000 포함)를 딴 호주의 알렉세이 포피린.","whyNotable":"<p>알렉세이 포피린(Alexei Popyrin)은 호주 시드니 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/36373-a.popyrin\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.95m로 적고 있습니다.</p><ul><li>2024년 몬트리올 마스터스 1000 결승에서 안드레이 루블레프를 6-2, 6-4로 이겼습니다. ATP 기사는 2003년 인디언웰스의 레이턴 휴잇(Lleyton Hewitt) 이후 21년 만의 호주인 마스터스 1000 챔피언이라고 적었습니다(<a href=\"https://www.atptour.com/en/news/rublev-popyrin-montreal-final-2024\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2024년 8월 13일</a>).</li><li>ATP 투어 단식 타이틀 3개(2021 싱가포르, 2023 우마그, 2024 몬트리올)와 복식 타이틀 1개(2025 두바이)를 땄습니다(<a href=\"https://www.atptour.com/en/players/alexei-popyrin/p09z/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>, <a href=\"https://www.atptour.com/en/news/bhambri-popyrin-dubai-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 두바이 복식 결승 기사</a>).</li><li>2024년 US오픈 3회전에서 당시 2위 노박 조코비치를 이기고 처음 그랜드슬램 4회전에 올랐습니다. ATP 바이오는 이 승리를 그의 가장 큰 승리로 적었습니다.</li><li>커리어 최고 순위는 2025년 8월의 19위입니다(ATP 바이오). 롤랑가로스 공식 선수 페이지도 최고 단식 순위를 19위로 표시합니다.</li></ul><p>외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 포피린의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 정보는 오른손잡이, 키 1.95m입니다(롤랑가로스 공식 선수 페이지).</p><ul><li>ATP 바이오에서 본인은 포핸드를 가장 좋아하는 샷으로 꼽았습니다. 본인 응답이며 경기력 평가가 아닙니다.</li><li>2024년 몬트리올에서 그는 3회전에서 그리고르 디미트로프를 상대로 매치 포인트 3개를 막았고(ATP 바이오), ATP 기사는 그가 한 대회에서 톱20 상대 5승을 거둔 것이 2022년 ATP 파이널스의 노박 조코비치 이후 처음이라고 적었습니다.</li></ul><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>포핸드로 끝난 포인트와 백핸드로 끝난 포인트를 나눠 세기</li><li>상대 브레이크 포인트에서 첫 서비스가 들어갔는지 표시하기</li><li>타이브레이크마다 먼저 미니 브레이크를 한 선수가 누구인지 적기</li></ul><p>이 항목은 관찰 예시일 뿐입니다. 내 경기에서도 어느 쪽 스트로크로 점수를 따는지 같은 방식으로 세어 볼 수 있습니다.</p>","growthStory":"<p>ATP 바이오에 따르면 포피린은 다섯 살에 테니스를 시작했고, 2010년 스페인으로 옮겨 훈련했으며 두바이에서도 2년간 훈련했습니다. 주니어 시절 최고 2위였고 2017년 롤랑가로스 주니어 남자 단식 정상에 올랐습니다. 2019년에는 투어 대회 예선을 10번 통과해 2016년 즈베레프가 세운 한 시즌 기록과 같았습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"알렉세이 포피린 ATP 투어 타이틀(ATP 공식 자료)\" tabindex=\"0\"><table><caption>알렉세이 포피린 ATP 투어 타이틀(ATP 공식 자료)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">대회</th><th scope=\"col\">메모</th></tr></thead><tbody><tr><th scope=\"row\">2021년</th><td>싱가포르(단식)</td><td>첫 투어 4강·결승·타이틀</td></tr><tr><th scope=\"row\">2023년</th><td>우마그(단식)</td><td>결승에서 바브링카(Wawrinka)를 이김</td></tr><tr><th scope=\"row\">2024년</th><td>몬트리올 마스터스 1000(단식)</td><td>결승에서 안드레이 루블레프를 6-2, 6-4로 이김</td></tr><tr><th scope=\"row\">2025년</th><td>두바이(복식)</td><td>유키 밤브리와 함께, 첫 투어 복식 결승</td></tr></tbody></table></div><h3>그랜드슬램 단식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"알렉세이 포피린 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>알렉세이 포피린 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2019년, 2020년, 2023년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4회전(16강)</td><td>2025년</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전(16강)</td><td>2024년</td></tr></tbody></table></div><h3>그랜드슬램 복식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"알렉세이 포피린 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지)\" tabindex=\"0\"><table><caption>알렉세이 포피린 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2019년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2023년</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2021년</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2021년, 2022년, 2023년</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/en/players/alexei-popyrin/p09z/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오(2026년 8월 28일 갱신본)</a>, <a href=\"https://www.rolandgarros.com/en-us/players/36373-a.popyrin\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>, <a href=\"https://www.atptour.com/en/news/rublev-popyrin-montreal-final-2024\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 몬트리올 결승 기사</a>, <a href=\"https://www.atptour.com/en/news/bhambri-popyrin-dubai-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 두바이 복식 결승 기사(2025년 3월 1일)</a>. ATP 몬트리올 결승 기사는 그가 그때까지 투어 결승에서 진 적이 없다고 적었습니다.</p>","signatureMatch":{"title":"2024 몬트리올 마스터스 1000 결승 vs 안드레이 루블레프","date":"2024년 8월","description":"포피린은 몬트리올 결승에서 안드레이 루블레프(Andrey Rublev)를 6-2, 6-4로 이겼습니다. ATP 기사(2024년 8월 13일)에 따르면 그는 세계 62위로 대회에 나섰고, 2003년 레이턴 휴잇 이후 처음 마스터스 1000 타이틀을 딴 호주 선수가 됐습니다. 영상을 볼 때는 두 세트 동안 포피린이 브레이크 포인트를 몇 번 막았는지 직접 세어 보세요(편집부 제안).","sourceUrl":"https://www.atptour.com/en/news/rublev-popyrin-montreal-final-2024"},"fanAppeal":"<p>ATP 바이오에 따르면 별명은 'Pop'이고 영어·러시아어·스페인어를 씁니다. 가장 좋아하는 대회로 호주오픈을, 어릴 적 우상으로 후안 마르틴 델 포트로를 꼽았습니다.</p><p>호주테니스협회 기사는 그를 US오픈에서 검증된 선수로 소개하며, 2024년 조코비치를 이긴 US오픈 4회전 진출이 그의 그랜드슬램 최고 성적이라고 적었습니다(<a href=\"https://www.tennis.com.au/fan-zone/news/2026/08/19/us-open-wildcards-taylah-preston-alexei-popyrin\" target=\"_blank\" rel=\"noopener noreferrer\">Tennis Australia, 2026년 8월 19일</a>).</p><p>함께 볼 만한 프로필: 2024년 몬트리올 결승 상대 <a href=\"/players/andrey-rublev\">안드레이 루블레프</a>, 2024년 US오픈에서 이긴 <a href=\"/players/novak-djokovic\">노박 조코비치</a>, 2026년 제네바에서 이긴 <a href=\"/players/taylor-fritz\">테일러 프리츠</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li>2026년 5월 제네바에서 세계 61위로 1번 시드 테일러 프리츠를 6-4, 6-4로 이기고 8강에 올랐습니다. ATP 기사는 그의 시즌 첫 톱10 상대 승리이자 통산 14번째라고 적었습니다(<a href=\"https://www.atptour.com/en/news/popyrin-fritz-geneva-2026-wednesday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 5월 20일</a>).</li><li>호주테니스협회 기사에 따르면 2026년 7월 20일 US오픈 엔트리 발표 때 104위였고, 8월 몬트리올에서 예선을 거쳐 3회전에 오른 뒤 US오픈 와일드카드를 받았습니다(<a href=\"https://www.tennis.com.au/fan-zone/news/2026/08/19/us-open-wildcards-taylah-preston-alexei-popyrin\" target=\"_blank\" rel=\"noopener noreferrer\">Tennis Australia, 2026년 8월 19일</a>).</li><li>2026년 그랜드슬램 단식: 호주오픈·롤랑가로스·윔블던 1회전, US오픈 2회전(롤랑가로스 공식 선수 페이지).</li></ul><p>현재 순위는 매주 바뀌므로 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"포피린의 ATP 투어 타이틀은 몇 개인가요?","answer":"단식 3개(2021 싱가포르, 2023 우마그, 2024 몬트리올 마스터스 1000)와 복식 1개(2025 두바이, 유키 밤브리와 함께)입니다."},{"question":"커리어 최고 순위는요?","answer":"2025년 8월의 19위입니다(ATP 공식 바이오). 토론토 마스터스 8강 뒤에 올랐습니다."},{"question":"그랜드슬램 단식 최고 성적은요?","answer":"4회전(16강)입니다. 2024년 US오픈과 2025년 롤랑가로스에서 4회전에 올랐습니다. 윔블던은 2024년 3회전, 호주오픈은 2019년·2020년·2023년 3회전이 최고입니다."},{"question":"키는 얼마인가요?","answer":"롤랑가로스 공식 선수 페이지 기준 1.95m이며 오른손잡이입니다."},{"question":"2026년 성적은 어땠나요?","answer":"5월 제네바에서 테일러 프리츠를 이기고 8강, 8월 몬트리올에서 예선을 거쳐 3회전에 올랐습니다. 그랜드슬램은 US오픈 2회전이 최고였습니다."}]}
    },
    'jan-lennard-struff': {
        name: '얀-레나드 스트루프', nameEn: 'Jan-Lennard Struff', country: 'Germany', countryFlag: '🇩🇪', image: '/images/players/jan-lennard-struff.svg', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '독일의 대기만성형 스타. 공격적인 서브 앤 발리와 강력한 포핸드로 상대를 몰아붙이는 스타일로, 30대의 나이에 커리어 하이를 경신 중입니다.',
        detailedProfile: {
            oneLineSummary: '34세에 첫 우승을 차지한 "대기만성의 아이콘", 독일 전차 군단 같은 파워 테니스.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🍺 "독일 맥주 같은 숙성된 맛"</div>
                    <p>얀-레나드 스트루프는 34세의 나이(2024년)에 홈인 뮌헨 오픈에서 생애 첫 투어 우승을 차지했습니다. 프로 데뷔 15년, 200번이 넘는 대회 출전 끝에 얻은 값진 우승이었습니다. 포기하지 않고 묵묵히 도전하는 <strong>베테랑의 품격</strong>을 보여주었습니다.</p>
                </div>
                <p>강력한 서브와 공격적인 네트 플레이로 '상남자 테니스'를 구사하여 보는 맛이 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"서브 앤 발리어 & 파워 히터"</strong></p>
                <p>요즘 트렌드와 다르게 네트 플레이를 매우 즐깁니다. 강력한 서브 후 과감하게 전진하여 발리로 끝내는 클래식한 매력이 있습니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🚜 스트루프의 3가지 "독일 엔진"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>닥공(닥치고 공격):</strong> 수비보다는 공격을 최우선으로 합니다. 리턴 게임에서도 세컨드 서브를 두들겨 패는 스타일입니다.</li>
                        <li><strong>헤비 서브:</strong> 193cm의 키에서 나오는 서브는 묵직하고 빠릅니다. 특히 킥 서브가 높게 튀어 상대의 어깨를 지치게 만듭니다.</li>
                        <li><strong>서브 앤 발리:</strong> 클레이 코트에서도 서브 앤 발리를 시도할 정도로 네트 플레이에 자신감이 있습니다. 복식 랭킹도 높습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '서브 (Serve)', score: 9, description: '가장 강력한 무기.' },
                { name: '파워 (Power)', score: 9, description: '모든 샷에 힘이 실려 있음.' },
                { name: '네트 (Net)', score: 9, description: '복식으로 다져진 발리 실력.' },
                { name: '멘탈 (Mental)', score: 8, description: '오랜 경험에서 나오는 노련미.' },
                { name: '이동 (Movement)', score: 6.5, description: '큰 체구로 인해 민첩성은 다소 떨어짐.' },
                { name: '수비 (Defense)', score: 6.5, description: '수비보다는 공격으로 푸는 스타일.' }
            ],
            growthStory: `
                <p>독일 바르슈타인 출신입니다. 주니어 시절에는 크게 주목받지 못했지만, 퓨처스와 챌린저를 거치며 차근차근 계단을 밟아 올라왔습니다.</p>
                <p>2023년 마드리드 마스터스에서 '럭키 루저(예선 탈락 후 기권자 발생으로 본선 합류)'로 결승까지 진출하는 기적을 쓰며 전 세계를 놀라게 했습니다.</p>
            `,
            signatureMatch: {
                title: '2024 뮌헨 오픈 결승 vs 테일러 프리츠',
                date: '2024. 04. 21',
                description: '33세 11개월의 나이에 감격적인 첫 투어 우승. 비가 오는 악조건 속에서도 미국의 에이스 프리츠를 2-0으로 완파하고 홈 관중들 앞에서 트로피를 들어 올렸습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👔 "젠틀맨 자이언트"</div>
                    <p>코트 위에서는 파이터지만, 밖에서는 매우 예의 바르고 친절한 것으로 유명합니다. 동료 선수들이 뽑은 '가장 착한 선수' 중 한 명입니다. 두 아이의 아빠로서 책임감 있는 모습도 보여줍니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"제2의 전성기"</strong></p>
                <p>30대 중반에 커리어 하이 랭킹(20위권)을 찍으며 회춘하고 있습니다. 나이는 숫자에 불과하다는 것을 증명하며 꾸준한 활약을 이어가는 중입니다.</p>
            `,
            faq: [
                {
                    question: '럭키 루저 신화가 무엇인가요?',
                    answer: '2023년 마드리드 마스터스 예선 결승에서 졌지만, 본선 기권자가 생겨 합류했습니다. 그리고는 거침없이 결승까지 진출하여 카를로스 알카라스와 대결했습니다. 이는 마스터스 역사상 최초의 럭키 루저 결승 진출 기록입니다.'
                },
                {
                    question: '보루시아 도르트문트 팬인가요?',
                    answer: '네, 열렬한 축구 팬이며 도르트문트를 응원합니다. 경기장에도 자주 모습을 드러냅니다.'
                },
                {
                    question: '복식도 잘하나요?',
                    answer: '네, 복식 타이틀을 4개나 보유하고 있으며, 도쿄 올림픽 복식 8강에도 진출했습니다. 그의 발리 능력은 복식 경험에서 나왔습니다.'
                }
            ]
        }
    },
    'adrian-mannarino': {
        name: '아드리안 만나리노', nameEn: 'Adrian Mannarino', country: 'France', countryFlag: '🇫🇷', image: '/images/players/adrian-mannarino.svg', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: '테니스계의 힙스터. 매우 낮은 텐션의 라켓을 사용하여 공을 툭툭 건드리는 듯한 독특한 스윙으로 상대의 리듬을 뺏는 왼손잡이 베테랑입니다.',
        detailedProfile: {
            oneLineSummary: '라켓 텐션 10kg대의 기인, 힘을 쓰지 않고도 상대를 무너뜨리는 "테니스 도사".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🧶 "초저텐션의 마술사"</div>
                    <p>만나리노는 투어 선수 중 가장 낮은 라켓 텐션(10~15kg 정도)을 사용하는 것으로 유명합니다. 이 헐렁한 줄로 공을 '툭' 갖다 대는 것 같은데, 공은 기가 막히게 코트 구석으로 깔려 들어갑니다. 스폰서 로고 하나 없는 티셔츠를 입고 나와서 톱 랭커들을 농락하는 모습은 그야말로 <strong>재야의 고수</strong> 같습니다.</p>
                </div>
                <p>30대 중반의 나이에 커리어 하이를 경신하며 '회춘'하고 있는 독특한 이력의 소유자입니다.</p>
            `,
            playStyle: `
                <p><strong>"변칙적인 카운터 펀처"</strong></p>
                <p>그의 테니스에는 '스핀'이 거의 없습니다. 타점이 매우 빠르고 궤적이 낮아 상대가 힘을 싣기 어렵게 만듭니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🔮 만나리노의 3가지 "미스터리"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>콤팩트 스윙:</strong> 백스윙이 거의 없습니다. 상대의 힘을 그대로 이용해 반 박자 빠르게 돌려보냅니다.</li>
                        <li><strong>플랫 샷:</strong> 네트를 스치듯 넘어가는 낮게 깔리는 공은 바운드 후에도 튀어 오르지 않아 상대를 미치게 합니다.</li>
                        <li><strong>무심한 표정:</strong> 이기든 지든 표정 변화가 없습니다. 심지어 자신이 몇 번 시드인지, 상대가 누구인지도 모르고 경기에 임하는 경우가 많습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '손감각 (Touch)', score: 10, description: '라켓을 손처럼 다루는 천재적인 감각.' },
                { name: '전술 (Tactics)', score: 9.5, description: '상대의 약점을 파고드는 지능적인 플레이.' },
                { name: '백핸드 (Backhand)', score: 9, description: '매우 간결하고 정확함.' },
                { name: '이동 (Movement)', score: 8, description: '부드럽고 효율적인 풋워크.' },
                { name: '서브 (Serve)', score: 7.5, description: '빠르진 않지만 코스가 까다로운 왼손 서브.' },
                { name: '파워 (Power)', score: 6, description: '자신의 힘보다는 상대의 힘을 이용함.' }
            ],
            growthStory: `
                <p>프랑스 수아지수몽모랑시 출신입니다. 5세 때 테니스를 시작했습니다. 화려한 엘리트 코스보다는 챌린저 무대에서 산전수전을 겪으며 독자적인 스타일을 완성했습니다.</p>
            `,
            signatureMatch: {
                title: '2023 아스타나 오픈 결승 vs 세바스찬 코르다',
                date: '2023. 10. 03',
                description: '35세의 나이에 ATP 250 투어 우승을 차지했습니다. 젊은 피 코르다를 상대로 노련미가 무엇인지 보여주며 대역전승을 거뒀습니다. 이 우승으로 프랑스 선수 중 최고령 우승 기록을 세웠습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👕 "노 스폰서 간지"</div>
                    <p>유명 스포츠 브랜드의 의류 후원 없이 그냥 샵에서 산 것 같은 민무늬 티셔츠를 입고 경기하는 모습이 오히려 쿨하다는 반응을 얻고 있습니다. (최근에는 일부 후원을 받기도 합니다.)</p>
                </div>
            `,
            recentForm: `
                <p><strong>"나이를 거꾸로 먹는 남자"</strong></p>
                <p>2024년 호주 오픈 16강에 오르며 건재함을 과시했습니다. 특히 벤 쉘튼 등 미국의 강서버들을 잇달아 제압하며 '미국 킬러'의 면모를 보여주었습니다.</p>
            `,
            faq: [
                {
                    question: '왜 라켓 줄을 헐렁하게 매나요?',
                    answer: '손목과 팔에 무리를 주지 않으면서도 적은 힘으로 공을 멀리 보내기 위해서입니다. 하지만 컨트롤이 매우 어렵기 때문에 일반 동호인은 따라 하기 힘듭니다.'
                },
                {
                    question: '왜 스폰서가 없나요?',
                    answer: '본인이 까다로운 것인지, 브랜드들이 그의 독특함을 감당 못 하는 것인지 모르겠지만, 그는 옷에 신경 쓰지 않고 오직 테니스에만 집중합니다.'
                },
                {
                    question: '상대 분석을 안 하나요?',
                    answer: '네, 그는 경기 직전까지 대진표를 보지 않는 것으로 유명합니다. 상대가 누구든 자신의 테니스를 하는 것에만 집중한다는 철학입니다.'
                }
            ]
        }
    },
    'matteo-arnaldi': {
        name: '마테오 아르날디', nameEn: 'Matteo Arnaldi', country: 'Italy', countryFlag: '🇮🇹', image: '/images/players/matteo-arnaldi.svg', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "이탈리아 산레모 출신의 오른손잡이 ATP 선수(키 1.85m)입니다. 2024년 8월 몬트리올 마스터스 1000 4강 뒤 커리어 최고 30위에 올랐고, 2026년 롤랑가로스에서 그랜드슬램 첫 4강에 진출했으나 바이러스성 질환으로 4강전 전에 기권했습니다(ATP·롤랑가로스 공식 자료).",
        detailedProfile: {"oneLineSummary":"이탈리아 산레모 출신, 2026년 롤랑가로스에서 그랜드슬램 첫 4강에 오른 마테오 아르날디.","whyNotable":"<p>마테오 아르날디(Matteo Arnaldi)는 이탈리아 산레모 출신의 오른손잡이 선수이며, <a href=\"https://www.rolandgarros.com/en-us/players/43964-m.arnaldi\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.85m로 적고 있습니다.</p><ul><li><a href=\"https://www.atptour.com/en/players/matteo-arnaldi/a0fc/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 27일 갱신)에 따르면 2026년 롤랑가로스에서 그랜드슬램 첫 4강에 올랐습니다. 4강은 플라비오 코볼리(Flavio Cobolli)와의 이탈리아 선수 맞대결로 잡혔지만, 바이러스성 질환으로 경기 전에 기권했습니다.</li><li>커리어 최고 단식 순위는 30위로, ATP 공식 바이오는 2024년 8월 몬트리올 마스터스 1000 첫 4강 뒤에 도달했다고 적었습니다.</li><li>롤랑가로스 공식 선수 페이지의 ATP 투어 단식 타이틀 수는 0개입니다.</li></ul>","playStyle":"<p>이 페이지는 선수의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 기본 정보는 오른손잡이, 키 1.85m입니다(<a href=\"https://www.rolandgarros.com/en-us/players/43964-m.arnaldi\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>).</p><p>ATP 공식 바이오가 꼽은 큰 승리는 2023년 US오픈에서 당시 16위 캐머런 노리(Cameron Norrie)를 꺾은 경기, 2024년 롤랑가로스 3회전에서 당시 6위 안드레이 루블레프(Andrey Rublev)를 꺾은 경기, 2025년 마드리드에서 당시 5위 노바크 조코비치(Novak Djokovic)를 꺾고 8강에 오른 경기입니다.</p>","growthStory":"<ul><li>2022년: 이탈리아 프랑카빌라 알 마레 챌린저 우승</li><li>2023년: US오픈 4회전, 마드리드 마스터스 1000 3회전</li><li>2024년: 롤랑가로스 4회전, 8월 몬트리올 마스터스 1000 4강, 커리어 최고 30위</li><li>2025년: 마드리드 마스터스 1000 8강</li><li>2026년: 5월 3일 칼리아리 챌린저 175 결승에서 후베르트 후르카츠(Hubert Hurkacz)를 6-4, 6-4로 꺾고 우승, 롤랑가로스 4강</li></ul><p>출처: <a href=\"https://www.atptour.com/en/players/matteo-arnaldi/a0fc/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>, 칼리아리 결승 점수와 날짜는 <a href=\"https://www.atptour.com/en/news/arnaldi-cagliari-challenger-2026-title\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 칼리아리 우승 기사</a>.</p><h3>ATP 투어 결승과 복식</h3><p>롤랑가로스 공식 선수 페이지(2026년 12월 20일 확인)는 ATP 단식 타이틀 0개, 복식 타이틀 0개, 복식 최고 순위 286위를 표시하며, ATP 공식 바이오에도 투어 레벨 단식·복식 결승은 없습니다. 위의 우승은 모두 챌린저 대회입니다.</p>","fanAppeal":"<p>긴 부진 끝에 다시 올라온 흐름이 눈에 띕니다. <a href=\"https://www.atptour.com/en/news/arnaldi-cagliari-challenger-2026-title\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 그가 4연패, 시즌 2승 8패 상태로 2026년 칼리아리 챌린저에 들어와 우승했고, 그 우승을 스스로 \"unreal(믿기지 않는)\"이라고 표현했다고 전했습니다. 한 달 뒤 롤랑가로스 4강까지 이어진 과정은 연패에 빠진 동호인에게도 참고가 되는 이야기입니다(편집부 정리).</p>","recentForm":"<p>롤랑가로스 공식 선수 페이지는 현재 단식 순위를 37위로 표시합니다(2026년 12월 20일 확인). 2026년 그랜드슬램 단식은 호주오픈 1회전, 롤랑가로스 4강, 윔블던 1회전, US오픈 1회전이었습니다.</p><div class=\"table-wrapper\"><table><caption>마테오 아르날디 그랜드슬램 단식 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2024</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4강</td><td>2026</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2023, 2024, 2025, 2026</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전</td><td>2023</td></tr></tbody></table></div><div class=\"table-wrapper\"><table><caption>마테오 아르날디 그랜드슬램 복식 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전</td><td>2024</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>본선 기록 없음</td><td>-</td></tr><tr><th scope=\"row\">윔블던</th><td>본선 기록 없음</td><td>-</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2023, 2026</td></tr></tbody></table></div>","faq":[{"question":"마테오 아르날디의 그랜드슬램 최고 성적은?","answer":"2026년 롤랑가로스 4강입니다. ATP 공식 바이오에 따르면 플라비오 코볼리와의 4강을 앞두고 바이러스성 질환으로 기권했습니다. US오픈에서는 2023년 4회전이 최고 성적입니다."},{"question":"마테오 아르날디의 커리어 최고 순위는?","answer":"ATP 공식 바이오 기준 단식 30위이며, 2024년 8월 몬트리올 마스터스 1000 4강 뒤에 도달했습니다."},{"question":"마테오 아르날디의 현재 순위는 어디서 확인하나요?","answer":"순위는 매주 바뀝니다. 롤랑가로스 공식 선수 페이지는 2026년 12월 20일 확인 시점에 단식 37위로 표시했으며, 최신 순위는 ATP 공식 사이트에서 확인하세요."},{"question":"ATP 투어 타이틀이나 결승 기록이 있나요?","answer":"롤랑가로스 공식 선수 페이지 기준 ATP 단식·복식 타이틀은 0개이고, ATP 공식 바이오에도 투어 레벨 결승은 없습니다. 2022년 프랑카빌라 알 마레와 2026년 칼리아리 등 챌린저 타이틀이 있습니다."}],"signatureMatch":{"title":"2026 칼리아리 챌린저 175 결승 vs 후베르트 후르카츠","date":"2026년 5월 3일","description":"아르날디는 이탈리아 칼리아리 클레이 코트 챌린저 175 결승에서 전 세계 6위 후베르트 후르카츠(Hubert Hurkacz)를 6-4, 6-4로 이겼습니다. ATP 기사에 따르면 그는 4연패, 시즌 2승 8패로 이 대회에 들어왔고, 이 우승은 2023년 6월 이후 모든 레벨을 통틀어 첫 타이틀이었습니다. 이 대회 뒤 같은 해 롤랑가로스에서 그랜드슬램 첫 4강에 올랐습니다(ATP 바이오).","sourceUrl":"https://www.atptour.com/en/news/arnaldi-cagliari-challenger-2026-title"}}
    },
    'jordan-thompson': {
        name: '조던 톰슨', nameEn: 'Jordan Thompson', country: 'Australia', countryFlag: '🇦🇺', image: '/images/players/jordan-thompson.svg', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '호주의 콧수염 파이터. 투박하지만 실속 있는 플레이, 특히 훌륭한 넷 플레이와 더블즈 실력을 겸비한 전천후 플레이어입니다.',
        detailedProfile: {
            oneLineSummary: '콧수염이 매력적인 호주의 "쌈닭", 단식과 복식 모두 잘하는 전천후 테크니션.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🥸 "콧수염(Mustache)의 상징"</div>
                    <p>조던 톰슨의 트레이드마크는 짙은 콧수염과 뒤로 눌러쓴 모자입니다. 투박해 보이는 외모와 달리 코트 위에서는 누구보다 섬세한 터치와 끈질긴 승부 근성을 보여줍니다. 2024년 로스카보스 오픈에서 생애 첫 투어 우승(단식)을 차지하고, US 오픈 복식 우승까지 거머쥐며 최고의 한 해를 보냈습니다.</p>
                </div>
                <p>나달도 껄끄러워할 만큼 끈적한 플레이 스타일을 가진 선수로 유명합니다.</p>
            `,
            playStyle: `
                <p><strong>"올코트 플레이어 & 복식 스페셜리스트"</strong></p>
                <p>베이스라인 랠리도 잘하지만, 기회만 되면 네트로 대시하여 발리로 끝내는 플레이를 선호합니다. 복식 세계 랭킹 상위권자답게 네트 앞에서의 반응 속도가 탁월합니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🦘 톰슨의 3가지 "호주산 무기"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>슬라이스:</strong> 낮게 깔리는 백핸드 슬라이스로 상대의 리듬을 뺏고 실수를 유도합니다.</li>
                        <li><strong>발리:</strong> 복식 그랜드슬램 챔피언다운 완벽한 발리 기술을 가지고 있습니다.</li>
                        <li><strong>투지:</strong> "끝날 때까지 끝난 게 아니다"라는 말을 몸소 실천합니다. 어떤 상황에서도 포기하지 않고 끈질기게 물고 늘어집니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '네트 (Net)', score: 9.5, description: '복식 그랜드슬램 챔피언 레벨.' },
                { name: '멘탈 (Mental)', score: 9, description: '엄청난 승부욕의 소유자.' },
                { name: '수비 (Defense)', score: 8.5, description: '끈질기게 받아넘김.' },
                { name: '체력 (Stamina)', score: 8.5, description: '장기전도 마다하지 않음.' },
                { name: '서브 (Serve)', score: 7.5, description: '정교한 코스 공략.' },
                { name: '파워 (Power)', score: 7, description: '힘보다는 기술과 끈기.' }
            ],
            growthStory: `
                <p>시드니 출신으로 아버지도 테니스 코치였습니다. 레이튼 휴이트를 롤 모델로 삼아 끈질긴 플레이 스타일을 익혔습니다. 오랜 기간 챌린저와 투어를 오가는 '저니맨'이었으나, 30세에 가까운 나이에 기량이 만개했습니다.</p>
            `,
            signatureMatch: {
                title: '2024 로스카보스 오픈 결승 vs 캐스퍼 루드',
                date: '2024. 02. 24',
                description: '30세의 나이에 생애 첫 ATP 투어 단식 우승. 준결승에서 즈베레프를 3시간 40분의 혈투 끝에 꺾고, 결승에서 루드마저 제압하며 "인생은 30부터"임을 증명했습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🧢 "동네 형 같은 친근함"</div>
                    <p>화려한 스타성보다는 묵묵히 자기 할 일을 하는 모습이 매력적입니다. 경기 중 혼잣말을 하거나 투덜거리는 모습조차 인간적으로 보여 팬들에게 인기가 많습니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"커리어 하이 시즌"</strong></p>
                <p>2024년 단식 첫 우승과 US 오픈 복식 우승을 동시에 달성하며 생애 최고의 전성기를 보내고 있습니다. 단식 랭킹도 30위권 안쪽으로 진입했습니다.</p>
            `,
            faq: [
                {
                    question: '왜 콧수염을 기르나요?',
                    answer: '처음에는 대회 기간인 "Movember(남성 건강 인식의 달)" 캠페인을 위해 길렀는데, 주변 반응이 좋고 성적도 잘 나와서 계속 유지하고 있다고 합니다.'
                },
                {
                    question: '복식이 주전공인가요?',
                    answer: '아니요, 단식과 복식 모두 비중 있게 출전합니다. 보통 단식 선수들이 체력 안배를 위해 복식을 포기하는 것과 달리, 톰슨은 두 종목 모두에서 성적을 내는 강철 체력을 자랑합니다.'
                },
                {
                    question: '나달을 이긴 적이 있나요?',
                    answer: '네, 2024년 브리즈번 인터내셔널 8강에서 3시간이 넘는 접전 끝에 나달에게 역전승을 거뒀습니다. 나달의 복귀전을 망친 장본인이기도 합니다.'
                }
            ]
        }
    },
    'zhizhen-zhang': {
        name: '장지전', nameEn: 'Zhizhen Zhang', country: 'China', countryFlag: '🇨🇳', image: '/images/players/zhizhen-zhang.svg', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '중국 남자 테니스의 역사. 중국 선수 최초로 마스터스 8강, 세계 랭킹 50위 진입 등 아시아 테니스의 새로운 역사를 쓰고 있는 파워 히터입니다.',
        detailedProfile: {
            oneLineSummary: '중국 테니스의 역사를 새로 쓰는 "만리장성", 대륙을 대표하는 파워 히터.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇨🇳 "기록 제조기 (History Maker)"</div>
                    <p>장지전은 중국 남자 테니스의 <strong>최초 기록</strong>은 거의 다 가지고 있습니다. 중국 선수 최초 세계 랭킹 50위 진입, 마스터스 8강 진출, 그랜드슬램 시드 배정 등 그가 가는 길이 곧 중국 테니스의 역사입니다. 아시안 게임 금메달리스트로 아시아 최강자의 자리를 굳건히 하고 있습니다.</p>
                </div>
                <p>193cm의 훌륭한 신체 조건에서 나오는 시원시원한 플레이는 아시아 선수는 피지컬이 약하다는 편견을 깼습니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 베이스라이너"</strong></p>
                <p>서브와 포핸드 모두 강력합니다. 특히 짧은 백스윙에서 나오는 임팩트가 매우 강해 공의 속도가 빠릅니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🐉 장지전의 3가지 "대륙의 힘"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>플랫 성 타구:</strong> 공을 두껍게 맞춰서 낮고 빠르게 보냅니다. 하드 코트에서 특히 위력이 배가됩니다.</li>
                        <li><strong>강력한 서브:</strong> 200km/h를 쉽게 넘기는 서브로 자신의 게임을 편하게 풀어갑니다.</li>
                        <li><strong>멘탈 강화:</strong> 과거에는 유리 멘탈이라는 평을 들었으나, 최근에는 5세트 접전에서도 승리하는 등 뒷심이 강해졌습니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '파워 (Power)', score: 9, description: '아시아 톱 클래스 피지컬.' },
                { name: '서브 (Serve)', score: 8.5, description: '확실한 득점원.' },
                { name: '멘탈 (Mental)', score: 8, description: '경험이 쌓이며 단단해짐.' },
                { name: '포핸드 (Forehand)', score: 8.5, description: '묵직한 한 방.' },
                { name: '백핸드 (Backhand)', score: 8, description: '안정적이고 공격적임.' },
                { name: '이동 (Movement)', score: 7.5, description: '장신치고는 준수함.' }
            ],
            growthStory: `
                <p>상하이 출신으로 아버지가 축구 선수, 어머니가 사격 선수인 스포츠 집안에서 태어났습니다. 4살 때 수영을 시작했으나 코치의 권유로 테니스로 전향했습니다. 크로아티아 등 유럽에서 장기간 훈련하며 선진 테니스를 습득했습니다.</p>
            `,
            signatureMatch: {
                title: '2023 마드리드 마스터스 8강 진출',
                date: '2023. 05. 02',
                description: '클레이 코트에서 열린 마스터스 대회에서 샤포발로프, 노리, 프리츠 등 톱 랭커들을 연파하며 8강에 올랐습니다. 중국 남자 테니스의 잠재력을 전 세계에 알린 사건이었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🎤 "솔직한 인터뷰"</div>
                    <p>인터뷰에서 자신의 감정을 솔직하게 표현하고 농담도 잘 던집니다. "호텔 비를 벌기 위해 이겨야 한다"는 식의 현실적인 코멘트가 팬들에게 웃음을 주었습니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"아시아 No.1 경쟁"</strong></p>
                <p>일본의 니시오카, 한국의 권순우 등을 제치고 현재 아시아 랭킹 1위를 다투고 있습니다. 파리 올림픽 혼합 복식 은메달을 따며 큰 무대에서도 통함을 증명했습니다.</p>
            `,
            faq: [
                {
                    question: '이름을 어떻게 부르나요?',
                    answer: '중국어 발음은 "장즈전"에 가깝지만, 영어권에서는 "ZZZ(Triple Z)"라는 애칭으로 불리기도 합니다. 전광판에 이름이 Z.ZHANG으로 표기되기 때문입니다.'
                },
                {
                    question: '부모님도 유명한가요?',
                    answer: '아버지가 중국 프로축구 상하이 선화의 수비수 출신인 장웨이화입니다. 아버지의 운동신경을 물려받아 193cm의 장신이 되었습니다.'
                },
                {
                    question: '유럽에서 훈련했나요?',
                    answer: '네, 10대 시절부터 프랑스, 스페인, 크로아티아를 돌며 테니스 유학을 했습니다. 현재는 류비치치(페더러의 전 코치) 아카데미 소속 코치와 함께하고 있습니다.'
                }
            ]
        }
    },
    'giovanni-mpetshi-perricard': {
        name: '지오반니 음페치 페리카르', nameEn: 'Giovanni Mpetshi Perricard', country: 'France', countryFlag: '🇫🇷', image: '/images/players/giovanni-mpetshi-perricard.svg', gender: 'male',
        plays: 'Right-handed', backhand: 'One-handed',
        longBio: "프랑스 리옹 출신 ATP 선수입니다. 2024년 리옹(ATP 250)과 바젤(ATP 500)에서 단식 타이틀을 땄고, 같은 해 윔블던에서 러키 루저로 16강에 올랐습니다. ATP 공식 바이오 기준 커리어 최고 순위는 2025년 2월 29위입니다.",
        detailedProfile: {"oneLineSummary":"2024년 리옹과 바젤에서 ATP 투어 단식 우승 2회를 거둔 프랑스 리옹 출신 선수입니다.","whyNotable":"<p>지오반니 음페치 페리카르(Giovanni Mpetshi Perricard)는 프랑스 선수입니다. <a href=\"https://www.rolandgarros.com/fr-fr/players/44112-g.mpetshi-perricard\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 리옹, 키 2.0m, 오른손잡이로 적고 있습니다.</p><ul><li>2024년 5월 25일 리옹(ATP 250) 우승. 고향 대회였고, <a href=\"https://www.atptour.com/en/news/mpetshi-perricard-first-time-winner-lyon-2024\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>에 따르면 결승에서 매치 포인트를 막아 냈으며 네 번째 투어 대회 출전 만에 거둔 첫 타이틀입니다.</li><li>2024년 10월 27일 바젤(ATP 500) 우승. <a href=\"https://www.atptour.com/en/news/shelton-mpetshi-perricard-basel-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>는 그가 1975년 투어 대회가 된 뒤 가장 낮은 순위의 바젤 우승자라고 전합니다.</li><li>2024년 윔블던 16강. <a href=\"https://www.atptour.com/en/players/giovanni-mpetshi-perricard/m0gz/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 러키 루저로 1995년 이후 처음 4회전에 오른 선수입니다.</li></ul><p>ATP 공식 바이오가 밝힌 커리어 최고 단식 순위는 2025년 2월 29위입니다. <a href=\"https://www.atptour.com/en/news/fils-mpetshi-perricard-feature-basel-2026\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 10월 26일 ATP 기사</a>는 당시 그의 순위를 148위로 적었습니다.</p>","playStyle":"<p><a href=\"https://www.atptour.com/en/players/giovanni-mpetshi-perricard/m0gz/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 2024년 바젤 우승 때 그가 대회 내내 서비스 게임을 한 번도 잃지 않았다(60개 중 60개 승)고 적고 있습니다. 같은 바이오는 그가 상위 20위 선수 상대로 6승 1패를 거뒀고, 그 안에 펠릭스 오제알리아심(당시 19위)과 홀게르 루네(당시 14위)를 이긴 경기가 있다고 전합니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>서비스 게임을 지키는 비율과 리턴 게임에서 브레이크 기회를 만드는 횟수를 나눠서 보세요.</li><li>타이브레이크가 나오면 첫 두 포인트를 누가 가져가는지 기록해 보세요.</li></ul><p>이는 관전 방법의 제안이며 음페치 페리카르의 기술을 평가한 결과가 아닙니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/giovanni-mpetshi-perricard/m0gz/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 주니어 시절 최고 4위(2021년)였고, 롤랑가로스 남자 주니어 단식 4강, 아르튀르 피스(Arthur Fils)와 짝을 이룬 남자 주니어 복식 우승 기록이 있습니다. 챌린저에서는 통산 56승 34패, 결승 5전 전승으로 레온(2023), 노팅엄·쿠에르나바카·아카풀코(2024), 보르도(2025)에서 우승했습니다. 2024년을 205위로 시작해 5월 100위 안, 7월 50위 안에 들었습니다.</p><h3>ATP 투어 단식 결승</h3><div class=\"table-wrapper\"><table><caption>지오반니 음페치 페리카르 ATP 투어 단식 결승</caption><thead><tr><th scope=\"col\">날짜</th><th scope=\"col\">대회</th><th scope=\"col\">상대</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">2024년 5월 25일</th><td>리옹 (ATP 250)</td><td>토마스 마르틴 에체베리(Tomás Martín Etcheverry)</td><td>우승 6-4 1-6 7-6(7)</td></tr><tr><th scope=\"row\">2024년 10월 27일</th><td>바젤 (ATP 500)</td><td>벤 셸턴(Ben Shelton)</td><td>우승 6-4 7-6(4)</td></tr></tbody></table></div><h3>그랜드슬램 최고 성적</h3><div class=\"table-wrapper\"><table><caption>지오반니 음페치 페리카르 그랜드슬램 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 최고 (연도)</th><th scope=\"col\">복식 최고 (연도)</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전 (2025, 2026)</td><td>본선 기록 없음</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전 (2025)</td><td>1회전 (2023, 2024, 2025, 2026)</td></tr><tr><th scope=\"row\">윔블던</th><td>16강 (2024)</td><td>본선 기록 없음</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전 (2024, 2025, 2026)</td><td>1회전 (2024, 2025)</td></tr></tbody></table></div><p>롤랑가로스 공식 페이지 기준 복식 커리어 최고 순위는 204위, 복식 타이틀은 없습니다.</p>","signatureMatch":{"title":"2024 바젤 결승 vs 벤 셸턴","date":"2024년 10월 27일","description":"음페치 페리카르가 6번 시드 벤 셸턴(Ben Shelton)을 87분 만에 6-4 7-6(4)로 꺾고 첫 ATP 500 타이틀이자 두 번째 투어 타이틀을 땄습니다. ATP 기사에 따르면 결승 당시 50위였고, 다음 날 발표 순위에서 커리어 최고 31위로 오를 예정이었습니다.","sourceUrl":"https://www.atptour.com/en/news/shelton-mpetshi-perricard-basel-2024-final"},"fanAppeal":"<p>리옹에서 태어나 2024년 고향 대회에서 첫 타이틀을 땄다는 점이 팬들에게 특별합니다(<a href=\"https://www.atptour.com/en/news/mpetshi-perricard-first-time-winner-lyon-2024\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 주니어 시절 복식 짝이던 아르튀르 피스와의 우정도 자주 소개됩니다. <a href=\"https://www.atptour.com/en/news/fils-mpetshi-perricard-feature-basel-2026\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 10월 26일 ATP 기사</a>에서 피스는 두 사람이 아홉 살 때부터 알고 지냈다고 말했습니다.</p>","recentForm":"<p><a href=\"https://www.rolandgarros.com/fr-fr/players/44112-g.mpetshi-perricard\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a> 기준 2026년 그랜드슬램 단식은 네 대회 모두 1회전이었습니다. <a href=\"https://www.atptour.com/en/news/fils-mpetshi-perricard-feature-basel-2026\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 10월 26일 ATP 기사</a>는 그가 6월 이후 투어 레벨 경기에서 승리가 없었고, 바젤 본선에는 예선을 거쳐 올랐으며, 순위가 148위로 내려갔다고 전합니다. 같은 기사에서 피스는 그가 다시 최고 수준을 찾을 것이라고 믿는다고 말했습니다.</p>","faq":[{"question":"ATP 투어에서 몇 번 우승했나요?","answer":"단식 2회입니다. 2024년 5월 리옹(ATP 250)과 2024년 10월 바젤(ATP 500)입니다. 롤랑가로스 공식 선수 페이지도 단식 2회, 복식 0회로 표기합니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2024년 윔블던 16강입니다. ATP 공식 바이오에 따르면 러키 루저로 1회전에서 당시 21위 코르다(Korda)를 꺾었고, 1995년 이후 처음으로 4회전에 오른 러키 루저였습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2025년 2월 29위입니다. 2026년 10월 26일 ATP 기사 시점에는 148위였습니다."}]}
    },

    // --- New Male Players (30) ---
    'rafael-nadal': {
        name: '라파엘 나달', nameEn: 'Rafael Nadal', country: 'Spain', countryFlag: '🇪🇸', image: '/images/players/rafael-nadal.png', gender: 'male',
        plays: 'Left-handed', backhand: 'Two-handed',
        longBio: '클레이 황제, 라파엘 나달. 흙신이라는 별명답게 롤랑가로스 최다 우승 기록을 보유하고 있으며, 강력한 탑스핀 포핸드와 불굴의 정신력으로 테니스 역사를 새로 썼습니다.',
        detailedProfile: {
            faq: [
                {
                    question: "라파엘 나달 선수의 플레이 스타일은 어떤가요?",
                    answer: "라파엘 나달 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "라파엘 나달 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "라파엘 나달 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "라파엘 나달 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '불멸의 "클레이 황제", 테니스 역사상 가장 위대한 투사.',
            whyNotable: `
                <p><strong>"흙신(The King of Clay)"</strong></p>
                <p>라파엘 나달은 특정 코트에서 인류 역사상 가장 압도적인 지배력을 보여준 선수입니다. <strong>롤랑가로스(프랑스 오픈) 14회 우승</strong>이라는 전무후무한 대기록은 앞으로도 깨지기 힘든 불멸의 기록으로 평가받습니다.</p>
                <p>하지만 그를 단순히 클레이 코트 전문가로만 부르는 것은 실례입니다. 커리어 골든 슬램(4대 메이저 + 올림픽 금메달)을 달성한 역대 최연소 선수이며, 부상으로 인한 숱한 위기 속에서도 오뚝이처럼 다시 일어서는 불굴의 정신력은 전 세계 스포츠 팬들에게 깊은 울림을 주었습니다.</p>
            `,
            playStyle: `
                <p><strong>"헤비 탑스핀 베이스라이너 (Heavy Topspin Baseliner)"</strong></p>
                <p>나달의 테니스는 '물리학적 파괴력'으로 정의됩니다. 분당 회전수(RPM) 3,500을 넘나드는 그의 왼손 포핸드는 상대의 머리 위로 튀어 오르며 수비를 불가능하게 만듭니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>포핸드:</strong> 그의 트레이드마크인 '라소(Lasso)' 스윙에서 나오는 헤비 탑스핀은 상대 코트 깊숙이 떨어져 엄청난 높이로 튀어 오릅니다.</li>
                    <li><strong>수비:</strong> '나달 존'이라 불리는 베이스라인 밖에서의 수비 능력은 타의 추종을 불허합니다. 포기하지 않고 끝까지 쫓아가 위너로 되치기합니다.</li>
                    <li><strong>멘탈:</strong> "한 포인트, 한 포인트를 내 인생의 마지막 포인트처럼 칩니다."라는 그의 말처럼, 경기 시작부터 끝까지 집중력을 잃지 않습니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '멘탈 (Mental)', score: 10, description: '스포츠 역사상 가장 강인한 정신력.' },
                { name: '포핸드 (Forehand)', score: 10, description: '역사상 가장 위력적인 왼손 포핸드.' },
                { name: '체력 (Stamina)', score: 10, description: '지치지 않는 무한한 엔진.' },
                { name: '수비 (Defense)', score: 10, description: '클레이 코트에서는 뚫을 수 없는 벽.' },
                { name: '스피드 (Speed)', score: 9.5, description: '전성기 시절의 코트 커버리지는 신계.' },
                { name: '네트 플레이 (Net)', score: 9, description: '과소평가되었지만 매우 뛰어난 발리 감각.' }
            ],
            growthStory: `
                <p>스페인 마요르카 출신으로, 원래 오른손잡이였으나 토니 나달 코치(삼촌)의 권유로 왼손잡이 테니스를 시작했습니다. 이는 테니스 역사상 가장 성공적인 전략적 선택 중 하나였습니다.</p>
                <p>2005년 첫 롤랑가로스 우승 이후 10년 넘게 세계 정상을 지켰습니다. 고질적인 무릎 부상과 발 부상(뮐러-와이즈 증후군)에도 불구하고, 끝내 재활에 성공하여 2022년 호주 오픈과 프랑스 오픈을 제패하는 기적을 보여주었습니다.</p>
            `,
            signatureMatch: {
                title: '2008 윔블던 결승 vs 로저 페더러',
                date: '2008. 07. 06',
                description: '테니스 역사상 가장 위대한 경기로 꼽히는 명승부. 페더러의 안방인 잔디 코트에서 4시간 48분의 혈투 끝에 세트 스코어 3-2로 승리하며, 나달이 더 이상 클레이만의 강자가 아님을 전 세계에 선포했습니다.'
            },
            recentForm: `
                <p><strong>"라스트 댄스"</strong></p>
                <p>2024년은 나달의 마지막 시즌이 될 가능성이 높습니다. 부상에서 복귀하여 클레이 시즌과 올림픽에 모든 것을 걸고 있으며, 그의 마지막 투혼을 보는 것만으로도 팬들에게는 큰 선물입니다.</p>
            `
        }
    },
    'andy-murray': {
        name: '앤디 머레이', nameEn: 'Andy Murray', country: 'United Kingdom', countryFlag: '🇬🇧', image: '/images/players/andy-murray.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '영국의 테니스 영웅, 앤디 머레이. 놀라운 수비력과 전술적인 플레이로 BIG 4의 일원으로 활약했으며, 윔블던 우승으로 영국 테니스의 한을 풀었습니다.',
        detailedProfile: {
            faq: [
                {
                    question: "앤디 머레이 선수의 플레이 스타일은 어떤가요?",
                    answer: "앤디 머레이 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "앤디 머레이 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "앤디 머레이 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "앤디 머레이 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '영국 테니스의 77년 한을 푼 영웅, 불가능을 가능으로 만든 "인조인간(Bionic Man)".',
            whyNotable: `
                <p><strong>"Big 4의 일원이자 불굴의 영웅"</strong></p>
                <p>앤디 머레이는 페더러, 나달, 조코비치라는 역사상 가장 위대한 세 명의 괴물들과 동시대에 경쟁하며 세계 1위까지 올랐던 유일한 인간입니다. 2013년 윔블던 우승으로 프레드 페리 이후 77년 만에 영국인 윔블던 챔피언이 되며 국민 영웅으로 등극했습니다.</p>
                <p>고관절 금속 이식 수술이라는 선수 생명이 끝날 위기를 겪고도, 피나는 재활 끝에 코트로 돌아와 다시 승리를 쌓아가는 그의 모습은 전 세계에 감동을 주었습니다.</p>
            `,
            playStyle: `
                <p><strong>"수비형 카운터 펀처 + 전술가 (Tactician)"</strong></p>
                <p>머레이는 투어 최고의 <strong>테니스 IQ</strong>를 가진 선수 중 한 명입니다. 상대의 강공을 끈질기게 받아넘기며 실수를 유도하고, 빈틈이 보이면 날카로운 카운터 샷이나 정교한 롭(Lob)으로 득점합니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>리턴:</strong> 조코비치와 함께 투어 최고의 리터너로 꼽힙니다. 아무리 빠른 서브도 반사적으로 받아냅니다.</li>
                    <li><strong>백핸드:</strong> 매우 안정적이고 강력한 투핸드 백핸드를 가지고 있으며, 다운더라인 공격이 일품입니다.</li>
                    <li><strong>롭(Lob):</strong> 네트 앞에 나온 상대를 키 넘기는 탑스핀 롭은 그의 시그니처 무기입니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '전술 (Tactics)', score: 10, description: '상대의 약점을 집요하게 파고드는 천재적인 두뇌.' },
                { name: '리턴 (Return)', score: 10, description: '서브 에이스를 허용하지 않는 철벽 리턴.' },
                { name: '수비 (Defense)', score: 10, description: '미친 활동량으로 모든 공을 건져냄.' },
                { name: '백핸드 (Backhand)', score: 9.5, description: '공격과 수비 모두 완벽한 백핸드.' },
                { name: '멘탈 (Mental)', score: 9, description: '코트 위에서 불평이 많지만 끝까지 포기하지 않음.' },
                { name: '서브 (Serve)', score: 8, description: '첫 서브는 강력하나 두 번째 서브가 약점.' }
            ],
            growthStory: `
                <p>스코틀랜드 던블레인 출신으로, 테니스 코치인 어머니 주디 머레이의 지도를 받으며 자랐습니다. 1996년 던블레인 초등학교 총기 난사 사건의 생존자라는 아픈 과거를 가지고 있습니다.</p>
                <p>주니어 시절부터 두각을 나타냈으며, 스페인 유학을 통해 클레이 코트 능력을 보완했습니다. 4번의 그랜드슬램 준우승 끝에 2012년 US 오픈에서 첫 메이저 타이틀을 따내며 '무관의 제왕' 설움을 씻어냈습니다.</p>
            `,
            signatureMatch: {
                title: '2013 윔블던 결승 vs 노박 조코비치',
                date: '2013. 07. 07',
                description: '영국 전체가 숨죽여 지켜본 경기. 세계 1위 조코비치를 상대로 세트 스코어 3-0 완승을 거두며, 영국인들의 77년 숙원이었던 윔블던 우승 트로피를 들어 올렸습니다.'
            },
            recentForm: `
                <p><strong>"아름다운 황혼기"</strong></p>
                <p>인공 고관절 수술 후 예전만 한 기량은 아니지만, 여전히 투어 레벨에서 승리할 수 있는 경쟁력을 보여주었습니다. 2024년 파리 올림픽을 끝으로 은퇴를 선언하며 전설적인 커리어의 마침표를 찍었습니다.</p>
            `
        }
    },
    'stan-wawrinka': {
        name: '스탄 바브린카', nameEn: 'Stan Wawrinka', country: 'Switzerland', countryFlag: '🇨🇭', image: '/images/players/stan-wawrinka.png', gender: 'male',
        plays: 'Right-handed', backhand: 'One-handed',
        longBio: '대기만성형 스타, 스탄 바브린카. "Stanimal"이라는 별명처럼 폭발적인 파워와 예술적인 원핸드 백핸드로 그랜드슬램 3회 우승을 달성했습니다.',
        detailedProfile: {
            faq: [
                {
                    question: "스탄 바브린카 선수의 플레이 스타일은 어떤가요?",
                    answer: "스탄 바브린카 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "스탄 바브린카 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "스탄 바브린카 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "스탄 바브린카 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '예술적인 원핸드 백핸드와 묵직한 파워로 Big 4의 아성을 무너뜨린 "Stanimal".',
            whyNotable: `
                <p><strong>"Big 4 시대의 유일한 대항마"</strong></p>
                <p>스탄 바브린카는 페더러, 나달, 조코비치, 머레이가 지배하던 시대에 그들의 독주를 저지하고 3개의 그랜드슬램 타이틀을 획득한 유일한 선수입니다. 특히 결승전 승률 100%(3전 3승)라는 놀라운 집중력으로 큰 경기 강자의 면모를 보여주었습니다.</p>
                <p>그의 원핸드 백핸드는 테니스 역사상 가장 강력하고 아름다운 샷 중 하나로 꼽히며, 'Stan the Man', 'Stanimal' 등의 애칭으로 전 세계 팬들의 사랑을 받고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적인 베이스라이너 (Aggressive Baseliner)"</strong></p>
                <p>바브린카의 플레이는 '묵직함' 그 자체입니다. 엄청난 상체 근력에서 나오는 파워풀한 그라운드스트로크는 상대를 베이스라인 뒤로 밀어냅니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>원핸드 백핸드:</strong> 그의 상징과도 같은 기술. 엄청난 라켓 스피드로 다운더라인 위너를 밥 먹듯이 만들어냅니다.</li>
                    <li><strong>포핸드:</strong> 백핸드에 가려져 있지만, 포핸드 역시 투어 최상위권의 파워와 회전을 자랑합니다.</li>
                    <li><strong>서브:</strong> 최고 시속 230km에 육박하는 강력한 첫 서브는 그의 공격적인 게임을 뒷받침합니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '파워 (Power)', score: 10, description: '투어 역사상 가장 무거운 공을 치는 선수 중 하나.' },
                { name: '백핸드 (Backhand)', score: 10, description: '타의 추종을 불허하는 역대 최고의 원핸드 백핸드.' },
                { name: '서브 (Serve)', score: 9, description: '클러치 상황에서 터지는 강력한 에이스.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '큰 경기에 강한 강심장, 하지만 기복이 있음.' },
                { name: '체력 (Stamina)', score: 9, description: '5세트 접전에서도 지치지 않는 "Stanimal".' },
                { name: '스피드 (Speed)', score: 7.5, description: '빠른 발보다는 묵직한 풋워크를 가짐.' }
            ],
            growthStory: `
                <p>스위스 로잔 근교의 농장에서 자랐습니다. 어린 시절에는 같은 국적의 '황제' 로저 페더러의 그늘에 가려져 있었지만, 꾸준한 노력으로 자신만의 입지를 다졌습니다.</p>
                <p>20대 후반의 늦은 나이에 전성기를 맞이한 대기만성형 선수입니다. 2014년 호주 오픈에서 나달을 꺾고 첫 메이저 우승을 차지하며 전설의 시작을 알렸고, 자신의 팔뚝에 새긴 사뮈엘 베케트의 명언처럼 "실패하라, 더 잘 실패하라(Fail better)"는 정신으로 끊임없이 도전했습니다.</p>
            `,
            signatureMatch: {
                title: '2015 롤랑가로스 결승 vs 노박 조코비치',
                date: '2015. 06. 07',
                description: '커리어 그랜드슬램을 노리던 천하무적 조코비치를 상대로 믿을 수 없는 위너들을 쏟아내며 3-1 역전승을 거두었습니다. 바브린카의 "인생 경기"로 회자됩니다.'
            },
            recentForm: `
                <p><strong>"마지막 불꽃"</strong></p>
                <p>30대 후반의 나이와 무릎 수술의 여파로 전성기 기량은 아니지만, 여전히 현역 선수로 활동하며 테니스에 대한 열정을 보여주고 있습니다. 가끔씩 번뜩이는 샷으로 팬들에게 옛 향수를 불러일으키고 있습니다.</p>
            `
        }
    },
    'kei-nishikori': {
        name: '니시코리 케이', nameEn: 'Kei Nishikori', country: 'Japan', countryFlag: '🇯🇵', image: '/images/players/kei-nishikori.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "일본의 남자 프로 테니스 선수였습니다. 2014년 US오픈 준우승, 2016년 리우 올림픽 동메달, ATP 투어 단식 12회 우승, 커리어 최고 4위(2015년 3월)를 기록했습니다. 2026년 4월 은퇴를 예고했고 2026년 10월 도쿄 재팬오픈에서 마지막 경기를 치렀습니다.",
        detailedProfile: {"oneLineSummary":"2014 US오픈 준우승, 2016 리우 올림픽 동메달, 최고 4위를 거두고 2026년 10월 은퇴한 일본 선수.","whyNotable":"<p>니시코리 케이(Kei Nishikori)는 일본의 남자 프로 테니스 선수였습니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2020/2020-atp-media-guide-player-bios-l-to-q.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2020 ATP 미디어 가이드</a>에 따르면 1989년 12월 29일 일본 시마네에서 태어났고, 키 1.78m, 오른손잡이에 투핸드 백핸드를 칩니다.</p><ul><li>2014년 US오픈 결승 진출. 4강에서 당시 세계 1위 <a href=\"/players/novak-djokovic\">노박 조코비치</a>를 이겼고, 결승에서 <a href=\"/players/marin-cilic\">마린 칠리치</a>에게 졌습니다. 2020 미디어 가이드는 이를 아시아 남자 선수 최초의 그랜드슬램 단식 결승으로 적었습니다.</li><li>2016년 리우 올림픽 동메달. 동메달 결정전에서 <a href=\"/players/rafael-nadal\">라파엘 나달</a>을 3세트 끝에 이겼고, ATP는 일본의 96년 만의 올림픽 테니스 메달이라고 전했습니다.</li><li>ATP 투어 단식 우승 12회(도쿄 2012·2014 포함), 준우승 14회(2020 ATP 미디어 가이드 기준).</li><li>커리어 최고 4위(2015년 3월 2일). ATP는 그를 일본 선수 최초의 10위 진입자로 소개했습니다.</li></ul><p>2026년 4월 30일 시즌 끝 은퇴를 발표했고, 2026년 10월 도쿄 재팬오픈에서 마지막 경기를 치렀습니다. 은퇴한 선수이므로 현재 순위는 적지 않습니다. 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>ATP는 2026년 10월 1일 <a href=\"https://www.atptour.com/en/news/nishikori-retirement-tribute-2026\" target=\"_blank\" rel=\"noopener noreferrer\">은퇴 헌정 기사</a>에서 니시코리의 경기를 빠른 발, 타이밍, 공을 일찍 치는 능력으로 더 강한 상대를 상대로도 경기를 주도했다고 설명했습니다. 이 페이지는 이 설명 이상으로 샷별 순위나 속도 같은 수치를 적지 않습니다. 공식 자료로 확인하지 못했기 때문입니다.</p><p>‘공을 일찍 친다’는 말은 바운드가 정점에 오르기 전에 맞힌다는 뜻으로 흔히 쓰입니다(편집부 설명). 영상을 볼 때는 니시코리가 베이스라인 안쪽에 서서 치는 장면이 랠리 몇 번째 공에서 나오는지 적어 보세요.</p><h3>관전 기록표(편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"니시코리 관전 기록표\" tabindex=\"0\"><table><caption>니시코리 경기 영상을 볼 때 쓰는 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">랠리 길이</th><td>포인트마다 공을 주고받은 횟수를 대략 4회 이하·5~8회·9회 이상으로 나눠 적기</td><td>“5~8회 구간에서 3득점 2실점”</td></tr><tr><th scope=\"row\">득점 방식</th><td>위너로 끝났는지, 상대 실수로 끝났는지 구분</td><td>“위너 2, 상대 실수 4”</td></tr><tr><th scope=\"row\">중요한 점수</th><td>30-30, 듀스, 브레이크 포인트에서 선택한 샷</td><td>“브레이크 포인트에서 크로스 랠리 유지”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주는 것이며 실제 경기 분석 결과가 아닙니다. 동호회 경기에도 같은 표를 써서 내가 어떤 랠리 길이에서 점수를 많이 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"니시코리 연도별 주요 기록\" tabindex=\"0\"><table><caption>니시코리 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2012년</th><td>도쿄 대회 우승</td><td>ATP 은퇴 발표 기사</td></tr><tr><th scope=\"row\">2014년</th><td>4회 우승, 54승 14패, US오픈 준우승(4강 조코비치전 승, 결승 칠리치전 패), ATP 파이널스 4강</td><td>ATP 은퇴 발표·헌정 기사</td></tr><tr><th scope=\"row\">2015년 3월 2일</th><td>커리어 최고 4위</td><td>2020 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2016년</th><td>8월 리우 올림픽 동메달(동메달 결정전 나달전 승), 시즌 말 ATP 파이널스 4강</td><td>2020 ATP 미디어 가이드·ATP 헌정 기사</td></tr><tr><th scope=\"row\">2014~16, 2018년</th><td>ATP 파이널스 4회 출전</td><td>ATP 은퇴 발표 기사</td></tr><tr><th scope=\"row\">2025년</th><td>마지막 투어 레벨 대회는 신시내티 오픈, 이후 미국 서배너 챌린저 출전</td><td>ATP 은퇴 발표 기사(2026년 4월)</td></tr><tr><th scope=\"row\">2026년 4월 30일</th><td>시즌 끝 은퇴 발표</td><td>ATP 은퇴 발표 기사</td></tr><tr><th scope=\"row\">2026년 10월</th><td>도쿄 재팬오픈 1회전 프랜시스 티아포전, 마지막 경기</td><td>ATP 헌정 기사·Tennis TV 경기 페이지</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/en/news/nishikori-retirement-announcement-april-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 발표 기사(2026년 4월 30일)</a>, <a href=\"https://www.atptour.com/en/news/nishikori-retirement-tribute-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 헌정 기사(2026년 10월 1일)</a>, <a href=\"https://www.atptour.com/-/media/files/media-guide/2020/2020-atp-media-guide-player-bios-l-to-q.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2020 ATP 미디어 가이드 선수 소개(L~Q)</a>, <a href=\"https://www.tennistv.com/videos/4584811/tokyo-2026-r1-nishikori-tiafoe\" target=\"_blank\" rel=\"noopener noreferrer\">Tennis TV 2026 도쿄 1회전 경기 페이지</a>. 표는 대표 기록만 고른 것입니다. ATP 기사는 후반기 부상 고생을 언급하지만 부위나 시기는 적지 않아 이 페이지도 적지 않았습니다.</p>","signatureMatch":{"title":"2014 US오픈 4강 vs 노박 조코비치","date":"2014년 9월","description":"ATP 은퇴 헌정 기사에 따르면 니시코리는 이 대회에서 밀로시 라오니치를 5세트 끝에, 8강에서 스탄 바브린카를 이겼고, 4강에서 조코비치를 4세트 만에 꺾었습니다. 결승에서는 마린 칠리치에게 졌습니다. 세트별 점수는 이 페이지가 공식 자료로 확인하지 못해 적지 않았습니다. 영상을 볼 때는 니시코리가 리턴 직후 두 번째 공을 베이스라인 안쪽에서 치는 횟수를 세어 보세요. 이 횟수는 독자가 기록할 항목입니다.","sourceUrl":"https://www.atptour.com/en/news/nishikori-retirement-tribute-2026"},"fanAppeal":"<p>니시코리의 영향은 다음 세대 일본 선수의 말에서도 보입니다. ATP <a href=\"https://www.atptour.com/en/news/nishikori-retirement-tribute-2026\" target=\"_blank\" rel=\"noopener noreferrer\">헌정 기사</a>에서 사카모토 레이는 그를 “슈퍼스타”라 부르며 “어릴 때부터 그의 경기를 보며 자랐고, 평생의 우상이었다”고 말했습니다.</p><p>2026년 4월 ATP <a href=\"https://www.atptour.com/en/news/nishikori-retirement-announcement-april-2026\" target=\"_blank\" rel=\"noopener noreferrer\">은퇴 발표 기사</a>는 그의 투어 레벨 통산 승수를 451승으로, 결정 세트 승률을 72.4%로 적었습니다. 이 수치들은 기사 시점(2026년 4월) 기준입니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 은퇴한 선수입니다.</strong></p><p>니시코리는 2026년 4월 30일 “이번 시즌 끝에 프로 테니스에서 은퇴하기로 했다”고 밝혔습니다(<a href=\"https://www.atptour.com/en/news/nishikori-retirement-announcement-april-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 같은 기사는 그의 마지막 투어 레벨 대회가 2025년 신시내티 오픈이었고, 이후 챌린저 대회에 나섰다고 적었습니다. ATP는 2026년 10월 1일 그가 도쿄 재팬오픈에서 마지막 경기를 치렀다고 전했고(<a href=\"https://www.atptour.com/en/news/nishikori-retirement-tribute-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 헌정 기사</a>), 대회 공식 중계 페이지는 그 경기를 1회전 <a href=\"/players/frances-tiafoe\">프랜시스 티아포</a>전으로 표기합니다(<a href=\"https://www.tennistv.com/videos/4584811/tokyo-2026-r1-nishikori-tiafoe\" target=\"_blank\" rel=\"noopener noreferrer\">Tennis TV</a>). 점수는 공식 자료로 확인하지 못해 적지 않았습니다.</p>","faq":[{"question":"니시코리는 언제 은퇴했나요?","answer":"2026년 4월 30일 시즌 끝 은퇴를 발표했고, 2026년 10월 도쿄 재팬오픈 1회전 프랜시스 티아포전이 마지막 경기였습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2014년 US오픈 준우승입니다. 4강에서 노박 조코비치를 이겼고 결승에서 마린 칠리치에게 졌습니다."},{"question":"올림픽 메달이 있나요?","answer":"2016년 리우 올림픽 남자 단식 동메달입니다. 동메달 결정전에서 라파엘 나달을 3세트 끝에 이겼습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"4위입니다. 2020 ATP 미디어 가이드는 그 날짜를 2015년 3월 2일로 적고 있습니다."}]},
        careerStatus: "은퇴 (2026년 10월, 도쿄 재팬오픈)"
    },
    'soonwoo-kwon-legacy': {
        name: '권순우', nameEn: 'Soonwoo Kwon', country: 'Korea', countryFlag: '🇰🇷', image: '/images/players/soonwoo-kwon.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '대한민국 테니스의 새로운 역사를 쓴 "코리안 썬더". 이형택 이후 18년 만에 ATP 투어 우승을 차지했으며, 한국 선수 최초로 ATP 투어 2회 우승이라는 금자탑을 쌓은 명실상부한 한국 테니스의 에이스입니다.',
        detailedProfile: {
            faq: [
                {
                    question: "권순우 선수의 플레이 스타일은 어떤가요?",
                    answer: "권순우 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "권순우 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "권순우 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "권순우 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '한국 테니스 최초 ATP 투어 2회 우승! 체격의 열세를 스피드와 "닥공"으로 극복한 불굴의 파이터.',
            whyNotable: `
                <p><strong>"한국 테니스의 역사를 새로 쓴 에이스"</strong></p>
                <p>권순우는 이형택 이후 오랫동안 침체기였던 한국 테니스에 혜성처럼 등장한 희망입니다. 2021년 아스타나 오픈 우승으로 18년 만에 한국인 ATP 투어 챔피언이 되었고, 2023년에는 애들레이드 인터내셔널 2에서 '러키 루저(Lucky Loser)'로 본선에 올라 우승까지 차지하는 기적을 쓰며 <strong>한국인 최초 ATP 투어 멀티 타이틀(2승)</strong> 보유자가 되었습니다.</p>
                <p>세계적인 선수들에 비해 왜소한 체격(180cm, 72kg)이지만, 한 박자 빠른 타이밍과 물러서지 않는 공격적인 플레이로 서양의 거구들을 쓰러뜨리는 모습은 짜릿한 쾌감을 선사합니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적인 속사포 (Aggressive Shotmaker)"</strong></p>
                <p>권순우의 테니스는 '빠름'과 '닥공(닥치고 공격)'으로 요약됩니다. 상대가 준비할 시간을 주지 않는 빠른 템포의 스트로크와 기민한 발놀림이 그의 전매특허입니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>포핸드:</strong> 체중을 온전히 실어 때리는 포핸드는 체격 대비 놀라운 파워를 냅니다. 특히 라이징 볼을 공략해 박자를 뺏는 샷이 일품입니다.</li>
                    <li><strong>드롭샷:</strong> 빠른 발을 이용해 코트 안으로 들어가 구사하는 드롭샷은 성공률이 매우 높습니다.</li>
                    <li><strong>스피드:</strong> 투어 내에서도 수준급인 풋워크로 코트 구석구석을 커버하며, 수비 후 역습 전환이 매우 빠릅니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '포핸드 (Forehand)', score: 9, description: '체격을 뛰어넘는 파워와 박자 뺏기.' },
                { name: '스피드 (Speed)', score: 9, description: '투어 상위권의 민첩한 풋워크.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '러키 루저 우승 신화를 쓴 강심장.' },
                { name: '전술 (Tactics)', score: 8.5, description: '다양한 구질로 상대를 흔드는 영리함.' },
                { name: '백핸드 (Backhand)', score: 8, description: '안정적이고 견고한 연결.' },
                { name: '서브 (Serve)', score: 7, description: '신체 조건상 절대적 위력은 다소 부족.' }
            ],
            growthStory: `
                <p>경상북도 상주 출신으로 초등학교 4학년 때 테니스를 시작했습니다. 고교 시절부터 두각을 나타냈으며, 건국대학교 재학 중 퓨처스 대회를 휩쓸며 프로 무대에 뛰어들었습니다.</p>
                <p>당진시청에 입단 후 체계적인 지원 속에 급성장했습니다. 챌린저 무대를 평정하고 ATP 투어에 도전하여, 실패를 두려워하지 않는 도전 정신으로 마침내 세계 52위(커리어 하이)에 오르는 기염을 토했습니다.</p>
            `,
            signatureMatch: {
                title: '2023 애들레이드 인터내셔널 2 결승 vs 로베르토 바우티스타 아굿',
                date: '2023. 01. 14',
                description: '한국 테니스 역사의 명장면. 예선에서 탈락했으나 기권자 발생으로 본선에 합류(러키 루저)한 뒤 우승까지 차지하는 영화 같은 스토리를 완성했습니다. 결승에서 베테랑 바우티스타 아굿을 상대로 3세트 접전 끝에 승리하며 한국인 최초 투어 2회 우승을 달성했습니다.'
            },
            recentForm: `
                <p><strong>"부활을 위한 숨고르기"</strong></p>
                <p>어깨 부상 등으로 잠시 공백기가 있었고 랭킹이 하락했지만, 보호 랭킹(PR) 제도를 활용해 다시 투어 무대를 두드리고 있습니다. 여전히 공격적인 본능은 살아있으며, 건강만 회복한다면 언제든 다시 투어급 경쟁력을 보여줄 수 있는 선수입니다.</p>
            `
        }
    },
    'christopher-eubanks': {
        name: '크리스토퍼 유뱅크스', nameEn: 'Christopher Eubanks', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/christopher-eubanks.png', gender: 'male', plays: 'Right-handed', backhand: 'One-handed',
        longBio: "미국 애틀랜타 출신의 전 ATP 선수입니다. 2023년 마요르카에서 유일한 투어 우승을 차지했고 같은 해 윔블던 8강에 오른 뒤 커리어 최고 29위를 기록했습니다. 2025년 11월 은퇴를 발표했습니다.",
        detailedProfile: {"oneLineSummary":"2023년 윔블던 8강과 마요르카 우승을 거둔 미국 선수로, 2025년 11월 은퇴를 발표했습니다.","whyNotable":"<p>크리스토퍼 유뱅크스(Christopher Eubanks)는 미국 애틀랜타 출신의 전 ATP 선수입니다. 2025년 11월 17일자 <a href=\"https://www.atptour.com/en/news/eubanks-retirement-november-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>에 따르면 그는 인스타그램을 통해 은퇴를 발표했습니다. 본인은 글에서 완전한 끝인지는 확실히 말하기 어렵다고도 덧붙였습니다.</p><p><a href=\"https://www.rolandgarros.com/en-us/players/31798-c.eubanks\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 키를 2.0m, 오른손잡이로 적고 있습니다(<a href=\"https://ausopen.com/players/united-states-america/christopher-eubanks\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a>은 201cm). 공식 프로필들은 백핸드 형태를 적지 않습니다. 다만 2023년 7월 12일자 <a href=\"https://www.atptour.com/en/news/eubanks-wimbledon-2023-longform-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>에서 아버지는 어릴 때 양손으로 치게 가르쳤고, 나중에 백핸드에서 한 손을 뗐다고 말했습니다. 프로필 칸의 원핸드 표기는 이 설명을 따른 것입니다.</p><p>같은 ATP 기사가 정리한 커리어 하이라이트입니다.</p><ul><li>2015년 고향 애틀랜타 ATP 250 대회에서 투어 데뷔, 2017년 같은 대회에서 투어 첫 승.</li><li>2023년 마이애미 마스터스 1000 8강.</li><li>2023년 마요르카 잔디 대회 우승, 그의 유일한 ATP 투어 타이틀.</li><li>2023년 윔블던 8강. 그 직후 커리어 최고 29위.</li></ul>","playStyle":"<p>그의 경기 방식을 공식적으로 평가한 수치는 확인하지 못했으므로 능력치 점수는 싣지 않습니다(편집부 정리).</p><p>기록으로 보면 그의 최고 성과는 잔디 시즌에 몰려 있습니다. 2023년 마요르카 우승과 윔블던 8강이 모두 잔디 대회였습니다(<a href=\"https://www.atptour.com/en/news/eubanks-retirement-november-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 기사</a>). <a href=\"https://www.wimbledon.com/en_GB/scores/draws/2023_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023 윔블던 공식 대진표</a>상 그는 2회전에서 캐머런 노리(Cameron Norrie), 3회전에서 크리스토퍼 오코넬(Christopher O'Connell), 4회전에서 스테파노스 치치파스(Stefanos Tsitsipas)를 꺾었고, 8강에서 다닐 메드베데프(Daniil Medvedev)에게 졌습니다.</p><p>동호인 관전 팁(편집부 정리): 키가 큰 선수의 경기를 볼 때는 서비스 게임보다 리턴 게임에서 몇 포인트를 따는지 세어 보세요. 경기 결과가 어느 쪽에서 갈리는지 보는 연습이 됩니다.</p>","growthStory":"<p>애틀랜타에서 태어났고, 본인 은퇴 글에서 ACC 올해의 선수 2회 수상을 언급했다고 ATP 기사는 전합니다. 2015년 투어 데뷔 뒤 2023년에 마이애미 8강, 마요르카 우승, 윔블던 8강을 차례로 거두며 최고의 시즌을 보냈습니다.</p><p>아래 표는 공식 자료에서 확인한 메이저 단식 최고 성적입니다.</p><div class=\"table-wrapper\"><table><caption>크리스토퍼 유뱅크스 그랜드슬램 단식 최고 성적 (2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전 (2023, 2024)</td><td><a href=\"https://ausopen.com/players/united-states-america/christopher-eubanks\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전 (2023, 2024)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/31798-c.eubanks\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a></td></tr><tr><th scope=\"row\">윔블던</th><td>8강 (2023, 다닐 메드베데프에게 패)</td><td><a href=\"https://www.wimbledon.com/en_GB/scores/draws/2023_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023 윔블던 대진표</a>, <a href=\"https://www.atptour.com/en/news/eubanks-retirement-november-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a></td></tr><tr><th scope=\"row\">US오픈</th><td>2회전 (2023, 벤자맹 봉지에게 패)</td><td><a href=\"https://www.usopen.org/en_US/scores/draws/2023_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023 US오픈 대진표</a></td></tr></tbody></table></div>","recentForm":"<p>유뱅크스는 2025년 11월 은퇴를 발표했습니다(<a href=\"https://www.atptour.com/en/news/eubanks-retirement-november-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2025년 11월 17일</a>). 그래서 이 페이지는 현재 순위를 적지 않습니다. 공식 대진표에서 확인한 마지막 메이저 단식 출전은 2025년 윔블던 1회전으로, 예스퍼 더 용(Jesper de Jong)에게 졌습니다(<a href=\"https://www.wimbledon.com/en_GB/scores/draws/2025_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2025 윔블던 공식 대진표</a>).</p>","faq":[{"question":"유뱅크스는 은퇴했나요?","answer":"ATP 기사(2025년 11월 17일)에 따르면 그는 인스타그램으로 은퇴를 발표했습니다. 다만 글에서 이것이 완전한 끝인지는 확실히 말하기 어렵다고 적었습니다."},{"question":"ATP 투어 우승은 몇 번인가요?","answer":"한 번입니다. ATP 기사에 따르면 2023년 마요르카 잔디 대회 우승이 그의 유일한 투어 타이틀입니다."},{"question":"커리어 최고 순위는요?","answer":"29위입니다. ATP 기사는 2023년 윔블던 8강 뒤에 이 순위에 올랐다고 적고 있으며 정확한 날짜는 밝히지 않았습니다."},{"question":"2023년 윔블던에서 누구를 이겼나요?","answer":"공식 대진표 기준 2회전 캐머런 노리, 3회전 크리스토퍼 오코넬, 4회전 스테파노스 치치파스를 이겼고 8강에서 다닐 메드베데프에게 졌습니다."}]},
        careerStatus: "은퇴 (2025년 11월 발표)"
    },
    'emil-ruusuvuori': {
        name: '에밀 루수부오리', nameEn: 'Emil Ruusuvuori', country: 'Finland', countryFlag: '🇫🇮', image: '/images/players/emil-ruusuvuori.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "핀란드 헬싱키 출신 ATP 선수입니다. ATP 공식 바이오 기준 커리어 최고 순위는 2023년 4월 37위이고, 2022년 푸네와 2024년 홍콩에서 ATP 투어 결승에 올랐으며 2023년 마이애미 마스터스 1000 8강, 2024년 윔블던 3회전(2회전 치치파스 승리)을 기록했습니다.",
        detailedProfile: {"oneLineSummary":"핀란드 헬싱키 출신 ATP 선수, 2024 윔블던에서 치치파스를 꺾고 3회전에 올랐고 커리어 최고 37위(2023년 4월).","whyNotable":"<p>에밀 루수부오리(Emil Ruusuvuori)는 핀란드의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/37670-e.ruusuvuori\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 헬싱키, 키를 1.87m, 오른손잡이로 표기하고, <a href=\"https://ausopen.com/players/finland/emil-ruusuvuori\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 키를 188cm로 적습니다.</p><p><a href=\"https://www.atptour.com/en/players/emil-ruusuvuori/rh24/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2025년 8월 23일 갱신)에 나온 주요 기록은 다음과 같습니다.</p><ul><li>2019년: 페르가나·마요르카·글래스고·헬싱키 챌린저 정상(챌린저 단식 36승 12패), 데이비스컵에서 당시 5위 팀(Thiem) 상대 승리</li><li>2021년: 마이애미 마스터스 1000 4회전, 당시 7위 즈베레프(Zverev) 상대 승리</li><li>2022년: 푸네에서 첫 ATP 투어 결승 진출, 시즌 투어 35승</li><li>2023년: 마이애미 마스터스 1000 8강. 바이오는 2013년 야르코 니에미넨 이후 핀란드 선수로 처음이라고 적었습니다. 같은 해 스헤르토헨보스에서 당시 9위 시너(Sinner), 신시내티에서 당시 8위 루블료프(Rublev)를 이겼습니다</li><li>2024년 1월: 홍콩 ATP 250 결승 진출, 안드레이 루블료프(Andrey Rublev)에게 4-6, 4-6 패. <a href=\"https://www.atptour.com/en/news/rublev-ruusuvuori-hong-kong-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 1월 7일 기사</a>는 그의 두 번째 투어 결승이라고 적었습니다</li></ul><p>커리어 최고 순위는 2023년 4월의 37위입니다(ATP 바이오).</p><p>그랜드슬램에서 가장 멀리 간 대회는 2024년 윔블던입니다. <a href=\"https://www.wimbledon.com/en_GB/scores/draws/2024_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2024 윔블던 남자 단식 공식 대진표</a>에 따르면 1회전에서 매켄지 맥도널드(Mackenzie McDonald), 2회전에서 11번 시드 치치파스(S. Tsitsipas)를 이기고 3회전에서 럭키 루저 음페치 페리카르(G. Mpetshi Perricard)에게 졌습니다.</p>","playStyle":"<p>이번에 연 공식 페이지는 루수부오리의 기술을 평가하지 않습니다. 롤랑가로스·호주오픈 공식 페이지가 확인해 주는 것은 오른손잡이라는 점이고, <a href=\"https://www.atptour.com/en/players/emil-ruusuvuori/rh24/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>의 본인 소개란에는 좋아하는 샷이 포핸드, 좋아하는 코트 표면이 하드, 좋아하는 대회가 US오픈으로 적혀 있습니다. 이는 본인의 선호이며 기술 평가가 아닙니다. 백핸드를 한 손으로 치는지 두 손으로 치는지는 공식 페이지에 나오지 않습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>상위 랭커를 이긴 경기(예: 2024년 윔블던 치치파스전)를 다시 볼 때 포핸드로 방향을 바꾸는 타구가 랠리 몇 번째에 나오는지 적어 보기</li><li>랠리가 길어질 때 방향 전환을 포핸드와 백핸드 중 어느 쪽으로 더 자주 하는지 세어 보기</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"루수부오리 그랜드슬램 단식 결과(공식 자료 기준, 2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>루수부오리 그랜드슬램 단식 결과(공식 자료 기준, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">공식 자료로 확인한 결과</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전이 최고 성적(2021년, 2023년, 2024년), 통산 4회 출전</td><td><a href=\"https://ausopen.com/players/finland/emil-ruusuvuori\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 선수 페이지</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전이 최고 성적(2022년, 2023년). 2020·2021·2024년 1회전, 2025년 불참</td><td><a href=\"https://www.rolandgarros.com/en-us/players/37670-e.ruusuvuori\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">윔블던</th><td>3회전(2024년). 1회전 매켄지 맥도널드, 2회전 11번 시드 치치파스(S. Tsitsipas) 승리, 3회전 음페치 페리카르에게 패. 2023년은 1회전</td><td><a href=\"https://www.wimbledon.com/en_GB/scores/draws/2024_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2024 윔블던 대진표 PDF</a>, <a href=\"https://www.wimbledon.com/en_GB/scores/draws/2023_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023 윔블던 대진표 PDF</a></td></tr><tr><th scope=\"row\">US오픈</th><td>2회전(2020년, 2021년). 2020년은 그랜드슬램 본선 데뷔전에서 베데네(Bedene)를 이겼습니다(<a href=\"https://www.rolandgarros.com/en-us/players/37670-e.ruusuvuori\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지의 메이저 최고 성적 표</a>와 ATP 바이오). 2023·2024년은 본선 명단에 없고, 2025년 1회전</td><td><a href=\"https://www.atptour.com/en/players/emil-ruusuvuori/rh24/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>, <a href=\"https://www.usopen.org/en_US/scores/draws/2023_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023</a>·<a href=\"https://www.usopen.org/en_US/scores/draws/2024_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2024</a>·<a href=\"https://www.usopen.org/en_US/scores/draws/2025_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2025 US오픈 대진표 PDF</a></td></tr></tbody></table></div><p>표의 각 행은 오른쪽 출처 칸의 공식 페이지에서 확인한 내용입니다. 이 가운데 가장 좋은 성적은 2024년 윔블던 3회전이고, 나머지 세 대회는 모두 2회전이 최고입니다.</p>","fanAppeal":"<p>루수부오리는 2025년 5월 20일 ATP 공식 사이트의 <a href=\"https://www.atptour.com/en/news/emil-ruusuvuori-my-point-2025\" target=\"_blank\" rel=\"noopener noreferrer\">‘My Point’ 기고</a>에서 자신의 정신 건강 경험을 직접 밝혔습니다. 기사에 따르면 2024년 몬트리올 대회에 갔다가 경기에 나서지 않고 물러난 뒤 \"4개월 반 동안 라켓을 잡지 않았다\"고 직접 썼고, 2025년 2월 테네리페 챌린저로 복귀했습니다. 이 페이지는 본인이 공개한 내용만 옮기며 그 이상을 해석하지 않습니다.</p>","recentForm":"<p>2026년 12월 18일 확인한 <a href=\"https://ausopen.com/players/finland/emil-ruusuvuori\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 단식 순위를 1284위(멜버른 시간 2026년 11월 6일 갱신)로 표기합니다. 이번에 확인한 공식 자료 가운데 가장 최근 출전 기록은 <a href=\"https://www.usopen.org/en_US/scores/draws/2025_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2025 US오픈 남자 단식 대진표</a>의 본선 1회전이며, <a href=\"https://www.rolandgarros.com/en-us/players/37670-e.ruusuvuori\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>에는 2025년 불참과 함께 2026년 기록이 없습니다. 은퇴 발표는 찾지 못해 은퇴로 표기하지 않지만, 2026년 공식 출전 기록도 확인하지 못했습니다. 출전 상황은 ATP 공식 사이트에서 다시 확인하세요.</p>","faq":[{"question":"루수부오리의 그랜드슬램 최고 성적은 무엇인가요?","answer":"2024년 윔블던 3회전입니다. 공식 대진표에 따르면 2회전에서 11번 시드 치치파스를 이겼고 3회전에서 음페치 페리카르에게 졌습니다. 호주오픈·롤랑가로스·US오픈의 최고 성적은 2회전입니다."},{"question":"루수부오리의 커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2023년 4월의 37위입니다. 롤랑가로스와 호주오픈 공식 페이지도 최고 순위를 37위로 표기합니다."},{"question":"ATP 투어 결승에 오른 적이 있나요?","answer":"두 번 올랐고 우승은 없습니다. ATP 공식 바이오에 따르면 2022년 푸네에서 첫 ATP 투어 결승에 올랐고, ATP 2024년 1월 7일 기사에 따르면 2024년 홍콩 ATP 250 결승에서 안드레이 루블료프에게 4-6, 4-6으로 졌습니다. 챌린저 대회에서는 2019년에 네 번 정상에 올랐습니다."},{"question":"키는 얼마인가요?","answer":"롤랑가로스 공식 페이지는 1.87m, 호주오픈 공식 페이지는 188cm로 표기해 1cm 차이가 있습니다."}]}
    },
    'miomir-kecmanovic': {
        name: '미오미르 케크마노비치', nameEn: 'Miomir Kecmanovic', country: 'Serbia', countryFlag: '🇷🇸', image: '/images/players/miomir-kecmanovic.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '세르비아 테니스의 계보를 잇는 선수. 탄탄한 기본기와 끈질긴 수비력, 그리고 기복 없는 플레이로 투어에서 꾸준한 성적을 내고 있습니다.',
        detailedProfile: {
            oneLineSummary: '조코비치 키즈의 선두주자, 탄탄한 기본기로 무장한 세르비아의 "육각형 미드필더".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇷🇸 "제2의 팁사레비치"</div>
                    <p>노박 조코비치라는 거대한 산이 있는 세르비아에서 차세대 에이스로 주목받는 선수입니다. 주니어 세계 1위 출신으로 엘리트 코스를 밟았습니다. 특별히 못하는 샷이 없는 <strong>올라운드 플레이어</strong>로, 기복 없이 꾸준한 경기력을 보여주는 것이 가장 큰 장점입니다.</p>
                </div>
                <p>2022년 한 해에만 투어 4강 이상을 여러 차례 기록하며 잠재력을 폭발시켰습니다.</p>
            `,
            playStyle: `
                <p><strong>"안정적인 베이스라이너"</strong></p>
                <p>무리한 공격보다는 상대를 코트 구석으로 몰아넣고 실수를 유도하는 확률 높은 테니스를 구사합니다. 포핸드 역크로스 샷이 주 득점원입니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🛡️ 케크마노비치의 3가지 "철벽"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>포핸드 역크로스:</strong> 베이스라인 중앙에서 바깥쪽으로 빠져나가며 치는 인사이드-아웃 포핸드가 매우 정교하고 강력합니다.</li>
                        <li><strong>리턴:</strong> 상대의 서브를 안전하게, 그러나 깊숙하게 돌려보내 랠리전으로 끌고 갑니다.</li>
                        <li><strong>체력:</strong> 5세트 경기에서도 지치지 않는 강철 체력을 가지고 있어, 랠리가 길어질수록 유리합니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '기본기 (Basics)', score: 9, description: '모든 샷이 평균 이상.' },
                { name: '포핸드 (Forehand)', score: 8.5, description: '결정구로 사용하는 확실한 무기.' },
                { name: '체력 (Stamina)', score: 9, description: '랠리를 좋아함.' },
                { name: '이동 (Movement)', score: 8, description: '빠르고 안정적인 스텝.' },
                { name: '서브 (Serve)', score: 7, description: '키에 비해 평범한 편.' },
                { name: '멘탈 (Mental)', score: 7.5, description: '위기 관리 능력이 다소 아쉬움.' }
            ],
            growthStory: `
                <p>세르비아 베오그라드 출신으로 6세 때 테니스를 시작했습니다. 13세 때 미국 플로리다의 IMG 아카데미로 유학을 떠나 선진 시스템을 경험했습니다. 2016년 오렌지 보울 우승, 주니어 랭킹 1위 등 화려한 주니어 시절을 보냈습니다.</p>
            `,
            signatureMatch: {
                title: '2024 호주 오픈 16강 진출',
                date: '2024. 01',
                description: '토미 폴, 얀-레나드 스트루프 등 강자들을 꺾고 그랜드슬램 16강에 올랐습니다. 특히 2회전에서 매치 포인트를 막아내고 역전승한 경기는 그의 끈기를 보여주었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🤝 "조코비치의 든든한 후배"</div>
                    <p>세르비아 국가대표팀에서 조코비치와 함께 뛰며 많은 것을 배우고 있습니다. 조코비치 역시 그를 매우 아끼며 조언을 아끼지 않는다고 합니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"꾸준함의 대명사"</strong></p>
                <p>화려한 우승은 적지만, 매 대회 1-2회전 탈락 없이 꾸준히 포인트를 쌓으며 40~50위권을 안정적으로 방어하고 있습니다. 한 단계 도약을 위해서는 결정적인 한 방이 필요해 보입니다.</p>
            `,
            faq: [
                {
                    question: '미국 영주권자인가요?',
                    answer: '어릴 때부터 미국에서 훈련받았고 거주하고 있지만, 국적은 세르비아를 유지하고 있으며 국가대표로도 뜁니다. 영어는 원어민 수준으로 구사합니다.'
                },
                {
                    question: '코치는 누구인가요?',
                    answer: '과거 나달의 라이벌이었던 다비드 날반디안이 코치로 합류한 적이 있어 화제가 되었습니다. 날반디안의 지도로 공격적인 성향이 많이 가미되었습니다.'
                },
                {
                    question: '별명은 무엇인가요?',
                    answer: '"Miša(미샤)"라는 애칭으로 불립니다. 세르비아 이름의 전형적인 애칭입니다.'
                }
            ]
        }
    },
    'roman-safiullin': {
        name: '로만 사피울린', nameEn: 'Roman Safiullin', country: 'Russia', countryFlag: '🇷🇺', image: '/images/players/roman-safiullin.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "러시아의 ATP 선수입니다. 2015년 호주오픈 주니어 단식에서 우승했고, 2023년 윔블던 8강과 2023년 청두 ATP 결승 진출 기록이 있습니다. 커리어 최고 순위는 2024년 1월의 36위이며, 2025년 부상 이후 2026년 윔블던 4회전으로 복귀했습니다.",
        detailedProfile: {"oneLineSummary":"2023년 윔블던 8강, 2023년 청두 ATP 결승 진출 기록이 있는 러시아 선수 로만 사피울린입니다.","whyNotable":"<p>로만 사피울린(Roman Safiullin)은 러시아 포돌스크 출신의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/33560-r.safiullin\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>는 키 1.85m, 오른손잡이로 적고 있으며 백핸드 형태는 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/roman-safiullin/sx50/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)가 적은 주요 기록은 다음과 같습니다.</p><ul><li>2015년 호주오픈 주니어 단식 우승. 주니어 통산 105승 21패, ITF 주니어 타이틀 11개.</li><li>2022년 마르세유에서 당시 세계 4위 스테파노스 치치파스(Stefanos Tsitsipas)를 이기고 첫 ATP 투어 4강. 같은 해 8월 처음 100위 안에 들었습니다.</li><li>2023년 윔블던 본선 데뷔에서 당시 92위로 8강에 올랐습니다. 바이오는 2014년 키리오스(Kyrgios) 이후 가장 낮은 순위의 8강 진출자였다고 적었습니다.</li><li>2023년 파리 마스터스 1000에서 예선 통과자로 당시 2위 카를로스 알카라스(Carlos Alcaraz)를 이기고 3회전에 올랐습니다.</li><li>커리어 최고 순위는 2024년 1월의 36위입니다.</li></ul>","playStyle":"<p>이 페이지는 선수의 기술을 점수로 매기지 않습니다. 공식 자료가 그의 경기 방식을 따로 설명하지 않기 때문에, 아래는 기록을 볼 때 참고할 점만 정리했습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>2023년 청두 결승처럼 첫 세트를 가져간 뒤 경기를 어떻게 이어 가는지</li><li>부상 복귀 이후 5세트 경기(그랜드슬램)에서 체력 배분이 어떻게 달라지는지</li><li>대회별 성적 차이(아래 그랜드슬램 표 참고)</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"사피울린 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>사피울린 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 프로필, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2021년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2021년</td></tr><tr><th scope=\"row\">윔블던</th><td>8강</td><td>2023년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2023·2024·2025년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/33560-r.safiullin\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>의 연도별 그랜드슬램 단식 기록.</p><h3>유일한 ATP 투어 결승: 2023년 청두</h3><p><a href=\"https://www.atptour.com/en/news/zverev-safiullin-chengdu-2023-tuesday-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2023년 9월 26일 기사</a>에 따르면 사피울린은 청두오픈 결승에서 알렉산더 즈베레프(Alexander Zverev)에게 6-7(2), 7-6(5), 6-3으로 졌습니다. 첫 세트를 타이브레이크로 가져갔지만 역전을 허용했습니다. <a href=\"https://www.rolandgarros.com/en-us/players/33560-r.safiullin\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>는 ATP 단식 타이틀을 0개로 적고 있습니다.</p>","fanAppeal":"<p>2025년 부상으로 시즌을 일찍 마친 뒤 2026년 윔블던에서 4회전에 오른 복귀 과정이 공식 기사로 남아 있습니다. <a href=\"https://www.atptour.com/en/news/safiullin-fonseca-wimbledon-2026-friday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 7월 3일 기사</a>에서 그는 반년 전만 해도 복귀할 수 있을지 알 수 없었다고 말했습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li><a href=\"https://www.atptour.com/en/news/safiullin-fonseca-wimbledon-2026-friday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 7월 3일 기사</a>: 2025년 US오픈 이후 부상으로 시즌을 접었고, 2026년 윔블던에는 투어 레벨 승리 없이 세계 132위로 출전했습니다. 3회전에서 주앙 폰세카(Joao Fonseca)를 6-3, 6-3, 6-3으로 이겨 4회전에 올랐습니다.</li><li><a href=\"https://www.atptour.com/en/players/roman-safiullin/sx50/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>: 2026년 4~5월 16승 1패를 기록하며 오에이라스-3과 마우트하우젠 챌린저에서 연속 우승했고, 롤랑가로스 본선에 들었습니다.</li><li><a href=\"https://www.rolandgarros.com/en-us/players/33560-r.safiullin\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>의 2026년 그랜드슬램 기록: 롤랑가로스 1회전, 윔블던 4회전, US오픈 1회전.</li><li><a href=\"https://ausopen.com/players/russia/roman-safiullin\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>가 2026년 12월 9일 갱신으로 표시한 단식 순위는 74위입니다.</li></ul><p>은퇴나 휴식을 알린 공식 발표는 찾지 못했습니다.</p>","faq":[{"question":"사피울린의 커리어 최고 순위는?","answer":"ATP 공식 바이오 기준 2024년 1월의 36위입니다."},{"question":"ATP 투어에서 우승한 적이 있나요?","answer":"롤랑가로스 공식 프로필은 ATP 단식 타이틀을 0개로 적고 있습니다. ATP 투어 결승은 2023년 청두 한 번이며 알렉산더 즈베레프에게 졌습니다. 2026년에는 챌린저 대회 두 곳(오에이라스-3, 마우트하우젠)에서 우승했습니다."},{"question":"그랜드슬램 최고 성적은?","answer":"2023년 윔블던 8강입니다."}]}
    },
    'laslo-djere': {
        name: '라슬로 제레', nameEn: 'Laslo Djere', country: 'Serbia', countryFlag: '🇷🇸', image: '/images/players/laslo-djere.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "세르비아의 ATP 선수입니다. ATP 공식 바이오 기준 2019년 리우데자네이루, 2020년 사르디니아, 2025년 산티아고에서 ATP 투어 단식 타이틀 3개를 땄고, 커리어 최고 순위는 2019년 6월의 27위입니다. 확인한 가장 최근 공식 경기는 2026년 1월 호주오픈 1회전입니다.",
        detailedProfile: {"oneLineSummary":"ATP 투어 단식 3회 우승(2019 리우·2020 사르디니아·2025 산티아고), 커리어 최고 27위의 세르비아 선수.","whyNotable":"<p>라슬로 제레(Laslo Djere)는 세르비아의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/28518-l.djere\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 세르비아 센타(Senta), 키를 1.87m, 오른손잡이로 적고 있습니다. 공식 프로필은 백핸드 형태를 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/laslo-djere/db63/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 1월 18일 갱신)가 적은 ATP 투어 단식 타이틀은 3개입니다.</p><ul><li>2019년 리우데자네이루: 한 세트도 내주지 않고 첫 타이틀을 땄고, 부모님께 우승을 바쳤습니다. 이 우승으로 처음 30위 안에 들었습니다.</li><li>2020년 사르디니아: 두 번째 타이틀.</li><li>2025년 산티아고: 세 번째 타이틀.</li></ul><p>같은 바이오는 커리어 최고 순위를 2019년 6월의 27위, 주니어 최고 순위를 3위로 적고 있습니다. 2022년에는 윈스턴세일럼에서 결승에 진출했고, 2023년 오클랜드에서 당시 3위 카스페르 루드(Casper Ruud)를 이긴 것을 커리어 최대 승리로 꼽았습니다.</p>","playStyle":"<p>이 페이지는 선수의 기술을 점수로 매기지 않습니다. <a href=\"https://www.atptour.com/en/players/laslo-djere/db63/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 적힌 본인 정보는 다음과 같습니다.</p><ul><li>좋아하는 코트는 클레이, 좋아하는 샷은 포핸드입니다.</li><li>좋아하는 대회로 부다페스트, 롤랑가로스, US오픈을 꼽았습니다.</li><li>어린 시절 우상은 앤디 로딕, 레이튼 휴잇, 노박 조코비치입니다.</li></ul><p>바이오는 그가 2022년 윈스턴세일럼 결승에 오르기 전까지 하드코트 통산 성적이 15승 44패였다고 적었습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>클레이에서 포핸드로 코트 중앙을 차지하려고 얼마나 자주 돌아서는지</li><li>하드코트에서 랠리가 짧아질 때 서비스 게임 운영이 어떻게 달라지는지</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"제레 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>제레 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 프로필, 2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2023년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2019·2021년</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2023년</td></tr><tr><th scope=\"row\">US오픈</th><td>3회전</td><td>2023년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/28518-l.djere\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>의 2016~2026년 연도별 기록. 2023년은 윔블던과 US오픈에서 모두 3회전에 오른 시즌입니다.</p><h3>부모를 잃고 이어 간 커리어</h3><p><a href=\"https://www.atptour.com/en/players/laslo-djere/db63/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 그의 아버지 차바(Caba)와 어머니 하이날카(Hajnalka)는 모두 암으로 세상을 떠났고, 그는 여동생 유디트(Judit)를 돌봐 왔습니다. 헝가리 국경 근처 센타에서 자랐고 세르비아어, 영어, 헝가리어를 합니다. 다섯 살에 테니스를 시작했습니다.</p>","fanAppeal":"<p>제레의 2019년 리우 우승은 커리어 첫 타이틀이자 부모님께 바친 우승으로 ATP 바이오에 기록돼 있습니다. 같은 세르비아 선수인 <a href=\"/players/hamad-medjedovic\">하마드 메제도비치</a>의 페이지도 함께 볼 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>이 페이지가 확인한 가장 최근 공식 경기는 2026년 호주오픈 1회전입니다. <a href=\"https://www.atptour.com/en/news/wawrinka-djere-australian-open-2026-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 1월 19일 기사</a>에 따르면 스탄 바브린카(Stan Wawrinka)가 한 세트를 내준 뒤 5-7, 6-3, 6-4, 7-6(4)로 제레를 이겼습니다.</p><p><a href=\"https://www.rolandgarros.com/en-us/players/28518-l.djere\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a>에는 2026년 롤랑가로스·윔블던·US오픈 단식 기록이 없습니다. 은퇴나 장기 휴식을 알린 공식 발표는 이번 확인에서 찾지 못했으므로, 현재 활동 여부는 ATP 공식 사이트에서 직접 확인하세요.</p>","faq":[{"question":"제레의 ATP 투어 단식 타이틀은 몇 개인가요?","answer":"ATP 공식 바이오 기준 3개입니다. 2019년 리우데자네이루, 2020년 사르디니아, 2025년 산티아고입니다."},{"question":"커리어 최고 순위는?","answer":"ATP 공식 바이오 기준 2019년 6월의 27위입니다."}]}
    },
    'daniel-evans': {
        name: '다니엘 에반스', nameEn: 'Daniel Evans', country: 'United Kingdom', countryFlag: '🇬🇧', image: '/images/players/daniel-evans.png', gender: 'male', plays: 'Right-handed', backhand: 'One-handed',
        longBio: "영국의 전 프로 테니스 선수입니다. 2021년 멜버른, 2023년 워싱턴 ATP 500에서 우승했고 2023년 8월 커리어 최고 21위에 올랐습니다. 2026년 7월 윔블던 복식을 끝으로 은퇴했습니다.",
        detailedProfile: {"oneLineSummary":"2023 워싱턴 ATP 500 우승, 최고 21위를 기록하고 2026년 7월 윔블던 복식을 끝으로 은퇴한 영국 선수.","whyNotable":"<p>다니엘(댄) 에반스(Daniel Evans)는 영국의 남자 프로 테니스 선수였습니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2022/2022-atp-media-guide-player-bios-birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2022 ATP 미디어 가이드</a>에 따르면 1990년 5월 23일 영국 버밍엄에서 태어났고, 키 1.75m, 오른손잡이에 원핸드 백핸드를 칩니다.</p><ul><li>ATP 투어 단식 2회 우승: 2021년 멜버른 머레이 리버 오픈, 2023년 워싱턴 ATP 500(<a href=\"https://www.lta.org.uk/news/2026/july/britains-dan-evans-retires-from-professional-tennis/\" target=\"_blank\" rel=\"noopener noreferrer\">영국테니스협회(LTA) 은퇴 기사</a>).</li><li>커리어 최고 21위. LTA는 2023년 8월 워싱턴 우승 뒤 도달했다고 적었습니다.</li><li>2021년 몬테카를로 마스터스 1000에서 당시 세계 1위 노박 조코비치를 이기고 4강에 올랐습니다(2022 ATP 미디어 가이드).</li><li>2015년 데이비스컵 우승 멤버였고(<a href=\"https://www.atptour.com/en/news/evans-wimbledon-2026-finishes-singles-career\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>), LTA 기준 28번의 타이에서 단식 14승·복식 4승을 거뒀습니다.</li><li>그랜드슬램 최고 성적은 2021년 US오픈 4회전입니다(LTA).</li></ul><p>2026년 7월 은퇴한 선수이므로 현재 순위는 적지 않습니다. 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 에반스의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 사실은 오른손잡이에 원핸드 백핸드를 친다는 것(2022 ATP 미디어 가이드)과 복식에도 꾸준히 나섰다는 것입니다. 2024년 파리 올림픽에서는 앤디 머리와 복식 짝을 이뤘고, 2026년 윔블던에서는 헨리 설과 복식에 나섰습니다(<a href=\"https://www.atptour.com/en/news/evans-wimbledon-2026-finishes-singles-career\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</p><p>슬라이스를 얼마나 자주 썼는지, 네트에 몇 번 나왔는지 같은 수치는 공식 자료로 확인하지 못해 적지 않았습니다.</p><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>포인트마다 랠리 길이를 4회 이하, 5~8회, 9회 이상으로 나눠 적기</li><li>위너로 끝났는지 상대 실수로 끝났는지 구분하기</li><li>30-30, 듀스, 브레이크 포인트에서 에반스 선수가 고른 샷 방향 적기</li></ul><p>이 항목은 관찰 기준의 예시일 뿐 선수의 기술을 평가한 결과가 아닙니다. 같은 표를 동호회 경기에 써서 내가 어느 랠리 길이에서 점수를 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"에반스 주요 기록(2026년 12월 17일 확인)\" tabindex=\"0\"><table><caption>에반스 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">1990년</th><td>5월 23일 버밍엄 출생</td><td>2022 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2009년</th><td>데이비스컵 데뷔(폴란드전)</td><td>LTA 은퇴 기사</td></tr><tr><th scope=\"row\">2015년</th><td>영국 데이비스컵 우승 멤버</td><td>ATP 기사</td></tr><tr><th scope=\"row\">2021년</th><td>멜버른 머레이 리버 오픈 우승, 몬테카를로 4강(조코비치전 승), US오픈 4회전</td><td>LTA·2022 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2023년 8월</th><td>워싱턴 ATP 500 우승(결승 탈론 흐릭스푸르전), 커리어 최고 21위</td><td>LTA 은퇴 기사</td></tr><tr><th scope=\"row\">2024년</th><td>파리 올림픽 남자 복식 출전(앤디 머리와)</td><td>ATP 기사</td></tr><tr><th scope=\"row\">2026년 6월 24일</th><td>윔블던 예선 2회전에서 트리스탄 스쿨케이트에게 5-7, 0-6 패, 마지막 단식 경기</td><td>ATP 기사</td></tr><tr><th scope=\"row\">2026년 7월</th><td>윔블던 남자 복식(헨리 설과)에서 9번 시드 위고 니스·에두아르 로제바슬랭 조에 패, 은퇴</td><td>LTA 은퇴 기사(2026년 7월 1일)</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.lta.org.uk/news/2026/july/britains-dan-evans-retires-from-professional-tennis/\" target=\"_blank\" rel=\"noopener noreferrer\">LTA 은퇴 기사(2026년 7월 1일)</a>, <a href=\"https://www.atptour.com/en/news/evans-wimbledon-2026-finishes-singles-career\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 윔블던 예선 기사(2026년 6월)</a>, <a href=\"https://www.atptour.com/-/media/files/media-guide/2022/2022-atp-media-guide-player-bios-birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2022 ATP 미디어 가이드 선수 소개</a>. 표는 대표 기록만 고른 것입니다. 2022 미디어 가이드는 당시 최고 순위를 22위(2021년 9월 27일)로 적었지만, 이후 2023년 8월 21위로 높아졌다는 LTA·ATP 기사를 따랐습니다.</p>","signatureMatch":{"title":"2021 몬테카를로 마스터스 vs 노박 조코비치","date":"2021년 4월","description":"2022 ATP 미디어 가이드는 에반스가 2021년 몬테카를로 마스터스 1000에서 당시 세계 1위 조코비치를 이기고 4강에 올랐다고 적고 있습니다. 세트 점수와 라운드는 이 페이지가 공식 자료로 확인하지 못해 적지 않았습니다. 영상을 볼 때는 에반스의 원핸드 백핸드가 포인트를 끝낸 장면이 몇 번인지 직접 세어 보세요. 이 횟수는 독자가 기록할 항목입니다.","sourceUrl":"https://www.atptour.com/-/media/files/media-guide/2022/2022-atp-media-guide-player-bios-birthdays.pdf"},"fanAppeal":"<p>마지막 단식 경기 뒤 에반스는 “오늘이 끝이지만 모두 즐거운 기억”이라고 말했습니다(<a href=\"https://www.atptour.com/en/news/evans-wimbledon-2026-finishes-singles-career\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 같은 기사에 따르면 그는 2026년 시즌 젊은 영국 선수 헨리 설을 지도했고, 마지막 윔블던에서 그와 복식을 함께 뛰었습니다.</p><p>함께 볼 만한 프로필: 2021년 몬테카를로 상대 <a href=\"/players/novak-djokovic\">노박 조코비치</a>, 파리 올림픽 복식 파트너 <a href=\"/players/andy-murray\">앤디 머리</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 은퇴한 선수입니다.</strong></p><p><a href=\"https://www.lta.org.uk/news/2026/july/britains-dan-evans-retires-from-professional-tennis/\" target=\"_blank\" rel=\"noopener noreferrer\">LTA</a>는 2026년 7월 1일 에반스가 윔블던 남자 복식에서 탈락한 뒤 공식 은퇴했다고 전했습니다. 마지막 단식 경기는 2026년 6월 24일 윔블던 예선 2회전이었습니다(<a href=\"https://www.atptour.com/en/news/evans-wimbledon-2026-finishes-singles-career\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</p>","faq":[{"question":"에반스는 은퇴했나요?","answer":"네. 2026년 7월 윔블던 남자 복식(헨리 설과 출전)을 끝으로 은퇴했습니다. 마지막 단식 경기는 2026년 6월 24일 윔블던 예선 2회전이었습니다."},{"question":"투어 우승은 몇 번인가요?","answer":"ATP 투어 단식 2회입니다. 2021년 멜버른 머레이 리버 오픈과 2023년 워싱턴 ATP 500입니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"21위입니다. 영국테니스협회는 2023년 8월 워싱턴 우승 뒤 도달했다고 적었습니다."},{"question":"원핸드 백핸드인가요?","answer":"네. 2022 ATP 미디어 가이드는 오른손잡이, 원핸드 백핸드로 적고 있습니다."}]},
        careerStatus: "은퇴 (2026년 7월, 윔블던 복식)"
    },
    'roberto-carballes-baena': {
        name: '로베르토 카르바예스 바에나', nameEn: 'Roberto Carballes Baena', country: 'Spain', countryFlag: '🇪🇸', image: '/images/players/roberto-carballes-baena.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "스페인 테네리페에서 태어나 그라나다에서 자란 오른손잡이 선수입니다. ATP 투어 단식 타이틀은 2018년 키토(예선 통과자)와 2023년 마라케시 2개이고, 2024년 마라케시에서는 결승에 올라 마테오 베레티니에게 졌습니다. 2020년 산티아고에서 알레한드로 다비도비치 포키나와 ATP 투어 복식 타이틀을 땄고, 주니어 시절 세계 8위까지 올라 2011년 롤랑가로스 주니어 남자 복식에서 우승했습니다(ATP 미디어 노트). 커리어 최고 단식 순위는 2023년 4월 49위입니다(ATP 공식 바이오, 롤랑가로스 공식 선수 페이지). 2026년 12월에도 챌린저 대회 결승에 올랐습니다.",
        detailedProfile: {"oneLineSummary":"ATP 투어 단식 2회(2018 키토·2023 마라케시), 복식 1회(2020 산티아고) 우승한 스페인 선수. 최고 49위.","whyNotable":"<p>로베르토 카르바예스 바에나(Roberto Carballes Baena)는 스페인 테네리페에서 태어났고(<a href=\"https://www.rolandgarros.com/en-us/players/26219-r.carballesbaena\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>), 그라나다에서 자랐습니다(<a href=\"https://www.atptour.com/en/players/roberto-carballes-baena/cf59/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>). 롤랑가로스 페이지는 오른손잡이, 키 1.82m로 적고 백핸드 형태는 적지 않습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"카르바예스 바에나 ATP 투어 결승\" tabindex=\"0\"><table><caption>카르바예스 바에나 ATP 투어 결승(공식 자료로 확인한 것, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">연도·대회</th><th scope=\"col\">종목</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">2018 키토</th><td>단식</td><td>우승, 결승 알베르트 라모스비놀라스(Albert Ramos-Vinolas) 상대 6-3, 4-6, 6-4</td></tr><tr><th scope=\"row\">2020 산티아고</th><td>복식(알레한드로 다비도비치 포키나와)</td><td>우승, 결승 상대 마르셀로 아레발로·조니 오마라(Marcelo Arevalo/Johnny O'Mara)</td></tr><tr><th scope=\"row\">2023 마라케시</th><td>단식</td><td>우승, 결승 알렉상드르 뮐레(Alexandre Muller) 상대 4-6, 7-6(3), 6-2</td></tr><tr><th scope=\"row\">2024 마라케시</th><td>단식</td><td>결승 진출, 마테오 베레티니(Matteo Berrettini)에게 5-7, 2-6 패</td></tr></tbody></table></div><ul><li>2018년 키토: 예선 통과자로 정상에 올랐고(<a href=\"https://www.atptour.com/en/news/first-time-winner-spotlight-2018-quito-carballes-baena\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2018년 2월 11일</a>), ATP 바이오는 2006년 발렌시아의 알마그로(Almagro) 이후 처음 ATP 투어 타이틀을 딴 스페인 예선 통과자라고 적었습니다(<a href=\"https://www.atptour.com/en/players/roberto-carballes-baena/cf59/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>).</li><li>2020년 산티아고 복식: 두 선수가 이 대회에서 처음 짝을 이뤄 첫 ATP 투어 복식 결승에 올랐고(<a href=\"https://www.atptour.com/-/media/1ad83fd06ca7479a83232b88121bd36b.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 미디어 노트, 2020년 2월 29일</a>), ATP 기사 제목은 두 선수가 산티아고에서 첫 복식 타이틀을 땄다고 적습니다(<a href=\"https://www.atptour.com/en/news/carballes-baena-davidovich-fokina-santiago-2020-doubles-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 결승 점수는 이 페이지가 연 자료에 없어 적지 않았습니다.</li><li>2023년 마라케시는 두 번째 ATP 투어 단식 타이틀이었습니다(<a href=\"https://www.atptour.com/en/news/carballes-baena-muller-marrakech-2023-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2023년 4월 9일</a>). 이듬해 2024년 마라케시 결승에서는 베레티니에게 5-7, 2-6으로 졌고, ATP 기사는 이 패배로 그의 마라케시 9연승이 끝났다고 적었습니다(<a href=\"https://www.atptour.com/en/news/berrettini-carballes-baena-marrakech-2024-sunday-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2024년 4월 7일</a>).</li><li>커리어 최고 단식 순위 49위(2023년 4월, ATP 바이오). 만 30세에 처음 50위 안에 들었다고 바이오는 적고 있습니다. <a href=\"https://www.rolandgarros.com/en-us/players/26219-r.carballesbaena\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 페이지</a>는 투어 타이틀을 단식 2개, 복식 1개로 표시합니다.</li></ul>","playStyle":"<p>이 페이지는 카르바예스 바에나의 경기 방식을 점수로 매기지 않습니다. 공식 자료에 나온 내용만 옮깁니다.</p><ul><li><a href=\"https://www.atptour.com/en/players/roberto-carballes-baena/cf59/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>: 가장 좋아하는 대회는 롤랑가로스이고, 고지대에서 경기하는 것을 즐긴다고 적혀 있습니다. 어릴 때 우상은 다비드 페레르였습니다.</li><li><a href=\"https://www.atptour.com/en/news/first-time-winner-spotlight-2018-quito-carballes-baena\" target=\"_blank\" rel=\"noopener noreferrer\">2018년 키토 우승 기사</a>에서 본인은 해발 고도가 높은 고향 그라나다 덕분에 키토의 희박한 공기에 적응하기 쉬웠다고 말했습니다.</li><li>ATP 바이오는 챌린저 통산 245승 152패, 결승 13승 8패이며 세비야 챌린저에서 2022·2023·2024년 정상에 올랐다고 적고 있습니다(2025년 8월 23일 갱신본 기준).</li></ul><h3>경기를 볼 때 확인할 질문 (편집부 정리)</h3><ul><li>첫 세트를 내준 경기에서 2세트부터 랠리 길이가 달라지는가?</li><li>고지대 대회와 해수면 대회에서 공의 높이를 어떻게 조절하는가?</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"카르바예스 바에나 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>카르바예스 바에나 그랜드슬램 최고 성적(2026년 12월 19일 확인, 롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 최고 성적(연도)</th><th scope=\"col\">복식 최고 성적(연도)</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전(2025)</td><td>2회전(2019, 2022)</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2020)</td><td>2회전(2018, 2023)</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전(2023)</td><td>1회전(2018, 2019, 2023, 2025)</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전(2018, 2020, 2021, 2022, 2023, 2024)</td><td>2회전(2019, 2024)</td></tr></tbody></table></div><p><a href=\"https://www.rolandgarros.com/en-us/players/26219-r.carballesbaena\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 페이지</a>의 그랜드슬램 표는 2016~2025년 본선 기록을 보여 줍니다. 같은 페이지는 최고 복식 순위를 127위, 투어 복식 타이틀을 1개로 표시합니다.</p><h3>주니어 시절</h3><ul><li>주니어 세계 8위 출신입니다(<a href=\"https://www.atptour.com/-/media/d096908de4e14b6a8b1c22ecdd5183c8.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 미디어 노트, 2023년 롤랑가로스, 2023년 5월 31일</a>; <a href=\"https://www.atptour.com/-/media/28dc2cb03db94d56938a2f34e9e10657.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 미디어 노트, 2024년 코르도바, 2024년 2월 6일</a>).</li><li>2011년 롤랑가로스 주니어 남자 복식에서 안드레스 아르투녜도 마르티나바로(Andres Artunedo Martinavarro)와 우승했고, 같은 해 주니어 단식에서는 3회전까지 올랐습니다(<a href=\"https://www.atptour.com/-/media/d096908de4e14b6a8b1c22ecdd5183c8.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 미디어 노트, 2023년 5월 31일</a>).</li></ul><h3>공식 자료로 본 주요 장면</h3><ul><li>2014년 카사블랑카에 예선 통과자로 출전해 고팽(Goffin)을 이기며 ATP 투어 첫 승리를 거뒀고, 이 대회에서 4강까지 올랐습니다(ATP 바이오).</li><li>2020년 롤랑가로스에서 당시 11위 <a href=\"/players/denis-shapovalov\">샤포발로프</a>(Shapovalov)를 5시간 경기 끝에 5세트 8-6으로 이기고 3회전에 올랐습니다(ATP 바이오).</li><li>2023년 US오픈에서 당시 4위 <a href=\"/players/holger-rune\">루네</a>(Rune)를 이겨 Top 10 상대 14번째 도전 만에 첫 승리를 거뒀습니다(ATP 바이오).</li><li>2024년 마라케시에서 2년 연속 결승에 올랐으나 베레티니에게 5-7, 2-6으로 졌습니다(<a href=\"https://www.atptour.com/en/news/berrettini-carballes-baena-marrakech-2024-sunday-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2024년 4월 7일</a>).</li></ul>","signatureMatch":{"title":"2023 마라케시 결승 vs 알렉상드르 뮐레","date":"2023년 4월 9일","description":"알렉상드르 뮐레(Alexandre Muller)에게 첫 세트를 4-6으로 내준 뒤 7-6(3), 6-2로 뒤집은 결승입니다. ATP 기사는 경기 시간을 3시간 2분으로 적었고, 이 대회가 그의 두 번째 ATP 투어 타이틀이었습니다. 영상을 볼 때는 2세트 타이브레이크의 흐름을 살펴보세요.","sourceUrl":"https://www.atptour.com/en/news/carballes-baena-muller-marrakech-2023-final"},"fanAppeal":"<p>이름이 긴 이유: 스페인식 이름은 보통 두 개의 성을 함께 씁니다. 그래서 ATP 공식 사이트에서는 'Carballes Baena'로 표기됩니다(편집부 정리). <a href=\"https://www.atptour.com/en/players/roberto-carballes-baena/cf59/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>에 본인이 꼽은 가장 좋아하는 코트 표면은 클레이로 적혀 있습니다. 이는 본인의 선호이며 이 페이지의 평가가 아닙니다. 마라케시 결승 상대 <a href=\"/players/alexandre-muller\">알렉상드르 뮐레</a>의 페이지도 함께 볼 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li>2026년 롤랑가로스에서는 예선 3라운드에서 델리엔(Dellien)과 경기했습니다(<a href=\"https://www.rolandgarros.com/en-us/video/2026-edition-match-highlights-carballes-baena-vs-dellien\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 영상 페이지, 2026년 5월 22일</a>). 롤랑가로스 공식 선수 페이지의 그랜드슬램 표에는 2026년 본선 기록이 없습니다.</li><li>2026년 12월 7~13일 튀니지 모나스티르 챌린저에서 2번 시드로 결승에 올랐고, 4강에서 카림 베나니를 6-2, 6-2로 이겼습니다. 결승 상대는 1번 시드 펠릭스 발쇼(Felix Balshaw)였습니다(<a href=\"https://www.atptour.com/en/scores/current-challenger/monastir/3163/results\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 대회 결과 페이지</a>).</li><li>롤랑가로스 공식 선수 페이지는 2026년 12월 19일 확인 시점에 단식 순위를 272위로 표시합니다.</li></ul><p>이 페이지가 연 공식 자료에는 은퇴 발표가 없습니다. 최신 결과는 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"ATP 투어 우승은 몇 번인가요?","answer":"단식 2회, 복식 1회입니다(롤랑가로스 공식 페이지 표기). 단식은 2018년 키토(결승 상대 알베르트 라모스비놀라스, 6-3, 4-6, 6-4)와 2023년 마라케시(결승 상대 알렉상드르 뮐레, 4-6, 7-6(3), 6-2), 복식은 2020년 산티아고(알레한드로 다비도비치 포키나와)입니다."},{"question":"우승하지 못한 투어 결승도 있나요?","answer":"2024년 마라케시 단식 결승에서 마테오 베레티니에게 5-7, 2-6으로 졌습니다(ATP 기사, 2024년 4월 7일). 이 페이지가 연 공식 자료에서 확인한 투어 결승은 단식 3번, 복식 1번입니다."},{"question":"커리어 최고 순위는요?","answer":"ATP 바이오 기준 49위이며 2023년 4월에 도달했습니다. 롤랑가로스 공식 선수 페이지도 최고 49위로 표시합니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"단식은 호주오픈 2025년 3회전과 롤랑가로스 2020년 3회전이 최고이고, 윔블던은 2023년 2회전, US오픈은 2018년과 2020~2024년 2회전입니다. 복식은 호주오픈 2회전(2019, 2022), 롤랑가로스 2회전(2018, 2023), 윔블던 1회전(2018, 2019, 2023, 2025), US오픈 2회전(2019, 2024)이 최고입니다(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)."},{"question":"어디 출신인가요?","answer":"롤랑가로스 공식 페이지는 출생지를 스페인 테네리페로 적고, ATP 바이오는 그라나다에서 자랐다고 적고 있습니다."},{"question":"주니어 시절 기록은요?","answer":"ATP 미디어 노트에 따르면 주니어 세계 8위까지 올랐고, 2011년 롤랑가로스 주니어 남자 복식에서 안드레스 아르투녜도 마르티나바로와 우승했습니다."}]}
    },
    'nuno-borges': {
        name: '누노 보르헤스', nameEn: 'Nuno Borges', country: 'Portugal', countryFlag: '🇵🇹', image: '/images/players/nuno-borges.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "포르투갈 마이아 출신의 오른손잡이 ATP 선수입니다. 미국 미시시피주립대에서 대학 테니스를 했고, 2024년 바스타드에서 첫 ATP 투어 단식 우승을 했습니다. ATP 공식 바이오 기준 커리어 최고 순위는 2024년 9월 30위입니다.",
        detailedProfile: {"oneLineSummary":"미시시피주립대 출신 포르투갈 선수, 2024 바스타드 ATP 우승과 커리어 최고 30위(2024년 9월).","whyNotable":"<p>누노 보르헤스(Nuno Borges)는 포르투갈의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/fr-fr/players/36781-n.borges\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 포르투갈 마이아, 키를 1.85m, 오른손잡이로 표기합니다.</p><p><a href=\"https://www.atptour.com/en/players/nuno-borges/bt72/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 27일 갱신)에 따르면 2016~2019년 미국 미시시피주립대에서 대학 테니스를 하며 올아메리칸에 다섯 번 뽑혔고, 2019년 NCAA 단식 결승에서 저브(Jubb)에게 져 31연승이 끝났습니다. 2019년 왼쪽 손목 수술을 받았습니다.</p><ul><li>2024년: 바스타드(클레이)에서 결승에서 나달(Nadal)을 꺾고 첫 ATP 투어 단식 우승</li><li>2024년: 호주오픈·US오픈 4회전, 같은 해 9월 커리어 최고 30위</li><li>2025년: 롤랑가로스에서 8위 루드(Ruud)를 꺾고 3회전, ATP 바이오는 그랜드슬램에서 톱10 선수를 이긴 첫 포르투갈 남자 선수라고 적음</li><li>2026년: 호주오픈에서 8위 오제알리아심(Auger-Aliassime)의 기권으로 이기고 3회전</li></ul><p>챌린저에서는 결승 10번 중 6번 우승했습니다(2021 안탈리아-3, 2022 바를레타, 2023 몬테레이·피닉스·마이아, 2024 피닉스).</p>","playStyle":"<p>공식 자료로 확인되는 경기 특징은 많지 않습니다. 롤랑가로스 공식 페이지가 확인해 주는 것은 오른손잡이라는 점이고, 백핸드 형태는 이번에 연 공식 페이지에 나오지 않습니다. 하드·클레이·잔디 모두에서 그랜드슬램 본선 경기를 치렀다는 점은 아래 표로 확인할 수 있습니다.</p><h3>경기를 볼 때 기록해 볼 점 (편집부 정리)</h3><ul><li>세트마다 첫 서비스가 들어간 게임과 아닌 게임의 결과를 나눠 적어 보기</li><li>브레이크 포인트에서 어떤 샷으로 포인트가 끝났는지 메모하기</li><li>동호회 경기에서도 같은 표를 써서 내 서비스 게임 결과를 비교해 보기</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"보르헤스 그랜드슬램 단식 최고 성적(롤랑가로스 공식 페이지 기준)\" tabindex=\"0\"><table><caption>보르헤스 그랜드슬램 단식 최고 성적(롤랑가로스 공식 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>4회전(2024년)</td><td><a href=\"https://www.rolandgarros.com/fr-fr/players/36781-n.borges\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2025년, 2026년)</td><td><a href=\"https://www.rolandgarros.com/fr-fr/players/36781-n.borges\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">윔블던</th><td>3회전(2025년)</td><td><a href=\"https://www.rolandgarros.com/fr-fr/players/36781-n.borges\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">US오픈</th><td>4회전(2024년)</td><td><a href=\"https://www.rolandgarros.com/fr-fr/players/36781-n.borges\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr></tbody></table></div><p>롤랑가로스 공식 페이지의 연도별 표에는 2022~2026년 그랜드슬램 단식 기록이 있습니다. 2026년에는 호주오픈과 롤랑가로스 3회전, 윔블던 2회전, US오픈 1회전이었습니다. 2024년 US오픈에서는 멘시크(Mensik)를 상대로 매치 포인트 세 개를 막았다고 <a href=\"https://www.atptour.com/en/players/nuno-borges/bt72/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>는 적었습니다.</p>","recentForm":"<p><a href=\"https://www.rolandgarros.com/fr-fr/players/36781-n.borges\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>(2026년 10월 22일 저장본)는 현재 단식 순위를 52위로 표기합니다(갱신일 표기 없음). ATP 바이오에는 2024년 바스타드 이후 다른 ATP 투어 단식 우승 기록이 없습니다. 은퇴나 장기 휴식 발표는 이번에 확인한 공식 페이지에서 찾지 못했습니다.</p>","faq":[{"question":"보르헤스의 ATP 투어 우승은 몇 번인가요?","answer":"ATP 공식 바이오와 롤랑가로스 공식 페이지 기준 단식 1회입니다. 2024년 바스타드 결승에서 나달을 이겼습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2024년 호주오픈과 2024년 US오픈 4회전입니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2024년 9월의 30위입니다."}]}
    },
    'mackenzie-mcdonald': {
        name: '매켄지 맥도날드', nameEn: 'Mackenzie McDonald', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/mackenzie-mcdonald.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '빠른 발과 박자 빠른 스트로크가 강점인 선수 "Mackie". 2023 호주 오픈에서 라파엘 나달을 꺾는 이변을 연출한 바 있는 실력파입니다.',
        detailedProfile: {
            oneLineSummary: '나달을 꺾은 "자이언트 킬러", 작은 체구를 엄청난 스피드와 타이밍으로 극복한 테크니션.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">⚡ "작은 고추가 맵다"</div>
                    <p>178cm로 투어 선수 중 단신에 속하지만, 누구보다 빠른 발과 <strong>한 박자 빠른 스트로크</strong>로 상대를 혼란에 빠뜨립니다. 2023 호주 오픈 2회전에서 디펜딩 챔피언 라파엘 나달을 3-0으로 완파하며 전 세계의 주목을 받았습니다. 미국 대학 테니스(NCAA) 단식/복식 통합 챔피언 출신의 엘리트입니다.</p>
                </div>
                <p>큰 스윙보다는 콤팩트한 스윙으로 공의 힘을 이용하는 지능적인 플레이를 합니다.</p>
            `,
            playStyle: `
                <p><strong>"카운터 펀처 & 플랫 히터"</strong></p>
                <p>공을 띄우기보다는 낮고 빠르게 깔아서 친 뒤 네트로 대시하는 플레이를 즐깁니다. 투어 최상위권의 스피드를 활용한 수비 범위도 넓습니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🍔 매키의 3가지 "스피드"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>라이징 샷:</strong> 공이 튀어 오르자마자 타격하여 상대의 시간을 뺏습니다. 니시코리와 비슷한 스타일입니다.</li>
                        <li><strong>풋워크:</strong> 잔발을 부지런히 움직여 항상 최적의 타점을 잡아냅니다.</li>
                        <li><strong>네트 대시:</strong> 스트로크 대결을 하다가도 기습적으로 네트 앞에 나타나 발리로 마무리합니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '스피드 (Speed)', score: 9.5, description: '코트 커버 능력 탁월.' },
                { name: '타이밍 (Timing)', score: 9.5, description: '박자를 뺏는 샷 감각.' },
                { name: '백핸드 (Backhand)', score: 8.5, description: '플랫성으로 낮게 깔리는 샷.' },
                { name: '멘탈 (Mental)', score: 8, description: '차분하고 냉정함.' },
                { name: '파워 (Power)', score: 6.5, description: '체격적 한계로 파워는 부족.' },
                { name: '서브 (Serve)', score: 6.5, description: '코스 공략 위주.' }
            ],
            growthStory: `
                <p>미국 캘리포니아 출신으로 중국계와 스코틀랜드계 혼혈입니다. UCLA 재학 시절 NCAA 단식과 복식을 모두 제패하며 대학 무대를 평정했습니다. 심각한 햄스트링 부상으로 걷지 못할 뻔한 위기도 있었으나, 재활에 성공하여 투어에 복귀했습니다.</p>
            `,
            signatureMatch: {
                title: '2023 호주 오픈 2회전 vs 라파엘 나달',
                date: '2023. 01. 18',
                description: '부상 투혼을 발휘한 나달을 상대로 냉정하고 완벽한 경기를 펼쳐 3-0 승리를 거뒀습니다. 나달에게 호주 오픈 2회전 탈락이라는 쓴맛을 안긴 충격적인 경기였습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">😀 "긍정의 아이콘"</div>
                    <p>항상 밝은 표정과 매너 있는 태도로 동료 선수들 사이에서 인기가 많습니다. 큰 부상을 극복한 스토리도 많은 이들에게 귀감이 됩니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"꾸준한 활약"</strong></p>
                <p>Top 50 안팎을 오가며 꾸준히 투어 대회를 소화하고 있습니다. 하드 코트 시즌에 특히 강한 면모를 보입니다.</p>
            `,
            faq: [
                {
                    question: '동양인인가요?',
                    answer: '어머니가 중국계 미국인이고, 아버지가 스코틀랜드계 미국인입니다. 외할아버지가 테니스를 좋아해서 자연스럽게 테니스를 접했다고 합니다.'
                },
                {
                    question: '별명이 왜 Mackie인가요?',
                    answer: '이름 Mackenzie(매켄지)의 애칭입니다. 미국에서는 흔히 부르는 줄임말입니다.'
                },
                {
                    question: '대학을 졸업했나요?',
                    answer: 'UCLA를 다니다가 프로로 전향했지만, 학업에 대한 의지가 강해 틈틈이 공부하여 정치학 학위를 취득할 예정이라고 합니다.'
                }
            ]
        }
    },
    'max-purcell': {
        name: '맥스 퍼셀', nameEn: 'Max Purcell', country: 'Australia', countryFlag: '🇦🇺', image: '/images/players/max-purcell.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "호주 시드니 출신의 오른손잡이 ATP 선수입니다. 2022년 윔블던(매슈 에브던)과 2024년 US오픈(조던 톰프슨) 남자 복식에서 우승했고, 2020·2022년 호주오픈과 2024년 윔블던 남자 복식에서는 결승에 올랐습니다. 롤랑가로스 공식 페이지 기준 복식 최고 8위, 단식 최고 40위(2023년 10월)입니다. 국제테니스청렴기구(ITIA)는 2025년 4월 29일 그에게 18개월 자격정지를 발표했고, 징계는 2026년 6월 11일 끝났습니다.",
        detailedProfile: {"oneLineSummary":"2022년 윔블던·2024년 US오픈 남자 복식 우승자, 복식 최고 8위·단식 최고 40위인 호주 선수.","whyNotable":"<p>맥스 퍼셀(Max Purcell)은 호주의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/32491-m.purcell\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지 시드니, 키 1.85m(6피트 1인치), 오른손잡이로 표기하고, 단식 우승 0회·복식 우승 8회, 단식 최고 40위·복식 최고 8위를 적었습니다.</p><h3>그랜드슬램 남자 복식 결승 5회(우승 2, 준우승 3)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"맥스 퍼셀 그랜드슬램 남자 복식 결승\" tabindex=\"0\"><table><caption>맥스 퍼셀 그랜드슬램 남자 복식 결승(롤랑가로스 공식 선수 페이지 기록표 기준)</caption><thead><tr><th scope=\"col\">연도·대회</th><th scope=\"col\">결과</th><th scope=\"col\">파트너·결승 상대</th></tr></thead><tbody><tr><th scope=\"row\">2020년 호주오픈</th><td>준우승</td><td>ATP 바이오에 결승 진출만 기록</td></tr><tr><th scope=\"row\">2022년 호주오픈</th><td>준우승</td><td>ATP 바이오에 결승 진출만 기록</td></tr><tr><th scope=\"row\">2022년 윔블던</th><td>우승</td><td>매슈 에브던(Matthew Ebden)과 우승</td></tr><tr><th scope=\"row\">2024년 윔블던</th><td>준우승</td><td>조던 톰프슨(Jordan Thompson)과 출전, 하리 헬리오바라(Harri Heliovaara)·헨리 패튼(Henry Patten)에게 7-6(7), 6-7(8), 6-7(9)로 패</td></tr><tr><th scope=\"row\">2024년 US오픈</th><td>우승</td><td>조던 톰프슨과 함께 케빈 크라비츠(Kevin Krawietz)·팀 퓌츠(Tim Puetz)를 6-4, 7-6(4)으로 꺾음</td></tr></tbody></table></div><p>근거: 결과는 <a href=\"https://www.rolandgarros.com/en-us/players/32491-m.purcell\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 복식 기록표, 2022년 윔블던 파트너와 2024년 US오픈 결승은 <a href=\"https://www.atptour.com/en/news/us-open-2024-doubles-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사(2024년 9월 7일)</a>, 2024년 윔블던 결승 점수는 <a href=\"https://www.wimbledon.com/en_GB/scores/draws/2024_MD_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">윔블던 공식 남자 복식 대진표(2024년)</a>, 호주오픈 결승 진출은 <a href=\"https://www.atptour.com/en/players/max-purcell/ph71/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>입니다. 호주오픈 두 결승의 파트너와 상대는 이번에 연 공식 페이지에 나오지 않아 적지 않았습니다.</p><h3>단식</h3><ul><li>2023년 8월 신시내티 마스터스 1000 8강(7위 루드 승, 1위 알카라스에게 패), 2023년 10월 단식 최고 40위(<a href=\"https://www.atptour.com/en/players/max-purcell/ph71/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>).</li><li>2024년 6월 이스트본에서 예선을 통과해 첫 투어 결승에 올랐고, <a href=\"https://www.atptour.com/en/news/fritz-purcell-eastbourne-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>에 따르면 테일러 프리츠(Taylor Fritz)에게 4-6, 3-6으로 졌습니다.</li></ul><h3>반도핑 징계(국제테니스청렴기구 발표)</h3><p><a href=\"https://itia.tennis/news/sanctions/max-purcell-accepts-18-month-tennis-anti-doping-programme-suspension/\" target=\"_blank\" rel=\"noopener noreferrer\">국제테니스청렴기구(ITIA) 발표</a>(2025년 4월 29일)에 따르면 퍼셀은 2023년 12월 16일과 20일에 각각 500mL가 넘는 정맥 주입을 받은 사실(금지 방법 사용, 테니스 반도핑 프로그램 2.2조 위반)을 인정하고 18개월 자격정지를 받아들였습니다. 발표는 세계반도핑규약과 이 프로그램의 한도가 12시간당 100mL라고 설명하고, 이 사건이 금지 약물 양성 반응 사건이 아니라고 밝혔습니다. 협조로 25%가 감경됐고, 2024년 12월 12일 스스로 요청한 잠정 자격정지 기간이 포함돼 징계는 2026년 6월 11일 끝났습니다. 2023년 12월 16일부터 첫 음성 검사(2024년 2월 3일)까지의 결과와 상금은 몰수됐습니다.</p>","playStyle":"<p>공식 자료가 퍼셀의 기술을 수치로 평가하지 않기 때문에, 이 페이지는 능력치 점수를 싣지 않습니다. 확인된 정보는 오른손잡이, 키 1.85m입니다(<a href=\"https://www.rolandgarros.com/en-us/players/32491-m.purcell\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>). 공식 기록으로 보면 경력의 중심은 복식으로, 그랜드슬램 남자 복식 결승 5회(우승 2, 준우승 3)와 복식 우승 8회, 복식 최고 8위를 기록했습니다. 단식에서는 2023년 챌린저 3회 우승 뒤 투어 성적을 냈습니다. 백핸드 형태는 이번에 연 공식 페이지에 나오지 않아, 프로필 상자의 '투핸드' 표시는 공식 자료로 확인되지 않은 값입니다.</p><h3>복식 경기를 볼 때 살펴볼 점 (편집부 정리)</h3><ul><li>2024년 윔블던 결승처럼 타이브레이크가 이어지는 복식 경기에서, 타이브레이크마다 서비스 쪽이 딴 포인트를 따로 적어 보기</li><li>파트너가 바뀌어도(에브던, 톰프슨) 결승까지 간 기록이 있으니, 두 선수가 네트 앞과 뒤 위치를 어떻게 나누는지 게임별로 메모하기</li><li>동호회 복식에서도 우리 팀 서비스 게임과 리턴 게임의 득실을 나눠 세어 보기</li></ul><p>위 목록은 관전용 편집부 제안이며, 이 선수의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/max-purcell/ph71/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2024년 8월 23일 갱신)의 단식 주요 기록입니다. 이 바이오는 2024년 8월 이후 갱신되지 않아, 순위 같은 변하는 기록은 롤랑가로스 공식 페이지를 기준으로 적었습니다.</p><ul><li>2021년(2020 도쿄 올림픽): 앤디 머리(Andy Murray) 대신 단식 본선에 들어가 1회전에서 15위 오제알리아심(Auger-Aliassime)을 이김</li><li>2021년: 이스트본에 세계 283위 럭키 루저로 들어가 첫 ATP 투어 4강, 단식 톱200 진입</li><li>2023년: 첸나이·벵갈루루·푸네 챌린저 우승(챌린저 34승 7패), 3월 첫 단식 톱100</li></ul><div class=\"table-wrapper\" role=\"region\" aria-label=\"맥스 퍼셀 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2020~2024년)\" tabindex=\"0\"><table><caption>맥스 퍼셀 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2020~2024년)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전 / 1회전</td><td>2024년 2회전은 ITIA 결정에 따른 결과 몰수 기간(2023년 12월 16일~2024년 2월 3일)에 해당. 그 밖에는 1회전(2020·2023년)</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2023년</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2022~2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2024년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/32491-m.purcell\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록과 <a href=\"https://itia.tennis/news/sanctions/max-purcell-accepts-18-month-tennis-anti-doping-programme-suspension/\" target=\"_blank\" rel=\"noopener noreferrer\">ITIA 발표</a>.</p>","recentForm":"<p>징계는 <a href=\"https://itia.tennis/news/sanctions/max-purcell-accepts-18-month-tennis-anti-doping-programme-suspension/\" target=\"_blank\" rel=\"noopener noreferrer\">ITIA 발표</a> 기준 2026년 6월 11일 끝났습니다. <a href=\"https://www.rolandgarros.com/en-us/players/32491-m.purcell\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>(2026년 12월 19일 확인)에는 현재 단식·복식 순위가 표시되지 않습니다. 이번에 연 공식 자료에서 징계 이후 대회 결과와 은퇴 발표는 찾지 못했습니다.</p>","faq":[{"question":"퍼셀은 그랜드슬램에서 우승한 적이 있나요?","answer":"남자 복식에서 두 번 우승했습니다. 2022년 윔블던은 매슈 에브던과, 2024년 US오픈은 조던 톰프슨과 함께였습니다. 2020년·2022년 호주오픈과 2024년 윔블던에서는 결승에서 져 그랜드슬램 복식 결승은 모두 5회입니다. 단식 그랜드슬램 최고 성적은 2회전입니다."},{"question":"2024년 윔블던 복식 결승 결과는 어땠나요?","answer":"윔블던 공식 대진표에 따르면 조던 톰프슨과 함께 결승에 올라 하리 헬리오바라·헨리 패튼에게 7-6(7), 6-7(8), 6-7(9)로 졌습니다."},{"question":"퍼셀의 징계는 무엇이었고 언제 끝났나요?","answer":"ITIA가 2025년 4월 29일 발표한 결정에 따르면 2023년 12월 두 차례 500mL가 넘는 정맥 주입(한도 12시간당 100mL, 금지 방법 사용)으로 18개월 자격정지를 받았습니다. ITIA는 금지 약물 양성 반응 사건이 아니라고 밝혔고, 징계는 잠정 정지 기간을 포함해 2026년 6월 11일 끝났습니다."},{"question":"단식·복식 최고 순위는 몇 위인가요?","answer":"롤랑가로스 공식 선수 페이지 기준 단식 최고 40위, 복식 최고 8위입니다. 단식 40위는 ATP 공식 바이오에 2023년 10월로 적혀 있고, 복식 최고 순위의 시점은 이번에 연 공식 페이지에 나오지 않습니다."}]}
    },
    'dominik-koepfer': {
        name: "도미니크 쾨퍼", nameEn: 'Dominik Koepfer', country: 'Germany', countryFlag: '🇩🇪', image: '/images/players/dominik-koepfer.png', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: "독일의 왼손잡이 ATP 선수입니다. 미국 툴레인대학교에서 대학 테니스를 했고, ATP 공식 바이오 기준 커리어 최고 순위는 2024년 3월 49위, 그랜드슬램 최고 성적은 2019년 US오픈 4회전(예선 통과)입니다.",
        detailedProfile: {"oneLineSummary":"미국 툴레인대 출신 독일 왼손잡이, 커리어 최고 49위(2024년 3월)와 2019 US오픈 16강 기록.","whyNotable":"<p>도미니크 쾨퍼(Dominik Koepfer)는 독일의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/32094-D.Koepfer\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 독일 푸르트방겐, 키를 1.80m, 왼손잡이로 표기합니다. <a href=\"https://ausopen.com/players/germany/dominik-koepfer\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>도 키 180cm, 왼손잡이로 같습니다.</p><p><a href=\"https://www.atptour.com/en/players/dominik-koepfer/ke73/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2024년 8월 23일 갱신)에 따르면 2013~2016년 미국 툴레인대학교에서 대학 테니스를 했고, 2016년부터 2021년까지 6시즌 연속 연말 순위를 끌어올려 2019년 100위 안, 2021년 50위 안에 들었습니다. 커리어 최고 순위는 2024년 3월의 49위입니다.</p><ul><li>2019년 US오픈: 예선 통과자로 4회전(16강) 진출</li><li>2020년 로마(마스터스 1000): 첫 마스터스 1000 본선에서 8강 진출, 당시 9위 가엘 몽피스(Monfils)를 이긴 것을 바이오는 커리어 최대 승리로 적었습니다</li><li>2021년: 아카풀코 4강(무실세트), 롤랑가로스·윔블던·도쿄 올림픽 3회전</li><li>2024년: 파리 올림픽 3회전</li></ul><p>ATP 바이오에는 ATP 투어 단식 우승 기록이 나오지 않습니다.</p>","playStyle":"<p>공식 자료로 확인되는 경기 특징은 많지 않습니다. 롤랑가로스와 호주오픈 공식 페이지가 확인해 주는 것은 왼손잡이라는 점이고, <a href=\"https://www.atptour.com/en/players/dominik-koepfer/ke73/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>의 본인 소개란에는 좋아하는 샷이 백핸드, 좋아하는 코트가 클레이로 적혀 있습니다. 백핸드를 한 손으로 치는지 두 손으로 치는지는 이번에 연 공식 페이지에 나오지 않습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>왼손 서비스가 듀스 코트와 애드 코트에서 어디로 가는지 세트별로 적어 보기</li><li>상대 백핸드 쪽으로 보내는 대각 랠리가 몇 번 이어지는지 세어 보기</li><li>동호회에서 왼손잡이와 칠 때: 리턴 위치를 한 걸음 옮겨 보고 결과를 기록하기</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"쾨퍼 그랜드슬램 단식 결과(공식 페이지 기준, 2026년 12월 18일 확인)\" tabindex=\"0\"><table><caption>쾨퍼 그랜드슬램 단식 결과(공식 페이지 기준, 2026년 12월 18일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">공식 페이지에서 확인한 결과</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전(2021년, 2022년)이 최고 성적, 통산 5회 출전</td><td><a href=\"https://ausopen.com/players/germany/dominik-koepfer\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 선수 페이지</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2021년)이 최고 성적. 2020년 2회전, 2024년 1회전</td><td><a href=\"https://www.rolandgarros.com/en-us/players/32094-D.Koepfer\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">윔블던</th><td>3회전(2021년)</td><td><a href=\"https://www.atptour.com/en/players/dominik-koepfer/ke73/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a></td></tr><tr><th scope=\"row\">US오픈</th><td>4회전(2019년, 예선 통과)</td><td><a href=\"https://www.atptour.com/en/players/dominik-koepfer/ke73/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a></td></tr></tbody></table></div><p>2023년 US오픈에서는 1회전에서 알카라스(Alcaraz)를 만나 2-6, 2-3에서 기권했습니다(<a href=\"https://www.usopen.org/en_US/scores/draws/2023_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023 US오픈 남자 단식 대진표 PDF</a>). 2022년에는 왼팔 부상으로 첫 5개월 동안 4개 대회만 뛰었다고 ATP 바이오는 적었습니다.</p>","recentForm":"<p>2026년 12월 18일 확인한 <a href=\"https://ausopen.com/players/germany/dominik-koepfer\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 단식 순위를 1085위(멜버른 시간 2026년 2월 13일 갱신)로 표기하고, <a href=\"https://www.rolandgarros.com/en-us/players/32094-D.Koepfer\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 현재 순위 칸을 비워 둡니다. 이번에 확인한 공식 페이지에서 은퇴 발표는 찾지 못했기 때문에 이 페이지는 은퇴로 표기하지 않습니다. 최근 대회 출전 여부는 ATP 공식 사이트에서 다시 확인하세요.</p>","faq":[{"question":"쾨퍼는 ATP 투어에서 우승한 적이 있나요?","answer":"2024년 8월 갱신된 ATP 공식 바이오에는 ATP 투어 단식 우승 기록이 나오지 않습니다. 투어 최고 성적으로는 2020년 로마 8강, 2021년 아카풀코와 2023년 로스카보스 4강이 적혀 있습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"ATP 공식 바이오에 따르면 2019년 US오픈에서 예선을 통과해 4회전(16강)까지 올랐습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2024년 3월의 49위입니다. 롤랑가로스와 호주오픈 공식 페이지도 최고 순위를 49위로 표기합니다."}]}
    },
    'aleksandar-vukic': {
        name: "알렉산다르 부키치", nameEn: 'Aleksandar Vukic', country: 'Australia', countryFlag: '🇦🇺', image: '/images/players/aleksandar-vukic.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "알렉산다르 부키치는 호주 시드니 출생의 오른손잡이 선수입니다. 미국 일리노이대학교에서 올아메리칸에 세 번 뽑혔고, 2023년 애틀랜타에서 첫 ATP 투어 결승에 올라 같은 해 8월 단식 최고 48위를 기록했습니다. 그랜드슬램 최고 성적은 2025년 호주오픈 3회전입니다.",
        detailedProfile: {"oneLineSummary":"호주 시드니 출신으로 2023년 애틀랜타에서 첫 ATP 투어 결승에 올랐고 단식 최고 순위는 48위입니다.","whyNotable":"<p>알렉산다르 부키치(Aleksandar Vukic)는 호주 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/32829-a.vukic\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>에 따르면 시드니 출생, 키 1.87m, 오른손잡이이고, <a href=\"https://ausopen.com/players/australia/aleksandar-vukic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>에는 키 188cm로 나옵니다. 백핸드 형태는 두 페이지 모두 적지 않았습니다.</p><p><a href=\"https://www.atptour.com/en/players/aleksandar-vukic/v832/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)에 따르면 2015~2018년 미국 일리노이대학교에서 뛰며 올아메리칸에 세 번 뽑혔고, 2023년 애틀랜타에서 첫 ATP 투어 결승에 오른 뒤 같은 해 8월 단식 최고 48위에 올랐습니다.</p>","playStyle":"<p>공식 자료가 부키치의 경기 방식을 따로 평가하지 않아, 이 페이지는 서비스 속도나 능력치 점수 같은 수치를 싣지 않았습니다. 확인된 신체 정보는 오른손잡이, 키 1.87m(롤랑가로스 페이지)·188cm(호주오픈 페이지)입니다.</p><h3>관전 메모표 (편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 메모표\" tabindex=\"0\"><table><caption>경기를 볼 때 직접 채우는 메모표(편집부 제안, 선수 분석 결과가 아님)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">첫 서비스 포인트</th><td>첫 서비스가 들어간 포인트의 득실</td></tr><tr><th scope=\"row\">세컨드 서비스 포인트</th><td>세컨드 서비스 포인트의 득실</td></tr><tr><th scope=\"row\">브레이크 포인트</th><td>만든 횟수와 살린 횟수</td></tr></tbody></table></div><p>위 표는 관전용 편집부 제안이며, 이 선수의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/aleksandar-vukic/v832/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)의 주요 기록입니다.</p><ul><li>2015~2018년: 일리노이대학교, 올아메리칸 3회</li><li>2020년 3월: 처음 세계 200위 안에 듦</li><li>2021·2022년: 샴페인 챌린저 결승 진출</li><li>2022년: 벵갈루루-2 챌린저 우승</li><li>2023년: 부산 챌린저 우승, 5월 첫 톱100, 애틀랜타 첫 ATP 투어 결승, 8월 최고 48위</li><li>2024년: 이스트본에 럭키 루저로 들어가 두 번째 ATP 4강, 상하이 마스터스에서 예선을 통과해 세계 9위 루드(Ruud)를 꺾고(바이오는 커리어 최대 승리라고 적음) 3회전 진출</li></ul><p><a href=\"https://www.atptour.com/en/news/fritz-vukic-atlanta\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2023년 7월 30일)</a>에 따르면 애틀랜타 결승에서는 테일러 프리츠(Taylor Fritz)에게 5-7, 7-6(5), 4-6으로 졌습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"부키치 그랜드슬램 단식 본선 최고 성적\" tabindex=\"0\"><table><caption>알렉산다르 부키치 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전</td><td>2020·2024~2026년</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2023~2025년</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2023~2026년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/32829-a.vukic\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록(2020~2026년). 호주오픈 3회전(2025년)은 <a href=\"https://ausopen.com/players/australia/aleksandar-vukic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>에도 같은 내용으로 나옵니다.</p>","fanAppeal":"<p>대학 테니스를 마치고 투어에 들어와 20대 후반에 첫 톱100과 첫 투어 결승을 기록한 선수입니다. 홈 대회인 호주오픈에서는 2025년 처음 3회전에 올랐습니다(<a href=\"https://ausopen.com/players/australia/aleksandar-vukic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>).</p>","recentForm":"<p><a href=\"https://www.rolandgarros.com/en-us/players/32829-a.vukic\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 2026년 단식 기록은 호주오픈·롤랑가로스·윔블던·US오픈 모두 1회전입니다. <a href=\"https://ausopen.com/players/australia/aleksandar-vukic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>(2026년 10월 23일 멜버른 시각 갱신)에는 단식 116위로 나옵니다. 은퇴 발표는 공식 자료에서 찾지 못했습니다.</p>","faq":[{"question":"알렉산다르 부키치의 최고 순위는?","answer":"ATP 공식 바이오에 따르면 2023년 8월의 48위입니다."},{"question":"ATP 투어에서 우승한 적이 있나요?","answer":"롤랑가로스 공식 선수 페이지 기준 ATP 투어 단식 우승은 없습니다. 2023년 애틀랜타에서 결승에 올라 테일러 프리츠에게 졌습니다. 챌린저 대회는 2022년 벵갈루루-2, 2023년 부산에서 우승했습니다."},{"question":"그랜드슬램 최고 성적은?","answer":"2025년 호주오픈 3회전입니다. 윔블던은 2회전, 롤랑가로스와 US오픈은 1회전이 최고입니다."},{"question":"이름은 알렉산더인가요, 알렉산다르인가요?","answer":"공식 표기는 Aleksandar Vukic입니다. 이 페이지는 원어 발음에 가까운 알렉산다르 부키치로 적었습니다."}]}
    },
    'yoshihito-nishioka': {
        name: '요시히토 니시오카', nameEn: 'Yoshihito Nishioka', country: 'Japan', countryFlag: '🇯🇵', image: '/images/players/yoshihito-nishioka.png', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: '일본의 왼손잡이 테크니션. 작은 신장의 약점을 엄청난 스피드와 지능적인 경기 운영, 그리고 끈질긴 수비로 극복하며 투어 타이틀을 획득했습니다.',
        detailedProfile: {
            oneLineSummary: '170cm의 콤플렉스를 극복한 "일본 테니스의 작은 거인", 스피드와 전략으로 거인들을 쓰러뜨리는 지능형 파이터.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🧠 "코트 위의 체스 마스터"</div>
                    <p>신장 170cm는 투어 최단신 선수가 살아남기 힘든 조건입니다. 하지만 니시오카는 상대의 수를 미리 읽는 <strong>예측 능력</strong>과 코트 전체를 누비는 <strong>스피드</strong>로 이를 극복했습니다. 니시코리 케이 이후 일본 테니스를 지탱하는 대들보이며, 2022년 서울 코리아 오픈 우승으로 한국 팬들에게도 친숙합니다.</p>
                </div>
                <p>파워가 부족해도 타이밍과 코스 공략만으로 승리할 수 있다는 것을 증명하는 교과서 같은 선수입니다.</p>
            `,
            playStyle: `
                <p><strong>"카운터 펀처 & 배드민턴 풋워크"</strong></p>
                <p>빠른 발을 이용해 상대의 공격을 끈질기게 받아넘기다가, 상대의 밸런스가 무너진 틈을 타 역습을 가합니다. 문볼(Moonball)을 섞어 템포를 조절하는 능력도 탁월합니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🇯🇵 니시오카의 3가지 "생존 무기"</div>
                    <ul class="list-disc pl-5 my-0 space-y-2">
                        <li><strong>예측력:</strong> 상대 폼만 보고 공의 방향을 읽어 미리 움직입니다. 수비 범위가 넓어 보이는 이유입니다.</li>
                        <li><strong>탑스핀 로브:</strong> 네트 앞에 나온 장신 선수들의 키를 넘기는 로브 샷은 그의 전매특허입니다.</li>
                        <li><strong>왼손 포핸드:</strong> 각도 깊은 왼손 포핸드로 상대를 코트 밖으로 끌어냅니다.</li>
                    </ul>
                </div>
            `,
            hexagonStats: [
                { name: '이동 (Movement)', score: 9.5, description: '투어 최고 수준의 민첩성.' },
                { name: '전술 (Tactics)', score: 9.5, description: '상대 약점을 파고드는 스마트함.' },
                { name: '멘탈 (Mental)', score: 8, description: '승부욕이 강함.' },
                { name: '백핸드 (Backhand)', score: 7.5, description: '안정적인 수비 중심.' },
                { name: '포핸드 (Forehand)', score: 7.5, description: '코스 공략이 좋음.' },
                { name: '서브 (Serve)', score: 6, description: '신체적 한계로 위력이 약함.' }
            ],
            growthStory: `
                <p>일본 미에현 출신으로, 아버지가 테니스 코치였습니다. 어릴 때부터 체격적인 불리함을 극복하기 위해 빠른 발과 전술 훈련에 집중했습니다. 2014년 아시안 게임 금메달로 병역 혜택을 받았고, 프로 무대에서도 꾸준히 성적을 내고 있습니다.</p>
            `,
            signatureMatch: {
                title: '2022 유진투자증권 코리아 오픈 결승',
                date: '2022. 10. 02',
                description: '데니스 샤포발로프를 상대로 2-0 완승을 거두며 통산 2번째 투어 우승을 차지했습니다. 파워 히터인 샤포발로프를 끈질긴 수비로 자멸하게 만든, 니시오카 스타일의 정점을 보여준 경기였습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">📺 "유튜버 요시"</div>
                    <p>유튜브 채널을 활발하게 운영하며 투어 선수들의 비하인드 스토리나 라 locker room 모습 등을 공개합니다. 팬들과의 소통에 적극적입니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"아시아 No.1 경쟁"</strong></p>
                <p>2024년 애틀랜타 오픈 우승을 차지하며 투어 3승째를 기록했습니다. 30대 가까운 나이에도 여전히 기량이 발전하고 있음을 증명했습니다.</p>
            `,
            faq: [
                {
                    question: '키가 정말 170cm인가요?',
                    answer: '프로필상 170cm이지만, 실제로는 조금 더 작다는 이야기도 있습니다. 거구들이 즐비한 테니스 코트에서 그가 서 있는 것만으로도 눈에 띕니다.'
                },
                {
                    question: '니시코리와 비교하면 어떤가요?',
                    answer: '니시코리가 공격적인 재능이 더 뛰어나다면, 니시오카는 수비와 활동량으로 승부하는 스타일입니다. 둘 다 일본 테니스의 영웅입니다.'
                },
                {
                    question: '형도 선수인가요?',
                    answer: '네, 형 니시오카 야스오도 테니스 선수 출신 코치입니다. 테니스 가족입니다.'
                }
            ]
        }
    },
    'alexander-shevchenko': {
        name: '알렉산더 셰브첸코', nameEn: 'Alexander Shevchenko', country: 'Kazakhstan', countryFlag: '🇰🇿', image: '/images/players/alexander-shevchenko.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "알렉산더 셰브첸코(ATP 표기 Aleksandr Shevchenko)는 러시아 로스토프나도누에서 태어난 카자흐스탄 소속 오른손잡이 선수입니다. ITF와 챌린저 대회 우승을 거쳐 2023년 4월 첫 톱100에 들었고, 같은 해 메스에서 첫 ATP 투어 결승에 올랐습니다. 단식 최고 순위는 2024년 2월 45위입니다.",
        detailedProfile: {"oneLineSummary":"카자흐스탄 소속 선수로, 2023년 메스에서 첫 ATP 투어 결승에 올랐고 단식 최고 순위는 45위입니다.","whyNotable":"<p>알렉산더 셰브첸코는 카자흐스탄 소속 선수입니다. ATP 공식 사이트는 이름을 Aleksandr Shevchenko로, 롤랑가로스 공식 사이트는 Alexander Shevchenko로 적습니다. <a href=\"https://www.rolandgarros.com/en-us/players/42494-a.shevchenko\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>와 <a href=\"https://ausopen.com/players/alexander-shevchenko\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>에 따르면 출생지는 러시아 로스토프나도누, 오른손잡이이며 키는 롤랑가로스 페이지 1.87m, 호주오픈 페이지 188cm입니다. 백핸드 형태는 두 페이지 모두 적지 않았습니다.</p><p><a href=\"https://www.atptour.com/en/players/alexander-shevchenko/s0h2/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)에 따르면 2023년 바젤에서 매치 포인트 2개를 막고 세계 9위 프리츠(Fritz)를 꺾어 첫 톱10 승리를 거뒀고, 같은 해 메스에서 첫 ATP 투어 결승에 올랐습니다.</p>","playStyle":"<p><a href=\"https://www.atptour.com/en/news/shevchenko-madrid-2024-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2024년 4월 25일)</a>에 따르면 10살 때 가족 스키 여행지인 오스트리아 키츠뷔엘에서 귄터 브레스닉(Gunther Bresnik) 아카데미의 체력 코치를 만난 것이 계기가 되어 브레스닉에게 배우기 시작했고, 기사 시점 전년도까지 거의 커리어 내내 함께했습니다. 공식 자료가 경기 방식을 따로 평가하지 않아, 이 페이지는 스타일 평가나 능력치 점수를 싣지 않았습니다.</p><h3>관전 메모표 (편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 메모표\" tabindex=\"0\"><table><caption>경기를 볼 때 직접 채우는 메모표(편집부 제안, 선수 분석 결과가 아님)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">첫 서비스 포인트</th><td>첫 서비스가 들어간 포인트의 득실</td></tr><tr><th scope=\"row\">세컨드 서비스 포인트</th><td>세컨드 서비스 포인트의 득실</td></tr><tr><th scope=\"row\">브레이크 포인트</th><td>만든 횟수와 살린 횟수</td></tr></tbody></table></div><p>위 표는 관전용 편집부 제안이며, 이 선수의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/alexander-shevchenko/s0h2/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)의 주요 기록입니다.</p><ul><li>ITF 월드 테니스 투어 우승: 2020년 모나스티르, 2021년 트빌리시·벨레녜, 2022년 안탈리아</li><li>2022년: 3월 톱300, 6월 톱200, 브라티슬라바 챌린저에서 한 세트도 잃지 않고 첫 챌린저 우승</li><li>2023년: 4월 첫 톱100, 바르셀로나에서 ATP 투어 첫 승, 롤랑가로스에서 오테(Otte)를 꺾고 그랜드슬램 첫 승, 바젤 8강, 메스 첫 투어 결승, 테네리페-1 챌린저 우승</li><li>2024년: 로테르담에서 세계 7위 루네(Rune)를 꺾고 8강, 2월 최고 45위</li><li>2025년 청두 4강, 2026년 그슈타드 4강</li></ul><div class=\"table-wrapper\" role=\"region\" aria-label=\"셰브첸코 그랜드슬램 단식 본선 최고 성적\" tabindex=\"0\"><table><caption>알렉산더 셰브첸코 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2026년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2023~2025년</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2023~2026년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2024년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/42494-a.shevchenko\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록(2023~2026년). 호주오픈 2회전(2026년)은 <a href=\"https://ausopen.com/players/alexander-shevchenko\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>에도 같은 내용으로 나옵니다.</p>","fanAppeal":"<p>스키 여행에서 시작된 아카데미 입문 이야기(<a href=\"https://www.atptour.com/en/news/shevchenko-madrid-2024-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>)처럼, 선수 경력의 출발점이 독특한 사례입니다. 투어에서는 ITF·챌린저 대회를 차례로 거쳐 톱100에 올랐습니다.</p>","recentForm":"<p><a href=\"https://ausopen.com/players/alexander-shevchenko\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>(2026년 12월 9일 멜버른 시각 갱신)에 단식 102위로 나옵니다. <a href=\"https://www.rolandgarros.com/en-us/players/42494-a.shevchenko\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 2026년 단식 기록은 호주오픈 2회전, 롤랑가로스·윔블던·US오픈 1회전이고, <a href=\"https://www.atptour.com/en/players/alexander-shevchenko/s0h2/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>에는 2026년 그슈타드 4강이 적혀 있습니다. 은퇴 발표는 공식 자료에서 찾지 못했습니다.</p>","faq":[{"question":"알렉산더 셰브첸코의 최고 순위는?","answer":"ATP 공식 바이오에 따르면 2024년 2월의 45위입니다."},{"question":"ATP 투어 우승이 있나요?","answer":"롤랑가로스 공식 선수 페이지 기준 ATP 투어 단식 우승은 없습니다. 2023년 메스에서 결승에 올랐고, 챌린저 대회는 2022년 브라티슬라바와 2023년 테네리페-1에서 우승했습니다."},{"question":"어느 나라 선수인가요?","answer":"롤랑가로스와 호주오픈 공식 페이지 모두 카자흐스탄 소속으로 표기하고, 출생지는 러시아 로스토프나도누로 적고 있습니다. 소속을 바꾼 시기는 확인한 공식 자료에 나오지 않습니다."},{"question":"그랜드슬램 최고 성적은?","answer":"네 대회 중 호주오픈(2026), 롤랑가로스(2023~2025), US오픈(2024)에서 2회전이 최고이고, 윔블던은 1회전입니다."}]}
    },
    'rinky-hijikata': {
        name: '린키 히지카타', nameEn: 'Rinky Hijikata', country: 'Australia', countryFlag: '🇦🇺', image: '/images/players/rinky-hijikata.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "호주 시드니 출신의 오른손잡이 선수입니다. ATP 투어 복식 결승에 다섯 번 올라 두 번 정상에 섰습니다: 2023년 호주오픈 남자 복식(제이슨 큐블러와)과 2023년 10월 도쿄(맥스 퍼셀과) 타이틀, 2023년 델레이비치(리스 스톨더와)·2024년 댈러스(윌리엄 블럼버그와)·2025년 윔블던(다비드 펠과) 결승 진출입니다. 단식에서는 2023년 US오픈 4회전, 2026년 파리 마스터스 1000 8강 기록이 있습니다(ATP·롤랑가로스 공식 자료).",
        detailedProfile: {"oneLineSummary":"ATP 투어 복식 결승 5회(2023 호주오픈·도쿄 타이틀)와 2026년 파리 마스터스 8강 기록을 가진 호주 선수.","whyNotable":"<p>린키 히지카타(Rinky Hijikata)는 호주 시드니 출신 선수입니다(<a href=\"https://www.rolandgarros.com/en-us/players/41202-r.hijikata\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>). 같은 페이지는 오른손잡이, 키 1.77m로 적고 백핸드 형태는 적지 않습니다.</p><h3>ATP 투어 복식 결승 (타이틀 2, 결승 진출 3)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"린키 히지카타 ATP 투어 복식 결승\" tabindex=\"0\"><table><caption>린키 히지카타 ATP 투어 복식 결승(2026년 12월 19일 확인, ATP 공식 기사 기준)</caption><thead><tr><th scope=\"col\">연도·대회</th><th scope=\"col\">파트너</th><th scope=\"col\">결과</th></tr></thead><tbody><tr><th scope=\"row\">2023년 1월 호주오픈</th><td>제이슨 큐블러(Jason Kubler)</td><td>우승</td></tr><tr><th scope=\"row\">2023년 2월 델레이비치</th><td>리스 스톨더(Reese Stalder)</td><td>결승 진출, 마르셀로 아레발로·장쥘리앵 로예르(Marcelo Arevalo/Jean-Julien Rojer)에게 3-6, 4-6 패</td></tr><tr><th scope=\"row\">2023년 10월 도쿄</th><td>맥스 퍼셀(Max Purcell)</td><td>우승, 결승에서 제이미 머리·마이클 비너스(Jamie Murray/Michael Venus)에게 6-4, 6-1 승리</td></tr><tr><th scope=\"row\">2024년 2월 댈러스</th><td>윌리엄 블럼버그(William Blumberg)</td><td>결승 진출, 맥스 퍼셀·조던 톰프슨(Max Purcell/Jordan Thompson)에게 4-6, 6-2, [8-10] 패</td></tr><tr><th scope=\"row\">2025년 7월 윔블던</th><td>다비드 펠(David Pel)</td><td>결승 진출, 줄리언 캐시·로이드 글래스풀(Julian Cash/Lloyd Glasspool)에게 2-6, 6-7(3) 패</td></tr></tbody></table></div><p>근거: 호주오픈 타이틀은 <a href=\"https://www.atptour.com/en/players/rinky-hijikata/h0bh/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(큐블러와 처음 짝을 이뤄 1번 시드 쿨호프/스쿱스키를 꺾음), 델레이비치는 <a href=\"https://www.atptour.com/en/news/arevalo-rojer-delray-beach-2023-doubles-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2023년 2월 19일)</a>, 도쿄는 <a href=\"https://www.atptour.com/en/news/tokyo-antwerp-stockholm-2023-doubles-finals\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2023년 10월 22일)</a>, 댈러스는 <a href=\"https://www.atptour.com/en/news/cordoba-dallas-marseille-2024-week-6-doubles-report\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2024년 2월 12일)</a>, 윔블던은 <a href=\"https://www.atptour.com/en/news/cash-glasspool-wimbledon-2025-doubles-title\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2025년 7월 12일)</a>입니다. 2023년 10월 도쿄 기사가 적은 당시 투어 복식 결승 전적 2승 1패는 호주오픈·도쿄 타이틀과 델레이비치 결승을 합친 것입니다. <a href=\"https://www.rolandgarros.com/en-us/players/41202-r.hijikata\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 페이지</a>도 투어 타이틀을 단식 0개, 복식 2개로 표시합니다.</p><h3>순위</h3><ul><li>최고 단식 순위: 롤랑가로스 공식 페이지 기준 58위(2026년 12월 19일 확인, 날짜 표기 없음). 2026년 8월에 갱신된 <a href=\"https://www.atptour.com/en/players/rinky-hijikata/h0bh/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>는 62위(2024년 8월)로 적어 2026년 11월 파리 8강 이전 기준입니다.</li><li>최고 복식 순위: 23위(롤랑가로스 공식 페이지, 날짜 표기 없음).</li></ul>","playStyle":"<p>이 페이지는 히지카타의 경기 방식을 점수로 매기지 않습니다. 공식 자료에 나온 내용만 옮깁니다.</p><ul><li><a href=\"https://www.atptour.com/en/players/rinky-hijikata/h0bh/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>: 본인이 꼽은 가장 좋아하는 샷은 포핸드, 코트는 하드코트, 대회는 호주오픈입니다. 어릴 때 우상은 레이튼 휴이트와 니시코리 게이였다고 적혀 있습니다.</li><li><a href=\"https://www.atptour.com/en/news/hijikata-paris-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 11월 ATP 기사</a>에서 본인은 라켓 줄을 조금 바꾼 뒤 서비스와 포핸드가 많이 좋아졌다고 느끼며, 올해는 자기 방식대로 경기를 풀어 가는 경우가 많아졌다고 말했습니다. 선수 본인의 평가입니다.</li><li>ATP 바이오는 2023년 스헤르토헨보스에서 한 세트를 먼저 내주고 역전한 경기를 세 번 치르며 첫 ATP 투어 4강에 올랐다고 적습니다.</li></ul><h3>경기를 볼 때 확인할 질문 (편집부 정리)</h3><ul><li>첫 세트를 내준 뒤 2세트 첫 서비스 게임에서 무엇을 바꾸는가?</li><li>단식과 복식에서 포인트를 끝내는 위치가 어떻게 다른가?</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"린키 히지카타 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>린키 히지카타 그랜드슬램 최고 성적(2026년 12월 19일 확인, 롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 최고 성적(연도)</th><th scope=\"col\">복식 최고 성적(연도)</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전(2023, 2026)</td><td>우승(2023)</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전(2024, 2025, 2026)</td><td>2회전(2024)</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전(2025)</td><td>결승 진출(2025)</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전(2023)</td><td>2회전(2024)</td></tr></tbody></table></div><p><a href=\"https://www.rolandgarros.com/en-us/players/41202-r.hijikata\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 페이지</a>의 그랜드슬램 표는 2022~2026년을 보여 줍니다. ATP 바이오에 따르면 2023년 호주오픈에서 한프만(Hanfmann)에게 두 세트를 먼저 내준 뒤 역전해 그랜드슬램 본선 첫 단식 승리를 거뒀습니다.</p><h3>대학에서 투어까지</h3><ul><li>주니어 세계 9위 출신(ATP 바이오).</li><li>2020~2021년 노스캐롤라이나대(UNC)에서 뛰었고 2학년 때 올아메리칸에 뽑힌 뒤 프로로 전향했습니다(ATP 바이오).</li><li>호주에서 챌린저 단식 4회 우승: 플레이포드 2022·2024·2025년, 버니 2023년(ATP 바이오).</li></ul><h3>복식 커리어 요약</h3><p>2023년 1월 호주오픈에서 제이슨 큐블러와 첫 그랜드슬램 복식 타이틀을 땄고, 한 달 뒤 델레이비치에서 리스 스톨더와 결승에 올랐습니다. 같은 해 10월 도쿄에서는 맥스 퍼셀과 두 번째 투어 복식 타이틀을 땄습니다. 2024년 2월 댈러스에서는 윌리엄 블럼버그와 결승에 올라 매치 타이브레이크 끝에 퍼셀·톰프슨에게 졌고, 2025년 윔블던에서는 다비드 펠과 결승에 올랐습니다(각 ATP 기사, 위 표 참고). 2026년 10월 도쿄에서는 와일드카드로 우에스기 카이토(Kaito Uesugi)와 출전해 4강에서 졌습니다(<a href=\"https://www.atptour.com/en/news/china-tokyo-2026-doubles-rolling-report\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 10월 5일</a>). 롤랑가로스 공식 페이지 기준 최고 복식 순위는 23위입니다.</p>","signatureMatch":{"title":"2026 파리 2회전 vs 노박 조코비치","date":"2026년 11월","description":"예선을 거쳐 올라온 세계 83위 히지카타가 노박 조코비치에게 2-6, 6-3, 6-3으로 이겨 3회전에 오른 경기입니다. ATP 기사는 2시간 13분 경기였고, 세 번째 맞대결에서 거둔 첫 승리이며, 3세트에 맞은 브레이크 포인트 세 개를 모두 막았다고 적었습니다. 히지카타는 이 대회에서 8강까지 올랐습니다. 영상을 볼 때는 그 세 브레이크 포인트에서 첫 서비스가 들어갔는지 살펴보세요.","sourceUrl":"https://www.atptour.com/en/news/djokovic-hijikata-paris-2026-wednesday"},"fanAppeal":"<p>2026년 11월 ATP 기사에 따르면 히지카타의 Top 20 상대 승리 네 번은 모두 2026년에 나왔습니다. 그중 하나가 <a href=\"/players/novak-djokovic\">노박 조코비치</a>에게 거둔 승리입니다. 본인도 이번 시즌이 지금까지 가장 좋은 수준이라고 말했습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li>2026년 인디언웰스 4회전, 퀸스클럽 8강에 모두 예선 통과자로 올랐습니다(<a href=\"https://www.atptour.com/en/news/hijikata-paris-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 11월 4일</a>).</li><li>2026년 파리 마스터스 1000: 예선 통과자로 출전해 2회전에서 노박 조코비치를 2-6, 6-3, 6-3으로 이겼고(<a href=\"https://www.atptour.com/en/news/djokovic-hijikata-paris-2026-wednesday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 11월 4일</a>), 이어 토마스 마르틴 에체베리(Tomas Martin Etcheverry)를 2-6, 6-3, 7-5로 꺾고 처음으로 마스터스 1000 8강에 올랐습니다. ATP는 2021년 위고 가스통 이후 처음 파리 8강에 오른 예선 통과자라고 적었습니다(<a href=\"https://www.atptour.com/en/news/shelton-rinderknech-paul-halys-paris-2026-thursday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 11월 5일</a>).</li><li>8강에서는 뤼카 반 아슈(Luca Van Assche)에게 4-6, 7-6(4), 5-7로 졌습니다(<a href=\"https://www.atptour.com/en/news/shelton-paul-paris-2026-qf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 11월 6일</a>).</li><li>2026년 그랜드슬램 단식: 호주오픈 2회전, 롤랑가로스·윔블던·US오픈 1회전(롤랑가로스 공식 페이지).</li></ul><p>롤랑가로스 공식 페이지는 2026년 12월 19일 확인 시점에 현재 단식 순위를 64위로 표시합니다. 이 페이지가 연 공식 자료에는 은퇴나 장기 휴식 발표가 없습니다.</p>","faq":[{"question":"히지카타의 투어 타이틀과 결승 기록은 어떻게 되나요?","answer":"ATP 투어 단식 타이틀은 없고, 복식 결승에 다섯 번 올라 두 번 정상에 섰습니다. 타이틀은 2023년 호주오픈 남자 복식(제이슨 큐블러와)과 2023년 도쿄(맥스 퍼셀과)입니다. 2023년 델레이비치(리스 스톨더와, 아레발로/로예르에게 3-6, 4-6 패), 2024년 댈러스(윌리엄 블럼버그와, 퍼셀/톰프슨에게 4-6, 6-2, [8-10] 패), 2025년 윔블던(다비드 펠과, 캐시/글래스풀에게 2-6, 6-7(3) 패)에서는 결승에서 졌습니다(ATP 기사, 롤랑가로스 공식 페이지)."},{"question":"단식 그랜드슬램 최고 성적은요?","answer":"2023년 US오픈 4회전입니다. 호주오픈은 2023년과 2026년 2회전, 윔블던은 2025년 2회전, 롤랑가로스는 2024~2026년 1회전이 최고 기록입니다(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)."},{"question":"2026년 파리에서는 어디까지 갔나요?","answer":"예선 통과자로 출전해 노박 조코비치와 토마스 마르틴 에체베리를 이기고 처음으로 마스터스 1000 8강에 올랐고, 8강에서 뤼카 반 아슈에게 4-6, 7-6(4), 5-7로 졌습니다(ATP 기사, 2026년 11월)."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"2026년 12월 19일 확인한 롤랑가로스 공식 페이지는 최고 단식 58위, 최고 복식 23위로 표시합니다. 2026년 8월에 갱신된 ATP 바이오는 단식 62위(2024년 8월)로 적어, 파리 8강 이전 기준입니다."},{"question":"어느 대학을 다녔나요?","answer":"ATP 바이오에 따르면 2020~2021년 노스캐롤라이나대에서 뛰었고 2학년 때 올아메리칸에 뽑혔습니다."}]}
    },
    'botic-van-de-zandschulp': {
        name: '보틱 반 더 잔츠슐프', nameEn: 'Botic van de Zandschulp', country: 'Netherlands', countryFlag: '🇳🇱', image: '/images/players/botic-van-de-zandschulp.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "네덜란드의 ATP 선수입니다. 2021년 예선 통과자로 US오픈 8강에 올랐고, 2022년 8월 커리어 최고 22위를 기록했습니다. 2024년 US오픈에서 알카라스를 이겼고, 2026년 US오픈에서 두 번째 메이저 8강에 올랐습니다.",
        detailedProfile: {"oneLineSummary":"2021년과 2026년 US오픈 8강에 오른 네덜란드 선수로, ATP 커리어 최고 순위는 22위(2022년 8월)입니다.","whyNotable":"<p>보틱 반 더 잔츠슐프(Botic van de Zandschulp)는 네덜란드의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/30238-b.van%20de%20zandschulp\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 네덜란드 바게닝겐(Wageningen), 키를 1.9m, 오른손잡이로 적고 있습니다(<a href=\"https://ausopen.com/players/netherlands/botic-van-de-zandschulp\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a>은 키를 191cm로 표기). 공식 프로필들은 백핸드 형태를 따로 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/botic-van%20de%20zandschulp/v812/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>가 정리한 주요 기록은 다음과 같습니다.</p><ul><li>2021년 US오픈: 예선을 거쳐 8강. ATP는 오픈 시대 남자 예선 통과자로는 세 번째 8강이며, 2004년 이후 네덜란드 남자 선수의 첫 메이저 8강이라고 적었습니다. 8강에서 다닐 메드베데프(Daniil Medvedev)에게 졌습니다.</li><li>2022년: 뮌헨에서 첫 ATP 투어 결승 진출. 같은 해 8월 커리어 최고 22위.</li><li>2023년: 뮌헨 두 번째 결승 진출, 홀거 루네(Holger Rune)에게 졌습니다.</li><li>2024년: US오픈 2회전에서 당시 3위 카를로스 알카라스(Carlos Alcaraz)를 이겼고, ATP는 이를 커리어 최대 승리로 적었습니다. 같은 해 데이비스컵 파이널스에서 라파엘 나달(Rafael Nadal)을 이겨 네덜란드의 첫 데이비스컵 결승 진출에 힘을 보탰습니다.</li></ul><p>2026년 9월 <a href=\"https://www.atptour.com/en/news/five-things-to-know-about-botic-van-de-zandschulp-us-open-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>에 따르면 그는 2026년 US오픈에서 두 번째 메이저 8강에 올랐습니다. <a href=\"https://www.usopen.org/en_US/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 US오픈 공식 대진표</a>상 8강 상대는 알렉산더 즈베레프(Alexander Zverev)였고 거기서 대회를 마쳤습니다.</p>","playStyle":"<p>공식 자료가 그의 경기 방식을 수치로 평가한 내용은 찾지 못했기 때문에, 이 페이지는 능력치 점수를 싣지 않습니다. 대신 기록에서 확인되는 특징만 정리합니다(편집부 정리).</p><ul><li>메이저에서 긴 경기를 버틴 기록이 있습니다. 2026년 US오픈 4회전에서 아르튀르 제아(Arthur Gea)를 상대로 매치포인트를 막고 5시간 13분 경기를 이겼다고 <a href=\"https://www.atptour.com/en/news/five-things-to-know-about-botic-van-de-zandschulp-us-open-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>가 전합니다.</li><li>상위 선수를 꺾은 경기가 여럿입니다. ATP 바이오는 2022년 캐스퍼 루드(Casper Ruud, 당시 7위), 2023년 테일러 프리츠(Taylor Fritz, 당시 10위), 2024년 알카라스(당시 3위)전 승리를 적고 있습니다.</li></ul><p>동호인 관전 팁(편집부 정리): 5세트 경기에서 세트별로 첫 서비스 게임을 지키는지, 타이브레이크에서 누가 먼저 미니 브레이크를 내는지 메모해 보면 긴 경기의 흐름을 읽는 연습이 됩니다.</p>","growthStory":"<p>메이저 본선까지 예선을 거쳐 올라온 선수입니다. ATP 바이오는 그가 2021년 메이저 예선에서 11승 1패를 거두며 호주오픈, 롤랑가로스, US오픈 본선에 올랐다고 적고 있습니다. 같은 해 US오픈 8강을 계기로 이름을 알렸고, 이듬해 커리어 최고 22위에 올랐습니다.</p><p>아래 표는 공식 자료에서 확인한 메이저 단식 최고 성적입니다.</p><div class=\"table-wrapper\"><table><caption>보틱 반 더 잔츠슐프 그랜드슬램 단식 최고 성적 (2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전 (2022, 2026)</td><td><a href=\"https://ausopen.com/players/netherlands/botic-van-de-zandschulp\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전 (2022)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/30238-b.van%20de%20zandschulp\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a></td></tr><tr><th scope=\"row\">윔블던</th><td>4회전 (2022, 라파엘 나달에게 패)</td><td><a href=\"https://www.wimbledon.com/en_GB/scores/draws/2022_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2022 윔블던 공식 대진표</a></td></tr><tr><th scope=\"row\">US오픈</th><td>8강 (2021, 2026)</td><td><a href=\"https://www.atptour.com/en/players/botic-van%20de%20zandschulp/v812/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>, <a href=\"https://www.usopen.org/en_US/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 US오픈 대진표</a></td></tr></tbody></table></div>","recentForm":"<p><a href=\"https://ausopen.com/players/netherlands/botic-van-de-zandschulp\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a>은 2026년 10월 21일 기준 단식 순위를 38위로, <a href=\"https://www.rolandgarros.com/en-us/players/30238-b.van%20de%20zandschulp\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a>은 날짜 표기 없이 40위로 적고 있습니다. 순위는 매주 바뀌므로 경기 전에 공식 프로필에서 다시 확인하세요.</p><p>2026년 메이저 성적은 호주오픈 3회전, 롤랑가로스 1회전, 윔블던 2회전(로만 사피울린 Roman Safiullin에게 패), US오픈 8강입니다(각 대회 공식 프로필·대진표 기준).</p>","faq":[{"question":"이름은 어떻게 읽나요?","answer":"영문 표기는 Botic van de Zandschulp입니다. 국내 매체에서는 반 더 잔츠슐프, 반 데 잔드스휠프 등 여러 표기가 쓰이며 모두 같은 선수입니다."},{"question":"알카라스를 이긴 경기는 언제였나요?","answer":"ATP 공식 바이오에 따르면 2024년 US오픈 2회전에서 당시 세계 3위 카를로스 알카라스를 이겼고, ATP는 이를 그의 커리어 최대 승리로 적었습니다."},{"question":"메이저 최고 성적은 무엇인가요?","answer":"US오픈 8강입니다. 2021년에는 예선 통과자로, 2026년에는 본선 직행으로 8강에 올랐습니다(ATP 바이오, 2026 US오픈 공식 대진표)."},{"question":"ATP 투어 우승이 있나요?","answer":"ATP 공식 바이오는 2022년과 2023년 뮌헨 결승 진출을 적고 있지만 투어 우승은 적고 있지 않습니다."}]}
    },
    'yannick-hanfmann': {
        name: '야닉 한프만', nameEn: 'Yannick Hanfmann', country: 'Germany', countryFlag: '🇩🇪', image: '/images/players/yannick-hanfmann.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "독일 카를스루에 출신의 오른손잡이 ATP 선수(키 1.93m)입니다. 미국 USC에서 대학 테니스를 했고, 2017년 그슈타드·2020년 키츠뷔엘·2026년 산티아고에서 ATP 투어 단식 결승에 올랐으며, 커리어 최고 단식 순위는 2023년 7월의 45위입니다(ATP·롤랑가로스 공식 자료).",
        detailedProfile: {"oneLineSummary":"독일 카를스루에 출신, ATP 투어 단식 결승 3회(2017 그슈타드·2020 키츠뷔엘·2026 산티아고)를 기록한 야닉 한프만.","whyNotable":"<p>야닉 한프만(Yannick Hanfmann)은 독일 카를스루에 출신의 오른손잡이 선수이며, <a href=\"https://www.rolandgarros.com/en-us/players/22568-y.hanfmann\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.93m로 적고 있습니다.</p><ul><li><a href=\"https://www.atptour.com/en/players/yannick-hanfmann/h997/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)에 따르면 ATP 투어 단식 결승에 세 번 올랐습니다: 2017년 그슈타드, 2020년 키츠뷔엘, 2026년 산티아고. 세 결승 모두 졌고, 롤랑가로스 공식 선수 페이지의 단식 타이틀 수도 0개입니다.</li><li>커리어 최고 단식 순위는 2023년 7월의 45위입니다(ATP 공식 바이오). 복식 최고 순위는 81위입니다(롤랑가로스 공식 선수 페이지).</li><li>ATP 공식 바이오는 챌린저 단식 타이틀 7개를 적고 있습니다.</li></ul><h3>ATP 투어 단식 결승 기록</h3><p>ATP는 2026년 산티아고 결승 기사에서 한프만이 ATP 투어 결승 세 번을 모두 졌다(0승 3패)고 적었습니다.</p><div class=\"table-wrapper\"><table><caption>야닉 한프만 ATP 투어 단식 결승 (ATP 공식 기사 기준)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">대회</th><th scope=\"col\">결과</th><th scope=\"col\">상대</th><th scope=\"col\">점수</th></tr></thead><tbody><tr><th scope=\"row\">2017</th><td>그슈타드</td><td>결승 패배</td><td>파비오 포니니(Fabio Fognini)</td><td>4-6, 5-7</td></tr><tr><th scope=\"row\">2020</th><td>키츠뷔엘</td><td>결승 패배</td><td>미오미르 케크마노비치(Miomir Kecmanovic)</td><td>4-6, 4-6</td></tr><tr><th scope=\"row\">2026</th><td>산티아고</td><td>결승 패배</td><td>루치아노 다르데리(Luciano Darderi)</td><td>6-7(6), 5-7</td></tr></tbody></table></div><p>출처: <a href=\"https://www.atptour.com/-/media/481bcf096b964a8e95771be2aac91347.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 미디어 노트(그슈타드·키츠뷔엘 결승 상대)</a>, <a href=\"https://www.atptour.com/en/news/kecmanovic-hanfmann-kitzbuhel-2020-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 키츠뷔엘 결승 기사</a>, <a href=\"https://www.atptour.com/en/news/darderi-hanfmann-santiago-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 산티아고 결승 기사</a>. 2017년 그슈타드 결승 점수는 <a href=\"https://swissopengstaad.ch/tournament/about-the-tournament/?lang=en\" target=\"_blank\" rel=\"noopener noreferrer\">스위스 오픈 그슈타드 공식 사이트의 역대 단식 결과</a>(포니니 6-4, 7-5)를 따랐습니다.</p><p>복식에서는 2026년 6월 14일 슈투트가르트(ATP 결승 기사가 '잔디 코트 ATP 250 대회'로 소개)에서 얀레나르트 슈트루프(Jan-Lennard Struff)와 짝을 이뤄 다닐 글린카(Daniil Glinka)·스테파노스 사켈라리디스(Stefanos Sakellaridis) 조를 7-6(2), 3-6, 11-9로 꺾고 ATP 투어 복식 타이틀을 땄습니다. <a href=\"https://www.atptour.com/en/news/hanfmann-struff-stuttgart-2026-doubles-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>는 이 경기가 한프만의 첫 ATP 투어 복식 결승이었다고 적었고, <a href=\"https://www.rolandgarros.com/en-us/players/22568-y.hanfmann\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 복식 타이틀 수는 1개입니다.</p>","playStyle":"<p>이 페이지는 선수의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 기본 정보는 오른손잡이, 키 1.93m입니다(<a href=\"https://www.rolandgarros.com/en-us/players/22568-y.hanfmann\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>).</p><p>ATP 공식 바이오가 꼽은 대표 승리는 2020년 함부르크에서 당시 9위 가엘 몽피스(Gael Monfils)를 꺾은 첫 톱10 승리, 2023년 마요르카에서 당시 5위 스테파노스 치치파스(Stefanos Tsitsipas)를 꺾은 승리입니다. 2023년 로마에서는 첫 마스터스 1000 8강에 올랐습니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/yannick-hanfmann/h997/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 한프만은 2012~2015년 미국 서던캘리포니아대(USC)에서 4년간 대학 테니스를 했고, 그 기간 팀의 NCAA 전국 우승 두 번에 힘을 보탰습니다.</p><ul><li>2017년: 그슈타드에서 첫 ATP 투어 결승</li><li>2018년: 처음으로 톱100 진입</li><li>2020년: 키츠뷔엘에서 두 번째 ATP 투어 결승</li><li>2022년: 호주오픈 예선을 통과해 그랜드슬램 본선 첫 승</li><li>2023년: 커리어 최고 45위(7월)</li><li>2026년: 산티아고에서 세 번째 ATP 투어 결승</li></ul>","fanAppeal":"<p>대학 테니스를 거쳐 프로 투어에 자리 잡은 경로는 한국 동호인에게도 흥미로운 사례입니다. 대학 시절 이야기는 <a href=\"https://www.atptour.com/en/players/yannick-hanfmann/h997/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에서 확인할 수 있습니다. 2026년에는 얀레나르트 슈트루프와 슈투트가르트 복식 타이틀도 땄습니다(ATP 결승 기사).</p>","recentForm":"<p>롤랑가로스 공식 선수 페이지(2026년 12월 2일 저장본)는 현재 단식 순위를 66위로 표시합니다. 2026년 그랜드슬램 단식은 호주오픈 2회전, 롤랑가로스 1회전, 윔블던 2회전, US오픈 1회전이었습니다.</p><div class=\"table-wrapper\"><table><caption>야닉 한프만 그랜드슬램 단식 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2022, 2026</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2023</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2026</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2018, 2021, 2023, 2026</td></tr></tbody></table></div><div class=\"table-wrapper\"><table><caption>야닉 한프만 그랜드슬램 복식 최고 성적 (롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>4강</td><td>2024</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2024</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2023, 2026</td></tr><tr><th scope=\"row\">US오픈</th><td>본선 기록 없음</td><td>-</td></tr></tbody></table></div><p>복식에서는 2024년 호주오픈 4강이 그랜드슬램 최고 성적입니다(<a href=\"https://www.rolandgarros.com/en-us/players/22568-y.hanfmann\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>).</p>","faq":[{"question":"야닉 한프만은 ATP 투어에서 우승한 적이 있나요?","answer":"롤랑가로스 공식 선수 페이지의 단식 타이틀 수는 0개입니다. ATP 공식 바이오에 따르면 2017년 그슈타드, 2020년 키츠뷔엘, 2026년 산티아고에서 ATP 투어 단식 결승에 올랐습니다. 챌린저 단식 타이틀은 7개입니다. 복식에서는 2026년 6월 슈투트가르트에서 얀레나르트 슈트루프와 ATP 투어 복식 타이틀을 땄습니다(ATP 결승 기사, 롤랑가로스 공식 선수 페이지 복식 타이틀 1개)."},{"question":"야닉 한프만의 커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 단식 최고 순위는 2023년 7월의 45위입니다. 롤랑가로스 공식 선수 페이지는 복식 최고 순위를 81위로 적고 있습니다."},{"question":"야닉 한프만의 현재 순위는 어디서 확인하나요?","answer":"순위는 매주 바뀝니다. 롤랑가로스 공식 선수 페이지(2026년 12월 2일 저장본)는 단식 66위로 표시했으며, 최신 순위는 ATP 공식 사이트에서 확인하세요."}],"signatureMatch":{"title":"2026년 산티아고 결승: 루치아노 다르데리전","date":"2026년 3월 1일","description":"칠레 오픈(산티아고) 결승에서 루치아노 다르데리(Luciano Darderi)에게 6-7(6), 5-7로 졌습니다. ATP 기사는 이 경기가 한프만의 세 번째 ATP 투어 결승이며 결승 전적이 0승 3패가 됐다고 적었습니다. 출처: <a href=\"https://www.atptour.com/en/news/darderi-hanfmann-santiago-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>.","sourceUrl":"https://www.atptour.com/en/news/darderi-hanfmann-santiago-2026-final"}}
    },
    'pavel-kotov': {
        name: '파벨 코토프', nameEn: 'Pavel Kotov', country: 'Russia', countryFlag: '🇷🇺', image: '/images/players/pavel-kotov.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "러시아 모스크바 출신의 오른손잡이 ATP 선수입니다. 2023년 스톡홀름에서 예선을 통과해 첫 ATP 투어 결승에 올랐고, ATP 공식 바이오 기준 커리어 최고 순위는 2024년 6월 50위, 그랜드슬램 최고 성적은 2024년 롤랑가로스 3회전입니다.",
        detailedProfile: {"oneLineSummary":"러시아 모스크바 출신 오른손잡이, 2023 스톡홀름 ATP 결승 진출과 커리어 최고 50위(2024년 6월).","whyNotable":"<p>파벨 코토프(Pavel Kotov)는 러시아의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/36325-p.kotov\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 모스크바, 오른손잡이로 표기하고, <a href=\"https://ausopen.com/players/pavel-kotov\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 키를 191cm로 적습니다(롤랑가로스 페이지는 1.9m).</p><p><a href=\"https://www.atptour.com/en/players/pavel-kotov/k09f/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2024년 8월 23일 갱신)에 따르면 2020년 상트페테르부르크에서 예선을 통과해 ATP 투어에 데뷔했고, 2022년 10월 처음 100위 안에 들었습니다. 커리어 최고 순위는 2024년 6월의 50위입니다.</p><ul><li>2021년: 포를리-3 챌린저 우승</li><li>2022년: 포를리-3, 산마리노 챌린저 우승, 롤랑가로스 본선 데뷔</li><li>2023년: 예선 통과자로 스톡홀름에서 첫 ATP 투어 결승 진출, 이 대회에서 25위 그릭스푸어(Griekspoor)를 이긴 것을 바이오는 커리어 최대 승리로 적음</li><li>2024년: 마라케시 4강, 롤랑가로스에서 바브링카(Wawrinka)를 꺾고 3회전</li></ul><p>롤랑가로스 공식 페이지 기준 ATP 단식 우승은 없습니다.</p>","playStyle":"<p>공식 자료로 확인되는 경기 특징은 많지 않습니다. <a href=\"https://www.atptour.com/en/players/pavel-kotov/k09f/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>의 본인 소개란에는 좋아하는 샷이 포핸드, 좋아하는 코트가 하드코트로 적혀 있습니다. 백핸드 형태는 이번에 연 공식 페이지에 나오지 않습니다.</p><h3>경기를 볼 때 기록해 볼 점 (편집부 정리)</h3><ul><li>세트마다 첫 서비스가 들어간 게임과 아닌 게임의 결과를 나눠 적어 보기</li><li>브레이크 포인트에서 어떤 샷으로 포인트가 끝났는지 메모하기</li><li>동호회 경기에서도 같은 표를 써서 내 서비스 게임 결과를 비교해 보기</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"코토프 그랜드슬램 단식 최고 성적(롤랑가로스·호주오픈 공식 페이지 기준)\" tabindex=\"0\"><table><caption>코토프 그랜드슬램 단식 최고 성적(롤랑가로스·호주오픈 공식 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전(2024년)</td><td><a href=\"https://ausopen.com/players/pavel-kotov\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 선수 페이지</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2024년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/36325-p.kotov\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">윔블던</th><td>1회전(2024년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/36325-p.kotov\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">US오픈</th><td>1회전(2022년, 2023년, 2024년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/36325-p.kotov\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr></tbody></table></div><p>롤랑가로스 공식 페이지의 연도별 표에는 2022~2025년 그랜드슬램 단식 기록이 있고, 2025년은 호주오픈 1회전만 나옵니다.</p>","recentForm":"<p><a href=\"https://ausopen.com/players/pavel-kotov\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 현재 단식 순위를 165위로 표기합니다(멜버른 시간 2026년 12월 9일 갱신). 롤랑가로스 공식 페이지에는 2026년 그랜드슬램 본선 기록이 없습니다. 이번에 확인한 공식 페이지에서 은퇴 발표는 찾지 못했기 때문에 이 페이지는 은퇴로 표기하지 않습니다.</p>","faq":[{"question":"코토프는 ATP 투어에서 우승한 적이 있나요?","answer":"롤랑가로스 공식 페이지 기준 ATP 단식 우승은 없습니다. 2023년 스톡홀름에서 예선을 통과해 첫 ATP 투어 결승에 올랐습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2024년 롤랑가로스 3회전입니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2024년 6월의 50위입니다."}]}
    },
    'aslan-karatsev': {
        name: '아슬란 카라체프', nameEn: 'Aslan Karatsev', country: 'Russia', countryFlag: '🇷🇺', image: '/images/players/aslan-karatsev.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "러시아의 테니스 선수입니다. 2021년 호주오픈에서 그랜드슬램 본선 데뷔 무대 4강에 올랐고, 2021년 두바이·모스크바, 2022년 시드니에서 ATP 투어 단식 우승을 했습니다. 커리어 최고 순위는 14위입니다. 2025~2026년 공식 출전 기록은 확인하지 못했습니다.",
        detailedProfile: {"oneLineSummary":"2021 호주오픈에서 그랜드슬램 본선 데뷔 무대 4강에 오른 러시아 선수, ATP 투어 단식 3회 우승.","whyNotable":"<p>아슬란 카라체프(Aslan Karatsev)는 러시아의 남자 테니스 선수입니다. 2021년 호주오픈 4강과 ATP 투어 단식 3회 우승으로 이름을 알렸습니다.</p><ul><li>2021년 호주오픈 4강. 당시 114위였고, 8강에서 그리고르 디미트로프를 2-6, 6-4, 6-1, 6-2로 이겼습니다. 대회 공식 사이트는 그를 그랜드슬램 본선 데뷔 무대에서 4강에 오른 오픈 시대 첫 남자 선수로 소개했습니다(<a href=\"https://ausopen.com/articles/match-report/karatsev-makes-history-run-semis\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 기사</a>).</li><li>ATP 투어 단식 3회 우승: 2021년 두바이, 2021년 모스크바, 2022년 시드니(<a href=\"https://www.atptour.com/en/players/wikidata/kc56/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 소개</a>).</li><li>커리어 최고 14위. ATP 소개는 2022년 시드니 우승 뒤 도달했다고 적었습니다.</li><li>2023년 마드리드 마스터스에서 121위 예선 통과자로 4강에 올랐습니다(ATP 소개).</li></ul><p>현재 순위는 이 페이지에 적지 않습니다.</p>","playStyle":"<p>이 페이지는 카라체프의 기술에 점수를 매기지 않습니다. ATP 소개는 그가 프로 초기 무릎 부상으로 고생했다고 적고 있습니다. 공의 위력이나 리턴 능력을 수치로 평가한 공식 자료는 찾지 못해 적지 않았습니다.</p><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>포인트마다 랠리 길이를 4회 이하, 5~8회, 9회 이상으로 나눠 적기</li><li>위너로 끝났는지 상대 실수로 끝났는지 구분하기</li><li>30-30, 듀스, 브레이크 포인트에서 카라체프 선수가 고른 샷 방향 적기</li></ul><p>이 항목은 관찰 기준의 예시일 뿐 선수의 기술을 평가한 결과가 아닙니다. 같은 표를 동호회 경기에 써서 내가 어느 랠리 길이에서 점수를 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"카라체프 주요 기록(2026년 12월 17일 확인)\" tabindex=\"0\"><table><caption>카라체프 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2021년 2월</th><td>호주오픈 4강(그랜드슬램 본선 데뷔), 8강 디미트로프전 승</td><td>호주오픈 공식 기사</td></tr><tr><th scope=\"row\">2021년</th><td>두바이 첫 투어 우승, 모스크바 두 번째 우승</td><td>ATP 공식 선수 소개</td></tr><tr><th scope=\"row\">2022년</th><td>시드니 우승(투어 3번째), 커리어 최고 14위</td><td>ATP 공식 선수 소개</td></tr><tr><th scope=\"row\">2023년</th><td>마드리드 마스터스 4강(121위 예선 통과자), 4강에서 얀레나르트 슈트루프에게 패</td><td>ATP 공식 선수 소개</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://ausopen.com/articles/match-report/karatsev-makes-history-run-semis\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 기사(2021년 2월 16일)</a>, <a href=\"https://www.atptour.com/en/players/wikidata/kc56/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 소개(2024년 5월 23일 갱신)</a>. 표는 대표 기록만 고른 것입니다.</p>","signatureMatch":{"title":"2021 호주오픈 8강 vs 그리고르 디미트로프","date":"2021년 2월 16일","description":"당시 114위 카라체프가 18번 시드 디미트로프를 2-6, 6-4, 6-1, 6-2로 이기고 4강에 오른 경기입니다(호주오픈 공식 기사). 기사에 따르면 디미트로프는 허리 부상으로 고전했습니다. 영상을 볼 때는 카라체프가 첫 세트를 내준 뒤 2세트부터 리턴 위치를 바꾸는지 직접 적어 보세요. 이 관찰은 독자가 기록할 항목입니다.","sourceUrl":"https://ausopen.com/articles/match-report/karatsev-makes-history-run-semis"},"fanAppeal":"<p>함께 볼 만한 프로필: 2021 호주오픈 8강 상대 <a href=\"/players/grigor-dimitrov\">그리고르 디미트로프</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 상태 표시는 \"최근 공식 출전 기록 미확인\"입니다.</strong></p><p>이번에 열어 본 <a href=\"https://www.atptour.com/en/players/wikidata/kc56/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 소개</a>의 마지막 갱신은 2024년 5월 23일이며, 2023년 마드리드 4강까지만 다룹니다. 2025~2026년 출전 기록은 공식 자료(대회 공식 사이트, ATP 기사)로 확인하지 못했고, 공식 은퇴 발표도 찾지 못했습니다. 그래서 이 페이지는 현역이나 은퇴로 단정하지 않습니다. 현재 순위도 적지 않습니다.</p>","faq":[{"question":"카라체프는 은퇴했나요?","answer":"2026년 12월 17일 기준 공식 은퇴 발표는 찾지 못했습니다. 2025~2026년 공식 출전 기록도 확인하지 못해 이 페이지는 현역이나 은퇴로 단정하지 않습니다."},{"question":"2021 호주오픈에서 어디까지 올랐나요?","answer":"4강입니다. 그랜드슬램 본선 데뷔 무대였고, 8강에서 그리고르 디미트로프를 이겼습니다."},{"question":"투어 우승은 몇 번인가요?","answer":"ATP 투어 단식 3회입니다. 2021년 두바이·모스크바, 2022년 시드니입니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 소개 기준 14위입니다. 2022년 시드니 우승 뒤 도달했습니다."}]},
        careerStatus: "최근 공식 출전 기록 미확인 (ATP 소개 2024년 5월 갱신)"
    },
    'fabian-marozsan': {
        image: '/images/players/fabian-marozsan.png',
        name: "파비안 마로잔", nameEn: 'Fabian Marozsan', country: 'Hungary', countryFlag: '🇭🇺', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "헝가리 부다페스트 출신 ATP 선수입니다. 2023년 로마 마스터스 1000에서 예선을 통과해 당시 2위 알카라스(Alcaraz)를 이겼고, ATP 공식 바이오 기준 커리어 최고 순위는 2024년 5월 36위입니다. 호주오픈에서는 2024~2026년 3년 연속 3회전에 올랐습니다.",
        detailedProfile: {"oneLineSummary":"헝가리 부다페스트 출신 ATP 선수, 2023년 로마에서 알카라스를 이겼고 커리어 최고 36위(2024년 5월).","whyNotable":"<p>파비안 마로잔(Fabian Marozsán)은 헝가리의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/41365-f.marozsan\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지 부다페스트, 키 1.93m, 오른손잡이로 표기하고, <a href=\"https://ausopen.com/players/hungary/fabian-marozsan\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>도 키 193cm, 오른손잡이로 같습니다.</p><p><a href=\"https://www.atptour.com/en/players/fabian-marozsan/m0ci/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)에 나온 주요 기록입니다.</p><ul><li>2023년: 첫 ATP 투어 무대인 로마 마스터스 1000에서 예선 통과 후 당시 2위 알카라스(Alcaraz)를 이기고 4회전 진출. 바이오는 이를 커리어 최대 승리로 적었습니다. 같은 해 상하이 마스터스 1000 8강</li><li>2024년: 5월 커리어 최고 36위. 바이오는 1973년 이후 50위 안에 든 네 번째 헝가리 선수라고 적었습니다. 마이애미 마스터스 1000에서 당시 7위 루네(Rune), 10위 드미노(de Minaur)를 이기고 8강</li><li>2025년: 뮌헨에서 첫 ATP 투어 4강</li><li>2026년: 오클랜드·부쿠레슈티·마요르카 4강</li></ul><p>ATP 바이오에는 ATP 투어 단식 타이틀이 없고, 챌린저 타이틀은 바냐루카(2022년), 안탈리아·페루자(2023년) 세 개입니다.</p>","playStyle":"<p><a href=\"https://www.atptour.com/en/players/fabian-marozsan/m0ci/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>의 본인 소개란에는 좋아하는 샷이 드롭샷, 좋아하는 코트 표면이 흙 코트로 적혀 있습니다. 이는 본인의 선호이며 기술 평가가 아닙니다. 백핸드 형태는 이번에 연 공식 페이지에 나오지 않습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>드롭샷이 어떤 점수 상황에서 나오는지(앞설 때, 쫓길 때) 표시해 보기</li><li>상위 랭커와의 경기에서 첫 세트와 마지막 세트의 범실 수를 비교해 보기</li><li>동호회 경기에 옮긴다면: 드롭샷을 친 포인트의 득점·실점을 따로 적어 본인 성공률을 확인하기</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"마로잔 그랜드슬램 단식 결과(공식 자료 기준, 2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>마로잔 그랜드슬램 단식 결과(공식 자료 기준, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">공식 자료로 확인한 결과</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전이 최고 성적(2024년, 2025년, 2026년), 통산 3회 출전</td><td><a href=\"https://ausopen.com/players/hungary/fabian-marozsan\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 선수 페이지</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전이 최고 성적(2024년, 2025년). 2026년 1회전, 2023년 불참</td><td><a href=\"https://www.rolandgarros.com/en-us/players/41365-f.marozsan\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">윔블던</th><td>2회전이 최고 성적(2025년, 2026년). 2023년(럭키 루저)·2024년 1회전, 2024년 1회전 상대는 얀레나르트 슈트루프(Jan-Lennard Struff)</td><td><a href=\"https://www.wimbledon.com/en_GB/scores/draws/2023_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023</a>·<a href=\"https://www.wimbledon.com/en_GB/scores/draws/2024_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2024</a>·<a href=\"https://www.wimbledon.com/en_GB/scores/draws/2025_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2025</a>·<a href=\"https://www.wimbledon.com/en_GB/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 윔블던 대진표 PDF</a></td></tr><tr><th scope=\"row\">US오픈</th><td>2회전이 최고 성적(2023년, 2024년). 2024년 2회전에서 5번 시드 메드베데프(D. Medvedev)에게 패. 2025·2026년 1회전</td><td><a href=\"https://www.usopen.org/en_US/scores/draws/2023_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023</a>·<a href=\"https://www.usopen.org/en_US/scores/draws/2024_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2024</a>·<a href=\"https://www.usopen.org/en_US/scores/draws/2025_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2025</a>·<a href=\"https://www.usopen.org/en_US/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 US오픈 대진표 PDF</a></td></tr></tbody></table></div><p>2022년 바냐루카 챌린저 정상, 같은 해 브라티슬라바 챌린저 결승에서 같은 헝가리의 푹소비치(Fucsovics)에게 졌습니다(ATP 바이오는 이를 첫 헝가리 선수끼리의 챌린저 결승으로 적음). 챌린저 결승 전적은 3승 1패입니다(<a href=\"https://www.atptour.com/en/players/fabian-marozsan/m0ci/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>).</p>","recentForm":"<p>2026년 12월 19일 확인한 <a href=\"https://ausopen.com/players/hungary/fabian-marozsan\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 단식 순위를 62위(멜버른 시간 2026년 12월 9일 갱신)로 표기합니다. 2026년에는 호주오픈 3회전, 윔블던 2회전, 오클랜드·부쿠레슈티·마요르카 4강을 기록했습니다(<a href=\"https://www.atptour.com/en/players/fabian-marozsan/m0ci/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>, <a href=\"https://www.wimbledon.com/en_GB/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 윔블던 대진표</a>). 순위는 매주 바뀌므로 ATP 공식 사이트에서 다시 확인하세요.</p>","faq":[{"question":"마로잔이 알카라스를 이긴 경기는 언제인가요?","answer":"ATP 공식 바이오에 따르면 2023년 로마 마스터스 1000에서 예선을 통과해 당시 세계 2위 알카라스(Alcaraz)를 이겼고, 4회전까지 올랐습니다."},{"question":"ATP 투어 우승이 있나요?","answer":"2026년 8월 갱신된 ATP 공식 바이오에는 ATP 투어 단식 우승이 없습니다. 투어 최고 성적은 2023년 상하이와 2024년 마이애미 마스터스 8강, 2025~2026년 투어 4강들이고, 챌린저 우승은 3회입니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2024년 5월의 36위입니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"호주오픈 3회전(2024~2026년)이 가장 좋은 성적입니다. 롤랑가로스(2024·2025년), 윔블던(2025·2026년), US오픈(2023·2024년)은 2회전이 최고입니다."}]}
    },
    'sumit-nagal': {
        image: '/images/players/sumit-nagal.png',
        name: '수밋 나갈', nameEn: 'Sumit Nagal', country: 'India', countryFlag: '🇮🇳', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "인도의 ATP 선수입니다. 2019년 US오픈에서 그랜드슬램 본선에 데뷔했고, 2024년 호주오픈 1회전에서 31번 시드 알렉산더 부블리크를 이겼습니다. 커리어 최고 순위는 2024년 7월의 68위이며 ATP 챌린저 단식에서 6회 우승했습니다(2024년 8월 ATP 바이오 기준).",
        detailedProfile: {"oneLineSummary":"2024년 7월 커리어 최고 68위에 오른 인도 선수, ATP 챌린저 단식 6회 우승 기록의 수밋 나갈입니다.","whyNotable":"<p>수밋 나갈(Sumit Nagal)은 인도 자자르(Jhajjar) 출신의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/31098-s.nagal\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>는 키 1.77m(호주오픈 페이지는 178cm), 오른손잡이로 적고 있으며 백핸드 형태는 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/sumit-nagal/n897/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2024년 8월 23일 갱신)가 적은 주요 기록입니다.</p><ul><li>2018년 푸네에서 예선 통과자로 ATP 투어 데뷔, 2021년 부에노스아이레스에서 첫 ATP 8강.</li><li>2019년 US오픈에서 예선을 통과해 그랜드슬램 본선에 데뷔했고, 1회전에서 로저 페더러(Roger Federer)에게 졌습니다.</li><li>2024년 몬테카를로 마스터스 1회전에서 아르날디(Arnaldi)를 이겨 클레이 마스터스 1000 경기에서 이긴 첫 인도 선수가 됐습니다.</li><li>커리어 최고 순위는 2024년 7월의 68위입니다.</li></ul><p><a href=\"https://www.atptour.com/en/news/nagal-australian-open-2024-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 1월 17일 기사</a>에 따르면 그는 2024년 호주오픈 1회전에서 31번 시드 알렉산더 부블리크(Alexander Bublik)를 스트레이트 세트로 이겼고, 기사는 이를 1989년 이후 인도 남자 선수가 메이저에서 시드 선수를 이긴 첫 승리라고 적었습니다.</p>","playStyle":"<p>이 페이지는 선수의 기술을 점수로 매기지 않습니다. 공식 자료가 그의 경기 방식을 따로 설명하지 않기 때문에, 기록을 볼 때 참고할 점만 정리했습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>챌린저 대회와 투어 대회에서 경기 운영이 어떻게 다른지</li><li>그랜드슬램 본선에서 예선 통과 후 체력 관리를 어떻게 하는지</li><li>부상 복귀 이후 경기 수를 어떻게 조절하는지</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"나갈 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>나갈 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 프로필, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2024년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전</td><td>2024년</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2020년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/31098-s.nagal\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>의 연도별 그랜드슬램 단식 기록.</p><h3>챌린저 단식 우승 6회</h3><p><a href=\"https://www.atptour.com/en/players/sumit-nagal/n897/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>가 적은 ATP 챌린저 단식 우승은 2017년 방갈로르, 2019년 부에노스아이레스, 2023년 로마, 2023년 탐페레, 2024년 첸나이, 2024년 하일브론입니다. <a href=\"https://www.rolandgarros.com/en-us/players/31098-s.nagal\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>는 ATP 단식 타이틀을 0개로 적고 있습니다.</p>","fanAppeal":"<p>인도 대표로 데이비스컵에도 나섭니다. 네덜란드와의 데이비스컵 예선 1라운드를 앞둔 <a href=\"https://www.daviscup.com/en/news/india-vs-netherlands-nagal-return-boosts-hosts-hopes\" target=\"_blank\" rel=\"noopener noreferrer\">데이비스컵 공식 기사</a>(페이지에 게시일 표시 없음)는 그를 인도 1위 선수로 소개하며 최근 부상에서 돌아와 팀을 이끈다고 적었습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li><a href=\"https://www.rolandgarros.com/en-us/players/31098-s.nagal\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>에 기록된 가장 최근 그랜드슬램 본선은 2025년 호주오픈 1회전입니다. 2026년 그랜드슬램 본선 기록은 이 페이지에 없습니다.</li><li><a href=\"https://ausopen.com/players/india/sumit-nagal\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>가 2026년 12월 9일 갱신으로 표시한 단식 순위는 260위입니다.</li></ul><p>은퇴를 알린 공식 발표는 찾지 못했습니다. ATP 공식 바이오는 2024년 8월 이후 갱신되지 않았습니다.</p>","faq":[{"question":"나갈의 커리어 최고 순위는?","answer":"ATP 공식 바이오 기준 2024년 7월의 68위입니다."},{"question":"그랜드슬램 최고 성적은?","answer":"2020년 US오픈 2회전과 2024년 호주오픈 2회전입니다."},{"question":"챌린저 우승은 몇 번인가요?","answer":"2024년 8월 갱신된 ATP 공식 바이오 기준 6회입니다. 2017 방갈로르, 2019 부에노스아이레스, 2023 로마, 2023 탐페레, 2024 첸나이, 2024 하일브론입니다."}]}
    },
    'taro-daniel': {
        image: '/images/players/taro-daniel.png',
        name: '타로 다니엘', nameEn: 'Taro Daniel', country: 'Japan', countryFlag: '🇯🇵', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "일본의 ATP 선수로 미국 뉴욕에서 태어났습니다. 2018년 이스탄불에서 ATP 투어 단식 타이틀을 땄고 2024년 오클랜드에서 결승에 진출했습니다. 2018년 인디언웰스에서 노박 조코비치를 이겼고, 커리어 최고 순위는 2024년 1월의 58위입니다.",
        detailedProfile: {"oneLineSummary":"2018년 이스탄불 ATP 투어 우승, 2024년 오클랜드 결승 진출 기록이 있는 일본 선수 타로 다니엘입니다.","whyNotable":"<p>타로 다니엘(Taro Daniel)은 일본 국적의 ATP 선수로, <a href=\"https://www.rolandgarros.com/en-us/players/26227-t.daniel\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>는 출생지를 미국 뉴욕, 키를 1.9m, 오른손잡이로 적고 있습니다(<a href=\"https://ausopen.com/players/japan/taro-daniel\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 191cm). 백핸드 형태는 공식 페이지에 적혀 있지 않습니다. <a href=\"https://www.atptour.com/en/players/taro-daniel/da81/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에는 본인이 백핸드를 가장 좋은 샷으로 꼽는다는 내용이 있습니다.</p><p><a href=\"https://www.atptour.com/en/players/taro-daniel/da81/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2024년 5월 23일 갱신)가 적은 주요 기록입니다.</p><ul><li>2018년 인디언웰스에서 예선 통과자로 노박 조코비치(Novak Djokovic)를 이기고 3회전에 올랐습니다.</li><li>2018년 이스탄불에서 첫 ATP 투어 타이틀을 땄고, 오픈 시대 일본 남자 선수로는 두 번째로 클레이 투어 대회에서 우승했습니다.</li><li>2022년 호주오픈에서 예선 통과자로 앤디 머리(Andy Murray)를 이기고 3회전에 올랐습니다.</li><li>2023년 아카풀코에서 당시 4위 카스페르 루드(Casper Ruud)를 이긴 것을 커리어 최대 승리로 꼽았습니다.</li><li>2024년 1월 오클랜드 결승 진출 뒤 커리어 최고 58위에 올랐습니다.</li></ul>","playStyle":"<p>이 페이지는 선수의 기술을 점수로 매기지 않습니다. <a href=\"https://www.atptour.com/en/players/taro-daniel/da81/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에는 본인이 백핸드를 가장 좋은 샷으로 꼽는다는 내용만 있습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>바이오에 적힌 대로 백핸드 랠리에서 먼저 방향을 바꾸는 장면이 얼마나 나오는지</li><li>예선부터 치르는 대회에서 본선 초반 경기 운영이 어떻게 달라지는지</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"다니엘 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>다니엘 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 프로필, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2022년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2016·2017·2023년</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2016·2017·2018·2022·2023·2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2017년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/26227-t.daniel\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>의 연도별 그랜드슬램 단식 기록.</p><h3>ATP 투어 결승 두 번</h3><ul><li>2018년 이스탄불: 첫 ATP 투어 타이틀(<a href=\"https://www.atptour.com/en/players/taro-daniel/da81/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>).</li><li>2024년 오클랜드: <a href=\"https://www.atptour.com/en/news/tabilo-daniel-auckland-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 1월 13일 기사</a>에 따르면 결승에서 알레한드로 타빌로(Alejandro Tabilo)에게 2-6, 5-7로 졌습니다.</li></ul>","fanAppeal":"<p>예선을 거쳐 큰 승리를 만든 기록이 많습니다. <a href=\"https://www.atptour.com/en/players/taro-daniel/da81/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 2022년 그가 호주오픈, 인디언웰스, 마이애미 등 투어 대회 9곳의 예선을 통과해 이 부문 1위였다고 적었습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li><a href=\"https://www.rolandgarros.com/en-us/players/26227-t.daniel\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>에 기록된 가장 최근 그랜드슬램 본선은 2025년 호주오픈 1회전입니다.</li><li>ATP 공식 경기 페이지에는 <a href=\"https://www.atptour.com/en/scores/stats-centre/live/2026/5014/qs035\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 상하이 예선 1회전 모치즈키 신타로전</a> 경기가 등록돼 있습니다(결과는 페이지에 표시되지 않음).</li><li><a href=\"https://ausopen.com/players/japan/taro-daniel\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>가 2026년 12월 9일 갱신으로 표시한 단식 순위는 161위입니다.</li></ul><p>은퇴를 알린 공식 발표는 찾지 못했습니다.</p>","faq":[{"question":"타로 다니엘의 ATP 투어 우승은?","answer":"ATP 공식 바이오 기준 2018년 이스탄불 1회입니다. 2024년 오클랜드에서는 결승에 진출했지만 알레한드로 타빌로에게 졌습니다."},{"question":"커리어 최고 순위는?","answer":"ATP 공식 바이오 기준 2024년 1월의 58위입니다."},{"question":"그랜드슬램 최고 성적은?","answer":"2022년 호주오픈 3회전입니다."}]}
    },
    'roberto-bautista-agut': {
        image: '/images/players/roberto-bautista-agut.png',
        name: '로베르토 바우티스타 아굿', nameEn: 'Roberto Bautista Agut', country: 'Spain', countryFlag: '🇪🇸', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "스페인의 남자 프로 테니스 선수였습니다. ATP 투어 단식에서 12회 우승했고, 2019년 윔블던 4강에 올랐으며, 커리어 최고 순위는 9위입니다. 2026년 6월 29일 윔블던 1회전이 마지막 경기였고, ATP는 2026년 7월 그의 은퇴를 전했습니다.",
        detailedProfile: {"oneLineSummary":"투어 단식 12회 우승, 2019 윔블던 4강을 거두고 2026년 7월 은퇴한 스페인 선수.","whyNotable":"<p>로베르토 바우티스타 아굿(Roberto Bautista Agut)은 스페인의 남자 프로 테니스 선수였습니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2020/2020-atp-media-guide-player-bios-a-to-d.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2020 ATP 미디어 가이드</a>에 따르면 1988년 4월 14일 스페인 카스테욘 데 라 플라나에서 태어났고, 키 1.83m, 오른손잡이에 투핸드 백핸드를 칩니다.</p><p>ATP는 2026년 7월 14일 <a href=\"https://www.atptour.com/en/news/roberto-bautista-agut-retirement-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">은퇴 특집 기사</a>에서 그가 38세에 선수 생활을 마쳤다고 전했습니다. 같은 기사에 따르면 마지막 경기는 2026년 6월 29일 윔블던 1회전 <a href=\"/players/joao-fonseca\">주앙 폰세카</a>전이었습니다.</p><ul><li>ATP 투어 단식 우승 12회, 그 밖의 결승 11회(첫 우승 2014년 스헤르토헨보스, 마지막 우승 2024년 안트베르펜)</li><li>그랜드슬램 단식 최고 성적: 2019년 윔블던 4강(<a href=\"/players/novak-djokovic\">노박 조코비치</a>에게 4세트 끝에 패)</li><li>커리어 최고 단식 순위 9위(2019년 11월 4일, 2020 ATP 미디어 가이드)</li><li>2012년 8월 13일 처음 100위 안에 들었고, ATP 기사는 그가 약 10년 동안 20위권에 있었다고 적었습니다.</li></ul><p>은퇴한 선수이므로 이 페이지는 현재 순위를 적지 않습니다. 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지가 확인한 ATP 공식 자료는 바우티스타 아굿의 기술을 수치로 평가하지 않습니다. 그래서 ‘어떤 샷이 최고였다’ 같은 평가는 적지 않았습니다. 대신 공식 기사에 실린 본인 말을 옮깁니다.</p><p><a href=\"https://www.atptour.com/en/news/roberto-bautista-agut-retirement-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 특집 기사</a>에서 그는 자신이 뛴 시기를 두고 “테니스의 황금기를 겪었다”고 말했습니다. 롤랑가로스에서 가장 어려웠던 상대로 <a href=\"/players/rafael-nadal\">라파엘 나달</a>을 꼽으며 “회전과 샷의 힘이 라켓에 부딪혀 왔다”고 했고, 조코비치에 대해서는 “백핸드가 놀라웠다”, <a href=\"/players/roger-federer\">로저 페더러</a>에 대해서는 “속도, 예측, 다양성”을 꼽았습니다. 같은 기사가 적은 상대 전적은 조코비치에게 3승 9패, 페더러에게 9패, 나달에게 3패입니다.</p><h3>관전 기록표(편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"바우티스타 아굿 관전 기록표\" tabindex=\"0\"><table><caption>바우티스타 아굿 경기 영상을 볼 때 쓰는 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">랠리 길이</th><td>포인트마다 공을 주고받은 횟수를 대략 4회 이하·5~8회·9회 이상으로 나눠 적기</td><td>“5~8회 구간에서 3득점 2실점”</td></tr><tr><th scope=\"row\">득점 방식</th><td>위너로 끝났는지, 상대 실수로 끝났는지 구분</td><td>“위너 2, 상대 실수 4”</td></tr><tr><th scope=\"row\">중요한 점수</th><td>30-30, 듀스, 브레이크 포인트에서 선택한 샷</td><td>“브레이크 포인트에서 크로스 랠리 유지”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주는 것이며 실제 경기 분석 결과가 아닙니다. 동호회 경기에도 같은 표를 써서 내가 어떤 랠리 길이에서 점수를 많이 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"바우티스타 아굿 연도별 주요 기록\" tabindex=\"0\"><table><caption>바우티스타 아굿 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2009년</th><td>ATP 투어 첫 경기(발렌시아)</td><td>ATP 은퇴 특집 기사</td></tr><tr><th scope=\"row\">2012년 8월 13일</th><td>처음으로 100위 안 진입</td><td>ATP 은퇴 특집 기사</td></tr><tr><th scope=\"row\">2014년</th><td>스헤르토헨보스에서 투어 첫 우승</td><td>ATP 은퇴 특집 기사</td></tr><tr><th scope=\"row\">2018년</th><td>두바이 ATP 500 우승(2020년 미디어 가이드는 당시 9개 타이틀 가운데 가장 큰 우승으로 소개)</td><td>2020 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2018년</th><td>할레 대회에서 보르나 초리치와 경기 중 복근 파열로 기권, 그해 윔블던 결장</td><td>ATP 은퇴 기사</td></tr><tr><th scope=\"row\">2019년 7월</th><td>윔블던 4강, 그랜드슬램 첫 4강</td><td>2020 ATP 미디어 가이드·ATP 은퇴 특집 기사</td></tr><tr><th scope=\"row\">2019년 11월 4일</th><td>커리어 최고 9위</td><td>2020 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2024년</th><td>안트베르펜 우승, 마지막 투어 타이틀</td><td>ATP 은퇴 특집 기사</td></tr><tr><th scope=\"row\">2026년 6월 29일</th><td>윔블던 1회전 주앙 폰세카전, 마지막 경기</td><td>ATP 은퇴 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/en/news/roberto-bautista-agut-retirement-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 특집 기사(2026년 7월 14일)</a>, <a href=\"https://www.atptour.com/en/news/roberto-bautista-agut-retirement-2026-\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 기사(2026년 7월 14일)</a>, <a href=\"https://www.atptour.com/-/media/files/media-guide/2020/2020-atp-media-guide-player-bios-a-to-d.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2020 ATP 미디어 가이드 선수 소개(A~D)</a>. 표는 대표 기록만 고른 것이며 전체 경력 목록이 아닙니다. ATP 투어 통산 승패는 기사 기준 436승 302패입니다.</p><p>부상 내용은 공식 기사에 적힌 시점과 결과만 옮겼고, 진단이나 치료 방법은 다루지 않습니다.</p>","signatureMatch":{"title":"2019 윔블던 4강 vs 노박 조코비치","date":"2019년 7월","description":"바우티스타 아굿의 그랜드슬램 단식 최고 성적입니다. ATP 은퇴 특집 기사는 이 4강에서 조코비치가 4세트 만에 이겼다고 적었습니다. 이 페이지는 세트별 점수를 공식 자료로 확인하지 못해 적지 않았습니다. 영상을 볼 때는 긴 랠리(9회 이상)에서 누가 먼저 방향을 바꾸는지 세어 보세요. 이 횟수는 페이지가 계산한 값이 아니라 독자가 기록할 항목입니다.","sourceUrl":"https://www.atptour.com/en/news/roberto-bautista-agut-retirement-2026-feature"},"fanAppeal":"<p>바우티스타 아굿은 2009년 첫 투어 경기부터 2026년 윔블던까지 ATP 투어에서 700경기 넘게 뛰었습니다(<a href=\"https://www.atptour.com/en/news/roberto-bautista-agut-retirement-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 같은 기사는 오픈 시대(1968년 이후) 스페인 선수 가운데 12회 이상 우승한 선수가 15명뿐이라고 적었습니다.</p><p>은퇴를 밝히며 그는 “몸과 마음이 ‘그만’이라고 말하는 때가 온다”고 했습니다. 오랜 기간 한 수준을 지킨 선수의 기록을 연도별로 따라가 보고 싶다면 위 표가 출발점이 됩니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 은퇴한 선수입니다.</strong></p><p><a href=\"https://www.atptour.com/en/news/roberto-bautista-agut-retirement-2026-\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 7월 14일 기사</a>에 따르면 바우티스타 아굿은 38세에 은퇴했고, 마지막 경기는 2026년 6월 29일 윔블던 1회전 주앙 폰세카전이었습니다. 이 페이지는 그 경기의 점수를 공식 자료로 확인하지 못해 적지 않았습니다.</p>","faq":[{"question":"바우티스타 아굿은 언제 은퇴했나요?","answer":"ATP는 2026년 7월 14일 기사에서 그가 38세에 선수 생활을 마쳤다고 전했습니다. 마지막 경기는 2026년 6월 29일 윔블던 1회전 주앙 폰세카전이었습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2019년 윔블던 4강입니다. 4강에서 노박 조코비치에게 4세트 끝에 졌습니다."},{"question":"투어 우승은 몇 번인가요?","answer":"ATP 은퇴 특집 기사 기준 ATP 투어 단식 우승 12회입니다. 첫 우승은 2014년 스헤르토헨보스, 마지막 우승은 2024년 안트베르펜이었습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"9위입니다. 2020 ATP 미디어 가이드는 그 날짜를 2019년 11월 4일로 적고 있습니다."}]},
        careerStatus: "은퇴 (2026년 7월 발표, 마지막 경기 2026 윔블던)"
    },
    'marton-fucsovics': {
        image: '/images/players/marton-fucsovics.png',
        name: '마르톤 푸초비치', nameEn: 'Marton Fucsovics', country: 'Hungary', countryFlag: '🇭🇺', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "헝가리 니레지하저 출신의 오른손잡이 ATP 선수입니다. 2010년 윔블던 주니어 단식 챔피언이고, ATP 투어 단식에서 2018년 제네바, 2024년 부쿠레슈티, 2025년 윈스턴세일럼 3회 우승했으며 2019년 소피아와 2021년 로테르담에서 결승에 올랐습니다. 그랜드슬램 최고 성적은 2021년 윔블던 8강, 커리어 최고 순위는 2019년의 31위입니다.",
        detailedProfile: {"oneLineSummary":"헝가리 선수로 ATP 단식 3회 우승·결승 5회, 2021년 윔블던 8강, 최고 31위(2019년)를 기록했습니다.","whyNotable":"<p>마르톤 푸초비치(Marton Fucsovics)는 헝가리의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/22454-m.fucsovics\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지 헝가리 니레지하저, 키 1.87m(6피트 2인치), 오른손잡이로 표기하고, 단식 우승 3회와 최고 순위 31위를 적었습니다.</p><p><a href=\"https://www.atptour.com/en/players/marton-fucsovics/f724/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)에 따르면 2010년 윔블던 주니어 남자 단식에서 한 세트도 내주지 않고 우승하며 주니어 세계 1위에 올랐습니다.</p><h3>ATP 투어 단식 결승 5회(우승 3, 준우승 2)</h3><ul><li>2018년 제네바(우승): 8강에서 2년 연속 우승자 스탄 바브린카(Stan Wawrinka)를 꺾었고, 결승에서 페터 고요브치크(Peter Gojowczyk)를 6-2, 6-2로 이겨 첫 ATP 투어 우승을 했습니다(<a href=\"https://www.atptour.com/en/news/fucsovics-first-time-winner-spotlight-geneva-2018\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 첫 우승자 기사, 2018년 5월 26일</a>). ATP 바이오는 1982년 힐베르쉼의 발라주 타로치(Balazs Taroczy) 이후 첫 헝가리인 투어 챔피언이라고 적었습니다.</li><li>2019년 소피아(준우승): 결승에서 다닐 메드베데프(Daniil Medvedev)에게 4-6, 3-6으로 졌습니다(<a href=\"https://sofiaopen.bg/medvedev-is-the-2019-sofia-open-champion/?lang=en\" target=\"_blank\" rel=\"noopener noreferrer\">소피아 오픈 공식 사이트 결승 기사</a>).</li><li>2021년 로테르담(준우승): 결승에서 안드레이 루블레프(Andrey Rublev)에게 6-7(4), 4-6으로 졌습니다. <a href=\"https://www.atptour.com/en/news/rublev-fucsovics-rotterdam-2021-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사(2021년 3월 7일)</a>는 이 경기를 그의 세 번째 ATP 투어 결승, 결승 전적 1승 2패로 적었습니다.</li><li>2024년 부쿠레슈티(우승): 결승에서 마리아노 나보네(Mariano Navone)를 6-4, 7-5로 꺾고 두 번째 투어 우승을 했습니다(<a href=\"https://www.atptour.com/en/news/fucsovics-navone-bucharest-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사, 2024년 4월 21일</a>). 다음 날 순위에서 29계단 올라 53위가 됐습니다(<a href=\"https://www.atptour.com/en/news/fucsovics-pif-atp-rankings-22-april-2024\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</li><li>2025년 윈스턴세일럼(우승): 결승에서 보틱 반 더 잔츠슐프(Botic van de Zandschulp)를 6-3, 7-6(3)으로 꺾고 세 번째 우승이자 첫 하드코트 우승을 했습니다(<a href=\"https://www.atptour.com/en/news/fucsovics-van-de-zandschulp-winston-salem-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사, 2025년 8월 23일</a>). ATP 바이오는 오픈 시대 헝가리 남자 선수의 첫 투어 하드코트 우승이라고 적었습니다.</li></ul>","playStyle":"<p>공식 자료가 푸초비치의 기술을 수치로 평가하지 않기 때문에, 이 페이지는 능력치 점수나 서비스 속도를 싣지 않습니다. 확인된 정보는 오른손잡이, 키 1.87m입니다(<a href=\"https://www.rolandgarros.com/en-us/players/22454-m.fucsovics\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>). <a href=\"https://www.atptour.com/en/players/marton-fucsovics/f724/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 좋아하는 코트를 하드코트, 자신 있는 샷을 포핸드로 적었습니다. 백핸드 형태는 이번에 연 공식 페이지에 나오지 않아, 프로필 상자의 '투핸드' 표시는 공식 자료로 확인되지 않은 값입니다.</p><h3>경기를 볼 때 살펴볼 점 (편집부 정리)</h3><ul><li>우승 3회가 클레이(2018 제네바, 2024 부쿠레슈티)와 하드코트(2025 윈스턴세일럼)에 걸쳐 있으니, 코트 종류별로 그의 랠리 길이와 포인트 끝내는 방식을 비교해 보기</li><li>2021년 윔블던 루블레프전처럼 5세트 경기가 길어질 때, 마지막 세트의 첫 서비스 성공 여부와 득점을 따로 적어 보기</li><li>본인 경기에서도 포핸드로 끝낸 포인트와 상대 실수로 끝난 포인트를 나눠 세어 보기</li></ul><p>위 목록은 관전용 편집부 제안이며, 이 선수의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"마르톤 푸초비치 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2016~2026년)\" tabindex=\"0\"><table><caption>마르톤 푸초비치 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2016~2026년)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>4회전</td><td>2018·2020년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4회전</td><td>2020년</td></tr><tr><th scope=\"row\">윔블던</th><td>8강</td><td>2021년</td></tr><tr><th scope=\"row\">US오픈</th><td>3회전</td><td>2020년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/22454-m.fucsovics\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록. <a href=\"https://www.atptour.com/en/players/marton-fucsovics/f724/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 2021년 윔블던에서는 7위 루블레프(Rublev)를 5세트 끝에 꺾었고, 1948년 아스보트(Asboth) 이후 이 대회 첫 헝가리 남자 8강 진출자가 됐습니다. 2020년 롤랑가로스 4회전 때는 5위 메드베데프(Medvedev)를 이겼습니다.</p>","recentForm":"<p><a href=\"https://www.atptour.com/en/news/musetti-fucsovics-indian-wells-2026-friday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 3월 6일)</a>에 따르면 2026년 인디언웰스에서 세계 5위 로렌초 무세티(Lorenzo Musetti)를 7-5, 6-1로 꺾고 이 대회 두 번째 3회전 진출을 이뤘습니다. 당시 그의 순위는 56위였습니다.</p><p><a href=\"https://www.rolandgarros.com/en-us/players/22454-m.fucsovics\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>(2026년 12월 19일 확인)는 현재 단식 순위를 148위로 표기합니다(갱신 날짜는 페이지에 없음). 같은 페이지의 2026년 그랜드슬램 기록은 호주오픈 2회전, 롤랑가로스 1회전, 윔블던 3회전, US오픈 1회전입니다. 공식 자료에서 은퇴 발표는 찾지 못했습니다.</p>","faq":[{"question":"푸초비치는 ATP 투어에서 몇 번 우승했나요?","answer":"3회입니다. 2018년 제네바, 2024년 부쿠레슈티, 2025년 윈스턴세일럼에서 우승했습니다. 이 밖에 2019년 소피아(다닐 메드베데프에게 패)와 2021년 로테르담(안드레이 루블레프에게 패)에서 결승에 올라, ATP 투어 단식 결승은 모두 5회입니다."},{"question":"2018년 제네바 결승 상대는 누구였나요?","answer":"페터 고요브치크입니다. ATP 기사에 따르면 6-2, 6-2로 이겼고, 스탄 바브린카는 8강에서 꺾었습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2021년 윔블던 8강입니다. 호주오픈(2018·2020년)과 롤랑가로스(2020년)는 4회전, US오픈은 3회전(2020년)이 최고입니다."},{"question":"주니어 시절 성적은 어땠나요?","answer":"ATP 공식 바이오에 따르면 2010년 윔블던 주니어 남자 단식에서 무실세트로 우승했고 주니어 세계 1위에 올랐습니다."}]}
    },
    'borna-coric': {
        image: '/images/players/borna-coric.png',
        name: '보르나 초리치', nameEn: 'Borna Coric', country: 'Croatia', countryFlag: '🇭🇷', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "크로아티아의 남자 프로 테니스 선수입니다. 2017년 마라케시, 2018년 할레(결승 로저 페더러전 승), 2022년 신시내티 마스터스 1000에서 우승했고, 2018년 크로아티아의 데이비스컵 우승 멤버였습니다. 2021년 5월 오른쪽 어깨 수술 뒤 2022년 복귀해 ATP 올해의 컴백 선수로 뽑혔습니다.",
        detailedProfile: {"oneLineSummary":"2022 신시내티 마스터스 1000 우승, 2018 할레 우승, 최고 12위를 기록한 크로아티아 선수.","whyNotable":"<p>보르나 초리치(Borna Ćorić)는 크로아티아의 남자 프로 테니스 선수입니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2020/2020-atp-media-guide-player-bios-a-to-d.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2020 ATP 미디어 가이드</a>에 따르면 1996년 11월 14일 자그레브에서 태어났고, 키 1.88m, 오른손잡이에 투핸드 백핸드를 칩니다.</p><ul><li>2022년 8월 신시내티 마스터스 1000 우승. 당시 152위로, 대회 공식 사이트는 1973년 ATP 순위 도입 이후 신시내티 최저 순위 우승자라고 적었습니다.</li><li>2018년 할레 우승. 결승에서 <a href=\"/players/roger-federer\">로저 페더러</a>를 이겼습니다.</li><li>2017년 마라케시에서 투어 첫 우승(필리프 콜슈라이버전 매치 포인트 5개를 막고).</li><li>2018년 크로아티아의 데이비스컵 우승에 힘을 보탰습니다.</li><li>커리어 최고 12위(2018년 11월 5일).</li></ul><p>외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지가 확인한 공식 자료(ATP 공식 소개, 미디어 가이드, 대회 기사)는 초리치의 기술을 수치나 별명으로 평가하지 않습니다. 그래서 ‘조코비치를 닮았다’ 같은 비교는 적지 않았습니다.</p><p>공식 기록이 보여 주는 특징은 상위 선수를 상대로 낸 결과입니다. 2022년 신시내티에서 그는 3위 <a href=\"/players/rafael-nadal\">라파엘 나달</a>, 9위 펠릭스 오제알리아심, 7위 <a href=\"/players/stefanos-tsitsipas\">스테파노스 치치파스</a>를 한 주에 이겼습니다(<a href=\"https://cincinnatiopen.com/news/mens-champion-2022/\" target=\"_blank\" rel=\"noopener noreferrer\">대회 공식 기사</a>).</p><h3>관전 기록표(편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"초리치 관전 기록표\" tabindex=\"0\"><table><caption>초리치 경기 영상을 볼 때 쓰는 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">랠리 길이</th><td>포인트마다 공을 주고받은 횟수를 대략 4회 이하·5~8회·9회 이상으로 나눠 적기</td><td>“5~8회 구간에서 3득점 2실점”</td></tr><tr><th scope=\"row\">득점 방식</th><td>위너로 끝났는지, 상대 실수로 끝났는지 구분</td><td>“위너 2, 상대 실수 4”</td></tr><tr><th scope=\"row\">중요한 점수</th><td>30-30, 듀스, 브레이크 포인트에서 선택한 샷</td><td>“브레이크 포인트에서 크로스 랠리 유지”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주는 것이며 실제 경기 분석 결과가 아닙니다. 동호회 경기에도 같은 표를 써서 내가 어떤 랠리 길이에서 점수를 많이 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"초리치 연도별 주요 기록\" tabindex=\"0\"><table><caption>초리치 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2013년</th><td>윔블던 주니어에서 정현에게 패(정현의 ATP 소개 기준)</td><td>ATP 정현 공식 소개</td></tr><tr><th scope=\"row\">2016년 9월</th><td>오른쪽 무릎 수술</td><td>ATP 공식 소개</td></tr><tr><th scope=\"row\">2017년</th><td>마라케시 우승, 투어 첫 타이틀</td><td>ATP 공식 소개·2020 미디어 가이드</td></tr><tr><th scope=\"row\">2018년</th><td>할레 우승(결승 페더러전 승), 데이비스컵 우승 멤버, 11월 5일 커리어 최고 12위</td><td>ATP 공식 소개·2020 미디어 가이드</td></tr><tr><th scope=\"row\">2021년 5월</th><td>오른쪽 어깨 수술, 2021년 3월부터 2022년 3월까지 약 12개월 공백</td><td>ATP 공식 소개·ATP 2022 시상 기사</td></tr><tr><th scope=\"row\">2022년</th><td>5월 278위까지 하락, 8월 신시내티 우승, 연말 26위, ATP '올해의 컴백 선수'</td><td>ATP 2022년 12월 14일 기사·대회 공식 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/en/players/borna-coric/cg80/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 소개</a>, <a href=\"https://www.atptour.com/-/media/files/media-guide/2020/2020-atp-media-guide-player-bios-a-to-d.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2020 ATP 미디어 가이드 선수 소개(A~D)</a>, <a href=\"https://cincinnatiopen.com/news/mens-champion-2022/\" target=\"_blank\" rel=\"noopener noreferrer\">신시내티 오픈 2022 우승 기사</a>, <a href=\"https://www.atptour.com/en/news/coric-atp-awards-2022-comeback-player-of-the-year\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2022 올해의 컴백 선수 기사</a>. 표는 대표 기록만 고른 것입니다. 부상과 수술은 공식 자료에 적힌 시기만 옮겼으며 진단이나 치료 방법은 다루지 않습니다.</p>","signatureMatch":{"title":"2022 신시내티 결승 vs 스테파노스 치치파스","date":"2022년 8월 21일","description":"초리치가 7-6(0), 6-2로 이겨 첫 마스터스 1000 타이틀을 딴 결승입니다. 대회 공식 기사에 따르면 그는 152위로 출전해 그 주에 3위 나달, 9위 오제알리아심, 7위 치치파스를 이겼고, 1973년 ATP 순위 도입 이후 신시내티 최저 순위 우승자가 됐습니다. 이 우승으로 순위가 123계단 올라 29위가 될 예정이라고 기사는 적었습니다. 영상을 볼 때는 1세트 타이브레이크의 일곱 포인트를 하나씩 어떻게 끝났는지 적어 보세요. 이 기록은 독자가 직접 할 항목입니다.","sourceUrl":"https://cincinnatiopen.com/news/mens-champion-2022/"},"fanAppeal":"<p>초리치는 2022년 시즌 뒤 동료 선수들의 투표로 ATP ‘올해의 컴백 선수’에 뽑혔습니다(<a href=\"https://www.atptour.com/en/news/coric-atp-awards-2022-comeback-player-of-the-year\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 같은 기사에 따르면 그는 2021년 5월 오른쪽 어깨 수술 뒤 약 1년을 쉬었고, 2022년 3월 인디언웰스에서 복귀해 6월 이탈리아에서 챌린저 우승을 거둔 뒤 8월 신시내티 정상에 올랐습니다. 수상 뒤에는 “내게 큰 의미가 있다”고 말했습니다.</p><p>한국 팬에게는 접점이 하나 있습니다. ATP의 정현 공식 소개는 정현이 2013년 윔블던 주니어 결승으로 가는 길에 초리치와 <a href=\"/players/nick-kyrgios\">닉 키리오스</a>를 이겼다고 적고 있습니다(<a href=\"/players/hyeon-chung\">정현 프로필</a>).</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 공식 자료에서 은퇴 발표는 찾지 못했습니다.</strong></p><p><a href=\"https://www.atptour.com/en/players/borna-coric/cg80/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 소개</a>의 최신 갱신 표시는 2025년 8월 23일이며, 2024~2026년 출전 내용은 담고 있지 않습니다. ATP 공식 선수 활동 페이지도 이 페이지 작성 시점에 자료를 보여 주지 않아, 2026년 출전 여부와 현재 상태를 공식 자료로 확인하지 못했습니다.</p><p>최신 출전 기록과 순위는 ATP 공식 선수 페이지에서 직접 확인하세요.</p>","faq":[{"question":"초리치의 가장 큰 우승은 무엇인가요?","answer":"2022년 8월 신시내티 마스터스 1000 우승입니다. 결승에서 스테파노스 치치파스를 7-6(0), 6-2로 이겼고, 출전 당시 순위는 152위였습니다."},{"question":"페더러를 이기고 우승한 대회가 있나요?","answer":"2018년 할레 대회입니다. ATP 공식 소개와 2020 ATP 미디어 가이드는 그가 결승에서 페더러를 이기고 우승했다고 적고 있습니다."},{"question":"어깨 수술은 언제 받았나요?","answer":"ATP 공식 소개에 따르면 2021년 5월 오른쪽 어깨 수술을 받았고, 2021년 3월부터 2022년 3월까지 약 12개월 동안 경기에 나서지 못했습니다. 이 페이지는 진단이나 치료 내용은 다루지 않습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"12위입니다. 2020 ATP 미디어 가이드는 그 날짜를 2018년 11월 5일로 적고 있습니다."}]}
    },
    'gael-monfils': {
        name: '가엘 몽피스', nameEn: 'Gael Monfils', country: 'France', countryFlag: '🇫🇷', image: '/images/players/gael-monfils.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '코트 위의 쇼맨 "La Monf". 믿을 수 없는 운동신경과 화려한 플레이로 관중들을 열광시키는 테니스계 최고의 엔터테이너입니다.',
        detailedProfile: {
            faq: [
                {
                    question: "가엘 몽피스 선수의 플레이 스타일은 어떤가요?",
                    answer: "가엘 몽피스 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "가엘 몽피스 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "가엘 몽피스 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "가엘 몽피스 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '중력을 거스르는 점프와 믿을 수 없는 샷, 테니스 역사상 최고의 "슈퍼 히어로" 엔터테이너.',
            whyNotable: `
                <p><strong>"La Monf, 코트 위의 예술가"</strong></p>
                <p>가엘 몽피스는 승패를 떠나 가장 보고 싶은 경기를 하는 선수입니다. 슬라이딩하며 치는 샷, 360도 회전 스매싱 등 묘기에 가까운 플레이로 관중들을 매료시킵니다.</p>
                <p>단순한 쇼맨이 아니라 세계 랭킹 6위까지 올랐던 실력파이며, 30대 후반까지 투어 우승을 차지할 만큼 자기 관리가 철저했던 "살아있는 전설"이며, 2026 시즌을 끝으로 은퇴한다고 발표했습니다(ATP 기준).</p>
            `,
            playStyle: `
                <p><strong>"카운터 펀처 + 아크로바틱 디펜더"</strong></p>
                <p>엄청난 스피드와 탄력을 바탕으로 불가능해 보이는 공을 건져냅니다. 수비 위주의 플레이를 하다가 기습적으로 터뜨리는 강력한 포핸드는 그의 전매특허입니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>운동신경:</strong> NBA 선수를 연상시키는 점프력과 유연성은 타의 추종을 불허합니다.</li>
                    <li><strong>포핸드:</strong> 시속 190km가 넘는 포핸드 위너를 칠 수 있는 파워를 감추고 있습니다.</li>
                    <li><strong>쇼맨십:</strong> 관중의 호응을 유도하고 즐기는 스타성은 경기 분위기를 순식간에 반전시킵니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '스피드 (Speed)', score: 10, description: '순간 스피드와 점프력은 역대 최고 수준.' },
                { name: '엔터테인먼트 (Showmanship)', score: 10, description: '관중을 미치게 만드는 스타성.' },
                { name: '수비 (Defense)', score: 9.5, description: '코트 어디서든 공을 넘겨보냄.' },
                { name: '서브 (Serve)', score: 9, description: '최고 235km/h에 달하는 강서브 보유.' },
                { name: '집중력 (Focus)', score: 7, description: '분위기에 휩쓸려 경기를 내줄 때가 있음.' },
                { name: '전술 (Tactics)', score: 7.5, description: '본능에 의존하는 경향이 강함.' }
            ],
            growthStory: `
                <p>프랑스 파리 출신으로 아버지는 과들루프, 어머니는 마르티니크 출신입니다. 주니어 시절 3개 그랜드슬램을 석권하며 '천재' 소리를 들었습니다.</p>
                <p>프로 데뷔 후 잦은 부상으로 기대만큼의 성적을 못 냈다는 평도 있지만, 20년 가까이 Top 100을 유지하며 롱런하고 있습니다. 동료 선수 엘리나 스비톨리나와 결혼하여 '테니스 부부'로도 유명합니다.</p>
            `,
            signatureMatch: {
                title: '2014 US 오픈 8강 vs 로저 페더러',
                date: '2014. 09. 05',
                description: '비록 2-3으로 역전패했지만, 몽피스의 재능이 폭발한 경기. 페더러를 벼랑 끝까지 몰아붙이며 매치 포인트까지 잡았던, US 오픈 역사상 가장 재미있는 경기 중 하나로 꼽힙니다.'
            },
            recentForm: `
                <p><strong>"즐기는 베테랑"</strong></p>
                <p>2023년 스톡홀름 오픈 우승으로 12년 연속 투어 결승 진출 기록을 세웠습니다. 승패에 연연하기보다 테니스 자체를 즐기며 황혼기를 불태우고 있습니다.</p>
            `
        }
    },
    'matteo-berrettini': {
        name: '마테오 베레티니', nameEn: 'Matteo Berrettini', country: 'Italy', countryFlag: '🇮🇹', image: '/images/players/matteo-berrettini.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '이탈리아의 "망치(The Hammer)". 모델 같은 외모와 그에 걸맞은 파괴적인 포핸드, 강력한 서브로 윔블던 준우승을 차지한 스타 플레이어입니다.',
        detailedProfile: {
            faq: [
                {
                    question: "마테오 베레티니 선수의 플레이 스타일은 어떤가요?",
                    answer: "마테오 베레티니 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "마테오 베레티니 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "마테오 베레티니 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "마테오 베레티니 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '파괴적인 서브와 포핸드라는 "두 개의 망치"를 휘무르는 이탈리아의 다비드상.',
            whyNotable: `
                <p><strong>"이탈리아 테니스의 르네상스를 연 주역"</strong></p>
                <p>마테오 베레티니는 이탈리아 남자 선수 최초로 윔블던 결승(2021)에 진출하며 자국 테니스의 부흥을 이끌었습니다. 'The Hammer'라는 별명처럼 강력한 힘을 앞세운 플레이는 잔디 코트에서 특히 위력을 발휘합니다.</p>
                <p>그의 잘생긴 외모와 보스 같은 카리스마는 패션계에서도 주목받아, 휴고 보스(Hugo Boss)의 글로벌 앰버서더로도 활동하고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"빅 서버 + 포핸드 몬스터"</strong></p>
                <p>전형적인 '원투 펀치' 스타일입니다. 서브로 상대를 무너뜨리고, 포핸드로 마무리합니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>서브:</strong> 시속 220km를 넘나드는 대포알 서브는 투어에서 가장 위력적인 무기 중 하나입니다.</li>
                    <li><strong>포핸드:</strong> 엄청난 라켓 헤드 스피드에서 나오는 탑스핀 포핸드는 '망치'처럼 무겁고 강력합니다.</li>
                    <li><strong>백핸드:</strong> 상대적으로 약점으로 꼽히지만, 정교한 슬라이스로 이를 보완하며 템포 조절을 합니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '서브 (Serve)', score: 10, description: '브레이크가 거의 불가능한 수준의 서브 게임.' },
                { name: '포핸드 (Forehand)', score: 10, description: '걸리면 끝나는 필살기.' },
                { name: '파워 (Power)', score: 9.5, description: '순수 힘 대결에서는 밀리는 법이 없음.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '중요한 순간 서브로 위기를 탈출하는 대담함.' },
                { name: '체력 (Stamina)', score: 7.5, description: '잦은 부상이 발목을 잡음.' },
                { name: '백핸드 (Backhand)', score: 7, description: '슬라이스는 좋으나 공격력은 부족.' }
            ],
            growthStory: `
                <p>이탈리아 로마 출신으로, 전직 테니스 선수였던 부모님의 영향을 받았습니다. 늦게 꽃을 피운 편으로, 2019년 US 오픈 4강에 오르며 세계적인 주목을 받기 시작했습니다.</p>
                <p>이후 윔블던 준우승, 호주 오픈 4강 등 메이저 대회에서 꾸준히 성적을 냈으나, 복근과 손목 부상으로 긴 재활의 시간을 보내기도 했습니다. 최근 우승을 차지하며 부활의 신호탄을 쏘아 올렸습니다.</p>
            `,
            signatureMatch: {
                title: '2021 윔블던 결승 vs 노박 조코비치',
                date: '2021. 07. 11',
                description: '이탈리아 역사상 첫 윔블던 결승. 비록 조코비치의 벽에 막혀 준우승에 그쳤지만, 첫 세트를 따내며 디펜딩 챔피언을 긴장시켰던 명승부였습니다.'
            },
            recentForm: `
                <p><strong>"부활하는 거인"</strong></p>
                <p>2024년, 긴 부상 공백을 깨고 복귀하여 마라케시 오픈 우승을 차지했습니다. 여전한 서브 파워를 과시하며 잔디 시즌에서의 활약을 예고하고 있습니다.</p>
            `
        }
    },
    'felix-auger-aliassime': {
        image: '/images/players/felix-auger-aliassime.png',
        name: '펠릭스 오제 알리아심', nameEn: 'Felix Auger-Aliassime', country: 'Canada', countryFlag: '🇨🇦', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '캐나다의 차세대 리더. 완벽한 신체 조건과 성실함, 그리고 폭발적인 재능을 겸비한 "FA2". 토니 나달의 지도를 받으며 계속 성장 중입니다.',
        detailedProfile: {
            faq: [
                {
                    question: "펠릭스 오제 알리아심 선수의 플레이 스타일은 어떤가요?",
                    answer: "펠릭스 오제 알리아심 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "펠릭스 오제 알리아심 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "펠릭스 오제 알리아심 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "펠릭스 오제 알리아심 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '나달의 스승 토니 나달이 선택한 재능, 완벽한 피지컬과 성실함으로 무장한 캐나다의 영건.',
            whyNotable: `
                <p><strong>"준비된 슈퍼스타"</strong></p>
                <p>펠릭스 오제 알리아심은 주니어 시절부터 '완성형 선수'로 평가받았습니다. ATP 투어 결승에서 8연패를 당하는 불운의 징크스도 있었지만, 이를 극복하고 2022년 한 해에만 4승을 쓸어 담으며 알을 깨고 나왔습니다.</p>
                <p>라파엘 나달을 키워낸 '토니 나달'이 코치로 합류했다는 사실만으로도 그의 잠재력이 얼마나 큰지 알 수 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"다재다능한 올라운더 (Athletic All-Rounder)"</strong></p>
                <p>큰 키(193cm)와 유연함, 스피드를 모두 갖춘 완벽한 피지컬에서 나오는 테니스를 구사합니다. 특별한 약점이 없는 것이 강점입니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>서브:</strong> 매우 부드러운 폼에서 나오는 강서브는 정확도와 파워를 모두 겸비했습니다.</li>
                    <li><strong>포핸드:</strong> 타점을 앞에서 잡아 채는 공격적인 포핸드로 경기를 주도합니다.</li>
                    <li><strong>움직임:</strong> 큰 키에도 불구하고 풋워크가 매우 가볍고 빠릅니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '피지컬 (Physicality)', score: 9.5, description: '현대 테니스에 최적화된 신체 조건.' },
                { name: '서브 (Serve)', score: 9, description: '에이스 생산 능력이 탁월함.' },
                { name: '포핸드 (Forehand)', score: 9, description: '공격의 시발점이자 마무리 무기.' },
                { name: '스피드 (Speed)', score: 9, description: '코트 커버리지가 매우 좋음.' },
                { name: '멘탈 (Mental)', score: 8, description: '결승전 징크스는 극복했으나 기복이 있음.' },
                { name: '백핸드 (Backhand)', score: 8, description: '견고하지만 결정력은 포핸드보다 낮음.' }
            ],
            growthStory: `
                <p>캐나다 몬트리올 출신으로 아버지는 토고, 어머니는 캐나다인입니다. 14세에 챌린저 투어 본선 승리를 거두며 최연소 기록을 갈아치웠습니다.</p>
                <p>데뷔 초 '결승전 전패'라는 꼬리표가 따라다녔으나, 끊임없는 노력과 멘탈 관리로 2022년 로테르담 오픈에서 첫 우승을 차지하며 징크스를 깼습니다. 캐나다 국가대표로서 데이비스 컵 우승을 이끌기도 했습니다.</p>
            `,
            signatureMatch: {
                title: '2022 US 오픈 2라운드 vs 잭 드레이퍼',
                date: '2022. 09. 01',
                description: '그의 잠재력이 폭발했던 시기. 압도적인 기량으로 상대를 제압하며 생애 첫 그랜드슬램 4강(2021 US 오픈)에 이어 꾸준한 메이저 경쟁력을 증명했습니다.'
            },
            recentForm: `
                <p><strong>"재도약 준비"</strong></p>
                <p>2023년 부상 등으로 잠시 주춤하며 랭킹이 떨어졌지만, 2024년 마드리드 마스터스 결승에 진출하며 다시 폼을 끌어올리고 있습니다. 언제든 Top 5에 복귀할 수 있는 저력을 가진 선수입니다.</p>
            `
        }
    },

    'denis-shapovalov': {
        image: '/images/players/denis-shapovalov.png',
        name: '데니스 샤포발로프', nameEn: 'Denis Shapovalov', country: 'Canada', countryFlag: '🇨🇦', gender: 'male',
        plays: 'Left-handed', backhand: 'One-handed',
        longBio: '코트 위의 야생마 "El Shapo". 폭발적인 점프 원핸드 백핸드와 다이나믹한 플레이로 팬들의 사랑을 받는 공격형 테니스의 진수입니다.',
        detailedProfile: {
            faq: [
                {
                    question: "데니스 샤포발로프 선수의 플레이 스타일은 어떤가요?",
                    answer: "데니스 샤포발로프 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "데니스 샤포발로프 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "데니스 샤포발로프 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "데니스 샤포발로프 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '하늘을 나는 듯한 점프 원핸드 백핸드, 긁히는 날에는 누구도 막을 수 없는 "El Shapo".',
            whyNotable: `
                <p><strong>"가장 화려한 원핸드 백핸드의 소유자"</strong></p>
                <p>데니스 샤포발로프는 현역 선수 중 가장 다이나믹한 폼을 가진 선수 중 하나입니다. 특히 베이스라인에서 도움닫기 후 공중으로 날아올라 때리는 '점핑 원핸드 백핸드'는 그의 트레이드마크이자 테니스 하이라이트 필름의 단골 소재입니다.</p>
                <p>랩 음악을 만들어 발표할 정도로 끼가 넘치며, 코트 위에서도 감정을 숨기지 않는 열정적인 모습으로 'El Shapo'라는 애칭으로 불립니다.</p>
            `,
            playStyle: `
                <p><strong>"하이 리스크 하이 리턴 (Aggressive All-Court)"</strong></p>
                <p>샤포발로프의 사전에는 '수비'가 없습니다. 서브부터 리턴, 스트로크까지 모든 샷을 풀스윙으로 때려 위너를 노립니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>서브:</strong> 왼손잡이 특유의 슬라이스 서브와 강력한 플랫 서브를 섞어 구사합니다.</li>
                    <li><strong>원핸드 백핸드:</strong> 타점이 매우 높고 공격적입니다. 다운더라인 위너가 터지는 날은 승리를 장담합니다.</li>
                    <li><strong>포핸드:</strong> 백핸드 못지않게 강력한 파워를 자랑하며, 회전량이 많아 바운드 후 크게 튀어 오릅니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '파워 (Power)', score: 10, description: '모든 샷을 전력으로 때리는 파괴력.' },
                { name: '스타성 (Star Quality)', score: 10, description: '화려한 플레이로 관중을 사로잡음.' },
                { name: '백핸드 (Backhand)', score: 9.5, description: '예술에 가까운 점프 원핸드 백핸드.' },
                { name: '서브 (Serve)', score: 9, description: '왼손잡이 이점을 살린 까다로운 서브.' },
                { name: '안정성 (Consistency)', score: 5, description: '위너만큼 에러도 많이 쏟아냄.' },
                { name: '멘탈 (Mental)', score: 6, description: '경기가 안 풀릴 때 스스로 무너지는 경향.' }
            ],
            growthStory: `
                <p>이스라엘 텔아비브에서 태어나 캐나다로 이주했습니다. 어머니가 직접 테니스 코치로서 그를 지도했습니다. 2017년 몬트리올 마스터스에서 라파엘 나달을 꺾으며 혜성처럼 등장, '넥스트 제너레이션'의 선두주자로 주목받았습니다.</p>
                <p>이후 윔블던 4강(2021)에 오르며 가능성을 증명했지만, 잦은 기복과 부상을 줄이는 것이 과제입니다.</p>
            `,
            signatureMatch: {
                title: '2017 몬트리올 마스터스 16강 vs 라파엘 나달',
                date: '2017. 08. 11',
                description: "전 세계에 자신의 이름을 알린 경기. 18세의 와일드카드 선수가 홈 관중 앞에서 '흙신' 나달을 상대로 믿을 수 없는 위너들을 쏟아내며 역전승을 거둔, 캐나다 테니스 역사상 가장 짜릿한 순간 중 하나입니다."
            },
            recentForm: `
                <p><strong>"절치부심"</strong></p>
                <p>2023년 무릎 부상으로 랭킹이 100위권 밖으로 밀려났으나, 2024년 복귀 후 다시 랭킹을 끌어올리고 있습니다. 여전한 폭발력을 보여주며 재기를 노리고 있습니다.</p>
            `
        }
    },
    'alexander-bublik': {
        image: '/images/players/alexander-bublik.png',
        name: '알렉산더 버블릭', nameEn: 'Alexander Bublik', country: 'Kazakhstan', countryFlag: '🇰🇿', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '코트 위의 악동이자 천재. 언더암 서브, 트위너 등 예측할 수 없는 변칙 플레이로 상대를 혼란에 빠뜨리는 "Trickster"입니다.',
        detailedProfile: {
            faq: [
                {
                    question: "알렉산더 버블릭 선수의 플레이 스타일은 어떤가요?",
                    answer: "알렉산더 버블릭 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "알렉산더 버블릭 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "알렉산더 버블릭 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "알렉산더 버블릭 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '언더암 서브와 묘기 샷의 달인, 테니스를 가장 창의적으로(혹은 이상하게) 치는 "The Trickster".',
            whyNotable: `
                <p><strong>"지루한 테니스는 거부한다"</strong></p>
                <p>알렉산더 버블릭은 투어에서 가장 독특한 캐릭터입니다. "테니스가 싫다"고 공공연하게 말하면서도(상금을 위해 뛴다고 농담 반 진담 반으로 말함), 코트 위에서는 누구보다 천재적인 감각으로 묘기 샷을 선보입니다.</p>
                <p>불리한 상황에서 갑자기 언더암 서브를 넣거나, 라켓 손잡이로 공을 치는 등 기상천외한 플레이로 관중들을 웃게 만들고 상대를 당황시킵니다.</p>
            `,
            playStyle: `
                <p><strong>"예측 불가능한 변칙 플레이어"</strong></p>
                <p>정석적인 랠리를 싫어합니다. 드롭샷, 로브, 슬라이스 등 온갖 기술을 섞어 상자의 리듬을 깨는 데 주력합니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>서브:</strong> 투어 최상위권의 서브 파워를 가졌습니다. 세컨드 서브에서도 시속 220km를 때리는 도박적인 플레이를 즐깁니다.</li>
                    <li><strong>터치:</strong> 드롭샷 감각은 천부적입니다.</li>
                    <li><strong>변칙:</strong> 언더암 서브 빈도가 투어에서 가장 높으며, 성공률도 꽤 높습니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '창의성 (Creativity)', score: 10, description: '상상 그 이상의 플레이를 보여줌.' },
                { name: '서브 (Serve)', score: 9.5, description: '에이스와 더블 폴트 모두 많음.' },
                { name: '터치 (Touch)', score: 9.5, description: '드롭샷과 발리 감각이 매우 뛰어남.' },
                { name: '파워 (Power)', score: 8.5, description: '마음먹고 치면 매우 강력함.' },
                { name: '멘탈 (Mental)', score: 5, description: '경기가 안 풀리면 라켓을 부수거나 대충 침.' },
                { name: '성실함 (Effort)', score: 4, description: '최선을 다하지 않는 것처럼 보일 때가 있음.' }
            ],
            growthStory: `
                <p>러시아 가치나 출신이나, 지원을 받기 위해 카자흐스탄으로 국적을 옮겼습니다. 주니어 시절부터 재능은 인정받았으나, 자유분방한 성격 탓에 코치들과 마찰이 잦았습니다.</p>
                <p>하지만 2022년 몽펠리에 오픈에서 즈베레프를 꺾고 첫 우승을 차지하며 재능을 증명했고, 2023년 할레 오픈(잔디)에서도 루블레프를 꺾고 우승하며 큰 무대에서도 통하는 실력자임을 보여주었습니다.</p>
            `,
            signatureMatch: {
                title: '2023 할레 오픈 결승 vs 안드레이 루블레프',
                date: '2023. 06. 25',
                description: '버블릭의 재능이 만개한 대회. 결승전에서 강력한 우승 후보 루블레프를 상대로 서브와 변칙 플레이를 적절히 섞어가며 승리, 생애 첫 ATP 500 시리즈 타이틀을 획득했습니다.'
            },
            recentForm: `
                <p><strong>"커리어 하이"</strong></p>
                <p>2024년 몽펠리에 오픈 우승, 두바이 챔피언십 결승 진출 등 시즌 초반 커리어 최고의 성적을 거두며 랭킹 20위권 내에 안착했습니다.</p>
            `
        }
    },
    'jack-draper': {
        image: '/images/players/jack-draper.png',
        name: '잭 드레이퍼', nameEn: 'Jack Draper', country: 'United Kingdom', countryFlag: '🇬🇧', gender: 'male',
        plays: 'Left-handed', backhand: 'Two-handed',
        longBio: '영국 테니스의 새로운 희망. 앤디 머레이의 뒤를 이을 재목으로 평가받으며, 강력한 왼손 서브와 묵직한 포핸드가 강점인 라이징 스타입니다.',
        detailedProfile: {
            faq: [
                {
                    question: "잭 드레이퍼 선수의 플레이 스타일은 어떤가요?",
                    answer: "잭 드레이퍼 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "잭 드레이퍼 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "잭 드레이퍼 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "잭 드레이퍼 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '앤디 머레이가 지목한 영국의 후계자, 왼손에서 뿜어져 나오는 묵직한 파워.',
            whyNotable: `
                <p><strong>"영국 테니스의 차세대 기수"</strong></p>
                <p>잭 드레이퍼는 어린 시절부터 영국 테니스계의 기대를 한 몸에 받아온 엘리트 유망주입니다. 193cm의 훌륭한 신체 조건과 왼손잡이라는 이점, 그리고 침착한 멘탈까지 갖춰 차기 Grand Slam 챔피언 후보로 거론됩니다.</p>
                <p>우상인 앤디 머레이의 멘토링을 받으며 빠르게 성장하고 있어, 영국 팬들의 사랑을 독차지하고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"파워풀한 왼손잡이 베이스라이너"</strong></p>
                <p>나달을 연상시키는 묵직한 왼손 포핸드가 주무기입니다. 하지만 나달보다는 좀 더 플랫하고 공격적인 성향을 띱니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>서브:</strong> 왼손잡이 특유의 슬라이스 서브가 코트 밖으로 빠져나가며 상대를 괴롭힙니다.</li>
                    <li><strong>포핸드:</strong> 매우 강한 파워를 실어 때리는 포핸드 역크로스 샷이 일품입니다.</li>
                    <li><strong>피지컬:</strong> 어린 나이임에도 완성된 근육질 몸매를 가지고 있어 힘 대결에서 밀리지 않습니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '파워 (Power)', score: 9, description: '타고난 힘이 장사.' },
                { name: '서브 (Serve)', score: 9, description: '왼손잡이 이점이 더해져 매우 까다로움.' },
                { name: '포핸드 (Forehand)', score: 9, description: '경기를 주도하는 확실한 무기.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '어린 나이답지 않게 차분함.' },
                { name: '체력 (Stamina)', score: 7, description: '잦은 부상이 성장의 걸림돌.' },
                { name: '네트 플레이 (Net)', score: 7.5, description: '준수하지만 발전이 필요함.' }
            ],
            growthStory: `
                <p>영국 런던 근교 서튼 출신으로, 아버지는 영국 테니스 협회(LTA) CEO를 지낸 로저 드레이퍼, 어머니는 주니어 테니스 챔피언 출신입니다.</p>
                <p>2018년 윔블던 주니어 준우승으로 두각을 나타냈고, 2022년 넥스트 제너레이션 파이널스에 진출하며 세계 무대에 이름을 알렸습니다. 2024년 슈투트가르트 오픈에서 베레티니를 꺾고 생애 첫 투어 우승을 차지했습니다.</p>
            `,
            signatureMatch: {
                title: '2024 슈투트가르트 오픈 결승 vs 마테오 베레티니',
                date: '2024. 06. 16',
                description: '잔디 코트 강자 베레티니를 상대로 접전 끝에 2-1 승리를 거두며 생애 첫 ATP 투어 타이틀을 획득했습니다. 영국 남자 테니스의 자존심을 세운 날입니다.'
            },
            recentForm: `
                <p><strong>"잠재력 폭발"</strong></p>
                <p>첫 우승의 기세를 몰아 랭킹을 급격히 끌어올리고 있습니다. 부상만 없다면 Top 10 진입도 머지않아 보이는 상승세입니다.</p>
            `
        }
    },
    'arthur-fils': {
        name: '아서 필스', nameEn: 'Arthur Fils', country: 'France', countryFlag: '🇫🇷', image: '/images/players/arthur-fils.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "프랑스 봉두플 출신의 오른손잡이 ATP 선수 아서 필스(2004년 6월 12일생, 키 1.85m)입니다. 2023년 리옹, 2024년 함부르크·도쿄, 2026년 바르셀로나·신시내티 마스터스 1000에서 ATP 투어 단식 타이틀 5개를 땄고, 2026년 11월 23일 자 ATP 랭킹에서 커리어 최고 단식 6위에 올랐으며, 2026년 니토 ATP 파이널스에 출전했습니다. 그랜드슬램 최고 성적은 단식 2024년 윔블던 4회전, 복식 2023년 윔블던 2회전입니다(ATP·롤랑가로스 공식 자료).",
        detailedProfile: {"oneLineSummary":"ATP 투어 단식 타이틀 5개(2026년 신시내티 마스터스 1000 포함)를 딴 프랑스의 아서 필스.","whyNotable":"<p>아서 필스(Arthur Fils)는 2004년 6월 12일 프랑스 봉두플에서 태어난 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/47762-a.fils\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키를 1.85m로 적고 있습니다.</p><ul><li>ATP 투어 단식 타이틀은 5개입니다. 2023년 리옹, 2024년 함부르크와 도쿄, 2026년 바르셀로나와 신시내티입니다(<a href=\"https://www.atptour.com/en/players/arthur-fils/f0f1/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>, <a href=\"https://www.atptour.com/en/news/fils-tiafoe-cincinnati-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 신시내티 결승 기사</a>). ATP 기사는 신시내티 타이틀을 그의 다섯 번째 ATP 투어 트로피이자 첫 마스터스 1000 타이틀로 적었습니다.</li><li>ATP 기사(2026년 8월 23일)는 그를 2014년 이후 처음 나온 프랑스인 마스터스 1000 챔피언으로 소개했습니다.</li><li>2026년 11월 니토 ATP 파이널스에 나갔습니다. ATP 바이오는 2016년 가엘 몽피스 이후 처음 이 대회 출전 자격을 얻은 프랑스 선수라고 적었습니다.</li><li>순위: <a href=\"https://www.atptour.com/en/news/alcaraz-pif-atp-rankings-23-november-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 랭킹 기사(2026년 11월 23일)</a>는 필스가 한 계단 올라 커리어 최고 단식 6위가 됐다고 적었습니다. <a href=\"https://www.rolandgarros.com/en-us/players/47762-a.fils\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>(2026년 12월 19일 확인)도 최고 단식 순위를 6위로 표시합니다. 같은 페이지의 최고 복식 순위는 185위입니다.</li></ul><p>외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 필스의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 정보는 오른손잡이, 키 1.85m입니다(롤랑가로스 공식 선수 페이지). 백핸드를 어떻게 치는지는 이번에 연 공식 자료에 적혀 있지 않아 다루지 않습니다.</p><ul><li>2026년 ATP 파이널스에서 그를 이긴 알렉산더 즈베레프는 경기 뒤 필스가 공에 싣는 힘이 커서 상대하기 무척 어려운 선수라고 말했습니다(<a href=\"https://www.atptour.com/en/news/zverev-fils-nitto-atp-finals-2026-thursday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 11월 19일</a>). 상대 선수 한 명의 평가입니다.</li><li>ATP 바이오에 따르면 어릴 적 우상은 로저 페더러였고, 페더러 은퇴 뒤에는 노박 조코비치와 라파엘 나달을 본보기로 삼는다고 답했습니다.</li><li>2026년 신시내티 결승 점수는 6-3, 1-6, 6-0이었습니다(ATP 기사). 세트마다 흐름이 크게 바뀐 경기였다는 점은 점수에서 읽을 수 있는 사실입니다.</li></ul><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>한 세트를 크게 잃은 뒤 다음 세트 첫 게임에서 무엇이 달라지는지 적기</li><li>포인트마다 랠리 길이를 4회 이하, 5~8회, 9회 이상으로 나눠 세기</li><li>브레이크 포인트에서 첫 서비스가 들어갔는지 표시하기</li></ul><p>이 항목은 관찰 기준의 예시일 뿐 선수를 평가한 결과가 아닙니다. 같은 표를 동호회 경기에 쓰면 내가 어떤 랠리 길이에서 점수를 잃는지 알 수 있습니다.</p>","growthStory":"<p>ATP 바이오에 따르면 필스는 다섯 살에 아버지와 함께 테니스를 시작했고, 열두 살까지 아버지에게 배운 뒤 프랑스 테니스 연맹의 지도를 받았습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"아서 필스 주요 기록(2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>아서 필스 주요 기록(2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2004년</th><td>6월 12일 프랑스 봉두플 출생</td><td>롤랑가로스 공식 선수 페이지</td></tr><tr><th scope=\"row\">2021년</th><td>롤랑가로스 주니어 남자 복식 정상(음페치 페리카르(Mpetshi Perricard)와 함께), 주니어 단식은 결승에서 같은 프랑스의 뤼카 반 아쉬(Luca Van Assche)에게 4-6, 2-6으로 패배. 16세, 1,035위로 롤랑가로스 예선 데뷔</td><td>ATP 바이오, ATP 반 아쉬 소개 기사</td></tr><tr><th scope=\"row\">2023년</th><td>리옹에서 첫 ATP 투어 단식 타이틀(와일드카드, 당시 112위). 10월 안트베르펜 결승에서 알렉산더 버블릭에게 4-6, 4-6 패배. 넥스트 젠 ATP 파이널스 결승 진출</td><td>ATP 바이오, ATP 기사(2023년 10월 22일)</td></tr><tr><th scope=\"row\">2024년</th><td>함부르크 결승에서 당시 4위 즈베레프를 이겨 타이틀, 도쿄에서 챔피언십 포인트를 막고 프랑스 선수끼리의 결승을 이겨 타이틀. 윔블던 4회전</td><td>ATP 바이오, 롤랑가로스 공식 선수 페이지</td></tr><tr><th scope=\"row\">2025년</th><td>등 부상으로 약 8개월 쉼</td><td>ATP 기사(2026년 4월 19일)</td></tr><tr><th scope=\"row\">2026년</th><td>2월 도하 결승(카를로스 알카라스에게 패배), 4월 바르셀로나 타이틀, 마이애미·마드리드 4강, 8월 신시내티 마스터스 1000 타이틀, 10월 브뤼셀 4강, 11월 니토 ATP 파이널스 조별리그 1승 2패</td><td>ATP 기사·ATP 바이오</td></tr></tbody></table></div><h3>그랜드슬램 단식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"아서 필스 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>아서 필스 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">윔블던</th><td>4회전(16강)</td><td>2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2023년, 2024년</td></tr></tbody></table></div><h3>그랜드슬램 복식 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"아서 필스 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>아서 필스 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">롤랑가로스</th><td>1회전</td><td>2023년</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2023년</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2023년, 2024년</td></tr></tbody></table></div><p>같은 페이지의 복식 표에는 호주오픈 복식 출전 기록이 없고, 2025년과 2026년 그랜드슬램 복식 기록도 없습니다.</p><p>근거 자료: <a href=\"https://www.atptour.com/en/players/arthur-fils/f0f1/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오(2026년 11월 15일 갱신본)</a>, <a href=\"https://www.rolandgarros.com/en-us/players/47762-a.fils\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지(단식·복식 표)</a>, <a href=\"https://www.atptour.com/en/news/five-things-to-know-about-luca-van-assche\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 반 아쉬 소개 기사</a>, <a href=\"https://www.atptour.com/en/news/fils-bublik-antwerp-2023-sunday-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 안트베르펜 결승 기사(2023년 10월 22일)</a>, <a href=\"https://www.atptour.com/en/news/alcaraz-rublev-doha-2026-sf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 도하 4강 기사(2026년 2월 20일)</a>, <a href=\"https://www.atptour.com/en/news/alcaraz-doha-2026-reaction-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 도하 결승 기사(2026년 2월 22일)</a>, <a href=\"https://www.atptour.com/en/news/fils-rublev-barcelona-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바르셀로나 결승 기사(2026년 4월 19일)</a>. 도하 4강 기사는 도하 결승이 2024년 도쿄 이후 첫 투어 결승이라고 적었습니다. 롤랑가로스 공식 선수 페이지에서 2026년 롤랑가로스 단식 기록은 비어 있습니다.</p>","signatureMatch":{"title":"2026 신시내티 오픈 결승 vs 프랜시스 티아포","date":"2026년 8월","description":"필스는 신시내티 결승에서 프랜시스 티아포(Frances Tiafoe)를 6-3, 1-6, 6-0으로 이기고 첫 마스터스 1000 타이틀을 땄습니다. ATP 기사(2026년 8월 23일)는 이 타이틀이 그의 다섯 번째 ATP 투어 트로피이며, 다음 주 랭킹에서 커리어 최고 11위로 오른다고 적었습니다. 영상을 볼 때는 2세트를 1-6으로 내준 뒤 3세트 첫 세 게임에서 랠리 길이가 어떻게 달라지는지 직접 세어 보세요(편집부 제안).","sourceUrl":"https://www.atptour.com/en/news/fils-tiafoe-cincinnati-2026-final"},"fanAppeal":"<p>ATP 바이오에서 필스는 그랜드슬램 우승과 세계 1위를 꿈으로 꼽으며 “It's always been in my head since I was five years old.”라고 답했습니다. 다섯 살 때부터 품어 온 목표라는 뜻입니다.</p><p>2026년 바르셀로나 타이틀 뒤에는 “It's been eight months struggling with injury, but now we are back on the court and we have won the trophy.”라고 말했습니다(<a href=\"https://www.atptour.com/en/news/fils-rublev-barcelona-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 8개월 부상 공백 뒤 돌아온 과정이 팬들이 이 선수를 응원하는 이유 가운데 하나입니다(편집부 정리).</p><p>함께 볼 만한 프로필: 2026년 결승 상대 <a href=\"/players/frances-tiafoe\">프랜시스 티아포</a>·<a href=\"/players/andrey-rublev\">안드레이 루블레프</a>·<a href=\"/players/carlos-alcaraz\">카를로스 알카라스</a>, 2026 ATP 파이널스 상대 <a href=\"/players/alexander-zverev\">알렉산더 즈베레프</a>, 2026년 브뤼셀 8강에서 이긴 <a href=\"/players/alex-michelsen\">알렉스 미첼슨</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li>2026년 2월 도하 결승에서 카를로스 알카라스에게 졌습니다. ATP 기사는 알카라스가 50분 만에 3게임만 내주고 이겼다고 적었습니다(<a href=\"https://www.atptour.com/en/news/alcaraz-doha-2026-reaction-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</li><li>2026년 4월 바르셀로나 결승에서 안드레이 루블레프를 6-2, 7-6(2)로 이겼습니다. 부상 복귀 뒤 첫 타이틀입니다(<a href=\"https://www.atptour.com/en/news/fils-rublev-barcelona-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</li><li>2026년 8월 신시내티 마스터스 1000 타이틀(<a href=\"https://www.atptour.com/en/news/fils-tiafoe-cincinnati-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</li><li>2026년 10월 브뤼셀에서 알렉스 미첼슨을 8강에서 이기고 4강에 올랐다가 얀레나르트 스트루프(Jan-Lennard Struff)에게 졌습니다. ATP 기사는 이 대회가 그의 시즌 여섯 번째 투어 4강이라고 적었습니다(<a href=\"https://www.atptour.com/en/news/fils-pif-atp-live-race-to-turin-26-october-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 10월 26일</a>).</li><li>2026년 11월 니토 ATP 파이널스 조별리그에서 벤 셸턴에게 지고, 라파엘 조다르(Rafael Jodar)를 4-6, 6-2, 6-2로 이긴 뒤, 알렉산더 즈베레프에게 4-6, 6-7(6)으로 져 탈락했습니다(<a href=\"https://www.atptour.com/en/news/fils-jodar-nitto-atp-finals-2026-tuesday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사 11월 17일</a>, <a href=\"https://www.atptour.com/en/news/zverev-fils-nitto-atp-finals-2026-thursday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사 11월 19일</a>).</li><li>2026년 그랜드슬램 단식: 윔블던 2회전, US오픈 1회전(롤랑가로스 공식 선수 페이지). 호주오픈에는 나가지 않았습니다. <a href=\"https://www.atptour.com/en/news/fils-australia-2026-withdrawal\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 1월 3일)</a>는 등 부상 회복을 이어 가느라 1월 대회에 나서지 않는다고 전했습니다. 롤랑가로스는 부상으로 기권했습니다. <a href=\"https://www.atptour.com/en/news/fils-roland-garros-2026-withdrawal\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 5월 23일)</a>에 따르면 그는 로마에서 엉덩이 쪽 통증을 느낀 뒤 2주 동안 연습하지 못했고, 아픈 곳이 허리인지 엉덩이인지 본인도 확실하지 않다고 말했습니다.</li></ul><p>현재 순위는 매주 바뀌므로 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"아서 필스의 ATP 투어 단식 타이틀은 몇 개인가요?","answer":"5개입니다. 2023년 리옹, 2024년 함부르크와 도쿄, 2026년 바르셀로나와 신시내티입니다. 신시내티는 그의 첫 마스터스 1000 타이틀입니다(ATP 공식 자료)."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 랭킹 기사(2026년 11월 23일)에 따르면 그 주 랭킹에서 커리어 최고 단식 6위에 올랐습니다. 롤랑가로스 공식 선수 페이지도 최고 단식 순위를 6위로 표시합니다. 최고 복식 순위는 185위입니다(롤랑가로스 공식 선수 페이지)."},{"question":"그랜드슬램 단식 최고 성적은 무엇인가요?","answer":"2024년 윔블던 4회전(16강)입니다. 호주오픈과 롤랑가로스는 2025년 3회전, US오픈은 2023년과 2024년 2회전이 최고입니다."},{"question":"그랜드슬램 복식 기록도 있나요?","answer":"롤랑가로스 공식 선수 페이지 기준으로 롤랑가로스 1회전(2023년), 윔블던 2회전(2023년), US오픈 1회전(2023년, 2024년)이 대회별 최고 성적입니다. 호주오픈 복식 기록은 없습니다."},{"question":"2026년 호주오픈과 롤랑가로스에는 왜 나오지 않았나요?","answer":"ATP 기사(2026년 1월 3일)는 등 부상 회복 때문에 1월 대회에 나서지 않는다고 전했습니다. 롤랑가로스는 부상으로 기권했고, ATP 기사(2026년 5월 23일)에 따르면 로마에서 엉덩이 쪽 통증을 느낀 뒤 연습을 하지 못했습니다."},{"question":"2025년에는 왜 경기를 많이 하지 못했나요?","answer":"ATP 기사(2026년 4월 19일)에 따르면 등 부상으로 약 8개월 동안 쉬었고, 2026년 2월 투어에 돌아왔습니다."},{"question":"키와 주로 쓰는 손은요?","answer":"롤랑가로스 공식 선수 페이지 기준 키 1.85m, 오른손잡이입니다."}]}
    },
    'sebastian-korda': {
        name: '세바스찬 코다', nameEn: 'Sebastian Korda', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/sebastian-korda.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '스포츠 명문 코다 가문의 막내. 아버지 페트르 코다의 재능을 물려받아 부드러운 스윙과 정교한 기술을 구사하는 올라운드 플레이어입니다.',
        detailedProfile: {
            faq: [
                {
                    question: "세바스찬 코다 선수의 플레이 스타일은 어떤가요?",
                    answer: "세바스찬 코다 선수는 독특하고 강력한 플레이 스타일을 가지고 있으며, 팬들에게 깊은 인상을 주는 경기를 펼칩니다."
                },
                {
                    question: "세바스찬 코다 선수의 주요 성과는 무엇인가요?",
                    answer: "다양한 투어 대회에서 우수한 성적을 거두었으며, 꾸준히 상위 랭킹을 유지하고 있는 톱 클래스 선수입니다."
                },
                {
                    question: "세바스찬 코다 선수는 어떤 국적의 선수인가요?",
                    answer: "국제 무대에서 자국을 대표하여 활약하고 있는 자랑스러운 테니스 선수입니다."
                },
                {
                    question: "세바스찬 코다 선수에 대한 재미있는 사실이 있나요?",
                    answer: "경기장 밖에서도 팬들과 적극적으로 소통하며, 테니스 외에도 다양한 관심사를 가지고 있는 매력적인 선수입니다."
                }
            ],
            oneLineSummary: '아버지(테니스 챔피언)와 어머니(올림픽 테니스 선수)의 DNA를 물려받은 "테니스 금수저"이자 실력파.',
            whyNotable: `
                <p><strong>"로열 패밀리의 완성작"</strong></p>
                <p>아버지는 1998 호주 오픈 챔피언 페트르 코다, 어머니는 올림픽 테니스 선수 레지나 라이크르토바, 두 누나(넬리, 제시카)는 LPGA 골프 세계 랭킹 1위를 다투는 스타입니다. 그야말로 '스포츠 로열 패밀리'의 막내입니다.</p>
                <p>하지만 단순히 배경만 화려한 것이 아닙니다. 2018 호주 오픈 주니어 우승을 차지하며 아버지의 발자취를 따라가고 있으며, 투어에서도 매끄러운 폼과 뛰어난 재능으로 인정받고 있습니다.</p>
            `,
            playStyle: `
                <p><strong>"클래식한 올라운더"</strong></p>
                <p>현대 테니스에서 보기 드물게 부드럽고 우아한 폼을 가지고 있습니다. 힘으로 윽박지르기보다는 타이밍과 코스로 승부합니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>백핸드:</strong> 투머들이 뽑은 '가장 부드러운 투핸드 백핸드' 중 하나입니다. 수비와 공격 모두 완벽합니다.</li>
                    <li><strong>발리:</strong> 네트 플레이를 두려워하지 않으며, 터치 감각이 매우 좋습니다.</li>
                    <li><strong>리턴:</strong> 베이스라인 안으로 들어와서 공격적으로 리턴하는 것을 즐깁니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '테크닉 (Technique)', score: 9.5, description: '교과서적이고 군더더기 없는 폼.' },
                { name: '백핸드 (Backhand)', score: 9.5, description: '그의 가장 큰 장점.' },
                { name: '네트 플레이 (Net)', score: 9, description: '복식 경기에서도 강점 발휘.' },
                { name: '전술 (Tactics)', score: 8.5, description: '영리하게 경기를 풀어감.' },
                { name: '파워 (Power)', score: 8, description: '아직 피지컬이 완성되지 않아 파워는 평범.' },
                { name: '체력 (Stamina)', score: 7.5, description: '5세트 경기에서 체력 저하가 눈에 띔.' }
            ],
            growthStory: `
                <p>미국 플로리다에서 자랐습니다. 원래 아이스하키를 했으나 9세 때 아버지와 함께 US 오픈을 관람한 후 테니스로 전향했습니다.</p>
                <p>2021년 파르마 오픈에서 첫 우승을 차지했고, 2023 호주 오픈에서 8강에 오르며 메이저 경쟁력을 입증했습니다. 안드레 애거시의 지도를 받으며 계속 성장하고 있습니다.</p>
            `,
            signatureMatch: {
                title: '2023 호주 오픈 3라운드 vs 다닐 메드베데프',
                date: '2023. 01. 20',
                description: '전년도 준우승자이자 우승 후보 메드베데프를 3-0 셧아웃으로 잡아낸 이변의 경기. 완벽한 경기력으로 팬들에게 자신의 이름을 확실하게 각인시켰습니다.'
            },
            recentForm: `
                <p><strong>"꾸준한 상승세"</strong></p>
                <p>손목 부상에서 회복한 후 다시 랭킹을 끌어올리고 있습니다. 2024년 윔블던 등 잔디 시즌에서도 좋은 모습을 보여주며 올라운더로서의 면모를 과시했습니다.</p>
            `
        }
    },

    'shang-juncheng': {
        name: '상 쥔청', nameEn: 'Shang Juncheng', country: 'China', countryFlag: '🇨🇳', image: '/images/players/shang-juncheng.png', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: '중국의 10대 슈퍼 루키. "Jerry"라는 애칭으로 불리며, 중국 남자 선수 최초로 ATP 투어 우승(2024 청두)을 차지한 역사적인 인물입니다.',
        detailedProfile: {
            oneLineSummary: '중국 남자 테니스의 역사를 새로 쓰는 10대 "원더 키드".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇨🇳 "만리장성을 넘은 소년"</div>
                    <p>상 쥔청(제리)은 중국 남자 테니스 역사상 <strong>최초로 ATP 투어 타이틀(2024 청두 오픈)</strong>을 획득한 선수입니다. 2005년생의 어린 나이에 이미 세계 50위권에 진입하며 아시아 테니스의 차세대 간판으로 떠올랐습니다.</p>
                </div>
                <p>전직 축구 선수 아버지와 탁구 세계 챔피언 어머니의 스포츠 DNA를 물려받아, 탁월한 운동 신경과 빠른 발을 자랑합니다.</p>
            `,
            playStyle: `
                <p><strong>"총알 탄 사나이 (Speedy Lefty)"</strong></p>
                <p>왼손잡이 특유의 각도 깊은 포핸드와, 코트 구석구석을 누비는 엄청난 스피드가 장점입니다. 체구는 크지 않지만 다부진 체격에서 나오는 임팩트가 강합니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>스피드:</strong> 투어 최상위권의 발 빠름을 자랑합니다. 웬만한 공은 다 건져냅니다.</li>
                    <li><strong>포핸드:</strong> 왼손잡이의 이점을 살려 상대를 코트 밖으로 몰아내는 크로스 코트 샷이 일품입니다.</li>
                    <li><strong>멘탈:</strong> 어린 나이답지 않게 경기 중 평정심을 잘 유지하며, 위기 상황에서도 과감한 샷을 날립니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '스피드 (Speed)', score: 9.5, description: '코트 커버리지가 환상적임.' },
                { name: '잠재력 (Potential)', score: 10, description: '아시아 최초 Top 10 진입 가능성.' },
                { name: '포핸드 (Forehand)', score: 8.5, description: '날카롭고 정확함.' },
                { name: '서브 (Serve)', score: 7.5, description: '파워 보강이 필요한 부분.' },
                { name: '멘탈 (Mental)', score: 8.5, description: '침착하고 대담함.' },
                { name: '체력 (Stamina)', score: 8.5, description: '지치지 않는 엔진.' }
            ],
            growthStory: `
                <p>베이징 출신으로 5세 때 테니스를 시작했습니다. 미국 플로리다의 IMG 아카데미에서 훈련하며 주니어 세계 랭킹 1위까지 올랐습니다.</p>
                <p>프로 전향 후 무서운 속도로 랭킹을 끌어올렸고, 2024년 청두 오픈 결승에서 로렌초 무세티를 꺾고 우승하며 중국 테니스의 새 시대를 열었습니다.</p>
            `,
            signatureMatch: {
                title: '2024 청두 오픈 결승 vs 로렌초 무세티',
                date: '2024. 09. 24',
                description: '역사를 쓴 날. 이탈리아의 강호 무세티를 상대로 2-0 완승을 거두며 생애 첫 ATP 투어 우승 트로피를 들어 올렸습니다. 홈 관중들의 열광적인 응원 속에 중국 테니스의 영웅이 되었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🐭 "Jerry"</div>
                    <p>어릴 때 즐겨 보던 '톰과 제리'에서 따온 닉네임 "Jerry"로 불립니다. 귀여운 외모와 항상 웃는 얼굴, 그리고 예의 바른 인터뷰 태도로 전 세계 팬들에게 사랑받고 있습니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"거침없는 하이킥"</strong></p>
                <p>US 오픈 3회전 진출 등 메이저 대회에서도 성적을 내기 시작했습니다. 아직 신체적으로 성장 중이기에 파워만 더 붙으면 더욱 위협적인 선수가 될 것입니다.</p>
            `,
            faq: [
                {
                    question: '상 쥔청의 별명은 무엇인가요?',
                    answer: '그의 영어 이름이자 애칭인 "제리(Jerry)"입니다. 어릴 때 좋아했던 만화 캐릭터에서 따왔다고 합니다.'
                },
                {
                    question: '상 쥔청은 왼손잡이인가요?',
                    answer: '네, 왼손잡이(Left-handed)입니다. 특히 포핸드 크로스 샷에서 왼손잡이의 이점을 잘 활용합니다.'
                },
                {
                    question: '상 쥔청의 부모님은 누구인가요?',
                    answer: '아버지는 전 중국 국가대표 축구 선수 상 이(Shang Yi)이고, 어머니는 탁구 세계 챔피언 출신인 우 나(Wu Na)입니다.'
                }
            ]
        }
    },
    'duje-ajdukovic': {
        name: '두예 아이두코비치', nameEn: 'Duje Ajdukovic', country: 'Croatia', countryFlag: '🇭🇷', image: '/images/players/duje-ajdukovic.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "크로아티아 스플리트 출신 오른손잡이 테니스 선수입니다. 2023년 뤼덴샤이트와 고베, 2024년 마나코르에서 챌린저 타이틀을 땄고, 2024년 보스타드에서 예선을 통과해 4강에 올라 나달에게 졌습니다. 롤랑가로스와 ITF 공식 페이지 기준 단식 최고 순위는 105위입니다.",
        detailedProfile: {"oneLineSummary":"크로아티아 스플리트 출신, 2024년 보스타드 예선 통과 4강과 커리어 최고 105위(공식 페이지)를 기록한 선수.","whyNotable":"<p>두예 아이두코비치(Duje Ajduković)는 크로아티아의 테니스 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/42310-d.ajdukovic\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지 스플리트, 키 1.87m, 오른손잡이, 최고 순위 105위로 표기하고, <a href=\"https://ausopen.com/players/croatia/duje-ajdukovic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 키 188cm, 오른손잡이로 적습니다. <a href=\"https://www.world.tennis/en/players/duje-ajdukovic/800374468/cro/mt/s/overview/\" target=\"_blank\" rel=\"noopener noreferrer\">ITF(World Tennis) 공식 선수 페이지</a>도 단식 최고 105위, 오른손잡이로 표기합니다.</p><p><a href=\"https://www.atptour.com/en/players/duje-ajdukovic/a0cj/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>의 개인 소개란에 따르면 자매를 따라 다섯 살에 테니스를 시작했고, 열여섯 살에 크로아티아를 떠나 이탈리아 보르디게라에서 훈련했습니다. 테니스를 가장 많이 가르쳐 준 사람으로 리카르도 피아티(Riccardo Piatti)와 안드레아 볼피니(Andrea Volpini)를 꼽았습니다.</p><p>가장 큰 무대는 2024년 7월 스웨덴 보스타드(노르데아 오픈)입니다. <a href=\"https://www.atptour.com/en/news/nadal-ajdukovic-bastad-2024-sf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 7월 20일 기사</a>에 따르면 예선 통과자로 4강에 올라 라파엘 나달(Rafael Nadal)과 만났고, 첫 세트를 따냈지만 4-6, 6-3, 6-4로 졌습니다. 같은 기사는 이 대회로 라이브 랭킹이 20계단 올라 110위가 됐고 다음 월요일 공식 랭킹에서 커리어 최고를 새로 쓰게 된다고 적었습니다.</p>","playStyle":"<p><a href=\"https://www.atptour.com/en/players/duje-ajdukovic/a0cj/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>의 본인 소개란에는 좋아하는 샷이 백핸드, 좋아하는 코트 표면이 흙 코트, 좋아하는 대회가 롤랑가로스로 적혀 있습니다. 어린 시절 우상은 다비드 날반디안(David Nalbandian)이었다고 합니다. 이는 본인 선호이며 기술 평가가 아니고, 백핸드를 한 손으로 치는지 두 손으로 치는지는 공식 페이지에 나오지 않습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>백핸드를 좋아하는 샷으로 꼽은 선수인 만큼, 랠리에서 백핸드 다운더라인이 몇 번 나오는지 세어 보기</li><li>2024년 보스타드 4강처럼 첫 세트를 따낸 경기에서 2세트 이후 랠리 길이가 어떻게 바뀌는지 비교해 보기</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"아이두코비치 주요 경력(공식 자료 기준, 2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>아이두코비치 주요 경력(공식 자료 기준, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">내용</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">2023년 8월</th><td>뤼덴샤이트(Lüdenscheid, 독일) 챌린저: 첫 챌린저 타이틀</td><td><a href=\"https://www.atptour.com/en/news/ajdukovic-shimabukoro-kobe-challenger-2023-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2023년 11월 20일 기사</a></td></tr><tr><th scope=\"row\">2023년 11월</th><td>고베 효고 노아 챌린저(일본): 결승에서 시마부쿠로 쇼(Sho Shimabukoro)를 6-4, 6-2로 이겨 시즌 두 번째 챌린저 타이틀. 기사 시점 커리어 최고 145위</td><td><a href=\"https://www.atptour.com/en/news/ajdukovic-shimabukoro-kobe-challenger-2023-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2023년 11월 20일 기사</a></td></tr><tr><th scope=\"row\">2024년 7월</th><td>보스타드(노르데아 오픈, ATP 투어): 예선 통과 후 4강, 나달에게 4-6, 6-3, 6-4 패</td><td><a href=\"https://www.atptour.com/en/news/nadal-ajdukovic-bastad-2024-sf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 7월 20일 기사</a></td></tr><tr><th scope=\"row\">2024년 9월</th><td>마나코르(라파 나달 오픈, 스페인) 챌린저: 결승에서 마테오 지간테(Matteo Gigante)를 4-6, 6-3, 6-4로 이겨 우승</td><td><a href=\"https://www.atptour.com/es/news/challenger-2024-manacor-nadal-balance-torneo\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 9월 2일 기사(스페인어)</a></td></tr></tbody></table></div><p>단식 커리어 최고 순위는 <a href=\"https://www.rolandgarros.com/en-us/players/42310-d.ajdukovic\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>와 <a href=\"https://www.world.tennis/en/players/duje-ajdukovic/800374468/cro/mt/s/overview/\" target=\"_blank\" rel=\"noopener noreferrer\">ITF(World Tennis) 공식 선수 페이지</a> 모두 105위로 표기하지만 달성 날짜는 적지 않습니다. 2024년 7월 20일 ATP 기사가 라이브 110위로 커리어 최고 경신을 앞두고 있다고 적었으므로, 105위는 그 뒤에 기록한 것으로 보입니다(편집부 정리).</p><p>공식 페이지 기준으로 그랜드슬램 본선에 나선 기록은 없습니다. 롤랑가로스 공식 페이지는 롤랑가로스 출전 0회로 표기하고, <a href=\"https://ausopen.com/players/croatia/duje-ajdukovic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 페이지</a>의 호주오픈 기록란은 비어 있습니다.</p>","recentForm":"<p>2026년 12월 18일 확인한 <a href=\"https://ausopen.com/players/croatia/duje-ajdukovic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 단식 순위를 361위(멜버른 시간 2026년 12월 9일 갱신)로 표기합니다. 은퇴 발표는 찾지 못했습니다. 순위는 매주 바뀌므로 ATP 공식 사이트에서 다시 확인하세요.</p>","faq":[{"question":"아이두코비치의 가장 큰 성적은 무엇인가요?","answer":"ATP 2024년 7월 20일 기사에 따르면 2024년 보스타드 ATP 투어 대회에서 예선을 통과해 4강에 올랐고, 라파엘 나달에게 4-6, 6-3, 6-4로 졌습니다."},{"question":"챌린저 타이틀이 있나요?","answer":"세 번 우승했습니다. ATP 2023년 11월 20일 기사에 따르면 2023년 8월 독일 뤼덴샤이트에서 첫 챌린저 타이틀을, 같은 해 11월 일본 고베에서 두 번째 챌린저 타이틀을 땄습니다. ATP 2024년 9월 2일 기사에 따르면 2024년 9월 스페인 마나코르(라파 나달 오픈) 챌린저 결승에서 마테오 지간테를 4-6, 6-3, 6-4로 이겼습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"롤랑가로스 공식 선수 페이지와 ITF(World Tennis) 공식 페이지 모두 단식 최고 순위를 105위로 표기합니다. 달성 날짜는 두 페이지에 나오지 않습니다."},{"question":"어디에서 훈련했나요?","answer":"ATP 공식 바이오의 개인 소개란에 따르면 열여섯 살에 크로아티아를 떠나 이탈리아 보르디게라에서 훈련했습니다."}]}
    },
    'dominic-thiem': {
        name: '도미니크 팀', nameEn: 'Dominic Thiem', country: 'Austria', countryFlag: '🇦🇹', image: '/images/players/dominic-thiem.png', gender: 'male', plays: 'Right-handed', backhand: 'One-handed',
        longBio: '클레이 코트의 황태자이자 US 오픈 챔피언. 빅3의 아성을 무너뜨린 파워 테니스의 일인자였으나, 손목 부상으로 아쉽게 2024년 은퇴를 선언했습니다.',
        detailedProfile: {
            oneLineSummary: '\'빅3\'의 아성을 무너뜨렸던 "클레이의 황태자", 부상을 딛고 작별을 고한 챔피언.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👑 "빅3의 진정한 대항마"</div>
                    <p>도미니크 팀은 페더러, 나달, 조코비치가 지배하던 시절, 그들과 정면으로 맞서 그랜드슬램(2020 US 오픈)을 쟁취한 몇 안 되는 선수입니다.</p>
                    <p>차기 '클레이의 제왕'으로 불릴 만큼 클레이 코트에서 강력했으며, 롤랑가로스 준우승만 두 번 차지했습니다. 2024년, 손목 부상의 여파로 아쉬운 은퇴를 결정했습니다.</p>
                </div>
            `,
            playStyle: `
                <p><strong>"파워 베이스라이너 (Power Baseliner)"</strong></p>
                <p>베이스라인 뒤쪽에서 온몸의 힘을 실어 때리는 풀 스윙 샷이 트레이드마크입니다. 그의 공은 엄청난 회전량과 묵직함을 동시에 가집니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>원핸드 백핸드:</strong> 테니스 역사상 가장 파괴적인 원핸드 백핸드 중 하나입니다. 한 손으로 치면서도 양손 백핸드 이상의 파워를 냅니다.</li>
                    <li><strong>헤비 탑스핀:</strong> 나달 다음으로 강력한 탑스핀을 구사하여 상대를 코트 뒤로 밀어냅니다.</li>
                    <li><strong>활동량:</strong> 전성기 시절에는 지치지 않는 체력과 풋워크로 코트 전체를 커버했습니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '파워 (Power)', score: 9.5, description: '투어 최고 수준의 스트로크 파워.' },
                { name: '스핀 (Spin)', score: 10, description: '공이 바운드 후 폭발적으로 튀어 오름.' },
                { name: '체력 (Stamina)', score: 9, description: '전성기 시절 강철 체력.' },
                { name: '백핸드 (Backhand)', score: 9.5, description: '가장 아름답고 강력한 무기.' },
                { name: '서브 (Serve)', score: 8.5, description: '킥 서브가 위력적.' },
                { name: '부상 (Injury)', score: 3, description: '손목 부상이 커리어의 발목을 잡음.' }
            ],
            growthStory: `
                <p>오스트리아의 테니스 가족에서 태어났습니다. 귄터 브레스닉 코치의 지도 하에 어린 시절 양손 백핸드에서 원핸드 백핸드로 전향했는데, 이것이 신의 한 수가 되었습니다.</p>
                <p>꾸준한 성장으로 세계 랭킹 3위까지 올랐으나, 2021년 마요르카 오픈에서 입은 손목 부상이 장기화되며 기량을 회복하지 못하고 은퇴를 결심하게 되었습니다.</p>
            `,
            signatureMatch: {
                title: '2020 US 오픈 결승 vs 알렉산더 즈베레프',
                date: '2020. 09. 13',
                description: '인생 최고의 순간. 첫 두 세트를 먼저 내주고 패색이 짙었으나, 기적적인 대역전극을 펼치며 3-2로 승리했습니다. 오픈 시대 이후 US 오픈 결승에서 0-2를 뒤집은 최초의 기록이며, 그의 유일한 그랜드슬램 타이틀이 되었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👋 "굿바이 도미"</div>
                    <p>코트 위에서의 성실함과 코트 밖에서의 겸손함, 그리고 환경 문제에 대한 관심 등으로 많은 팬들의 사랑을 받았습니다. 그의 은퇴 소식에 전 세계 팬들이 아쉬움과 응원을 보내고 있습니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"라스트 댄스"</strong></p>
                <p>2024년 시즌을 끝으로 은퇴를 선언했습니다. 고국 오스트리아 비엔나 오픈 등에서 고별전을 치르며 팬들과 마지막 인사를 나누었습니다. 비록 몸은 예전 같지 않지만, 그의 샷은 여전히 아름답습니다.</p>
            `,
            faq: [
                {
                    question: '도미니크 팀은 왜 은퇴하나요?',
                    answer: '2021년에 입은 오른쪽 손목 부상이 완치되지 않아 예전의 강력한 포핸드를 구사하기 어려워졌고, 이로 인한 동기 부여 저하가 주된 이유입니다.'
                },
                {
                    question: '도미니크 팀의 그랜드슬램 우승 기록은?',
                    answer: '네, 2020년 US 오픈에서 우승하며 생애 첫 그랜드슬램 타이틀을 획득했습니다.'
                },
                {
                    question: '도미니크 팀의 별명은?',
                    answer: '\'Dominator(지배자)\' 또는 \'Prince of Clay(클레이의 황태자)\'라고 불립니다.'
                }
            ]
        }
    },
    'fabio-fognini': {
        name: '파비오 포니니', nameEn: 'Fabio Fognini', country: 'Italy', countryFlag: '🇮🇹', image: '/images/players/fabio-fognini.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '이탈리아의 악동이자 천재. 코트 위를 산책하듯 걷다가 갑자기 터뜨리는 레이저 같은 위너가 일품이며, 몬테카를로 마스터스 우승자입니다.',
        detailedProfile: {
            oneLineSummary: '코트 위의 악동이자 예술가, 기분 내키면 누구도 못 말리는 "Mr. Unpredictable".',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🎭 "게으른 천재?"</div>
                    <p>파비오 포니니는 테니스 역사상 가장 예측 불가능한 선수 중 하나입니다. 경기 중 무심한 듯 걸어 다니다가도, 천재적인 손감각으로 믿을 수 없는 위너를 만들어냅니다.</p>
                    <p>2019년 몬테카를로 마스터스 4강에서 <strong>나달을 압살</strong>하고 우승을 차지했을 때, 그는 '신이 내린 재능'을 보여주었습니다.</p>
                </div>
            `,
            playStyle: `
                <p><strong>"카운터 펀처 / 샷 메이커"</strong></p>
                <p>빠른 발을 가지고 있지만 굳이 많이 뛰지 않습니다. 대신 반 박자 빠른 타이밍과 천부적인 손목 감각으로 공의 방향만 살짝 바꿔 상대를 무력화시킵니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>손목 감각:</strong> 투어 최고 수준입니다. 힘들이지 않고 툭 치는 것 같은데 공은 총알처럼 날아갑니다.</li>
                    <li><strong>백핸드:</strong> 다운더라인 백핸드는 그의 시그니처 샷입니다. 예측하기 힘든 타이밍에 터져 나옵니다.</li>
                    <li><strong>멘탈:</strong> 그의 최대 약점이자 매력입니다. 심판과의 언쟁, 라켓 투척은 일상이며, 기분이 좋지 않으면 경기를 포기하는 듯한 모습도 보입니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '재능 (Talent)', score: 10, description: '노력으로 만들 수 없는 천재성.' },
                { name: '스피드 (Speed)', score: 8, description: '전성기 땐 매우 빨랐음.' },
                { name: '멘탈 (Mental)', score: 4, description: '스스로 무너지는 경우가 많음.' },
                { name: '기술 (Technique)', score: 9.5, description: '모든 샷을 자유자재로 구사.' },
                { name: '서브 (Serve)', score: 6.5, description: '키(178cm)의 한계로 평범함.' },
                { name: '쇼맨십 (Showmanship)', score: 10, description: '관중을 들었다 놨다 함.' }
            ],
            growthStory: `
                <p>이탈리아 산레모 출신입니다. 축구를 매우 좋아했지만 테니스를 선택했습니다. 2015년 호주 오픈 복식 우승을 차지하는 등 복식에서도 뛰어난 활약을 펼쳤습니다. 2019년 32세의 나이에 생애 첫 마스터스 우승과 Top 10 진입을 동시에 이뤄냈습니다.</p>
            `,
            signatureMatch: {
                title: '2019 몬테카를로 마스터스 4강 vs 라파엘 나달',
                date: '2019. 04. 20',
                description: '클레이의 황제 나달을 그의 안방에서 농락한 경기. 바람이 많이 부는 악조건 속에서도 포니니는 신들린듯한 샷 감각으로 나달을 6-4, 6-2로 완파했습니다. 나달이 클레이 코트에서 당한 가장 충격적인 패배 중 하나로 꼽힙니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">💋 "플라비아의 남편"</div>
                    <p>US 오픈 챔피언 출신인 플라비아 페네타의 남편으로도 유명합니다. 아내가 관중석에 있으면 조금 더 얌전해진다는 소문이 있습니다. 코트 위의 악동 이미지와 달리 가정적인 아빠의 모습도 보여줍니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"황혼기의 불꽃"</strong></p>
                <p>랭킹은 많이 떨어졌지만 여전히 투어 무대에서 경쟁력을 보여주고 있습니다. 컨디션이 좋은 날에는 톱 랭커들도 긴장하게 만드는 도깨비 같은 선수입니다.</p>
            `,
            faq: [
                {
                    question: '포니니의 아내는 누구인가요?',
                    answer: '2015 US 오픈 여자 단식 우승자인 이탈리아의 플라비아 페네타(Flavia Pennetta)입니다.'
                },
                {
                    question: '포니니는 왜 악동이라고 불리나요?',
                    answer: '심판에게 거친 항의를 하거나, 경기 중 욕설, 라켓 부수기 등 돌출 행동을 자주 해서 벌금을 많이 내기로 유명하기 때문입니다.'
                }
            ]
        }
    },
    'reilly-opelka': {
        name: '라일리 오펠카', nameEn: 'Reilly Opelka', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/reilly-opelka.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "미국 미시간주 세인트조지프 출신의 오른손잡이 ATP 선수로, 롤랑가로스 공식 페이지 기준 키 2.1m입니다. ATP 투어 단식에서 4번 우승했고(2019 뉴욕, 2020 델레이비치, 2022 댈러스·휴스턴) 2021 토론토, 2022 델레이비치, 2025 브리즈번에서 결승에 올라 투어 결승은 7회입니다. ATP 공식 바이오 기준 커리어 최고 순위는 2022년 2월 17위이며, 2022년 고관절 수술을 받았습니다.",
        detailedProfile: {"oneLineSummary":"미국 미시간주 출신 장신 오른손잡이, ATP 투어 단식 4회 우승·결승 7회, 커리어 최고 17위(2022년 2월).","whyNotable":"<p>라일리 오펠카(Reilly Opelka)는 미국의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/fr-fr/players/32402-r.opelka\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 미국 미시간주 세인트조지프, 키를 2.1m, 오른손잡이로 표기하고 단식 타이틀을 4개로 적습니다.</p><p><a href=\"https://www.atptour.com/en/players/reilly-opelka/o522/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 5월 22일 갱신)에 따르면 윔블던 주니어 우승자 출신이며, 커리어 최고 순위는 2022년 2월의 17위입니다.</p><h3>ATP 투어 단식 결승 7회(우승 4, 준우승 3)</h3><p><a href=\"https://www.atptour.com/en/news/lehecka-opelka-brisbane-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 브리즈번 결승 기사</a>는 이 결승을 그의 일곱 번째 투어 결승이라고 적었습니다. 아래 목록은 ATP 바이오, 델레이비치 오픈 공식 사이트, ATP 기사로 확인한 7회입니다.</p><ul><li>2019년 뉴욕(우승): 첫 ATP 투어 단식 우승(4강에서 존 이스너 John Isner 상대 매치 포인트 6개를 막음, ATP 바이오)</li><li>2020년 델레이비치(우승): 결승에서 니시오카 요시히토(Yoshihito Nishioka)를 7-5, 6-7(4), 6-2로 꺾음(<a href=\"https://www.delraybeachopen.com/en/tournament/past-champions\" target=\"_blank\" rel=\"noopener noreferrer\">델레이비치 오픈 역대 우승자</a>)</li><li>2021년 토론토 마스터스 1000(준우승): 3위 스테파노스 치치파스(Stefanos Tsitsipas)를 꺾고 첫 마스터스 1000 결승 진출(ATP 바이오)</li><li>2022년 델레이비치(준우승): 결승에서 캐머런 노리(Cameron Norrie)에게 6-7(1), 6-7(4)로 짐(<a href=\"https://www.delraybeachopen.com/en/tournament/past-champions\" target=\"_blank\" rel=\"noopener noreferrer\">델레이비치 오픈 역대 우승자</a>)</li><li>2022년 댈러스, 휴스턴(우승): 같은 해 두 대회 우승, 그해 엉덩이(고관절) 수술(ATP 바이오)</li><li>2025년 브리즈번(준우승): 8강에서 7위 노바크 조코비치(Novak Djokovic)를 꺾었고(<a href=\"https://www.atptour.com/en/news/brisbane-2025-sf-saturday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 4강 기사, 2025년 1월 4일</a>), 결승에서는 이르지 레헤츠카(Jiri Lehecka)가 1세트 4-1로 앞선 상황에서 허리 부상으로 기권했습니다(<a href=\"https://www.atptour.com/en/news/lehecka-opelka-brisbane-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사, 2025년 1월 5일</a>).</li></ul>","playStyle":"<p><a href=\"https://www.atptour.com/en/news/opelka-draper-miami-2026-friday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 3월 20일)</a>는 오펠카가 2025년 49경기에서 에이스 790개(경기당 16.1개)로 테일러 프리츠에 이어 투어 2위였다고 적었습니다. 2026년 1월부터 크레이그 보인턴(Craig Boynton) 코치와 함께하며 리턴 등 기술을 손봤다는 내용도 같은 기사에 있습니다. 같은 기사에서 확인되는 2026년 마이애미 2회전 잭 드레이퍼전은 두 세트 모두 타이브레이크(7-6(3), 7-6(0))로 끝났습니다. 백핸드 형태는 이번에 연 공식 페이지에 나오지 않아, 프로필 상자의 '투핸드' 표시는 공식 자료로 확인되지 않은 값입니다.</p><h3>경기를 볼 때 살펴볼 점 (편집부 정리)</h3><ul><li>에이스가 많은 선수로 기록돼 있으니, 세트마다 그의 에이스 수와 상대가 그의 서비스 게임에서 만든 브레이크 포인트 수를 함께 적어 보기</li><li>드레이퍼전처럼 타이브레이크가 잦을 수 있으니, 타이브레이크에서 서비스 포인트와 리턴 포인트 중 어느 쪽에서 점수가 갈리는지 보기</li></ul><p>위 목록은 관전용 편집부 제안이며, 이 선수의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"오펠카 그랜드슬램 단식 최고 성적(롤랑가로스 공식 페이지 기준)\" tabindex=\"0\"><table><caption>오펠카 그랜드슬램 단식 최고 성적(롤랑가로스 공식 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전(2022년)</td><td><a href=\"https://www.rolandgarros.com/fr-fr/players/32402-r.opelka\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2021년)</td><td><a href=\"https://www.rolandgarros.com/fr-fr/players/32402-r.opelka\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">윔블던</th><td>3회전(2019년)</td><td><a href=\"https://www.rolandgarros.com/fr-fr/players/32402-r.opelka\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">US오픈</th><td>4회전(2021년)</td><td><a href=\"https://www.rolandgarros.com/fr-fr/players/32402-r.opelka\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr></tbody></table></div><p><a href=\"https://www.atptour.com/en/players/reilly-opelka/o522/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>는 2015~16년 발과 허리 부상, 2018년 단핵구증, 2022년 고관절 수술을 적고 있습니다. <a href=\"https://www.rolandgarros.com/fr-fr/players/32402-r.opelka\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 사이트의 연도별 그랜드슬램 단식 표</a>에는 2023년 그랜드슬램 기록이 없고, 2024년은 US오픈 1회전만 있습니다. 2025년에는 호주오픈·롤랑가로스·윔블던 2회전, US오픈 1회전, 2026년에는 호주오픈 2회전, 롤랑가로스 1회전이 있습니다.</p>","recentForm":"<p><a href=\"https://www.atptour.com/en/news/opelka-draper-miami-2026-friday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 3월 20일)</a>에 따르면 2026년 마이애미 오픈 2회전에서 잭 드레이퍼(Jack Draper)를 7-6(3), 7-6(0)으로 이겼습니다. 2026년 12월 19일 확인한 <a href=\"https://www.rolandgarros.com/fr-fr/players/32402-r.opelka\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 현재 단식 순위를 278위로 표기합니다(갱신일 표기 없음). 은퇴 발표는 이번에 확인한 공식 페이지에서 찾지 못했습니다.</p>","faq":[{"question":"오펠카의 키는 얼마인가요?","answer":"롤랑가로스 공식 선수 페이지는 2.1m로 표기합니다."},{"question":"ATP 투어 우승과 결승은 몇 번인가요?","answer":"단식 우승 4회, 결승 7회입니다. 2019년 뉴욕, 2020년 델레이비치, 2022년 댈러스와 휴스턴에서 우승했고, 2021년 토론토, 2022년 델레이비치(캐머런 노리에게 패), 2025년 브리즈번(이르지 레헤츠카와의 결승에서 기권)에서는 준우승했습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"롤랑가로스 공식 페이지 기준 2021년 US오픈 4회전입니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2022년 2월의 17위입니다."}]}
    },
    'marin-cilic': {
        name: '마린 칠리치', nameEn: 'Marin Cilic', country: 'Croatia', countryFlag: '🇭🇷', image: '/images/players/marin-cilic.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "크로아티아의 프로 테니스 선수입니다. 2014년 US오픈에서 우승했고 2017년 윔블던, 2018년 호주오픈에서 준우승했습니다. 커리어 최고 3위(2018년 1월)이며, 두 차례 무릎 수술 뒤 2024년 항저우에서 투어 21번째 우승을 거뒀습니다.",
        detailedProfile: {"oneLineSummary":"2014 US오픈 우승, 커리어 최고 3위, 2024 항저우에서 투어 21번째 우승을 거둔 크로아티아 선수.","whyNotable":"<p>마린 칠리치(Marin Čilić)는 크로아티아의 남자 프로 테니스 선수입니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2022/2022-atp-media-guide-player-bios-birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2022 ATP 미디어 가이드</a>에 따르면 1988년 9월 28일 메주고리예(보스니아 헤르체고비나)에서 태어났고, 키 1.98m, 오른손잡이에 투핸드 백핸드를 칩니다.</p><ul><li>그랜드슬램: 2014년 US오픈 우승, 2017년 윔블던·2018년 호주오픈 준우승(2022 ATP 미디어 가이드 성적표).</li><li>커리어 최고 3위(2018년 1월 29일, 2022 ATP 미디어 가이드).</li><li>2018년 데이비스컵에서 크로아티아의 우승을 확정했습니다(같은 자료).</li><li>2024년 항저우에서 투어 레벨 21번째 우승. ATP는 당시 777위였던 그를 1990년 이후 가장 낮은 순위의 투어 우승자로 소개했습니다(<a href=\"https://www.atptour.com/en/news/cilic-visak-coach-split-july-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 7월</a>).</li></ul><p>현재 순위는 이 페이지에 적지 않습니다. 2026년 활동은 아래 최근 폼에 확인 날짜와 함께 정리했습니다. 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 칠리치의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 신체 정보는 키 1.98m, 오른손잡이, 투핸드 백핸드입니다(2022 ATP 미디어 가이드). 서브나 포핸드 속도 같은 수치는 공식 자료로 확인하지 못해 적지 않았습니다.</p><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>포인트마다 랠리 길이를 4회 이하, 5~8회, 9회 이상으로 나눠 적기</li><li>위너로 끝났는지 상대 실수로 끝났는지 구분하기</li><li>30-30, 듀스, 브레이크 포인트에서 칠리치 선수가 고른 샷 방향 적기</li></ul><p>이 항목은 관찰 기준의 예시일 뿐 선수의 기술을 평가한 결과가 아닙니다. 같은 표를 동호회 경기에 써서 내가 어느 랠리 길이에서 점수를 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"칠리치 주요 기록(2026년 12월 17일 확인)\" tabindex=\"0\"><table><caption>칠리치 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">1988년</th><td>9월 28일 메주고리예 출생</td><td>2022 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2014년</th><td>US오픈 우승</td><td>2022 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2017년</th><td>윔블던 준우승</td><td>2022 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2018년</th><td>호주오픈 준우승, 1월 29일 최고 3위, 데이비스컵 우승 확정</td><td>2022 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2023년</th><td>초 오른쪽 무릎 수술, 그해 2개 대회만 출전</td><td>ATP 기사(2026년 7월)</td></tr><tr><th scope=\"row\">2024년</th><td>5월 같은 무릎 재수술, 이후 777위로 항저우 우승(투어 21번째)</td><td>ATP 기사(2026년 7월)</td></tr><tr><th scope=\"row\">2026년 7월</th><td>2020년부터 함께한 빌림 비샤크 코치와 결별</td><td>ATP 기사(2026년 7월 21일)</td></tr><tr><th scope=\"row\">2026년 8월 30일</th><td>US오픈 1회전(안드레이 루블레프전) 전에 기권</td><td>ATP 기사(2026년 8월 30일)</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/-/media/files/media-guide/2022/2022-atp-media-guide-player-bios-birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2022 ATP 미디어 가이드</a>, <a href=\"https://www.atptour.com/en/news/cilic-visak-coach-split-july-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 코치 결별 기사(2026년 7월 21일)</a>, <a href=\"https://www.atptour.com/en/news/ruud-us-open-2026-withdrawal\" target=\"_blank\" rel=\"noopener noreferrer\">ATP US오픈 기권 기사(2026년 8월 30일)</a>. 이 페이지는 부상의 진단이나 치료를 다루지 않습니다.</p>","signatureMatch":{"title":"2014 US오픈 우승","date":"2014년 9월","description":"2022 ATP 미디어 가이드의 그랜드슬램 성적표는 칠리치의 2014년 US오픈을 우승(W)으로 적고 있습니다. 결승 상대와 점수는 이번에 공식 자료를 열어 확인하지 못해 이 페이지에 적지 않았습니다. 영상을 볼 때는 칠리치의 첫 서브가 들어간 포인트에서 랠리가 몇 번 만에 끝나는지 직접 세어 보세요. 이 횟수는 독자가 기록할 항목입니다.","sourceUrl":"https://www.atptour.com/-/media/files/media-guide/2022/2022-atp-media-guide-player-bios-birthdays.pdf"},"fanAppeal":"<p>칠리치는 2023년과 2024년 두 번의 무릎 수술 뒤 2024년 항저우에서 다시 우승했습니다(<a href=\"https://www.atptour.com/en/news/cilic-visak-coach-split-july-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 함께 볼 만한 프로필: 2026 US오픈 1회전 예정 상대였던 <a href=\"/players/andrey-rublev\">안드레이 루블레프</a>, 2014 US오픈 결승에 올랐던 <a href=\"/players/kei-nishikori\">니시코리 케이</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 현재 랭킹은 공식 자료로 확인하지 못했습니다.</strong></p><p>ATP는 2026년 7월 21일 칠리치가 코치 빌림 비샤크와 결별했다고 전했고(<a href=\"https://www.atptour.com/en/news/cilic-visak-coach-split-july-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>), 2026년 8월 30일 US오픈 1회전 전에 기권했다고 보도했습니다(<a href=\"https://www.atptour.com/en/news/ruud-us-open-2026-withdrawal\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 기권 이유는 그 기사에 나오지 않습니다. 공식 은퇴 발표는 찾지 못해 이 페이지는 은퇴 선수로 표시하지 않습니다.</p>","faq":[{"question":"칠리치는 은퇴했나요?","answer":"2026년 12월 17일 기준 공식 은퇴 발표는 찾지 못했습니다. 확인한 가장 최근 공식 소식은 2026년 8월 30일 US오픈 1회전 전 기권입니다."},{"question":"그랜드슬램 우승은 몇 번인가요?","answer":"1회입니다. 2014년 US오픈에서 우승했고, 2017년 윔블던과 2018년 호주오픈에서 준우승했습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"3위입니다. 2022 ATP 미디어 가이드는 그 날짜를 2018년 1월 29일로 적고 있습니다."},{"question":"투어 우승은 몇 번인가요?","answer":"ATP 기사(2026년 7월) 기준 투어 레벨 21회이며, 21번째가 2024년 항저우입니다."}]}
    },
    'milos-raonic': {
        careerStatus: "은퇴 (2026년 1월 발표)",
        name: '밀로스 라오니치', nameEn: 'Milos Raonic', country: 'Canada', countryFlag: '🇨🇦', image: '/images/players/milos-raonic.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "캐나다의 전 ATP 선수입니다. 1990년 12월 27일 몬테네그로 포드고리차에서 태어났고, 키 1.96m에 오른손잡이·투핸드 백핸드였습니다. 2016년 윔블던 결승에 올라 앤디 머리에게 졌고, 그해를 커리어 최고 3위로 마쳤습니다. ATP 투어 단식 8회 우승했으며, 2024 파리 올림픽 1회전이 마지막 경기였고 2026년 1월 11일 은퇴를 발표했습니다.",
        detailedProfile: {"oneLineSummary":"2016 윔블던 준우승, 그해 최고 3위, 투어 단식 8회 우승. 2026년 1월 은퇴를 발표한 캐나다 선수.","whyNotable":"<p>밀로스 라오니치(Milos Raonic)는 캐나다 국적의 전 ATP 선수입니다. <a href=\"https://www.atptour.com/~/media/files/media-guide/2015/2015_player_bios_r_to_z_birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2015년 ATP 미디어 가이드 선수 정보</a>에 따르면 1990년 12월 27일 몬테네그로 포드고리차에서 태어났고, 키는 1.96m(6피트 5인치), 오른손잡이에 투핸드 백핸드를 씁니다. 같은 자료는 2008년에 프로로 전향했다고 적고 있습니다.</p><p>그는 2026년 1월 11일 소셜미디어에 '때가 왔다, 나는 테니스에서 은퇴한다'고 올리며 은퇴를 발표했습니다(<a href=\"https://www.atptour.com/en/news/raonic-retirement-announcement-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 마지막 경기는 2024 파리 올림픽 1회전이었습니다. 은퇴한 선수이므로 이 페이지는 현재 순위를 적지 않습니다.</p><p><a href=\"https://www.tenniscanada.com/news/pro-tennis/2026/tennis-canada-pays-tribute-to-canadian-tennis-icon-milos-raonic-following-his-retirement-announcement\" target=\"_blank\" rel=\"noopener noreferrer\">테니스캐나다의 은퇴 헌정 기사</a>(2026년 1월 12일)가 정리한 캐나다 테니스 속 기록은 다음과 같습니다.</p><ul><li>그랜드슬램 단식 결승에 오른 유일한 캐나다 남자 선수(2016 윔블던)</li><li>캐나다 선수 최고 단식 순위 기록 보유(2016년 시즌을 세계 3위로 마감)</li><li>ATP 단식 타이틀 8개, <a href=\"/players/felix-auger-aliassime\">펠릭스 오제알리아심</a>과 함께 캐나다 선수 최다 타이</li><li>그랜드슬램 8강 이상 10회</li><li>2016년 ATP 파이널스 단식 4강, 캐나다 선수 최초</li><li>데이비스컵 단식 17승(세바스티앙 라로와 함께 캐나다 선수 최다 타이), 2012 런던·2024 파리 올림픽 출전</li></ul><p>외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>라오니치를 이야기할 때 빠지지 않는 것은 서브입니다. 테니스캐나다는 헌정 기사에서 '6피트 5인치의 라오니치는 역대 최고의 서버 가운데 한 명으로 인정받는다'고 평가했고, 그가 통산 에이스 8,445개로 역대 에이스 순위 9위에 오른 채 커리어를 마쳤다고 밝혔습니다(<a href=\"https://www.tenniscanada.com/news/pro-tennis/2026/tennis-canada-pays-tribute-to-canadian-tennis-icon-milos-raonic-following-his-retirement-announcement\" target=\"_blank\" rel=\"noopener noreferrer\">테니스캐나다 기사</a>). 에이스 순위는 테니스캐나다가 기사에 적은 값을 옮긴 것입니다.</p><p>이 페이지는 최고 서브 속도 같은 수치를 적지 않습니다. 확인한 공식 자료에서 그 기록을 찾지 못했기 때문입니다. 능력치 점수도 매기지 않습니다.</p><h3>경기 영상을 볼 때 확인할 질문(편집부 정리)</h3><ul><li>듀스 코트와 애드 코트에서 첫 서브를 주로 어느 쪽(바깥·몸쪽·가운데)으로 넣는가?</li><li>서브 다음 첫 공을 포핸드로 치기 위해 어느 쪽으로 움직이는가?</li><li>브레이크 포인트에서 서브 방향이 평소와 달라지는가?</li></ul><p>동호회 경기에 옮겨 볼 점이 있다면, 자기 첫 서브의 방향과 득점을 코트별로 나눠 적어 보는 것입니다. <a href=\"/utility/serve-placement-mapper\">서브 코스 매핑 가이드</a>에서 듀스·애드 코트 구분을 참고할 수 있습니다. 이는 관찰 방법의 제안이며 라오니치의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"라오니치 연도별 주요 기록\" tabindex=\"0\"><table><caption>라오니치 연도별 주요 기록(2026년 12월 16일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">1990년 12월 27일</th><td>몬테네그로 포드고리차 출생</td><td>2015 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">8살</th><td>테니스를 시작</td><td>ATP 은퇴 기사</td></tr><tr><th scope=\"row\">2007년</th><td>테니스캐나다 국립 테니스 센터에 초기 선수로 합류</td><td>테니스캐나다 기사</td></tr><tr><th scope=\"row\">2008년</th><td>프로 전향</td><td>2015 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2012년</th><td>런던 올림픽 출전</td><td>테니스캐나다 기사</td></tr><tr><th scope=\"row\">2014년</th><td>윔블던 4강, 로저 페더러에게 4-6, 4-6, 4-6 패</td><td>윔블던 공식 기록(페더러 출전 기록)</td></tr><tr><th scope=\"row\">2016년</th><td>호주오픈 4강, 인디언웰스 결승, 윔블던 결승, ATP 파이널스 4강, 시즌을 커리어 최고 3위로 마감</td><td>ATP 은퇴 기사, 테니스캐나다 기사</td></tr><tr><th scope=\"row\">2016년 윔블던</th><td>윔블던 4강에서 페더러에게 6-3, 6-7(3), 4-6, 7-5, 6-3 승. 결승에서 앤디 머리에게 4-6, 6-7(3), 6-7(2) 패</td><td>윔블던 공식 기록(페더러·머리 출전 기록)</td></tr><tr><th scope=\"row\">2024년 1월</th><td>2년 가까운 부상 공백 뒤 복귀한 이후 투어 레벨 10번째 경기였던 호주오픈 1회전 도중 부상으로 기권</td><td>ATP 2024년 1월 기사</td></tr><tr><th scope=\"row\">2024년 파리 올림픽</th><td>1회전에서 도미니크 쾨퍼에게 7-6(2), 6-7(5), 6-7(1) 패, 마지막 경기</td><td>ATP 은퇴 기사</td></tr><tr><th scope=\"row\">2026년 1월 11일</th><td>소셜미디어로 은퇴 발표</td><td>ATP 은퇴 기사, 테니스캐나다 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/~/media/files/media-guide/2015/2015_player_bios_r_to_z_birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2015 ATP 미디어 가이드(PDF)</a>, <a href=\"https://www.atptour.com/en/news/raonic-retirement-announcement-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 기사</a>, <a href=\"https://www.tenniscanada.com/news/pro-tennis/2026/tennis-canada-pays-tribute-to-canadian-tennis-icon-milos-raonic-following-his-retirement-announcement\" target=\"_blank\" rel=\"noopener noreferrer\">테니스캐나다 헌정 기사</a>, <a href=\"https://assets.wimbledon.com/archive/draws/pdfs/players/46b4b837-fdf7-4dbc-8f13-ec874d127e3b_MS.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">윔블던 공식 기록: 페더러 출전 기록(PDF)</a>, <a href=\"https://assets.wimbledon.com/archive/draws/pdfs/players/8f26f4bd-e448-4e10-bdc9-076cb4682324_MS.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">윔블던 공식 기록: 머리 출전 기록(PDF)</a>, <a href=\"https://www.atptour.com/en/news/de-minaur-raonic-australian-open-2024-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024 호주오픈 기사</a>. 표는 대표 기록을 고른 것이며 전체 경력 목록이 아닙니다.</p><h3>부상과 공백: 공식 기사에 적힌 범위</h3><p>ATP는 2024년 1월 15일 기사에서 라오니치가 '2년 가까운 부상 공백' 뒤 복귀해 투어 레벨 10번째 경기를 치르던 중 호주오픈 1회전에서 기권했다고 전했습니다(<a href=\"https://www.atptour.com/en/news/de-minaur-raonic-australian-open-2024-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 하루 앞선 특집 기사에서 그는 '여러 부상을 겪으며 서둘러 복귀하지 않는 법을 배웠다'고 말했습니다(<a href=\"https://www.atptour.com/en/news/raonic-australian-open-2024-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 이 페이지는 부상의 진단명이나 치료 내용은 다루지 않습니다.</p>","signatureMatch":{"title":"2016 윔블던 4강 vs 로저 페더러","date":"2016년 윔블던 대회","description":"라오니치가 로저 페더러를 5세트 끝에 이긴 준결승입니다. 윔블던 공식 기록(페더러 출전 기록)에 따르면 점수는 라오니치 기준 6-3, 6-7(3), 4-6, 7-5, 6-3이었고, 라오니치는 6번 시드였습니다. 2년 전 2014년 윔블던 4강에서는 페더러에게 4-6, 4-6, 4-6으로 졌습니다. 테니스캐나다는 이 승리로 그가 윔블던 결승에 올랐다고 정리했고, 결승에서는 앤디 머리에게 4-6, 6-7(3), 6-7(2)로 졌습니다(윔블던 공식 기록). 영상을 볼 때는 4세트 이후 그의 첫 서브 방향을 직접 세어 보세요. 이 횟수는 이 페이지가 계산한 값이 아니라 독자가 기록할 항목입니다.","sourceUrl":"https://assets.wimbledon.com/archive/draws/pdfs/players/46b4b837-fdf7-4dbc-8f13-ec874d127e3b_MS.pdf"},"fanAppeal":"<p>캐나다 팬에게 라오니치는 기록의 출발점입니다. 테니스캐나다 기사에 따르면 그는 2007년 국립 테니스 센터에 처음 합류한 선수들 가운데 한 명이었고, 데이비스컵과 올림픽에서 캐나다 대표로 뛰었습니다. 테니스캐나다의 가빈 지브 대표는 '밀로스는 이 나라가 배출한 가장 위대한 운동선수 가운데 한 명'이라고 말했습니다(<a href=\"https://www.tenniscanada.com/news/pro-tennis/2026/tennis-canada-pays-tribute-to-canadian-tennis-icon-milos-raonic-following-his-retirement-announcement\" target=\"_blank\" rel=\"noopener noreferrer\">테니스캐나다 기사</a>).</p><p>2016년 윔블던 결승 상대는 <a href=\"/players/andy-murray\">앤디 머리</a>였고, 4강에서 이긴 상대는 <a href=\"/players/roger-federer\">로저 페더러</a>였습니다. 두 경기 기록은 윔블던 공식 출전 기록 PDF에서 확인할 수 있습니다.</p><h3>서브 관전 기록표 예시</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"라오니치 서브 관전 기록표\" tabindex=\"0\"><table><caption>첫 서브 방향 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">듀스 코트</th><td>첫 서브 방향(바깥·몸쪽·가운데)과 득실</td><td>“가운데 3회, 2득점”</td></tr><tr><th scope=\"row\">애드 코트</th><td>첫 서브 방향과 득실</td><td>“바깥 2회, 2득점”</td></tr><tr><th scope=\"row\">서브 다음 첫 공</th><td>포핸드로 돌아서 쳤는지</td><td>“포핸드 역크로스”</td></tr><tr><th scope=\"row\">중요한 포인트</th><td>브레이크 포인트에서 고른 방향</td><td>“몸쪽”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주기 위한 것이며 실제 경기 분석 결과가 아닙니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 16일. 라오니치는 은퇴한 선수입니다.</strong></p><p>라오니치는 2026년 1월 11일 은퇴를 발표했습니다. 마지막 경기는 2024년 파리 올림픽 1회전으로, 도미니크 쾨퍼에게 7-6(2), 6-7(5), 6-7(1)로 졌습니다(<a href=\"https://www.atptour.com/en/news/raonic-retirement-announcement-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 테니스캐나다는 다음 날인 1월 12일 헌정 기사를 냈습니다(<a href=\"https://www.tenniscanada.com/news/pro-tennis/2026/tennis-canada-pays-tribute-to-canadian-tennis-icon-milos-raonic-following-his-retirement-announcement\" target=\"_blank\" rel=\"noopener noreferrer\">테니스캐나다 기사</a>).</p><p>은퇴 뒤의 새 역할은 이 페이지가 공식 자료로 확인하지 못해 적지 않았습니다. 은퇴 선수이므로 순위 정보도 싣지 않습니다.</p>","faq":[{"question":"라오니치는 은퇴했나요?","answer":"네. 2026년 1월 11일 소셜미디어로 은퇴를 발표했습니다. 마지막 경기는 2024년 파리 올림픽 1회전에서 도미니크 쾨퍼에게 7-6(2), 6-7(5), 6-7(1)로 진 경기입니다(ATP 기사)."},{"question":"라오니치의 최고 랭킹은?","answer":"단식 3위입니다. ATP와 테니스캐나다는 그가 2016년 시즌을 커리어 최고인 세계 3위로 마쳤다고 밝혔고, 테니스캐나다는 이것이 지금도 캐나다 선수 최고 단식 순위 기록이라고 적었습니다."},{"question":"2016년 윔블던 결승 결과는?","answer":"앤디 머리에게 4-6, 6-7(3), 6-7(2)로 졌습니다. 4강에서는 로저 페더러를 6-3, 6-7(3), 4-6, 7-5, 6-3으로 이겼습니다(윔블던 공식 기록)."},{"question":"라오니치의 서브 최고 속도는?","answer":"이 페이지가 확인한 공식 자료에서 최고 서브 속도 기록을 찾지 못해 적지 않았습니다. 테니스캐나다는 그가 통산 에이스 8,445개로 역대 에이스 순위 9위에 오른 채 커리어를 마쳤다고 밝혔습니다."},{"question":"라오니치는 어디에서 태어났나요?","answer":"2015 ATP 미디어 가이드에 따르면 1990년 12월 27일 몬테네그로 포드고리차에서 태어났습니다. 선수로서는 캐나다를 대표했고, 2007년 테니스캐나다 국립 테니스 센터에 합류했습니다."}]}
    },
    'nick-kyrgios': {
        name: '닉 키리오스', nameEn: 'Nick Kyrgios', country: 'Australia', countryFlag: '🇦🇺', image: '/images/players/nick-kyrgios.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "호주의 남자 프로 테니스 선수입니다. 2022년 윔블던 단식 준우승, 2022년 호주오픈 남자복식 우승(타나시 코키나키스와), ATP 투어 단식 7회 우승을 기록했습니다. 여러 차례 부상 공백을 겪었고, 2026년 6월 슈투트가르트와 마요르카 대회에 출전했습니다.",
        detailedProfile: {"oneLineSummary":"2022 윔블던 단식 준우승, 2022 호주오픈 남자복식 우승, 투어 단식 7회 우승의 호주 선수.","whyNotable":"<p>닉 키리오스(Nick Kyrgios)는 호주의 남자 프로 테니스 선수입니다. <a href=\"https://www.tennis.com.au/fan-zone/australian-players/nick-kyrgios\" target=\"_blank\" rel=\"noopener noreferrer\">테니스 오스트레일리아 공식 선수 프로필</a>에 따르면 1995년 4월 27일 캔버라에서 태어났고, 키 189cm, 오른손잡이입니다.</p><ul><li>2022년 윔블던 단식 준우승. 시드 없이 40위로 출전해 결승에서 1번 시드 <a href=\"/players/novak-djokovic\">노박 조코비치</a>에게 4세트 끝에 졌습니다.</li><li>2022년 호주오픈 남자복식 우승(타나시 코키나키스와 함께).</li><li>ATP 투어 단식 우승 7회: 2016년 마르세유·애틀랜타·도쿄, 2018년 브리즈번, 2019년 아카풀코·워싱턴, 2022년 워싱턴.</li><li><a href=\"https://www.atptour.com/en/players/nick-kyrgios/ke17/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 소개</a> 기준 커리어 최고 13위(2016년 시즌 종료 시점).</li></ul><p>순위는 이 페이지에 적지 않습니다. 오랜 부상 공백이 있어 순위가 자주 크게 바뀌기 때문입니다. 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지가 확인한 공식 자료(테니스 오스트레일리아 프로필, ATP 공식 소개)는 키리오스의 기술을 속도나 순위 같은 수치로 평가하지 않습니다. 그래서 타구 속도나 ‘최고의 재능’ 같은 표현은 적지 않았습니다.</p><p>공식 기록에서 확인되는 사실은 그가 단식과 복식 모두에서 큰 대회 성과를 냈다는 점입니다. 2022년 한 해에 호주오픈 복식 우승, 윔블던 단식 준우승, 워싱턴 단식 우승을 모두 거뒀습니다(<a href=\"https://www.atptour.com/en/players/nick-kyrgios/ke17/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 소개</a>).</p><h3>관전 기록표(편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"키리오스 관전 기록표\" tabindex=\"0\"><table><caption>키리오스 경기 영상을 볼 때 쓰는 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">랠리 길이</th><td>포인트마다 공을 주고받은 횟수를 대략 4회 이하·5~8회·9회 이상으로 나눠 적기</td><td>“5~8회 구간에서 3득점 2실점”</td></tr><tr><th scope=\"row\">득점 방식</th><td>위너로 끝났는지, 상대 실수로 끝났는지 구분</td><td>“위너 2, 상대 실수 4”</td></tr><tr><th scope=\"row\">중요한 점수</th><td>30-30, 듀스, 브레이크 포인트에서 선택한 샷</td><td>“브레이크 포인트에서 크로스 랠리 유지”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주는 것이며 실제 경기 분석 결과가 아닙니다. 동호회 경기에도 같은 표를 써서 내가 어떤 랠리 길이에서 점수를 많이 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"키리오스 연도별 주요 기록\" tabindex=\"0\"><table><caption>키리오스 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2013년 1월</th><td>ITF 주니어 세계 1위</td><td>테니스 오스트레일리아 프로필</td></tr><tr><th scope=\"row\">2013년</th><td>데이비스컵 데뷔(폴란드 바르샤바, 월드그룹 플레이오프 복식)</td><td>테니스 오스트레일리아 프로필</td></tr><tr><th scope=\"row\">2016년</th><td>마르세유·애틀랜타·도쿄 우승, 연말 13위(커리어 최고)</td><td>테니스 오스트레일리아 프로필·ATP 공식 소개</td></tr><tr><th scope=\"row\">2018~2020년</th><td>부상 등으로 2018년 11개, 2019년 7개, 2020년 2개 대회 기권</td><td>ATP 공식 소개</td></tr><tr><th scope=\"row\">2022년</th><td>호주오픈 복식 우승(코키나키스와), 윔블던 단식 준우승(40위로 출전), 워싱턴 우승(7번째 단식 타이틀)</td><td>ATP 공식 소개·테니스 오스트레일리아 프로필</td></tr><tr><th scope=\"row\">2023년 1월</th><td>왼쪽 무릎 관절경 수술</td><td>ATP 공식 소개</td></tr><tr><th scope=\"row\">2026년 6월</th><td>슈투트가르트 1회전 코랑탱 무테전 6-3, 6-4 승, 마요르카 1회전 애덤 월턴전 패</td><td>테니스 오스트레일리아 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.tennis.com.au/fan-zone/australian-players/nick-kyrgios\" target=\"_blank\" rel=\"noopener noreferrer\">테니스 오스트레일리아 선수 프로필</a>, <a href=\"https://www.atptour.com/en/players/nick-kyrgios/ke17/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 소개</a>, <a href=\"https://www.tennis.com.au/fan-zone/news/2026/06/10/kyrgios-back-in-business-in-stuttgart\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 6월 10일 슈투트가르트 기사</a>, <a href=\"https://www.tennis.com.au/fan-zone/news/2026/06/22/aussie-watch-walton-v-kyrgios-in-mallorca\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 6월 22일 마요르카 기사</a>, <a href=\"https://www.tennis.com.au/fan-zone/news/2026/06/29/grasscourt-form-fuels-aussie-hopes-at-wimbledon\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 6월 29일 기사</a>. 표는 대표 기록만 고른 것입니다.</p><p>ATP 공식 소개는 그가 오른쪽 팔꿈치, 왼쪽 손목, 엉덩이, 무릎, 어깨, 쇄골 부상을 겪었다고 적고, 2026년 6월 테니스 오스트레일리아 기사는 최근 4년 동안 손목 재건 수술과 무릎 수술 4번이 있었다고 전했습니다. 이 페이지는 공식 자료에 적힌 사실만 옮겼으며 진단이나 치료 방법은 다루지 않습니다.</p>","signatureMatch":{"title":"2022 윔블던 결승 vs 노박 조코비치","date":"2022년 7월","description":"키리오스의 첫 그랜드슬램 단식 결승입니다. 테니스 오스트레일리아 프로필에 따르면 시드 없이 세계 40위로 출전해 결승까지 올랐고, 1번 시드 조코비치에게 4세트 끝에 졌습니다. 세트별 점수는 이 페이지가 공식 자료로 확인하지 못해 적지 않았습니다. 영상을 볼 때는 키리오스가 랠리 4회 이하에서 끝낸 포인트와 9회 이상 이어진 포인트의 득실을 나눠 적어 보세요. 이 값은 독자가 기록할 항목입니다.","sourceUrl":"https://www.tennis.com.au/fan-zone/australian-players/nick-kyrgios"},"fanAppeal":"<p>키리오스의 경력은 2013년 윔블던 주니어 때부터 같은 세대 선수들과 엮입니다. ATP의 <a href=\"https://www.atptour.com/en/players/hyeon-chung/ch27/bio\" target=\"_blank\" rel=\"noopener noreferrer\">정현 공식 소개</a>는 정현이 2013년 윔블던 남자 주니어 단식 결승으로 가는 길에 키리오스와 <a href=\"/players/borna-coric\">보르나 초리치</a>를 이겼다고 적고 있습니다. 한국 팬이라면 <a href=\"/players/hyeon-chung\">정현 프로필</a>과 함께 보면 좋습니다.</p><p>2026년 6월 슈투트가르트 승리 뒤 그는 “솔직히 꽤 감정적이다”, “다시 높은 수준의 테니스를 하게 돼 정말 기쁘다”고 말했습니다(<a href=\"https://www.tennis.com.au/fan-zone/news/2026/06/10/kyrgios-back-in-business-in-stuttgart\" target=\"_blank\" rel=\"noopener noreferrer\">테니스 오스트레일리아 기사</a>).</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 공식 자료에서 은퇴 발표는 찾지 못했습니다.</strong></p><p>테니스 오스트레일리아에 따르면 키리오스는 2026년 6월 슈투트가르트 1회전에서 <a href=\"/players/corentin-moutet\">코랑탱 무테</a>를 6-3, 6-4로 이겼습니다. 기사는 이 승리가 2025년 마이애미 오픈 이후 첫 투어 레벨 단식 승리라고 적었습니다(<a href=\"https://www.tennis.com.au/fan-zone/news/2026/06/10/kyrgios-back-in-business-in-stuttgart\" target=\"_blank\" rel=\"noopener noreferrer\">기사</a>). 이어 마요르카 대회 1회전에서 같은 호주의 애덤 월턴에게 졌습니다(<a href=\"https://www.tennis.com.au/fan-zone/news/2026/06/22/aussie-watch-walton-v-kyrgios-in-mallorca\" target=\"_blank\" rel=\"noopener noreferrer\">6월 22일 기사</a>, <a href=\"https://www.tennis.com.au/fan-zone/news/2026/06/29/grasscourt-form-fuels-aussie-hopes-at-wimbledon\" target=\"_blank\" rel=\"noopener noreferrer\">6월 29일 기사</a>).</p><p>이 페이지가 공식 자료로 확인한 가장 최근 출전은 이 2026년 6월 마요르카 대회입니다. 그 뒤 일정은 공식 자료로 확인하지 못했습니다. 최신 출전 여부는 ATP 공식 선수 페이지에서 확인하세요.</p>","faq":[{"question":"키리오스는 은퇴했나요?","answer":"2026년 12월 17일까지 이 페이지가 확인한 공식 자료에는 은퇴 발표가 없습니다. 공식 자료로 확인한 가장 최근 출전은 2026년 6월 마요르카 대회 1회전입니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"단식은 2022년 윔블던 준우승입니다. 복식에서는 2022년 호주오픈에서 타나시 코키나키스와 함께 우승했습니다."},{"question":"투어 단식 우승은 몇 번인가요?","answer":"7번입니다. 2016년 마르세유·애틀랜타·도쿄, 2018년 브리즈번, 2019년 아카풀코·워싱턴, 2022년 워싱턴입니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 소개는 2016년을 커리어 최고 13위로 마쳤다고 적고 있습니다. 정확한 날짜는 공식 자료에서 확인하지 못했습니다."}]}
    },
    'richard-gasquet': {
        name: '리샤르 가스케', nameEn: 'Richard Gasquet', country: 'France', countryFlag: '🇫🇷', image: '/images/players/richard-gasquet.png', gender: 'male', plays: 'Right-handed', backhand: 'One-handed',
        longBio: '예술적인 원핸드 백핸드의 소유자. "Baby Federer"로 불리던 천재 소년 출신으로, 테니스 역사상 가장 아름다운 백핸드 폼을 가진 선수 중 하나입니다.',
        detailedProfile: {
            oneLineSummary: '"테니스 역사상 가장 우아한 원핸드 백핸드", 프랑스의 영원한 천재.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🖌️ "백핸드의 예술가"</div>
                    <p>리샤르 가스케의 원핸드 백핸드는 테니스 교본 그 자체이자 예술 작품으로 평가받습니다. 9세 때 '테니스 매거진' 표지에 등장하며 '제2의 페더러'로 기대를 한몸에 받았습니다.</p>
                    <p>이후 꾸준히 투어 생활을 하며 통산 600승(현역 4번째)을 달성한 리빙 레전드입니다.</p>
                </div>
            `,
            playStyle: `
                <p><strong>"올라운드 테크니션"</strong></p>
                <p>코트 뒤 멀리서 랠리 하는 것을 선호하며, 화려한 기술로 포인트를 만들어냅니다. 그의 백핸드는 파워와 각도, 아름다움을 모두 갖췄습니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>원핸드 백핸드:</strong> 그의 정체성입니다. 높은 타점에서 감아치는 탑스핀 백핸드와 낮게 깔리는 슬라이스 모두 일품입니다.</li>
                    <li><strong>그립 교체:</strong> 그립 테이프를 경기 중 수시로(거의 매 게임마다) 교체하는 독특한 루틴이 있습니다.</li>
                    <li><strong>약점:</strong> 포핸드가 백핸드에 비해 평범하고, 서브 파워가 약한 편입니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '백핸드 (Backhand)', score: 10, description: '역사상 가장 아름다운 샷.' },
                { name: '기술 (Technique)', score: 9.5, description: '완벽한 폼.' },
                { name: '경험 (Experience)', score: 10, description: '산전수전 다 겪음.' },
                { name: '체력 (Stamina)', score: 6, description: '나이에 따른 저하.' },
                { name: '포핸드 (Forehand)', score: 7, description: '안정적이나 위협적이지 않음.' },
                { name: '서브 (Serve)', score: 7, description: '코스는 좋으나 힘이 부족.' }
            ],
            growthStory: `
                <p>프랑스 베지에 출신으로, 부모님이 모두 테니스 코치입니다. 4세 때부터 테니스를 시작해 천재 소년으로 명성을 떨쳤습니다. 화려했던 주니어 시절에 비해 프로 커리어는 아쉽다는 평도 있지만, 20년 가까이 롱런하며 사랑받고 있습니다.</p>
            `,
            signatureMatch: {
                title: '2015 윔블던 8강 vs 스탄 바브린카',
                date: '2015. 07. 08',
                description: '원핸드 백핸드의 명수들끼리의 맞대결. 풀세트 혈투 끝에 11-9(마지막 세트)로 승리하며 생애 두 번째 윔블던 4강에 올랐습니다. 클래식 테니스의 정수를 보여준 명경기였습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇫🇷 "무슈(Monsieur) 가스케"</div>
                    <p>프랑스 팬들에게 그는 자존심과도 같습니다. 승리 후 포효하는 제스처("Allez!")와 특유의 클래식한 플레이 스타일은 낭만을 자극합니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"라스트 챕터"</strong></p>
                <p>2025년 롤랑가로스를 끝으로 은퇴를 예고했습니다. 챌린저 투어를 병행하며 마지막 불꽃을 태우고 있습니다. 그가 떠나면 '원핸드 백핸드'의 시대가 저물어감을 느끼게 될 것입니다.</p>
            `,
            faq: [
                {
                    question: '가스케는 언제 은퇴하나요?',
                    answer: '2025년 프랑스 오픈(롤랑가로스)을 마지막으로 은퇴하겠다고 발표했습니다.'
                },
                {
                    question: '가스케의 백핸드가 특별한 이유는?',
                    answer: '엄청난 유연성과 스윙 스피드, 그리고 타점 등 모든 메커니즘이 완벽에 가까워 \'교과서\'로 불리기 때문입니다.'
                }
            ]
        }
    },
    'diego-schwartzman': {
        name: '디에고 슈와르츠만', nameEn: 'Diego Schwartzman', country: 'Argentina', countryFlag: '🇦🇷', image: '/images/players/diego-schwartzman.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '"El Peque" (작은 거인). 170cm의 단신이라는 신체적 한계를 극복하고 Top 10에 오른 인간 승리의 아이콘으로, 투어 최고의 리턴 능력을 가졌습니다.',
        detailedProfile: {
            oneLineSummary: '170cm의 "작은 거인", 투어를 누비는 가장 빠른 발과 뜨거운 심장.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🐜 "엘 페케 (El Peque)"</div>
                    <p>스페인어로 '꼬마'라는 뜻의 별명을 가진 그는 공식 신장 170cm(실제로는 더 작다는 설이 있음)로 현대 테니스의 거인들과 싸워 이겼습니다. 나달을 클레이 코트에서 꺾고, 그랜드슬램 4강(2020 롤랑가로스)까지 오른 그의 여정은 기적과도 같습니다.</p>
                </div>
            `,
            playStyle: `
                <p><strong>"카운터 펀처 / 리턴 스페셜리스트"</strong></p>
                <p>작은 키를 엄청난 스피드와 예측 능력으로 극복합니다. 상대의 강력한 서브를 받아치는 리턴 능력은 조코비치 다음가는 수준으로 평가받았습니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>리턴:</strong> 브레이크 머신입니다. 서브 게임보다 리턴 게임을 더 잘할 때도 있습니다.</li>
                    <li><strong>발:</strong> 코트 위에서 가장 빠른 선수 중 한 명입니다. 어떤 공이든 쫓아가서 넘깁니다.</li>
                    <li><strong>약점:</strong> 서브입니다. 파워와 각도를 만들기 어려워 자신의 서브 게임을 지키는 것이 항상 챌린지입니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '리턴 (Return)', score: 10, description: '투어 최정상급.' },
                { name: '스피드 (Speed)', score: 10, description: '다람쥐 같은 민첩성.' },
                { name: '서브 (Serve)', score: 4, description: '신체적 한계.' },
                { name: '멘탈 (Mental)', score: 9, description: '포기하지 않는 그릿(Grit).' },
                { name: '체력 (Stamina)', score: 9, description: '지칠 줄 모름.' },
                { name: '백핸드 (Backhand)', score: 8.5, description: '플랫하고 견고함.' }
            ],
            growthStory: `
                <p>아르헨티나 부에노스아이레스의 유대인 가정에서 태어났습니다. 어릴 때 의사로부터 "키가 170cm를 넘지 않을 것"이라는 말을 듣고 절망했으나, 어머니의 헌신적인 뒷받침으로 테니스를 포기하지 않았습니다.</p>
                <p>경제적 어려움 속에서도 꿈을 키워 세계적인 선수로 성공했습니다.</p>
            `,
            signatureMatch: {
                title: '2020 로마 마스터스 8강 vs 라파엘 나달',
                date: '2020. 09. 19',
                description: '클레이의 신 나달을 상대로 생애 첫 승리를 거둔 날. 나달의 샷을 끈질기게 받아내며 2-0 완승을 거뒀고, 결국 이 대회 준우승을 차지하며 Top 10 진입의 발판을 마련했습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">❤️ "모두의 친구"</div>
                    <p>특유의 친화력과 밝은 성격으로 동료 선수들과 팬들에게 인기가 많습니다. 코트 위에서의 투지 넘치는 모습은 "할 수 있다"는 희망을 줍니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"마지막 인사"</strong></p>
                <p>급격한 기량 저하로 2025년 2월 자국 대회(부에노스아이레스)를 끝으로 은퇴를 예고했습니다. 와일드카드로 대회에 참가하며 팬들과 작별 인사를 나누고 있습니다.</p>
            `,
            faq: [
                {
                    question: '슈와르츠만의 키는 몇인가요?',
                    answer: '프로필상 170cm(5피트 7인치)이지만, 본인은 인터뷰에서 그것보다 조금 더 작을 수 있다고 유머러스하게 밝힌 바 있습니다.'
                },
                {
                    question: '슈와르츠만은 언제 은퇴하나요?',
                    answer: '2025년 2월, 고국 아르헨티나에서 열리는 아르헨티나 오픈을 끝으로 공식 은퇴할 예정입니다.'
                }
            ]
        }
    },
    'david-goffin': {
        name: '다비드 고핀', nameEn: 'David Goffin', country: 'Belgium', countryFlag: '🇧🇪', image: '/images/players/david-goffin.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "벨기에의 전 프로 테니스 선수입니다. ATP 투어 단식 6회 우승, 커리어 최고 7위(2017년 11월)를 기록했고 2017년 ATP 파이널스에서 준우승했습니다. 2026년 10월 브뤼셀 대회를 끝으로 은퇴했습니다.",
        detailedProfile: {"oneLineSummary":"ATP 투어 6회 우승, 최고 7위, 2017 ATP 파이널스 준우승을 거두고 2026년 10월 은퇴한 벨기에 선수.","whyNotable":"<p>다비드 고핀(David Goffin)은 벨기에의 남자 프로 테니스 선수였습니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2022/2022-atp-media-guide-player-bios-birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2022 ATP 미디어 가이드</a>에 따르면 1990년 12월 7일 벨기에 로쿠르에서 태어났고, 키 1.80m, 오른손잡이에 투핸드 백핸드를 칩니다.</p><ul><li>ATP 투어 단식 6회 우승. 첫 우승은 2014년 키츠뷔엘(클레이), 가장 큰 우승은 2017년 도쿄 ATP 500입니다(<a href=\"https://www.atptour.com/es/news/goffin-retirement-announcement-march-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 발표 기사</a>).</li><li>커리어 최고 7위(2017년 11월 20일, 2022 ATP 미디어 가이드).</li><li>2017년 ATP 파이널스 결승 진출. 라운드로빈에서 라파엘 나달, 4강에서 로저 페더러를 이겼고 결승에서 그리고르 디미트로프에게 졌습니다(<a href=\"https://www.atptour.com/en/news/david-goffin-retirement-tribute-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 헌정 기사</a>).</li><li>그랜드슬램 최고 성적은 호주오픈·롤랑가로스·윔블던 8강입니다(ATP 은퇴 발표 기사).</li><li>2015년과 2017년 벨기에를 데이비스컵 결승으로 이끌었습니다(2022 ATP 미디어 가이드).</li></ul><p>2026년 10월 은퇴한 선수이므로 현재 순위는 적지 않습니다. 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 고핀의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 신체 정보는 키 1.80m, 오른손잡이, 투핸드 백핸드입니다(2022 ATP 미디어 가이드). 발이 빠르다거나 공을 일찍 친다는 평가는 흔히 나오지만, 이번에 공식 자료에서 그 표현을 확인하지 못해 단정하지 않습니다.</p><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>포인트마다 랠리 길이를 4회 이하, 5~8회, 9회 이상으로 나눠 적기</li><li>위너로 끝났는지 상대 실수로 끝났는지 구분하기</li><li>30-30, 듀스, 브레이크 포인트에서 고핀 선수가 고른 샷 방향 적기</li></ul><p>이 항목은 관찰 기준의 예시일 뿐 선수의 기술을 평가한 결과가 아닙니다. 같은 표를 동호회 경기에 써서 내가 어느 랠리 길이에서 점수를 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"고핀 주요 기록(2026년 12월 17일 확인)\" tabindex=\"0\"><table><caption>고핀 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">1990년</th><td>12월 7일 벨기에 로쿠르 출생</td><td>2022 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2014년</th><td>키츠뷔엘에서 첫 투어 우승</td><td>ATP 은퇴 발표 기사</td></tr><tr><th scope=\"row\">2015년</th><td>데이비스컵 결승 진출(벨기에)</td><td>2022 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2017년</th><td>도쿄 ATP 500 우승, ATP 파이널스 준우승(나달·페더러전 승, 디미트로프에게 패), 데이비스컵 결승, 11월 20일 최고 7위</td><td>ATP 기사·미디어 가이드</td></tr><tr><th scope=\"row\">2026년 3월 27일</th><td>시즌 끝 은퇴 발표</td><td>ATP 은퇴 발표 기사</td></tr><tr><th scope=\"row\">2026년 10월 22일</th><td>브뤼셀 ATP 250에서 알렉스 미켈슨에게 지며 은퇴</td><td>ATP 은퇴 헌정 기사</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/es/news/goffin-retirement-announcement-march-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 발표 기사(2026년 3월)</a>, <a href=\"https://www.atptour.com/en/news/david-goffin-retirement-tribute-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 헌정 기사(2026년 10월)</a>, <a href=\"https://www.atptour.com/-/media/files/media-guide/2022/2022-atp-media-guide-player-bios-birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2022 ATP 미디어 가이드</a>. 6회 우승 중 이 페이지가 대회 이름까지 확인한 것은 키츠뷔엘(2014)과 도쿄(2017)입니다.</p>","signatureMatch":{"title":"2017 ATP 파이널스 4강 vs 로저 페더러","date":"2017년 11월","description":"ATP 은퇴 헌정 기사에 따르면 고핀은 2017년 ATP 파이널스 라운드로빈에서 라파엘 나달을, 4강에서 로저 페더러를 이기고 결승에 올랐다가 그리고르 디미트로프에게 졌습니다. 세트 점수는 이 페이지가 공식 자료로 확인하지 못해 적지 않았습니다. 영상을 볼 때는 고핀이 리턴 뒤 두 번째 공을 어느 방향으로 보내는지 직접 세어 보세요. 이 횟수는 독자가 기록할 항목입니다.","sourceUrl":"https://www.atptour.com/en/news/david-goffin-retirement-tribute-2026"},"fanAppeal":"<p>은퇴 무대에서 고핀은 “후회는 없고, 마지막까지 모든 것을 쏟았다”고 말했습니다(<a href=\"https://www.atptour.com/en/news/david-goffin-retirement-tribute-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 은퇴 헌정 기사</a>).</p><p>함께 볼 만한 프로필: 2017 ATP 파이널스에서 이긴 <a href=\"/players/rafael-nadal\">라파엘 나달</a>·<a href=\"/players/roger-federer\">로저 페더러</a>, 결승 상대 <a href=\"/players/grigor-dimitrov\">그리고르 디미트로프</a>, 마지막 경기 상대 <a href=\"/players/alex-michelsen\">알렉스 미켈슨</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 은퇴한 선수입니다.</strong></p><p>고핀은 2026년 3월 27일 시즌 끝 은퇴를 발표했고(<a href=\"https://www.atptour.com/es/news/goffin-retirement-announcement-march-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>), 2026년 10월 22일 브뤼셀 ATP 250에서 알렉스 미켈슨에게 진 경기로 선수 생활을 마쳤습니다(<a href=\"https://www.atptour.com/en/news/david-goffin-retirement-tribute-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 헌정 기사</a>). 마지막 경기 점수는 공식 자료로 확인하지 못해 적지 않았습니다.</p>","faq":[{"question":"고핀은 언제 은퇴했나요?","answer":"2026년 3월 27일 은퇴 계획을 발표했고, 2026년 10월 22일 브뤼셀 대회에서 알렉스 미켈슨에게 진 경기가 마지막이었습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"7위입니다. 2022 ATP 미디어 가이드는 그 날짜를 2017년 11월 20일로 적고 있습니다."},{"question":"투어 우승은 몇 번인가요?","answer":"ATP 투어 단식 6회입니다. 첫 우승은 2014년 키츠뷔엘, 가장 큰 우승은 2017년 도쿄 ATP 500입니다."},{"question":"키는 얼마인가요?","answer":"2022 ATP 미디어 가이드 기준 1.80m입니다."}]},
        careerStatus: "은퇴 (2026년 10월, 브뤼셀 대회)"
    },
    'thanasi-kokkinakis': {
        name: '타나시 코키나키스', nameEn: 'Thanasi Kokkinakis', country: 'Australia', countryFlag: '🇦🇺', image: '/images/players/thanasi-kokkinakis.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "호주의 프로 테니스 선수입니다. 2022년 호주오픈 남자 복식을 닉 키리오스와 와일드카드로 우승했습니다. 2026년에는 윔블던 복식 4강에 올랐고, US오픈은 1회전 직전 부상으로 기권했습니다.",
        detailedProfile: {"oneLineSummary":"2022 호주오픈 남자 복식을 닉 키리오스와 와일드카드로 우승한 호주 선수. 2026년 윔블던 복식 4강에 올랐다.","whyNotable":"<p>타나시 코키나키스(Thanasi Kokkinakis)는 호주의 남자 프로 테니스 선수입니다. <a href=\"https://www.atptour.com/-/media/files/media-guide/2023/2023-atp-media-guide-player-bios-birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023 ATP 미디어 가이드</a>에 따르면 1996년 4월 10일 호주 애들레이드에서 태어났고, 키 1.93m, 오른손잡이에 투핸드 백핸드를 칩니다.</p><ul><li>2022년 호주오픈 남자 복식 우승. 닉 키리오스와 와일드카드 팀으로 나서 결승에서 매튜 에브덴·맥스 퍼셀 조를 7-5, 6-3으로 이겼고, 대회 공식 사이트는 오픈 시대 최초의 와일드카드 팀 우승으로 소개했습니다(<a href=\"https://ausopen.com/articles/match-report/mens-doubles-kokkinakis-kyrgios-finish-wild-ride-title\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 기사</a>).</li><li>ATP 투어 단식 우승 1회: 2022년 1월 고향 애들레이드에서 열린 애들레이드 인터내셔널 2 결승에서 아르튀르 린데르크네슈를 6-7(6), 7-6(5), 6-3으로 이긴 것이 첫 투어 우승입니다(<a href=\"https://www.tennis.com.au/adelaide-international/news/2022/01/kokkinakis-completes-adelaide-fairytale\" target=\"_blank\" rel=\"noopener noreferrer\">테니스 오스트레일리아 기사, 2022년 1월 15일</a>). 2026년 1월 12일 <a href=\"https://www.atptour.com/en/news/korda-kokkinakis-adelaide-2026-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>도 이 우승을 그의 유일한 ATP 투어 타이틀로 적었습니다.</li></ul><p>현재 순위는 이 페이지에 적지 않습니다.</p>","playStyle":"<p>이 페이지는 코키나키스의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 신체 정보는 키 1.93m, 오른손잡이, 투핸드 백핸드입니다(2023 ATP 미디어 가이드). 서브 속도 같은 수치는 공식 자료로 확인하지 못해 적지 않았습니다.</p><p>복식에서도 꾸준히 결과를 냈습니다. 2026년 윔블던에서는 대체 출전 팀으로 알렉산다르 코바체비치와 4강까지 갔습니다(<a href=\"https://www.tennis.com.au/fan-zone/news/2026/07/10/kokkinakis-eager-for-american-singles-return\" target=\"_blank\" rel=\"noopener noreferrer\">테니스 오스트레일리아 기사</a>).</p><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>포인트마다 랠리 길이를 4회 이하, 5~8회, 9회 이상으로 나눠 적기</li><li>위너로 끝났는지 상대 실수로 끝났는지 구분하기</li><li>30-30, 듀스, 브레이크 포인트에서 코키나키스 선수가 고른 샷 방향 적기</li></ul><p>이 항목은 관찰 기준의 예시일 뿐 선수의 기술을 평가한 결과가 아닙니다. 같은 표를 동호회 경기에 써서 내가 어느 랠리 길이에서 점수를 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"코키나키스 주요 기록(2026년 12월 17일 확인)\" tabindex=\"0\"><table><caption>코키나키스 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">1996년</th><td>4월 10일 애들레이드 출생</td><td>2023 ATP 미디어 가이드</td></tr><tr><th scope=\"row\">2022년 1월 15일</th><td>애들레이드 인터내셔널 2 단식 우승(첫 ATP 투어 우승, 결승 린데르크네슈전)</td><td>테니스 오스트레일리아 기사(2022년 1월 15일)</td></tr><tr><th scope=\"row\">2022년 1월 29일</th><td>호주오픈 남자 복식 우승(키리오스와, 와일드카드)</td><td>호주오픈 공식 기사</td></tr><tr><th scope=\"row\">2026년 7월</th><td>윔블던 복식 4강(코바체비치와), 단식 1회전에서 10번 시드 알렉산드르 부블리크와 5세트 접전 끝 패</td><td>테니스 오스트레일리아 기사(2026년 7월 10일)</td></tr><tr><th scope=\"row\">2026년 9월 1일</th><td>US오픈 1회전(라파엘 호다르전) 직전 부상으로 기권</td><td>ATP 기사(2026년 9월 1일)</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/-/media/files/media-guide/2023/2023-atp-media-guide-player-bios-birthdays.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2023 ATP 미디어 가이드</a>, <a href=\"https://ausopen.com/articles/match-report/mens-doubles-kokkinakis-kyrgios-finish-wild-ride-title\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 기사(2022년 1월)</a>, <a href=\"https://www.tennis.com.au/adelaide-international/news/2022/01/kokkinakis-completes-adelaide-fairytale\" target=\"_blank\" rel=\"noopener noreferrer\">테니스 오스트레일리아 기사(2022년 1월 15일)</a>, <a href=\"https://www.atptour.com/en/news/korda-kokkinakis-adelaide-2026-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 1월 12일)</a>, <a href=\"https://www.tennis.com.au/fan-zone/news/2026/07/10/kokkinakis-eager-for-american-singles-return\" target=\"_blank\" rel=\"noopener noreferrer\">테니스 오스트레일리아 기사(2026년 7월 10일)</a>, <a href=\"https://www.atptour.com/es/news/us-open-2026-primera-ronda-cambio-rival-jodar\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 9월 1일, 스페인어)</a>. 표는 대표 기록만 고른 것입니다. 이 페이지는 부상의 진단이나 치료를 다루지 않습니다.</p>","signatureMatch":{"title":"2022 호주오픈 남자 복식 결승 (키리오스와)","date":"2022년 1월 29일","description":"코키나키스와 닉 키리오스는 와일드카드 팀으로 출전해 결승에서 같은 호주의 매튜 에브덴·맥스 퍼셀 조를 7-5, 6-3으로 이겼습니다. 호주오픈 공식 사이트는 이를 오픈 시대 최초의 와일드카드 팀 남자 복식 우승으로 소개했습니다. 영상을 볼 때는 두 선수가 서브 뒤 네트로 몇 번 나섰는지 직접 세어 보세요. 이 횟수는 독자가 기록할 항목입니다.","sourceUrl":"https://ausopen.com/articles/match-report/mens-doubles-kokkinakis-kyrgios-finish-wild-ride-title"},"fanAppeal":"<p>2026년 윔블던 복식 4강 뒤 코키나키스는 “단식에서 목표를 세우고 나아가고 싶다”고 말했습니다(<a href=\"https://www.tennis.com.au/fan-zone/news/2026/07/10/kokkinakis-eager-for-american-singles-return\" target=\"_blank\" rel=\"noopener noreferrer\">테니스 오스트레일리아 기사</a>).</p><p>함께 볼 만한 프로필: 2022 호주오픈 복식 파트너 <a href=\"/players/nick-kyrgios\">닉 키리오스</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 현재 랭킹은 공식 자료로 확인하지 못했습니다.</strong></p><p><a href=\"https://www.atptour.com/es/news/us-open-2026-primera-ronda-cambio-rival-jodar\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 9월 1일)</a>에 따르면 코키나키스는 US오픈 1회전을 앞두고 부상으로 기권했고, 럭키 루저 부윈차오커터가 대신 라파엘 호다르와 만났습니다. 테니스 오스트레일리아는 2026년 8월 28일 그가 신시내티에서 부상으로 대회를 마쳤다고 적었습니다. 그 뒤(2026년 9~12월)의 공식 출전 기록과 은퇴 발표는 찾지 못해, 이 페이지는 은퇴 선수로 표시하지 않습니다.</p>","faq":[{"question":"코키나키스는 은퇴했나요?","answer":"2026년 12월 17일 기준 공식 은퇴 발표는 찾지 못했습니다. 확인한 가장 최근 공식 소식은 2026년 9월 1일 US오픈 1회전 직전 부상 기권입니다."},{"question":"키리오스와 무엇을 우승했나요?","answer":"2022년 호주오픈 남자 복식입니다. 와일드카드로 출전해 결승에서 에브덴·퍼셀 조를 7-5, 6-3으로 이겼습니다."},{"question":"키와 백핸드는 어떻게 되나요?","answer":"2023 ATP 미디어 가이드 기준 키 1.93m, 오른손잡이, 투핸드 백핸드입니다."}]}
    },
    'hugo-gaston': {
        name: '위고 가스통', nameEn: 'Hugo Gaston', country: 'France', countryFlag: '🇫🇷', image: '/images/players/hugo-gaston.png', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: "프랑스의 왼손잡이 ATP 선수입니다. 2018년 유스올림픽 남자 단식 금메달을 땄고, 2020년 롤랑가로스에 와일드카드로 출전해 16강(4회전)에 올랐습니다. ATP 공식 바이오 기준 커리어 최고 순위는 2022년 7월의 58위입니다.",
        detailedProfile: {"oneLineSummary":"2020년 롤랑가로스 16강, 2018년 유스올림픽 단식 금메달을 기록한 프랑스 왼손잡이 선수.","whyNotable":"<p>위고 가스통(Hugo Gaston)은 프랑스의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/38551-h.gaston\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 툴루즈, 키를 1.72m, 왼손잡이로 적고 있습니다. 공식 프로필은 백핸드 형태를 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/hugo-gaston/g09o/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 29일 갱신)가 정리한 주요 기록은 다음과 같습니다.</p><ul><li>2018년 부에노스아이레스 유스올림픽에서 프랑스 기수를 맡았고 남자 단식 금메달, 남자 복식과 혼합복식 동메달을 땄습니다.</li><li>2020년 롤랑가로스: 당시 239위 와일드카드로 첫 출전해 4회전(16강) 진출. 3회전에서 2015년 이 대회 챔피언 스탄 바브린카(Stan Wawrinka)를 5세트 끝에 이겼고, 4회전에서 팀(Thiem)에게 5세트 끝에 졌습니다. ATP 바이오는 그가 1971년 도밍게스(Dominguez) 이후 처음으로 롤랑가로스 데뷔 대회에서 4회전(16강)에 오른 프랑스 남자 선수라고 적었습니다.</li><li>2021년 슈타트(Gstaad)에서 당시 155위로 첫 ATP 투어 8강·4강·결승에 진출했고, 같은 해 파리 마스터스에서 예선 통과 후 8강에 올랐습니다.</li><li>2022년 7월 커리어 최고 58위.</li><li>2024년 키츠뷔엘에서 매치포인트 두 개를 막고 디펜딩 챔피언 바에스(Baez)를 이기며 두 번째 ATP 투어 결승에 진출했고, 앤트워프에서 당시 9위 알렉스 드 미노르(Alex de Minaur)를 이겨 ATP가 꼽은 커리어 최대 승리를 거뒀습니다.</li></ul>","playStyle":"<p>이 페이지는 선수의 기술을 점수로 매기지 않습니다. <a href=\"https://www.atptour.com/en/players/hugo-gaston/g09o/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 적힌 본인 정보는 다음과 같습니다.</p><ul><li>좋아하는 코트 표면은 흙 코트, 어린 시절 우상은 라파엘 나달입니다.</li><li>“소원이 하나 있다면 키가 더 컸으면(1.85m) 좋겠다”고 적혀 있습니다.</li></ul><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>왼손잡이로서 서비스 코스를 듀스 코트와 애드 코트에서 어떻게 다르게 쓰는지</li><li>랠리 도중 짧은 공(드롭샷 등)을 어떤 점수 상황에서 고르는지</li></ul><p>위 항목은 편집부가 제안하는 관찰 방법입니다. 드롭샷 성공률 같은 수치는 공식 자료로 확인하지 못해 적지 않았습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"가스통 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>가스통 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 프로필, 2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2024·2025년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4회전(16강)</td><td>2020년</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2022년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2023년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/38551-h.gaston\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>. 롤랑가로스 연도별 성적은 2020년 4회전, 2021년 1회전, 2022년 3회전, 2023·2024년 1회전, 2025·2026년 2회전입니다.</p><h3>테니스를 시작한 곳</h3><p><a href=\"https://www.atptour.com/en/players/hugo-gaston/g09o/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 그는 두 살 때 아버지가 회장이던 퐁소르브(Fonsorbes) 테니스 클럽에서 테니스를 시작했습니다. 2018년에는 주니어 세계 2위로 시즌을 마쳤습니다. 2021년에는 넥스트젠 ATP 파이널스에도 출전했습니다.</p>","fanAppeal":"<p>가스통이 처음 이름을 알린 무대는 2020년 롤랑가로스입니다. 대회 중 나온 <a href=\"https://www.atptour.com/en/news/gaston-roland-garros-2020-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2020년 10월 1일 기사</a>는 그가 와일드카드 동료 막심 장비에(Maxime Janvier)와 니시오카 요시히토(Yoshihito Nishioka)를 이긴 뒤 3회전에서 바브린카를 만난다고 소개했습니다. ATP 바이오는 그가 2004년 호주오픈 이후 그랜드슬램 16강에 오른 가장 낮은 순위의 선수였다고도 적었습니다.</p><p>롤랑가로스 공식 프로필은 2026년 롤랑가로스 남자 복식 3회전 기록도 보여 줍니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일. 아래는 2026년 시즌 그랜드슬램 기록입니다.</strong></p><p><a href=\"https://www.rolandgarros.com/en-us/players/38551-h.gaston\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a> 기준 2026년 그랜드슬램 단식은 호주오픈 1회전, 롤랑가로스 2회전, 윔블던 1회전, US오픈 1회전입니다. 같은 프로필의 단식 타이틀 수는 0입니다(ATP 투어 기준). 현재 순위는 매주 바뀌므로 ATP 공식 사이트에서 직접 확인하세요.</p>","faq":[{"question":"가스통의 키는 얼마인가요?","answer":"롤랑가로스 공식 프로필은 1.72m로 적고 있습니다."},{"question":"가스통의 그랜드슬램 최고 성적은?","answer":"2020년 롤랑가로스 4회전(16강)입니다. 당시 239위 와일드카드였고 3회전에서 스탄 바브린카를 이겼습니다."}]}
    },
    'luca-nardi': {
        name: '루카 나르디', nameEn: 'Luca Nardi', country: 'Italy', countryFlag: '🇮🇹', image: '/images/players/luca-nardi.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "이탈리아 페사로 출신의 오른손잡이 ATP 선수입니다. 2024년 3월 인디언웰스에서 럭키 루저로 출전해 노바크 조코비치를 6-4, 3-6, 6-3으로 꺾었고, ATP 공식 바이오 기준 커리어 최고 순위는 2025년 3월의 67위입니다.",
        detailedProfile: {"oneLineSummary":"2024년 인디언웰스에서 조코비치를 꺾은 이탈리아 선수, 커리어 최고 67위(2025년 3월).","whyNotable":"<p>루카 나르디(Luca Nardi)는 이탈리아의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/44161-l.nardi\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지 페사로, 키 1.85m(6피트 1인치), 오른손잡이로 표기하고, 투어 단식 우승은 0회, 최고 순위는 67위로 적었습니다.</p><p>가장 알려진 경기는 2024년 3월 인디언웰스 마스터스 1000 32강입니다. <a href=\"https://www.rolandgarros.com/en-us/article/atp-indian-wells-luca-nardi-novak-djokovic-surprise-victory\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 기사</a>에 따르면 당시 세계 123위였던 나르디는 럭키 루저로 본선에 들어가 노바크 조코비치(Novak Djokovic)를 6-4, 3-6, 6-3으로 꺾고 16강에 올랐습니다. <a href=\"https://www.atptour.com/en/players/luca-nardi/n0bg/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 이 승리를 커리어에서 마스터스 1000이나 그랜드슬램에서 세계 1위를 이긴 가장 낮은 순위의 선수 기록으로 적었습니다.</p><ul><li>2022년: 포를리-1 챌린저에서 첫 챌린저 우승, 아스타나에서 예선 통과 후 첫 ATP 투어 승리(ATP 바이오)</li><li>2024년 3월: 처음 세계 100위 안 진입(ATP 바이오)</li><li>2025년: 두바이에 럭키 루저로 들어가 첫 ATP 투어 8강, 같은 해 3월 커리어 최고 67위(ATP 바이오, <a href=\"https://www.atptour.com/en/news/nardi-indian-wells-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2025년 3월 5일)</a>)</li><li>2025년 신시내티: 럭키 루저로 4회전 진출, 30위 샤포발로프(Shapovalov)와 17위 멘시크(Mensik)를 이김(ATP 바이오)</li></ul>","playStyle":"<p><a href=\"https://www.rolandgarros.com/en-us/article/atp-indian-wells-luca-nardi-novak-djokovic-surprise-victory\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 기사</a>는 2024년 조코비치전에서 나르디의 '매우 공격적인 접근(ultra-aggressive approach)'을 짚으며, 마지막 세트 위너가 나르디 16개, 조코비치 2개였다고 적었습니다. 이는 그 한 경기에 대한 관찰이며, 이 페이지는 다른 경기의 스타일을 일반화하지 않습니다. 백핸드 형태는 이번에 연 공식 페이지에 나오지 않습니다.</p><h3>경기를 볼 때 적어 볼 것 (편집부 정리)</h3><ul><li>세트마다 첫 서비스가 들어간 포인트와 세컨드 서비스 포인트의 득실을 나눠 적기</li><li>브레이크 포인트를 만든 횟수와 살린 횟수 세기</li><li>동호회 경기에서도 같은 표를 써 보고, 내가 잃는 포인트가 어느 쪽에 몰리는지 확인하기</li></ul><p>위 목록은 관전용 편집부 제안이며, 이 선수의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/luca-nardi/n0bg/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 1월 19일 갱신)에 따르면 고향 페사로에서 테니스를 시작했고, 2020년 앤트워프에서 예선을 통과해 처음 ATP 투어 본선에 나섰습니다. 챌린저 통산 전적은 100승 69패, 챌린저 결승 전적은 7승 4패입니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"루카 나르디 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2024~2026년)\" tabindex=\"0\"><table><caption>루카 나르디 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2024~2026년)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전</td><td>2025·2026년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전</td><td>2024·2025년</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2024·2025년</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2024·2025년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/44161-l.nardi\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록.</p>","recentForm":"<p><a href=\"https://www.rolandgarros.com/en-us/players/44161-l.nardi\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>(2026년 12월 19일 확인)는 현재 단식 순위를 239위로 표기합니다(갱신 날짜는 페이지에 없음). 같은 페이지의 2026년 그랜드슬램 기록은 호주오픈 1회전뿐이고, 롤랑가로스·윔블던·US오픈 칸은 비어 있습니다. 공식 자료에서 은퇴나 휴식 발표는 찾지 못했습니다.</p>","faq":[{"question":"나르디는 조코비치를 언제 이겼나요?","answer":"2024년 3월 인디언웰스 마스터스 1000 32강에서 럭키 루저로 출전해 6-4, 3-6, 6-3으로 이겼습니다. 당시 세계 123위였습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2025년 3월의 67위입니다."},{"question":"ATP 투어에서 우승한 적이 있나요?","answer":"롤랑가로스 공식 선수 페이지 기준 투어 단식 우승은 없습니다. ATP 바이오에 따르면 챌린저 결승 전적은 7승 4패이고, 첫 챌린저 우승은 2022년 포를리-1입니다."}]}
    },
    'dino-prizmic': {
        name: '디노 프리즈미치', nameEn: 'Dino Prizmic', country: 'Croatia', countryFlag: '🇭🇷', image: '/images/players/dino-prizmic.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "크로아티아 스플리트 출신 ATP 선수입니다. 2023년 롤랑가로스 남자 주니어 단식에서 우승했고, 2026년에 조코비치를 꺾고 로마 마스터스 4회전에 오른 뒤 6월 커리어 최고 70위를 기록했습니다.",
        detailedProfile: {"oneLineSummary":"2023년 롤랑가로스 남자 주니어 단식 우승자로, 2026년 6월 커리어 최고 70위를 기록한 크로아티아 선수입니다.","whyNotable":"<p>디노 프리즈미치(Dino Prižmić)는 크로아티아의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/47952-d.prizmic\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 크로아티아 스플리트, 키를 1.87m, 오른손잡이로 적고 있습니다(<a href=\"https://ausopen.com/players/croatia/dino-prizmic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a>은 188cm). 공식 프로필들은 백핸드 형태를 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/dino-prizmic/p0hw/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>가 정리한 주요 기록입니다.</p><ul><li>2023년 롤랑가로스 남자 주니어 단식 우승. 2005년 마린 칠리치 이후 크로아티아 선수 첫 우승입니다(<a href=\"https://www.rolandgarros.com/en-us/article/rg2023-boys-final-prizmic-prado-angelo-report\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 결승 기사</a>).</li><li>2024년 호주오픈에서 예선을 거쳐 메이저 본선 데뷔, 1회전에서 노박 조코비치(Novak Djokovic)에게 졌습니다.</li><li>2025년 마드리드 마스터스에서 마테오 베레티니(Matteo Berrettini)와 당시 6위 벤 셸턴(Ben Shelton)을 꺾고 3회전 진출.</li><li>2025년 5~8월 챌린저 5개 대회 연속 결승, 자그레브·브라티슬라바 우승.</li><li>2026년 4월 처음 100위 안에 들었고, 당시 4위 조코비치를 꺾은 커리어 최대 승리와 로마 마스터스 4회전 진출 뒤 2026년 6월 70위에 올랐습니다.</li></ul>","playStyle":"<p>그의 경기 방식을 공식적으로 평가한 수치는 확인하지 못했으므로 능력치 점수는 싣지 않습니다(편집부 정리).</p><p>기록으로 보이는 특징은 상위 랭커를 상대로 한 승리가 마스터스 1000 대회에서 나왔다는 점입니다(2025 마드리드 셸턴전, 2026 로마 4회전 진출, ATP 바이오). 동호인 관전 팁(편집부 정리): 젊은 선수의 경기를 볼 때는 세트를 내준 다음 게임을 어떻게 시작하는지 지켜보세요. 흐름을 되찾는 방법을 배울 수 있습니다.</p>","growthStory":"<p>ATP 바이오에 따르면 주니어 세계 8위까지 올랐고, 2022년 우마그에서 와일드카드로 ATP 투어에 데뷔했습니다. 2023년 8월 200위 안에 들었고, 2025년에는 넥스트젠 ATP 파이널스 출전 자격을 얻었습니다(<a href=\"https://www.atptour.com/en/news/prizmic-next-gen-atp-finals-presented-by-pif-2025-qualification\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 챌린저 통산 69승 40패, 결승 3승 4패입니다(ATP 바이오 기준).</p><p>아래 표는 공식 자료에서 확인한 메이저 단식 본선 최고 성적입니다.</p><div class=\"table-wrapper\"><table><caption>디노 프리즈미치 그랜드슬램 단식 본선 최고 성적 (2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전 (2024, 2026)</td><td><a href=\"https://ausopen.com/players/croatia/dino-prizmic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전 (2026, 주앙 폰세카에게 패)</td><td><a href=\"https://www.rolandgarros.com/en-us/matches/2026/SM054\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 경기 기록</a></td></tr><tr><th scope=\"row\">윔블던</th><td>2회전 (2026, 펠릭스 오제알리아심에게 패)</td><td><a href=\"https://www.wimbledon.com/en_GB/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 윔블던 대진표</a></td></tr><tr><th scope=\"row\">US오픈</th><td>2회전 (2026, 토미 폴에게 패)</td><td><a href=\"https://www.usopen.org/en_US/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 US오픈 대진표</a></td></tr></tbody></table></div>","recentForm":"<p><a href=\"https://ausopen.com/players/croatia/dino-prizmic\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a>은 2026년 12월 9일 기준 단식 순위를 88위, 최고 순위를 70위로 적고 있습니다. 2026년 메이저에서는 롤랑가로스·윔블던·US오픈 모두 2회전까지 올랐습니다(각 대회 공식 자료 기준). 순위는 매주 바뀌므로 공식 프로필에서 다시 확인하세요.</p>","faq":[{"question":"주니어 메이저 우승이 있나요?","answer":"있습니다. 2023년 롤랑가로스 남자 주니어 단식에서 우승했고, ATP 바이오는 2005년 마린 칠리치 이후 크로아티아 선수 첫 우승이라고 적고 있습니다."},{"question":"조코비치와 붙은 적이 있나요?","answer":"2024년 호주오픈 1회전에서 졌고, ATP 바이오에 따르면 2026년에는 당시 4위 조코비치를 이겨 커리어 최대 승리를 거뒀습니다."},{"question":"커리어 최고 순위는요?","answer":"ATP 바이오 기준 2026년 6월에 기록한 70위입니다."}]}
    },
    'coleman-wong': {
        name: '콜먼 웡', nameEn: 'Coleman Wong', country: 'Hong Kong', countryFlag: '🇭🇰', image: '/images/players/coleman-wong.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "홍콩의 ATP 선수입니다. 2025년 US오픈에서 오픈 시대 홍콩 남자 선수 처음으로 메이저 본선을 뛰어 3회전에 올랐고, 2026년 8월 로스카보스 4강 뒤 처음 100위 안에 들었습니다.",
        detailedProfile: {"oneLineSummary":"2025년 US오픈에서 오픈 시대 홍콩 남자 선수 첫 메이저 본선을 뛰고 3회전까지 오른 홍콩 선수입니다.","whyNotable":"<p>콜먼 웡(Coleman Wong)은 홍콩의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/45200-c.wong\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 홍콩, 키를 1.9m, 오른손잡이로 적고 있습니다(<a href=\"https://ausopen.com/players/hong-kong-china/coleman-wong\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a>은 191cm). 공식 프로필들은 백핸드 형태를 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/coleman-wong/w0bh/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>가 정리한 주요 기록입니다.</p><ul><li>2025년 US오픈 예선을 통과해 오픈 시대 홍콩 남자 선수로는 처음 메이저 본선을 뛰었고 3회전까지 올랐습니다.</li><li>2025년 마이애미에서 당시 14위 벤 셸턴(Ben Shelton)을 꺾고 3회전에 올라 첫 톱20 승리를 거뒀습니다.</li><li>2026년 8월 로스카보스에서 첫 ATP 투어 4강에 오른 뒤 92위로 처음 100위 안에 들었습니다.</li><li>2026년 주장(Jiujiang) 챌린저에서 첫 챌린저 우승.</li><li>주니어 시절 2021년 US오픈과 2022년 호주오픈 남자 주니어 복식 우승.</li></ul>","playStyle":"<p>그의 경기 방식을 공식적으로 평가한 수치는 확인하지 못했으므로 능력치 점수는 싣지 않습니다(편집부 정리). 2025년 3월 <a href=\"https://www.atptour.com/en/news/coleman-wong-miami-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 그가 라파엘 나달 아카데미를 훈련 거점으로 삼고 있다고 소개했습니다.</p><p>동호인 관전 팁(편집부 정리): 예선부터 올라오는 선수의 경기에서는 대회 내 누적 경기 수를 함께 보세요. 같은 상대를 만나도 본선 직행 선수와 체력 조건이 다를 수 있습니다.</p>","growthStory":"<p>ATP 바이오에 따르면 주니어 세계 11위까지 올랐고, 2023년 500위, 2024년 200위 안에 들었습니다. 2024년에는 홍콩대학교 온라인 수업을 들었다고 바이오는 적고 있습니다. 챌린저 통산 77승 60패, 결승 1승 5패입니다(ATP 바이오 기준).</p><p>아래 표는 공식 자료에서 확인한 메이저 단식 본선 최고 성적입니다.</p><div class=\"table-wrapper\"><table><caption>콜먼 웡 그랜드슬램 단식 본선 최고 성적 (2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">롤랑가로스</th><td>1회전 (2026)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/45200-c.wong\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a></td></tr><tr><th scope=\"row\">US오픈</th><td>3회전 (2025, 안드레이 루블료프에게 패)</td><td><a href=\"https://www.atptour.com/en/players/coleman-wong/w0bh/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>, <a href=\"https://www.usopen.org/en_US/scores/draws/2025_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2025 US오픈 대진표</a></td></tr></tbody></table></div>","recentForm":"<p><a href=\"https://ausopen.com/players/hong-kong-china/coleman-wong\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a>은 2026년 12월 9일 기준 단식 순위를 85위로 적고 있습니다. <a href=\"https://www.rolandgarros.com/en-us/players/45200-c.wong\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a>은 최고 순위를 84위로 표기합니다(ATP 바이오의 2026년 8월 업데이트는 당시 최고 92위로 적음). 2026년에는 홍콩·델레이비치 투어 8강, 로스카보스 4강을 기록했습니다(ATP 바이오). 순위는 매주 바뀌므로 공식 프로필에서 다시 확인하세요.</p>","faq":[{"question":"홍콩 남자 선수 최초 기록이 있나요?","answer":"ATP 공식 바이오에 따르면 2025년 US오픈에서 오픈 시대 홍콩 남자 선수로는 처음 그랜드슬램 단식 본선을 뛰었습니다."},{"question":"커리어 최고 순위는요?","answer":"2026년 12월 확인한 롤랑가로스 공식 프로필은 84위로 적고 있습니다. ATP 바이오의 2026년 8월 업데이트는 그때 92위로 처음 100위 안에 들었다고 적었습니다."},{"question":"주니어 시절 성적은요?","answer":"ATP 바이오에 따르면 주니어 세계 11위까지 올랐고 2021년 US오픈, 2022년 호주오픈 남자 주니어 복식에서 우승했습니다."}]}
    },

    // --- Added Female Players (Batch 2 - Enriched) ---
    'hong-seong-chan': {
        name: '홍성찬', nameEn: 'Seong-chan Hong', country: 'Korea', countryFlag: '🇰🇷', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '대한민국의 테니스 국가대표. "홍대리"라는 별명처럼 데이비스컵 등 국가대항전에서 놀라운 투혼과 승부사 기질을 발휘하며 한국 테니스의 허리를 책임지고 있습니다.',
        detailedProfile: {
            oneLineSummary: '대한민국 국가대표 "홍대리", 끈질긴 수비와 강철 멘탈의 소유자.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇰🇷 "국가대항전의 사나이"</div>
                    <p>평소에는 조용하다가도 데이비스컵 등 국가대항전만 되면 120%의 실력을 발휘하는 승부사입니다. 2022-2023 데이비스컵 본선 진출의 숨은 일등공신이며, 랭킹 차이가 많이 나는 상위 랭커들을 상대로도 절대 밀리지 않는 끈기를 보여줍니다.</p>
                </div>
            `,
            playStyle: `
                <p><strong>"철벽 수비 (Defensive Counter Puncher)"</strong></p>
                <p>상대가 지쳐서 쓰러질 때까지 공을 넘깁니다. 코트 커버력이 워낙 좋아 '벽'을 상대하는 느낌을 줍니다. 최근에는 공격력도 보강하여 챌린저 무대에서 성적을 내고 있습니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>풋워크:</strong> 한국 선수 중 가장 빠르다는 평가를 받습니다.</li>
                    <li><strong>백핸드:</strong> 안정적이고 실수가 없습니다.</li>
                    <li><strong>발리:</strong> 주니어 시절부터 다져진 네트 플레이 감각이 좋습니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '수비 (Defense)', score: 9.5, description: '좀처럼 뚫리지 않음.' },
                { name: '멘탈 (Mental)', score: 9.5, description: '위기에서 더 강해짐.' },
                { name: '스피드 (Speed)', score: 9, description: '코트 전체를 커버.' },
                { name: '체력 (Stamina)', score: 9, description: '장기전 전문.' },
                { name: '파워 (Power)', score: 5, description: '결정력 보강 필요.' },
                { name: '서브 (Serve)', score: 6, description: '안정적인 경기 운영 위주.' }
            ],
            growthStory: `
                <p>강원도 출신으로 초등학생 시절부터 '초등 랭킹 1위'를 독식했습니다. 2015년 호주 오픈 주니어 준우승을 차지하며 정현, 이덕희와 함께 '한국 테니스 트로이카'로 불렸습니다. 성인 무대 적응에 시간이 걸렸지만, 최근 챌린저 우승 등을 통해 늦깍이 전성기를 맞이했습니다.</p>
            `,
            signatureMatch: {
                title: '2023 데이비스컵 벨기에전 vs 지주 베리스',
                date: '2023. 02. 05',
                description: '한국의 본선 진출을 확정 지은 기적의 역전승. 1, 2세트 타이브레이크 접전 끝에 귀중한 승리를 따내며 대역전 드라마의 마침표를 찍었습니다. "홍대리"라는 별명이 전국적으로 알려진 계기가 되었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🏢 "홍대리"</div>
                    <p>묵묵히 제 몫을 다하는 모습이 마치 직장인의 비애(?)와 끈기를 닮았다고 하여 붙여진 별명입니다. 테니스 팬들에게는 가장 믿음직한 선수 중 한 명입니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"커리어 하이 갱신 중"</strong></p>
                <p>2024년 챌린저 투어 준우승, US 오픈 예선 결승 진출 등 꾸준히 개인 최고 랭킹(100위권 중반)을 경신하며 ATP 투어 진입을 눈앞에 두고 있습니다.</p>
            `,
            faq: [
                {
                    question: '홍성찬의 별명 "홍대리"의 유래는?',
                    answer: '데이비스컵에서 중요한 승리를 따내며 팀을 구하는 모습이 마치 회사에서 궂은일을 도맡아 해결하는 대리님 같다고 하여 팬들이 붙여준 애칭입니다.'
                },
                {
                    question: '홍성찬의 주니어 시절 성적은?',
                    answer: '2015년 호주 오픈 주니어 남자 단식 준우승을 차지했습니다.'
                }
            ]
        }
    },


    // --- New Additions (Batch 3) ---
    'andy-roddick': {
        careerStatus: "은퇴 (2012 US오픈)",
        name: '앤디 로딕', nameEn: 'Andy Roddick', country: 'United States', countryFlag: '🇺🇸', image: '/images/players/andy-roddick.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "미국의 전 ATP 선수입니다(1982년 8월 30일 네브래스카주 오마하 출생). 2003년 US오픈에서 우승하고 그해 11월 세계 랭킹 1위에 올라 13주를 지켰습니다. 그랜드슬램 단식 결승에 다섯 번 올라 네 번은 로저 페더러에게 졌고, 2012년 US오픈을 끝으로 은퇴했습니다. 2017년 국제테니스 명예의 전당에 헌액됐습니다.",
        detailedProfile: {"oneLineSummary":"2003 US오픈 우승과 세계 랭킹 1위(13주), 그랜드슬램 결승 5회를 기록하고 2012 US오픈에서 은퇴한 미국 선수.","whyNotable":"<p>앤디 로딕(Andy Roddick)은 미국 국적의 전 ATP 선수입니다. <a href=\"https://www.tennisfame.com/hall-of-famers/inductees/andy-roddick\" target=\"_blank\" rel=\"noopener noreferrer\">국제테니스 명예의 전당 소개 페이지</a>에 따르면 1982년 8월 30일 네브래스카주 오마하에서 태어났고, 오른손잡이에 투핸드 백핸드를 썼습니다. 2012년에 은퇴했으므로 이 페이지는 현재 순위를 다루지 않습니다. 이 페이지의 외부 출처 링크는 새 창에서 열립니다.</p><p><a href=\"https://www.atptour.com/en/news/roddick-number-one-profile\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2020년 9월 18일 세계 1위 선수 소개 기사</a>가 정리한 핵심 기록은 다음과 같습니다.</p><ul><li>2003 US오픈 우승. 결승에서 후안 카를로스 페레로를 6-3, 7-6(2), 6-3으로 이겼고, 이것이 그의 유일한 그랜드슬램 우승입니다.</li><li>2003년 11월 3일 세계 랭킹 1위(당시 21세 2개월), 통산 13주</li><li>2003년 연말 세계 1위. 1999년 안드레 애거시 이후 첫 미국인 연말 1위</li><li>투어 레벨 32회 우승(결승 기록 32승 20패)</li><li>그랜드슬램 결승 5회 중 4회 준우승, 모두 로저 페더러에게 패(윔블던 2004·2005·2009, US오픈 2006)</li></ul><p><a href=\"https://www.atptour.com/en/news/murray-number-one-profile\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2020년 앤디 머리 소개 기사</a>는 2016년 머리가 연말 1위를 확정하기 전까지 ‘빅3’ 밖에서 연말 1위를 차지한 마지막 남자 선수가 2003년의 로딕이었다고 적습니다. 명예의 전당은 그가 2007년 미국의 데이비스컵 우승 멤버였다고 기록합니다. 아래 표는 그랜드슬램 주요 성적을 대회별로 모은 것입니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"로딕 그랜드슬램 주요 성적\" tabindex=\"0\"><table><caption>로딕의 그랜드슬램 주요 성적(국제테니스 명예의 전당 소개 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">우승·준우승</th><th scope=\"col\">4강</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>없음</td><td>2003, 2005, 2007, 2009</td></tr><tr><th scope=\"row\">윔블던</th><td>준우승 2004, 2005, 2009</td><td>2003</td></tr><tr><th scope=\"row\">US오픈</th><td>우승 2003, 준우승 2006</td><td>해당 없음(우승·준우승)</td></tr></tbody></table></div><p>롤랑가로스는 명예의 전당 소개 페이지에 4강 이상 기록이 없어 표에서 뺐습니다.</p>","playStyle":"<p>로딕을 설명할 때 공식 자료가 가장 먼저 꺼내는 단어는 서브입니다. 다만 이 페이지는 특정 시속 기록을 싣지 않고, 확인한 표현만 옮깁니다.</p><ul><li><a href=\"https://www.atptour.com/en/news/roddick-number-one-profile\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2020년 9월 18일 기사</a>는 그의 ‘우렁찬 서브’와 ‘독특하게 짧게 줄인 서브 동작’을 특징으로 꼽고, 전성기에 시속 140마일(편집부 환산 약 225km)이 넘는 첫 서브를 넣었다고 썼습니다.</li><li>같은 기사에 따르면 로딕은 통산 9,068개의 에이스를 기록해, 기사 작성 시점(2020년 9월)에 9,000개를 넘긴 여섯 명 가운데 한 명이었습니다.</li><li>ATP는 그의 경기를 강한 포핸드를 앞세운 ‘강하게 때리는 경기’로 묘사했습니다.</li></ul><p>정리하면 서브로 포인트를 시작하고 포핸드로 마무리하는 흐름이 공식 기사에 반복해서 나옵니다. 상대 선수와 비교한 ‘가장 빠른’ 같은 판단은 이 페이지가 하지 않습니다.</p><h3>경기 영상을 볼 때 확인할 질문(편집부 정리)</h3><ul><li>듀스 코트와 애드 코트에서 첫 서브를 어느 방향(와이드, 몸쪽, T)으로 넣는가?</li><li>첫 서브가 들어간 포인트에서 세 번째 타구가 포핸드인 경우는 몇 번인가?</li><li>브레이크 포인트에서 첫 서브 방향이 평소와 달라지는가?</li></ul><p>서브 방향을 직접 기록해 보고 싶다면 <a href=\"/utility/serve-placement-mapper\">서브 코스 기록 도구</a>를 함께 쓰세요. 이 질문은 관찰 기준의 예시이며 로딕의 경기를 분석한 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"로딕 연도별 주요 기록\" tabindex=\"0\"><table><caption>로딕 연도별 주요 기록(2026-12-16 확인)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2000년</th><td>US오픈 주니어 우승</td><td>US오픈 공식 사이트</td></tr><tr><th scope=\"row\">2003년</th><td>US오픈 우승, 11월 3일 세계 1위, 연말 1위</td><td>ATP 기사</td></tr><tr><th scope=\"row\">2004~2005년</th><td>윔블던 결승 2년 연속 준우승(상대 로저 페더러)</td><td>ATP 기사·명예의 전당</td></tr><tr><th scope=\"row\">2006년</th><td>US오픈 준우승(상대 페더러)</td><td>ATP 기사·명예의 전당</td></tr><tr><th scope=\"row\">2007년</th><td>미국 대표로 데이비스컵 우승</td><td>명예의 전당</td></tr><tr><th scope=\"row\">2009년</th><td>윔블던 결승에서 페더러에게 5-7, 7-6(6), 7-6(5), 3-6, 16-14로 패</td><td>ATP 기사</td></tr><tr><th scope=\"row\">2012년</th><td>8월 30일(30번째 생일) 은퇴 예고, US오픈 4회전에서 후안 마르틴 델 포트로에게 진 경기가 마지막</td><td>US오픈 공식 사이트</td></tr><tr><th scope=\"row\">2017년</th><td>국제테니스 명예의 전당 헌액</td><td>명예의 전당</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.tennisfame.com/hall-of-famers/inductees/andy-roddick\" target=\"_blank\" rel=\"noopener noreferrer\">국제테니스 명예의 전당 소개 페이지</a>, <a href=\"https://www.atptour.com/en/news/roddick-number-one-profile\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 세계 1위 선수 소개 기사</a>, <a href=\"https://www.atptour.com/en/news/federer-retirement-memorable-matches\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 페더러 명경기 기사</a>, <a href=\"https://www.usopen.org/amp/en_US/news/articles/2017-08-28/2017-08-18_arthur_ashe_stadium_20_moments_for_20_years.html\" target=\"_blank\" rel=\"noopener noreferrer\">US오픈 공식 사이트 아서 애시 스타디움 20년 기사</a>. 표는 대표 기록을 고른 것이며 전체 경력 목록이 아닙니다.</p><h3>2003년: 1년 안에 메이저 우승과 세계 1위</h3><p><a href=\"https://www.usopen.org/amp/en_US/news/articles/2017-08-28/2017-08-18_arthur_ashe_stadium_20_moments_for_20_years.html\" target=\"_blank\" rel=\"noopener noreferrer\">US오픈 공식 사이트</a>는 로딕이 2000년 이 대회 주니어 부문에서 우승한 뒤 3년 만에 남자 단식 정상에 올랐다고 소개합니다. <a href=\"https://www.atptour.com/en/news/roddick-number-one-profile\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>에 따르면 그해 US오픈 우승 두 달 뒤인 11월 3일, 파리 마스터스 4강 진출로 세계 1위에 올랐습니다.</p><h3>2004~2009년: 페더러와 만난 네 번의 결승</h3><p>로딕이 준우승한 그랜드슬램 결승 네 번의 상대는 모두 페더러였습니다. 같은 선수에게 결승에서 반복해서 졌다는 사실은 기록이지만, 이를 두고 어느 쪽이 ‘천적’인지 같은 평가는 이 페이지가 하지 않습니다.</p>","signatureMatch":{"title":"2009 윔블던 결승 vs 로저 페더러","date":"2009년 7월","description":"페더러가 로딕을 5-7, 7-6(6), 7-6(5), 3-6, 16-14로 이긴 결승입니다. ATP 기사에 따르면 경기 시간은 4시간 16분, 총 77게임이었고, ATP는 2022년 기사 작성 시점 기준으로 이 경기를 게임 수(77게임) 기준 가장 긴 남자 그랜드슬램 결승으로 기록했습니다. 로딕이 1세트를 먼저 따내고 5세트를 16-14까지 끌고 간 경기입니다. 영상을 볼 때는 5세트에서 로딕의 서브 게임이 듀스까지 간 횟수를 직접 세어 보세요. 이 수치는 이 페이지의 통계가 아니라 독자가 기록할 항목입니다.","sourceUrl":"https://www.atptour.com/en/news/federer-retirement-memorable-matches"},"fanAppeal":"<p><a href=\"https://www.atptour.com/en/news/roddick-number-one-profile\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 로딕을 강한 서브 못지않게 재치 있는 입담과 끈질긴 승부욕으로 기억되는 선수로 소개합니다. <a href=\"https://www.tennisfame.com/hall-of-famers/inductees/andy-roddick\" target=\"_blank\" rel=\"noopener noreferrer\">국제테니스 명예의 전당</a>은 그의 이름을 딴 앤디 로딕 재단(Andy Roddick Foundation)도 함께 소개합니다.</p><p>2012년 US오픈 마지막 경기 뒤 로딕은 관중에게 “매 순간을 사랑했다”고 말했습니다(<a href=\"https://www.usopen.org/amp/en_US/news/articles/2017-08-28/2017-08-18_arthur_ashe_stadium_20_moments_for_20_years.html\" target=\"_blank\" rel=\"noopener noreferrer\">US오픈 공식 사이트</a>).</p><h3>관전 기록표 예시</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"로딕 경기 관전 기록표\" tabindex=\"0\"><table><caption>로딕 경기 관전 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">경기·날짜</th><td>공식 기록에서 대회, 라운드, 날짜 확인</td><td>“2009 윔블던 결승”</td></tr><tr><th scope=\"row\">첫 서브 방향</th><td>듀스·애드 코트별로 와이드, 몸쪽, T 표시</td><td>“듀스 T 4, 와이드 2”</td></tr><tr><th scope=\"row\">세 번째 타구</th><td>첫 서브가 들어간 포인트의 세 번째 타구 종류</td><td>“포핸드 5, 백핸드 1”</td></tr><tr><th scope=\"row\">압박 상황</th><td>브레이크 포인트에서 서브 방향 변화</td><td>“평소와 같음/바뀜”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주기 위한 것이며 실제 경기 분석 결과가 아닙니다. 영상을 보며 메모를 남길 때는 <a href=\"/utility/match-video-review-template\">경기 영상 복기 템플릿</a>을 함께 쓰면 편합니다. 그랜드슬램 결승 상대였던 선수의 기록은 <a href=\"/players/roger-federer\">로저 페더러</a> 프로필에서 볼 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026-12-16. 로딕은 은퇴 선수이므로 현재 순위나 출전 전망은 다루지 않습니다.</strong></p><p><a href=\"https://www.usopen.org/amp/en_US/news/articles/2017-08-28/2017-08-18_arthur_ashe_stadium_20_moments_for_20_years.html\" target=\"_blank\" rel=\"noopener noreferrer\">US오픈 공식 사이트</a>에 따르면 로딕은 30번째 생일인 2012년 8월 30일, 그해 US오픈을 마지막 대회로 삼겠다고 발표했습니다. 마지막 경기는 같은 대회 4회전으로, 후안 마르틴 델 포트로에게 7-6, 6-7, 2-6, 4-6으로 졌습니다.</p><p>은퇴 뒤 공식 기록으로 확인되는 일은 2017년 국제테니스 명예의 전당 헌액입니다(<a href=\"https://www.tennisfame.com/hall-of-famers/inductees/andy-roddick\" target=\"_blank\" rel=\"noopener noreferrer\">명예의 전당 소개 페이지</a>). 방송·팟캐스트 등 은퇴 이후 활동은 이 페이지가 공식 자료로 확인한 범위가 아니므로 다루지 않았습니다.</p>","faq":[{"question":"로딕은 언제 은퇴했나요?","answer":"2012년 8월 30일 30번째 생일에 은퇴를 예고했고, 2012년 US오픈 4회전에서 후안 마르틴 델 포트로에게 진 경기가 마지막이었습니다(US오픈 공식 사이트)."},{"question":"세계 1위는 언제, 얼마나 지켰나요?","answer":"ATP 기사에 따르면 2003년 11월 3일 세계 1위에 올랐고 통산 13주를 지켰습니다. 2003년을 연말 세계 1위로 마쳤습니다."},{"question":"그랜드슬램 결승 기록은 어떻게 되나요?","answer":"결승에 다섯 번 올라 2003 US오픈에서 우승했고, 나머지 네 번(윔블던 2004·2005·2009, US오픈 2006)은 모두 로저 페더러에게 졌습니다."},{"question":"로딕의 서브 속도 기록은 몇 km/h인가요?","answer":"이 페이지는 특정 최고 속도 기록을 싣지 않습니다. 공식 자료로 날짜와 측정 조건을 함께 확인하지 못했기 때문입니다. ATP 기사는 전성기에 시속 140마일(약 225km)이 넘는 첫 서브를 넣었고 통산 에이스가 9,068개라고 적고 있습니다. 국제테니스 명예의 전당 소개 페이지는 그랜드슬램 대회 최고 서브를 152마일(편집부 환산 약 245km)로 적고 있지만, 측정 대회와 날짜는 그 페이지에 없습니다."},{"question":"페더러와의 상대 전적은 몇 승 몇 패인가요?","answer":"ATP 상대 전적 페이지를 이 페이지 작성 시점에 확인하지 못해 숫자를 싣지 않았습니다. 확인된 사실은 그랜드슬램 결승 네 번에서 모두 페더러에게 졌다는 점입니다. 정확한 전적은 ATP 공식 사이트의 상대 전적 페이지에서 확인하세요."}]}
    },
    'lleyton-hewitt': {
        name: '레이튼 휴이트', nameEn: 'Lleyton Hewitt', country: 'Australia', countryFlag: '🇦🇺', image: '/images/players/lleyton-hewitt.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '"C\'mon!" 2001년 20세 8개월에 세계 1위에 올라, 2022년 알카라스가 넘어서기 전까지 최연소 세계 1위 기록을 지녔던 선수. 작은 체구에도 악바리 같은 근성과 빠른 발로 코트를 지배했던 호주의 전설입니다.',
        detailedProfile: {
            oneLineSummary: '포기를 모르는 "Rusty", 호주 테니스의 영혼이자 최연소 세계 1위.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇦🇺 "The Fighter"</div>
                    <p>20세 8개월의 나이로 ATP 연말 세계 1위(2001년)에 올랐고, 이 최연소 기록은 2022년 19세의 알카라스가 넘어섰습니다. 2001 US 오픈, 2002 윔블던 챔피언입니다. 끊임없이 소리치며 자신을 독려하는 파이팅 넘치는 스타일의 원조입니다.</p>
                </div>
            `,
            playStyle: `
                <p><strong>"카운터 펀처의 교과서"</strong></p>
                <p>상대의 강타를 빠른 발로 따라가 정확하게 되치기(Counter) 합니다. 끈질긴 수비로 상대를 질리게 만듭니다.</p>
                <ul class="list-disc pl-5 my-4 space-y-2">
                    <li><strong>로브:</strong> 키를 넘기는 톱스핀 로브가 일품입니다.</li>
                    <li><strong>리턴:</strong> 상대 서브를 블로킹하여 발밑에 떨어뜨리는 능력이 탁월했습니다.</li>
                    <li><strong>멘탈:</strong> 0-2로 뒤져도 역전할 수 있다는 믿음을 주는 선수였습니다.</li>
                </ul>
            `,
            hexagonStats: [
                { name: '멘탈 (Mental)', score: 10, description: '전투력 만렙.' },
                { name: '이동 (Movement)', score: 10, description: '다람쥐.' },
                { name: '리턴 (Return)', score: 9.5, description: '최상급.' },
                { name: '전술 (Tactics)', score: 9, description: '영리함.' },
                { name: '백핸드 (Backhand)', score: 8.5, description: '안정적.' },
                { name: '파워 (Power)', score: 6, description: '체격 열세.' }
            ],
            growthStory: `
                <p>호주 애들레이드 출신입니다. 호주식 풋볼(AFL) 선수가 되고 싶었으나 테니스를 선택했습니다. 하지만 풋볼 선수 특유의 투쟁심을 테니스 코트로 가져왔습니다.</p>
            `,
            signatureMatch: {
                title: '2001 US 오픈 결승 vs 피트 샘프라스',
                date: '2001. 09. 09',
                description: '황제 제압. 당대 최강의 서버 샘프라스를 상대로 단 한 번의 브레이크도 허용하지 않고 3-0으로 완승을 거두며 첫 메이저 타이틀을 차지했습니다. 세대교체의 신호탄이었습니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🗣️ "C'mon!"</div>
                    <p>그의 트레이드마크인 'C'mon!' 제스처는 수많은 테니스 키즈들이 따라 했습니다. 호주 데이비스컵 팀의 주장이자 멘토로서 여전히 큰 영향력을 발휘하고 있습니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"영원한 캡틴"</strong></p>
                <p>2016년 은퇴했지만, 호주 대표팀 감독(Captain)으로서 후배들을 이끌고 있습니다. 가끔 복식 경기에 출전하며 녹슬지 않은 기량을 보여줍니다.</p>
            `,
            faq: [
                {
                    question: '왜 별명이 Rusty인가요?',
                    answer: '어릴 때 코치가 영화 \'National Lampoon\'s Vacation\'의 캐릭터 이름을 따서 붙여준 별명이라고 합니다.'
                }
            ]
        }
    },
    // --- Legends ---
    'roger-federer': {
        name: '로저 페더러', nameEn: 'Roger Federer', country: 'Switzerland', countryFlag: '🇨🇭', image: '/images/players/roger-federer.png', gender: 'male',
        plays: 'Right-handed', backhand: 'One-handed',
        longBio: '테니스 역사상 가장 우아하고 완벽한 선수. 20개의 그랜드슬램 타이틀과 310주 세계 랭킹 1위 기록을 보유한 "테니스의 황제"입니다. 코트 위에서의 움직임은 마치 발레를 보는 듯하며, 테니스를 단순한 스포츠를 넘어 예술의 경지로 끌어올렸다는 평가를 받습니다.',
        detailedProfile: {
            oneLineSummary: '숫자로 정의할 수 없는 위대함, 테니스를 예술로 승화시킨 영원한 황제.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">👑 The GOAT Debate</div>
                    <p>그랜드슬램 20회 우승(윔블던 8회), ATP 투어 103회 우승, 310주 세계 1위(연속 237주 1위). 모든 기록의 시발점이자, 조코비치와 나달이 등장하기 전까지 테니스계의 절대지존이었습니다. 단순히 이기는 것뿐만 아니라, "어떻게 이기는가"에 대한 미학적 기준을 제시했습니다.</p>
                </div>
                <p>그의 플레이는 "액체 채찍(Liquid Whip)" 같은 포핸드와 우아한 원핸드 백핸드로 대표되며, 땀 한 방울 흘리지 않는 듯한 침착함(Cool)은 그의 트레이드마크입니다.</p>
            `,
            playStyle: `
                <p><strong>"공격적 올라운더 (Aggressive All-Rounder)"</strong></p>
                <p>페더러는 코트의 모든 영역을 지배합니다. 베이스라인에서의 강력한 스트로크, 환상적인 넷 플레이, 그리고 상대를 속이는 다양한 구질의 서브까지 모든 기술이 완벽합니다. 특히 공이 바운드되자마자 쳐내는 '라이징 샷' 템포는 상대를 질식하게 만듭니다.</p>
                <div class="highlight-box">
                    <div class="highlight-box-title">🩰 발레리나 풋워크</div>
                    <p>페더러의 가장 큰 무기는 소리 없이 움직이는 발놀림입니다. 코트 위를 떠다니는 듯한 그의 풋워크는 부상을 방지하고 40세까지 롱런할 수 있었던 비결입니다. 서브 앤 발리는 그의 클래식한 매력을 보여주는 주무기입니다.</p>
                </div>
            `,
            hexagonStats: [
                { name: '포핸드 (Forehand)', score: 10, description: '역대 최고의 포핸드 중 하나. "Liquid Whip"이라 불리는 유연함.' },
                { name: '서브 (Serve)', score: 10, description: '속도보다 코스와 회전으로 에이스를 만들어내는 정밀도.' },
                { name: '발리 (Volley)', score: 10, description: '현대 테니스에서 가장 완벽한 터치와 넷 플레이.' },
                { name: '백핸드 (Backhand)', score: 9, description: '우아한 원핸드. 높은 공에 약점이 있었으나 네오 백핸드로 극복.' },
                { name: '풋워크 (Footwork)', score: 10, description: '소리 없이 움직이는, 가장 효율적이고 우아한 스텝.' },
                { name: '천재성 (Genius)', score: 10, description: '상대의 예측을 벗어나는 창의적인 샷 메이킹.' }
            ],
            growthStory: `
                <p>어릴 적 페더러는 라켓을 던지고 심판에게 항의하는 '다혈질 소년'이었습니다. 하지만 피터 카터 코치의 죽음을 계기로 마음을 다잡고, 냉철한 마인드 컨트롤을 익히며 '무결점 황제'로 거듭났습니다.</p>
                <blockquote>
                    "내 전성기는 아직 오지 않았다." (2017년 호주 오픈 우승 후)
                </blockquote>
                <p>2016년 무릎 부상으로 시즌 아웃되었으나, 2017년 36세의 나이로 화려하게 복귀하여 호주 오픈과 윔블던을 제패하는 기적을 썼습니다.</p>
            `,
            signatureMatch: {
                title: '2017 호주 오픈 결승 vs 라파엘 나달',
                date: '2017. 01. 29',
                description: '세기의 라이벌전(Fedal)이자 페더러 최고의 명경기. 5세트 1-3으로 뒤지던 상황에서 "네오 백핸드"를 앞세워 5게임을 연속으로 따내며 6-3 대역전승을 거뒀습니다. 그의 18번째 그랜드슬램이자 진정한 부활을 알린 경기입니다.'
            },
            fanAppeal: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🇨🇭 PeRFection</div>
                    <p>그의 이름(Roger Federer)의 이니셜을 딴 'R'과 'F' 로고는 테니스계의 가장 상징적인 브랜드입니다. 유니클로, 롤렉스, 벤츠 등 글로벌 브랜드들이 가장 사랑하는 스포츠 스타이자, 전 세계 어디를 가도 홈 경기 같은 응원을 받는 '테니스 그 자체'입니다.</p>
                </div>
            `,
            recentForm: `
                <p><strong>"Thank you, Roger"</strong></p>
                <p>2022년 레이버 컵을 끝으로 현역에서 은퇴했습니다. 마지막 경기에서 라이벌이자 친구인 나달과 복식 조를 이뤄 뛰며 전 세계 팬들에게 감동적인 작별 인사를 전했습니다. 현재는 재단 활동과 비즈니스에 집중하며 제2의 인생을 살고 있습니다.</p>
            `,
            faq: [
                {
                    question: '페더러가 테니스 황제로 불리는 이유는?',
                    answer: '단순히 승수 때문이 아니라, 테니스라는 종목의 품격을 높였기 때문입니다. 그의 우아한 플레이 스타일, 매너, 그리고 스타성은 테니스를 전 세계적인 인기 스포츠로 만드는 데 결정적인 역할을 했습니다.'
                },
                {
                    question: '페더러의 라이벌은 누구인가요?',
                    answer: '최대의 라이벌은 라파엘 나달입니다. "페달(Fedal)" 라이벌리는 스포츠 역사상 가장 위대한 라이벌 관계 중 하나로 꼽힙니다. 이후 노박 조코비치와 함께 "Big 3"를 형성하며 테니스 황금기를 이끌었습니다.'
                }
            ]
        }
    },
    'hyeon-chung': {
        name: '정현', nameEn: 'Hyeon Chung', country: 'South Korea', countryFlag: '🇰🇷', image: '/images/players/hyeon-chung.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "한국의 남자 프로 테니스 선수입니다. 2017년 넥스트젠 ATP 파이널스 초대 우승, 2018년 호주오픈 4강(알렉산더 즈베레프·노박 조코비치전 승리), 커리어 최고 19위(2018년 4월 2일)를 기록했습니다. ATP 공식 소개는 2020 롤랑가로스 이후 허리 부상으로 단식 경기를 치르지 않았다고 적고 있습니다.",
        detailedProfile: {"oneLineSummary":"2018 호주오픈 4강, 2017 넥스트젠 ATP 파이널스 초대 우승, 최고 19위를 기록한 한국 선수.","whyNotable":"<p>정현(Hyeon Chung)은 한국의 남자 프로 테니스 선수입니다. <a href=\"https://www.atptour.com/en/players/hyeon-chung/ch27/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 소개</a>에 실린 주요 기록은 다음과 같습니다.</p><ul><li>2018년 호주오픈 4강. 가는 길에 당시 4위 <a href=\"/players/alexander-zverev\">알렉산더 즈베레프</a>를 이긴 것이 커리어 최대 승리였고, 전 챔피언 <a href=\"/players/novak-djokovic\">노박 조코비치</a>도 꺾었습니다.</li><li>2017년 11월 넥스트젠 ATP 파이널스(밀라노) 초대 우승. 5전 전승을 거뒀고, 1번 시드 <a href=\"/players/andrey-rublev\">안드레이 루블레프</a>를 두 번 이겼습니다.</li><li>커리어 최고 19위(2018년 4월 2일).</li><li>챌린저 대회 우승 9회(2019년 청두 포함).</li></ul><p>ATP는 2017년 밀라노 우승을 두고 2003년 시드니의 이형택 이후 한국 선수가 처음 든 ATP 투어 단식 트로피라고 적었습니다(<a href=\"https://www.atptour.com/en/news/milan-final-2017-chung-wins\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 외부 출처 링크는 새 창에서 열립니다.</p>","playStyle":"<p>ATP 공식 소개에는 정현 본인이 고른 항목이 있습니다. 가장 좋아하는 코트는 하드코트, 가장 좋아하는 샷은 백핸드, 가장 좋아하는 대회는 윔블던입니다(<a href=\"https://www.atptour.com/en/players/hyeon-chung/ch27/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 소개</a>). 이 페이지는 이 밖의 기술 평가나 별명은 공식 자료로 확인하지 못해 적지 않았습니다.</p><p>그가 백핸드를 가장 좋아하는 샷으로 꼽은 만큼, 영상을 볼 때 백핸드 쪽 랠리에서 방향을 바꾸는 시점을 적어 보면 경기를 보는 기준이 생깁니다(편집부 제안).</p><h3>관전 기록표(편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"정현 관전 기록표\" tabindex=\"0\"><table><caption>정현 경기 영상을 볼 때 쓰는 기록표(빈 칸은 직접 채우기)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th><th scope=\"col\">예시 메모</th></tr></thead><tbody><tr><th scope=\"row\">랠리 길이</th><td>포인트마다 공을 주고받은 횟수를 대략 4회 이하·5~8회·9회 이상으로 나눠 적기</td><td>“5~8회 구간에서 3득점 2실점”</td></tr><tr><th scope=\"row\">득점 방식</th><td>위너로 끝났는지, 상대 실수로 끝났는지 구분</td><td>“위너 2, 상대 실수 4”</td></tr><tr><th scope=\"row\">중요한 점수</th><td>30-30, 듀스, 브레이크 포인트에서 선택한 샷</td><td>“브레이크 포인트에서 크로스 랠리 유지”</td></tr></tbody></table></div><p>예시 메모는 기록 형식을 보여 주는 것이며 실제 경기 분석 결과가 아닙니다. 동호회 경기에도 같은 표를 써서 내가 어떤 랠리 길이에서 점수를 많이 잃는지 확인해 볼 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"정현 연도별 주요 기록\" tabindex=\"0\"><table><caption>정현 주요 기록(2026년 12월 17일 확인)</caption><thead><tr><th scope=\"col\">시기</th><th scope=\"col\">기록</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2013년</th><td>윔블던 남자 주니어 단식 결승 진출(가는 길에 닉 키리오스·보르나 초리치를 이김)</td><td>ATP 공식 소개</td></tr><tr><th scope=\"row\">2016년</th><td>복부 부상</td><td>ATP 공식 소개</td></tr><tr><th scope=\"row\">2017년 11월</th><td>넥스트젠 ATP 파이널스 초대 우승(결승 루블레프전 3-4(5), 4-3(2), 4-2, 4-2)</td><td>ATP 2017년 11월 11일 기사</td></tr><tr><th scope=\"row\">2018년 1월</th><td>호주오픈 4강(즈베레프·조코비치전 승)</td><td>ATP 공식 소개</td></tr><tr><th scope=\"row\">2018년 4월 2일</th><td>커리어 최고 19위, 처음 20위 안 진입</td><td>ATP 공식 소개</td></tr><tr><th scope=\"row\">2018년</th><td>발 물집과 오른쪽 발목 부상</td><td>ATP 공식 소개</td></tr><tr><th scope=\"row\">2019년</th><td>청두 챌린저 우승, 허리 부상</td><td>ATP 공식 소개</td></tr><tr><th scope=\"row\">2020년</th><td>롤랑가로스 출전. ATP 소개는 그 뒤 허리 부상이 반복돼 단식 경기를 치르지 않았다고 적음(작성 시점 표시 없음)</td><td>ATP 공식 소개</td></tr></tbody></table></div><p>근거 자료: <a href=\"https://www.atptour.com/en/players/hyeon-chung/ch27/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 선수 소개</a>, <a href=\"https://www.atptour.com/en/news/milan-final-2017-chung-wins\" target=\"_blank\" rel=\"noopener noreferrer\">2017 넥스트젠 ATP 파이널스 결승 기사</a>, <a href=\"https://www.atptour.com/en/news/who-has-won-next-gen-atp-finals-title-december-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 넥스트젠 역대 우승자 기사(2026년 12월 13일)</a>. 부상 내용은 ATP 소개에 적힌 연도와 부위만 옮겼으며 진단이나 치료 방법은 다루지 않습니다.</p><p>ATP 소개에는 테니스를 6살에 부모님과 함께 시작했다는 내용도 있습니다.</p>","signatureMatch":{"title":"2017 넥스트젠 ATP 파이널스 결승 vs 안드레이 루블레프","date":"2017년 11월 11일","description":"정현이 3-4(5), 4-3(2), 4-2, 4-2로 이겨 초대 넥스트젠 ATP 파이널스 챔피언이 된 경기입니다. 점수에서 보이듯 이 대회는 세트가 4게임 단위로 짧게 치러졌습니다. ATP 기사에 따르면 6번 시드였던 21세 정현의 첫 ATP 투어 단식 타이틀이었고, 2003년 이형택 이후 한국 선수의 첫 ATP 투어 단식 우승이었습니다. 영상을 볼 때는 짧은 세트에서 3-3 이후 게임마다 누가 먼저 점수를 가져가는지 적어 보세요. 이 값은 독자가 기록할 항목입니다.","sourceUrl":"https://www.atptour.com/en/news/milan-final-2017-chung-wins"},"fanAppeal":"<p>정현은 2013년 윔블던 주니어에서 이미 같은 세대 선수들과 맞섰습니다. ATP 소개에 따르면 그해 주니어 결승으로 가는 길에 <a href=\"/players/nick-kyrgios\">닉 키리오스</a>와 <a href=\"/players/borna-coric\">보르나 초리치</a>를 이겼습니다. 두 선수 모두 뒤에 ATP 투어 우승자가 됐습니다.</p><p>ATP는 2026년 12월 13일 <a href=\"https://www.atptour.com/en/news/who-has-won-next-gen-atp-finals-title-december-2026\" target=\"_blank\" rel=\"noopener noreferrer\">역대 우승자 기사</a>에서도 정현을 넥스트젠 ATP 파이널스의 초대 챔피언으로 소개했습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 17일. 공식 자료에서 은퇴 발표는 찾지 못했습니다.</strong></p><p>2026년 11월 확인한 <a href=\"https://www.atptour.com/en/players/hyeon-chung/ch27/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 소개</a>는 “반복되는 허리 부상으로 2020 롤랑가로스 이후 단식 경기를 치르지 않았다”고 적고 있습니다. 다만 이 문장에는 작성 시점이 표시돼 있지 않아, 그 뒤 하위 투어 출전 등 최신 상황을 반영하는지 알 수 없습니다. 이 페이지는 2021년 이후 출전 기록을 공식 자료로 확인하지 못해 적지 않았습니다.</p><p>최근 출전 여부와 순위는 ATP 또는 ITF 공식 선수 페이지에서 직접 확인하세요.</p>","faq":[{"question":"정현의 그랜드슬램 최고 성적은 무엇인가요?","answer":"2018년 호주오픈 4강입니다. ATP 공식 소개에 따르면 그 대회에서 당시 4위 알렉산더 즈베레프와 전 챔피언 노박 조코비치를 이겼습니다."},{"question":"넥스트젠 ATP 파이널스는 어떤 대회였나요?","answer":"ATP가 2017년 이탈리아 밀라노에서 처음 연 연말 대회입니다. 정현은 이 첫 대회에서 5전 전승으로 우승했고, 결승에서 안드레이 루블레프를 이겼습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"19위입니다. ATP 공식 소개는 2018년 4월 2일에 처음 20위 안에 들며 이 순위에 올랐다고 적고 있습니다."},{"question":"정현은 은퇴했나요?","answer":"2026년 12월 17일까지 이 페이지가 확인한 공식 자료에는 은퇴 발표가 없습니다. ATP 공식 소개는 2020 롤랑가로스 이후 허리 부상으로 단식 경기를 치르지 않았다고 적지만 작성 시점이 표시돼 있지 않습니다."}]}
    },
    'lorenzo-sonego': {
        name: '로렌초 소네고', nameEn: 'Lorenzo Sonego', country: 'Italy', countryFlag: '🇮🇹', image: '/images/players/lorenzo-sonego.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "이탈리아 토리노 출신의 오른손잡이 ATP 선수입니다. ATP 공식 바이오 기준 단식 우승은 2019년 안탈리아, 2021년 칼리아리, 2022년 메스, 2024년 윈스턴세일럼 4회이고, 커리어 최고 순위는 2021년의 21위, 그랜드슬램 최고 성적은 2025년 호주오픈 8강입니다.",
        detailedProfile: {"oneLineSummary":"토리노 출신 이탈리아 선수로 ATP 단식 4회 우승과 2025년 호주오픈 8강을 기록했습니다.","whyNotable":"<p>로렌초 소네고(Lorenzo Sonego)는 이탈리아의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/35289-l.sonego\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 이탈리아 토리노, 키를 1.9m(6피트 3인치), 오른손잡이로 표기하고, 단식 우승 4회·복식 우승 3회, 단식 최고 순위 21위를 적었습니다. 백핸드 형태는 이 페이지에 나오지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/lorenzo-sonego/su87/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)가 꼽은 주요 장면입니다.</p><ul><li>2019년 안탈리아: 첫 ATP 투어 우승. 결승에서 미오미르 케츠마노비치(Miomir Kecmanovic)를 6-7(5), 7-6(5), 6-1로 꺾었고, 챔피언십 포인트를 막아 냈습니다(<a href=\"https://www.atptour.com/en/news/kecmanovic-sonego-antalya-2019-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>).</li><li>2020년 빈: 럭키 루저로 들어가 당시 세계 1위 조코비치(Djokovic)를 6-2, 6-1로 꺾고 결승에 올랐습니다. 바이오는 럭키 루저로 조코비치를 이긴 첫 선수라고 적었습니다.</li><li>2021년: 시즌 30승과 커리어 최고 21위. 칼리아리에서 우승해 2006년 이후 이탈리아에서 열린 대회의 첫 이탈리아인 단식 챔피언이 됐고, 로마 마스터스에서는 팀(Thiem)을 상대로 매치 포인트를 막고 4강에 올랐습니다.</li><li>2021년 이스트본: 결승에서 알렉스 디미노어(Alex de Minaur)에게 6-4, 4-6, 6-7(5)로 졌습니다(<a href=\"https://www.lta.org.uk/fan-zone/viking-international-eastbourne/news/de-minaur-claims-first-grass-court-title-in-eastbourne\" target=\"_blank\" rel=\"noopener noreferrer\">영국테니스협회(LTA) 2021년 6월 26일 기사</a>).</li><li>2022년 메스: 한 세트도 내주지 않고 우승(세 번째 타이틀), 시몽(Simon)과 후르카치(Hurkacz)를 꺾었습니다.</li><li>2024년 윈스턴세일럼: 네 번째 우승.</li><li>2025년 호주오픈: 29세에 첫 그랜드슬램 8강. 바브린카(Wawrinka), 폰세카(Fonseca), 티엔(Tien)을 이겼습니다.</li></ul>","playStyle":"<p>공식 자료가 소네고의 기술을 수치로 평가하지 않기 때문에, 이 페이지는 서비스 속도나 능력치 점수를 싣지 않습니다. 확인된 정보는 오른손잡이, 키 1.9m입니다(<a href=\"https://www.rolandgarros.com/en-us/players/35289-l.sonego\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>). 백핸드를 한 손으로 치는지 두 손으로 치는지는 이번에 연 공식 페이지에 나오지 않습니다.</p><h3>경기를 볼 때 적어 볼 것 (편집부 정리)</h3><ul><li>세트마다 첫 서비스가 들어간 포인트와 세컨드 서비스 포인트의 득실을 나눠 적기</li><li>브레이크 포인트를 만든 횟수와 살린 횟수 세기</li><li>동호회 경기에서도 같은 표를 써 보고, 내가 잃는 포인트가 어느 쪽에 몰리는지 확인하기</li></ul><p>위 목록은 관전용 편집부 제안이며, 이 선수의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"로렌초 소네고 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2018~2026년)\" tabindex=\"0\"><table><caption>로렌초 소네고 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2018~2026년)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>8강</td><td>2025년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4회전</td><td>2020·2023년</td></tr><tr><th scope=\"row\">윔블던</th><td>4회전</td><td>2021·2025년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2018·2019·2023년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/35289-l.sonego\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록. 2025년 호주오픈 8강은 <a href=\"https://www.atptour.com/en/players/lorenzo-sonego/su87/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에도 나옵니다. 이 페이지가 공식 자료로 확인한 투어 결승은 위의 우승 4회와 2020년 빈, 2021년 이스트본 결승입니다.</p>","recentForm":"<p><a href=\"https://www.rolandgarros.com/en-us/players/35289-l.sonego\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>(2026년 12월 19일 확인)는 현재 단식 순위를 111위로 표기합니다(갱신 날짜는 페이지에 없음). 같은 페이지의 2026년 그랜드슬램 기록은 호주오픈 2회전, 롤랑가로스 2회전, 윔블던 3회전, US오픈 1회전입니다. 확인한 공식 자료에서 은퇴 발표는 찾지 못했습니다.</p>","faq":[{"question":"소네고는 ATP 투어에서 몇 번 우승했나요?","answer":"롤랑가로스 공식 선수 페이지 기준 단식 4회, 복식 3회입니다. ATP 공식 바이오에 나온 단식 우승은 2019년 안탈리아, 2021년 칼리아리, 2022년 메스, 2024년 윈스턴세일럼입니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2025년 호주오픈 8강입니다. 롤랑가로스(2020·2023년)와 윔블던(2021·2025년)은 4회전, US오픈은 2회전이 최고입니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오에 따르면 2021년에 21위까지 올랐습니다. 바이오에는 정확한 날짜가 나오지 않습니다."}]}
    },
    'marcos-giron': {
        name: '마르코스 기론', nameEn: 'Marcos Giron', country: 'USA', countryFlag: '🇺🇸', image: '/images/players/marcos-giron.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "미국 캘리포니아주 사우전드오크스 출신의 오른손잡이 ATP 선수입니다. UCLA에서 2014년 NCAA 단식 우승을 했고, 2024년 뉴포트에서 첫 ATP 투어 우승을 거뒀습니다. ATP 공식 바이오 기준 커리어 최고 순위는 2024년 8월의 37위입니다.",
        detailedProfile: {"oneLineSummary":"UCLA에서 2014년 NCAA 단식 챔피언에 오른 미국 선수로, 2024년 뉴포트에서 첫 ATP 투어 우승을 거뒀습니다.","whyNotable":"<p>마르코스 기론(Marcos Giron)은 미국의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/24807-m.giron\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 미국 캘리포니아주 사우전드오크스, 키 1.8m(5피트 11인치), 오른손잡이로 표기하고, 단식 우승 1회와 최고 순위 37위를 적었습니다.</p><p><a href=\"https://www.atptour.com/en/players/marcos-giron/gc88/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)에 따르면 2012~2014년 UCLA에서 뛰며 2014년 NCAA 단식 우승을 차지했고, 2020년 처음 톱100, 2022년 톱50에 들었으며, 2024년 8월 커리어 최고 37위에 올랐습니다.</p><ul><li>2022년 샌디에이고: 29세에 첫 ATP 투어 결승. <a href=\"https://www.atptour.com/en/news/nakashima-giron-san-diego-2022-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>에 따르면 브랜던 나카시마(Brandon Nakashima)에게 4-6, 4-6으로 졌습니다.</li><li>2024년 뉴포트: 첫 ATP 투어 우승. 결승에서 매치 포인트 하나를 막았고(ATP 바이오), 상대는 알렉스 미컬슨(Alex Michelsen)이었습니다(<a href=\"https://www.atptour.com/en/news/giron-newport-2024-first-time-winner-spotlight\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2024년 7월 23일</a>).</li><li>2025년: 인디언웰스에서 5위 루드(Ruud), 로마에서 4위 프리츠(Fritz)를 이겼습니다(ATP 바이오).</li></ul>","playStyle":"<p>공식 자료가 기론의 기술을 수치로 평가하지 않기 때문에, 이 페이지는 능력치 점수를 싣지 않습니다. <a href=\"https://www.atptour.com/en/news/giron-newport-2024-first-time-winner-spotlight\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 기론이 엉덩이(고관절) 수술을 받았고 복귀 후 톱100에 들기까지 약 4년이 걸렸다고 적었습니다. 백핸드 형태는 이번에 연 공식 페이지에 나오지 않습니다.</p><h3>경기를 볼 때 적어 볼 것 (편집부 정리)</h3><ul><li>세트마다 첫 서비스가 들어간 포인트와 세컨드 서비스 포인트의 득실을 나눠 적기</li><li>브레이크 포인트를 만든 횟수와 살린 횟수 세기</li><li>동호회 경기에서도 같은 표를 써 보고, 내가 잃는 포인트가 어느 쪽에 몰리는지 확인하기</li></ul><p>위 목록은 관전용 편집부 제안이며, 이 선수의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"마르코스 기론 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2014~2026년)\" tabindex=\"0\"><table><caption>마르코스 기론 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준, 2014~2026년)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2021·2023년</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2026년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2020·2021·2025년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/24807-m.giron\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록. <a href=\"https://www.atptour.com/en/players/marcos-giron/gc88/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>도 2021·2023년 롤랑가로스, 2025년 호주오픈, 2026년 윔블던 3회전을 그랜드슬램 최고 성적으로 적었습니다.</p>","recentForm":"<p><a href=\"https://www.rolandgarros.com/en-us/players/24807-m.giron\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>(2026년 12월 19일 확인)는 현재 단식 순위를 96위로 표기합니다(갱신 날짜는 페이지에 없음). 같은 페이지의 2026년 그랜드슬램 기록은 호주오픈 1회전, 롤랑가로스 1회전, 윔블던 3회전, US오픈 1회전입니다. 공식 자료에서 은퇴 발표는 찾지 못했습니다.</p>","faq":[{"question":"기론은 ATP 투어에서 우승한 적이 있나요?","answer":"네. 2024년 뉴포트에서 알렉스 미컬슨을 꺾고 첫 ATP 투어 단식 우승을 했습니다. 롤랑가로스 공식 선수 페이지 기준 단식 우승은 1회입니다. 2022년 샌디에이고에서는 결승에 올라 브랜던 나카시마에게 졌습니다."},{"question":"대학 테니스 출신인가요?","answer":"ATP 공식 바이오에 따르면 2012~2014년 UCLA에서 뛰었고 2014년 NCAA 단식 우승을 했습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2024년 8월의 37위입니다."}]}
    },
    'alejandro-tabilo': {
        name: '알레한드로 타빌로', nameEn: 'Alejandro Tabilo', country: 'Chile', countryFlag: '🇨🇱', image: '/images/players/alejandro-tabilo.png', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: "알레한드로 타빌로는 캐나다 토론토에서 태어난 칠레 국적의 왼손잡이 선수입니다. ATP 공식 바이오 기준 단식 최고 순위는 2024년 7월 19위이고, 2024년 오클랜드·마요르카와 2025년 청두에서 ATP 투어 단식 우승을 했습니다. 2024년 로마 마스터스에서 당시 세계 1위 노바크 조코비치를 이기고 4강에 올랐습니다.",
        detailedProfile: {"oneLineSummary":"칠레의 왼손잡이 선수로, 2024년 7월 단식 최고 19위에 올랐고 ATP 투어 단식에서 세 번 우승했습니다.","whyNotable":"<p>알레한드로 타빌로(Alejandro Tabilo)는 칠레 국적의 왼손잡이 선수입니다. <a href=\"https://www.atptour.com/en/players/alejandro-tabilo/te30/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 27일 갱신)에 따르면 캐나다 토론토에서 태어났고, 2015년에는 캐나다 소속으로 주니어 세계 29위까지 올랐습니다. 단식 최고 순위는 2024년 7월의 19위입니다.</p><p>같은 바이오에 따르면 2024년 로마 마스터스에서 당시 세계 1위 노바크 조코비치(Novak Djokovic)를 이겼고, 이 대회에서 처음 ATP 마스터스 1000 4강에 올랐습니다. <a href=\"https://www.atptour.com/en/news/tabilo-rome-2024-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2024년 5월 14일)</a>는 조코비치전 점수를 6-2, 6-3으로 전했습니다.</p>","playStyle":"<p><a href=\"https://www.rolandgarros.com/en-us/players/33575-a.tabilo\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>에는 왼손잡이, 키 1.87m로, <a href=\"https://ausopen.com/players/chile/alejandro-tabilo\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>에는 왼손잡이, 키 188cm로 나옵니다. 백핸드 형태는 두 공식 페이지 모두 적지 않았습니다. 공식 자료가 경기 방식을 따로 평가하지 않아, 이 페이지는 스타일 평가나 능력치 점수를 싣지 않았습니다.</p><h3>관전 메모표 (편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 메모표\" tabindex=\"0\"><table><caption>경기를 볼 때 직접 채우는 메모표(편집부 제안, 선수 분석 결과가 아님)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">첫 서비스 포인트</th><td>첫 서비스가 들어간 포인트의 득실</td></tr><tr><th scope=\"row\">세컨드 서비스 포인트</th><td>세컨드 서비스 포인트의 득실</td></tr><tr><th scope=\"row\">브레이크 포인트</th><td>만든 횟수와 살린 횟수</td></tr></tbody></table></div><p>왼손잡이 선수를 볼 때는 듀스 코트와 애드 코트에서 서비스 포인트 득실이 어떻게 다른지 나눠 적어 보면 흐름이 잘 보입니다(편집부 제안).</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/alejandro-tabilo/te30/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 27일 갱신)의 주요 기록입니다.</p><ul><li>2020년 호주오픈: 그랜드슬램 본선 데뷔, 1회전에서 갈란(Galan)을 5세트 끝에 이김</li><li>2022년 2월: 처음 세계 100위 안에 듦. 같은 해 산티아고 4강(와일드카드), 코르도바 결승 진출(예선 통과)</li><li>2024년: 오클랜드에서 예선 통과 후 첫 ATP 투어 우승, 산티아고 결승 진출, 로마 마스터스 4강, 마요르카 잔디 코트 우승(바이오는 오픈 시대 칠레 선수 첫 잔디 코트 우승이라고 적음), 윔블던 3회전(첫 그랜드슬램 3회전)</li><li>2025년: 청두 결승에서 챔피언십 포인트 2개를 막고 세계 9위 무세티(Musetti)를 이겨 세 번째 투어 우승</li></ul><div class=\"table-wrapper\" role=\"region\" aria-label=\"타빌로 그랜드슬램 단식 본선 최고 성적\" tabindex=\"0\"><table><caption>알레한드로 타빌로 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2020년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4회전</td><td>2026년</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>3회전</td><td>2026년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/33575-a.tabilo\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록(2020·2022·2024~2026년). 호주오픈 2회전(2020년)은 <a href=\"https://ausopen.com/players/chile/alejandro-tabilo\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>에도 같은 내용으로 나옵니다.</p>","fanAppeal":"<p><a href=\"https://www.atptour.com/en/news/tabilo-us-open-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 9월 5일)</a>에 따르면 타빌로는 2025년 왼쪽 손목 문제, 복부 근육 파열, 발목 부상 등이 겹쳐 2025년 9월 세계 125위까지 내려갔습니다. 그는 당시를 두고 \"그 순간에는 모든 것을 의심하게 된다\"고 말했고, 기사는 2025년 청두 우승을 반등의 계기로 소개했습니다. 부상 내용은 선수 개인의 사례이며 일반적인 의학 정보가 아닙니다.</p>","recentForm":"<p><a href=\"https://www.atptour.com/en/news/tabilo-us-open-2026-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 9월 5일)</a>에 따르면 2026년에는 리우데자네이루 결승 진출, 롤랑가로스 4회전, 워싱턴에서 벤 셸턴(Ben Shelton)을 꺾은 경기, US오픈 첫 3회전 진출이 있었습니다. <a href=\"https://www.rolandgarros.com/en-us/players/33575-a.tabilo\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 2026년 단식 기록은 호주오픈 1회전, 롤랑가로스 4회전, 윔블던 1회전, US오픈 3회전입니다. <a href=\"https://ausopen.com/players/chile/alejandro-tabilo\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>(2026년 11월 6일 멜버른 시각 갱신)에는 단식 30위로 나옵니다.</p>","faq":[{"question":"알레한드로 타빌로의 최고 순위는?","answer":"ATP 공식 바이오에 따르면 단식 최고 순위는 2024년 7월의 19위입니다."},{"question":"ATP 투어에서 몇 번 우승했나요?","answer":"ATP 공식 바이오 기준 단식 3회입니다. 2024년 오클랜드, 2024년 마요르카, 2025년 청두에서 우승했습니다."},{"question":"캐나다에서 태어났는데 왜 칠레 국적인가요?","answer":"ATP 공식 바이오는 그를 토론토 태생의 칠레 선수로 소개하고, 2015년 주니어 시절에는 캐나다 소속이었다고 적고 있습니다. 국적을 바꾼 시기와 이유는 확인한 공식 자료에 나오지 않습니다."},{"question":"그랜드슬램 최고 성적은?","answer":"롤랑가로스 공식 선수 페이지 기준 2026년 롤랑가로스 4회전입니다. 윔블던은 2024년 3회전, US오픈은 2026년 3회전, 호주오픈은 2020년 2회전이 최고입니다."}]}
    },
    'tomas-martin-etcheverry': {
        name: '토마스 마르틴 에체베리', nameEn: 'Tomas Martin Etcheverry', country: 'Argentina', countryFlag: '🇦🇷', image: '/images/players/tomas-martin-etcheverry.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "아르헨티나 라플라타 출신의 ATP 선수입니다. 2023년 롤랑가로스에서 8강에 올랐고, 2026년 2월 리우데자네이루에서 알레한드로 타빌로를 이기고 첫 ATP 투어 타이틀을 땄습니다. 커리어 최고 순위는 2026년 5월의 25위입니다.",
        detailedProfile: {"oneLineSummary":"2026년 리우데자네이루에서 첫 ATP 투어 타이틀을 딴 아르헨티나 선수, 2023년 롤랑가로스 8강 기록의 에체베리입니다.","whyNotable":"<p>토마스 마르틴 에체베리(Tomas Martin Etcheverry)는 아르헨티나 라플라타 출신의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/36989-tm.etcheverry\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>는 키 1.95m(<a href=\"https://ausopen.com/players/argentina/tomas-martin-etcheverry\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 196cm), 오른손잡이로 적고 있으며 백핸드 형태는 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/tomas-martin-etcheverry/ea24/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 27일 갱신)가 적은 주요 기록입니다.</p><ul><li>2023년 롤랑가로스에서 한 세트도 내주지 않고 8강에 올랐습니다.</li><li>2026년 리우데자네이루에서 첫 ATP 투어 타이틀을 땄습니다.</li><li>커리어 최고 순위는 2026년 5월의 25위입니다.</li></ul>","playStyle":"<p>이 페이지는 선수의 기술을 점수로 매기지 않습니다. <a href=\"https://www.atptour.com/en/players/tomas-martin-etcheverry/ea24/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 그의 챌린저 우승 3개(2021 페루자, 2021 트리에스테, 2022 콘셉시온-2)가 모두 클레이코트 대회였다고 적고 있습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>리우 2026처럼 하루에 두 경기를 치르는 상황에서 체력을 어떻게 나누는지</li><li>3세트 접전에서 마지막 세트 타이브레이크 운영(2024 리옹 결승 참고)</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"에체베리 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>에체베리 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 프로필, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2024·2026년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>8강</td><td>2023년</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2023·2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전</td><td>2026년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/36989-tm.etcheverry\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>의 연도별 그랜드슬램 단식 기록.</p><h3>ATP 투어 결승 4번</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"에체베리 ATP 투어 결승\" tabindex=\"0\"><table><caption>에체베리 ATP 투어 단식 결승(ATP 공식 바이오·기사, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">연도·대회</th><th scope=\"col\">결과</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">2023년 산티아고</th><td>결승 진출(첫 투어 결승)</td><td><a href=\"https://www.atptour.com/en/players/tomas-martin-etcheverry/ea24/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a></td></tr><tr><th scope=\"row\">2023년 휴스턴</th><td>결승 진출(두 번째 투어 결승)</td><td><a href=\"https://www.atptour.com/en/players/tomas-martin-etcheverry/ea24/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a></td></tr><tr><th scope=\"row\">2024년 리옹</th><td>조반니 음페치 페리카르(Giovanni Mpetshi Perricard)에게 4-6, 6-1, 6-7(7) 패</td><td><a href=\"https://www.atptour.com/en/news/etcheverry-mpetshi-perricard-lyon-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 5월 25일 기사</a></td></tr><tr><th scope=\"row\">2026년 리우데자네이루</th><td>알레한드로 타빌로(Alejandro Tabilo)에게 3-6, 7-6(3), 6-4 승, 우승</td><td><a href=\"https://www.atptour.com/en/news/rio-de-janeiro-2026-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 2월 23일 기사</a></td></tr></tbody></table></div><p>2024년 리옹 결승에서는 마지막 세트 타이브레이크에서 매치포인트를 잡았지만, 기사에 따르면 음페치 페리카르가 이를 막아 냈습니다. 2026년 리우에서는 같은 날 비트 코프리바(Vit Kopriva)와의 준결승을 이긴 뒤 결승까지 치렀습니다(<a href=\"https://www.atptour.com/en/news/rio-de-janeiro-2026-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</p>","fanAppeal":"<p>2026년 리우 우승은 투어 결승 네 번째 도전에서 나온 첫 타이틀입니다. <a href=\"https://www.atptour.com/en/news/rio-de-janeiro-2026-sunday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 2월 23일 기사</a>는 이 우승으로 라이브 랭킹이 18계단 오른 33위가 되며 2025년 2월 이후 처음 40위 안으로 돌아온다고 적었습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li><a href=\"https://www.rolandgarros.com/en-us/players/36989-tm.etcheverry\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>의 2026년 그랜드슬램 기록: 호주오픈 3회전, 롤랑가로스 1회전, 윔블던 1회전, US오픈 4회전.</li><li><a href=\"https://www.atptour.com/en/players/tomas-martin-etcheverry/ea24/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>: 2026년 5월 커리어 최고 25위.</li><li><a href=\"https://ausopen.com/players/argentina/tomas-martin-etcheverry\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>가 2026년 12월 9일 갱신으로 표시한 단식 순위는 29위입니다.</li></ul>","faq":[{"question":"에체베리의 ATP 투어 우승은?","answer":"2026년 리우데자네이루 1회입니다. 결승에서 알레한드로 타빌로를 3-6, 7-6(3), 6-4로 이겼습니다. 그 전에는 2023년 산티아고, 2023년 휴스턴, 2024년 리옹에서 결승에 진출했습니다."},{"question":"그랜드슬램 최고 성적은?","answer":"2023년 롤랑가로스 8강입니다. 2026년에는 US오픈 4회전에 올랐습니다."},{"question":"커리어 최고 순위는?","answer":"ATP 공식 바이오 기준 2026년 5월의 25위입니다."}]}
    },
    'pedro-martinez': {
        name: '페드로 마르티네스', nameEn: 'Pedro Martinez', country: 'Spain', countryFlag: '🇪🇸', image: '/images/players/pedro-martinez.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "스페인 알지라 출신의 오른손잡이 ATP 선수입니다. 2022년 2월 산티아고에서 첫 ATP 투어 단식 우승을 했고, 2021년 키츠뷔엘과 2024년 에스토릴에서 결승에 올랐습니다. ATP 공식 바이오 기준 커리어 최고 순위는 2025년 2월 36위입니다.",
        detailedProfile: {"oneLineSummary":"스페인 알지라 출신 오른손잡이, 2022 산티아고 ATP 우승과 커리어 최고 36위(2025년 2월).","whyNotable":"<p>페드로 마르티네스(Pedro Martinez)는 스페인의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/32244-p.martinez\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 스페인 알지라, 키를 1.85m, 오른손잡이로 표기합니다.</p><p><a href=\"https://www.atptour.com/en/players/pedro-martinez/mo44/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 1월 18일 갱신)에 따르면 여섯 살에 알지라 테니스 클럽에서 테니스를 시작했고, 커리어 최고 순위는 2025년 2월의 36위입니다.</p><ul><li>2020년: 호주오픈·리우·로마·롤랑가로스 등 6개 투어 대회 예선 통과, 롤랑가로스에서 첫 그랜드슬램 3회전</li><li>2021년: 키츠뷔엘에서 첫 ATP 4강과 결승 진출(16위 바우티스타 아굿 Bautista Agut 승리 포함), 세비야 챌린저 우승</li><li>2022년 2월: 산티아고에서 첫 ATP 투어 단식 우승, 같은 해 50위·40위 안 진입</li><li>2024년: 에스토릴 결승 진출(8위 루드 Ruud 승리가 커리어 최대 승리), 지로나·발렌시아 챌린저 우승</li></ul><p>챌린저에서는 2020년 마르베야, 2023년 마스팔로마스에서도 우승했습니다.</p>","playStyle":"<p>공식 자료로 확인되는 경기 특징은 많지 않습니다. 롤랑가로스 공식 페이지는 오른손잡이로 표기하고, 백핸드 형태는 이번에 연 공식 페이지에 나오지 않습니다. <a href=\"https://www.atptour.com/en/players/pedro-martinez/mo44/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>는 챌린저 결승 14번 중 8번이 스페인 홈 클레이에서 열렸다고 적고 있습니다.</p><h3>경기를 볼 때 기록해 볼 점 (편집부 정리)</h3><ul><li>세트마다 첫 서비스가 들어간 게임과 아닌 게임의 결과를 나눠 적어 보기</li><li>브레이크 포인트에서 어떤 샷으로 포인트가 끝났는지 메모하기</li><li>동호회 경기에서도 같은 표를 써서 내 서비스 게임 결과를 비교해 보기</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"마르티네스 그랜드슬램 단식 최고 성적(롤랑가로스 공식 페이지 기준)\" tabindex=\"0\"><table><caption>마르티네스 그랜드슬램 단식 최고 성적(롤랑가로스 공식 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전(2021년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/32244-p.martinez\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2020년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/32244-p.martinez\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">윔블던</th><td>3회전(2021년, 2025년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/32244-p.martinez\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">US오픈</th><td>2회전(2021년, 2024년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/32244-p.martinez\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr></tbody></table></div><p>롤랑가로스 공식 페이지의 연도별 표에는 2019~2026년 그랜드슬램 단식 기록이 있습니다. 2026년에는 호주오픈 1회전 기록이 있고, 롤랑가로스는 예선 3회전에서 탈락했습니다.</p>","recentForm":"<p>2026년 12월 19일 확인한 <a href=\"https://www.rolandgarros.com/en-us/players/32244-p.martinez\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 현재 단식 순위를 120위로 표기합니다(갱신일 표기 없음). ATP 공식 경기 통계 페이지에는 2026년 킹스턴 챌린저 결승 경기(상대 발랑탱 루아예 Valentin Royer)가 올라 있습니다(<a href=\"https://www.atptour.com/es/scores/stats-centre/archive/2026/3121/ms001\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 경기 기록 페이지</a>). 은퇴 발표는 이번에 확인한 공식 페이지에서 찾지 못했습니다.</p>","faq":[{"question":"마르티네스의 ATP 투어 우승은 몇 번인가요?","answer":"롤랑가로스 공식 페이지 기준 단식 1회입니다. 2022년 2월 산티아고에서 우승했습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"3회전입니다. 2021년 호주오픈, 2020년 롤랑가로스, 2021년과 2025년 윔블던에서 3회전에 올랐습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2025년 2월의 36위입니다."}]}
    },
    'sebastian-ofner': {
        name: "세바스티안 오프너", nameEn: 'Sebastian Ofner', country: 'Austria', countryFlag: '🇦🇹', image: '/images/players/sebastian-ofner.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "오스트리아 브루크안데어무어 출신 오른손잡이 선수(키 1.9m)입니다. 2023년 롤랑가로스에서 예선 통과자로 4회전에 올랐고, ATP 바이오 기준 단식 커리어 최고는 37위(2024년 1월)입니다. 2024년 마요르카에서 첫 ATP 투어 결승에 올랐고 챌린저 단식 타이틀 6개를 땄습니다.",
        detailedProfile: {"oneLineSummary":"2023년 롤랑가로스에서 예선을 거쳐 4회전에 오르고 2024년 1월 커리어 최고 37위를 기록한 오스트리아의 세바스티안 오프너.","whyNotable":"<p>세바스티안 오프너(Sebastian Ofner)는 오스트리아 브루크안데어무어 출신의 오른손잡이 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/32390-s.ofner\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키 1.9m, 최고 단식 순위 37위, 현재 단식 순위 122위를 표시합니다(2026년 12월 20일 확인).</p><ul><li><a href=\"https://www.atptour.com/en/players/sebastian-ofner/o513/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 2023년 롤랑가로스에서 예선 통과자로 4회전에 올랐고, 2024년 1월 홍콩 4강 뒤 커리어 최고 37위에 올랐습니다.</li><li>2017년 윔블던에서는 예선을 거쳐 첫 그랜드슬램 본선에서 3회전까지 갔고, 그 과정에서 당시 18위 잭 속(Jack Sock)을 5세트 끝에 이겼습니다(ATP 바이오).</li><li>첫 ATP 투어 결승은 2024년 마요르카(잔디)였고, 결승에서 알레한드로 타빌로(Alejandro Tabilo)에게 3-6, 4-6으로 졌습니다(<a href=\"https://www.atptour.com/en/news/tabilo-ofner-mallorca-2024-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 결승 기사</a>).</li></ul>","playStyle":"<p>이 페이지는 오프너의 기술에 점수를 매기지 않습니다. 공식 자료로 확인한 기본 정보는 오른손잡이, 키 1.9m입니다(롤랑가로스 공식 선수 페이지).</p><p>ATP 바이오에 따르면 챌린저 대회에서 161승 122패, 결승 6승 9패를 기록했습니다. 투어와 챌린저를 오가며 경기 수를 쌓아 온 선수라는 점을 보여 주는 숫자입니다(편집부 정리).</p><h3>경기 영상을 볼 때 적어 볼 항목(편집부 정리)</h3><ul><li>내 서비스 게임에서 첫 서비스가 들어갔을 때와 아닐 때 포인트를 따로 세기</li><li>랠리를 4회 이하, 5~8회, 9회 이상으로 나눠 누가 이겼는지 표시하기</li><li>브레이크 포인트 상황에서 어느 쪽으로 서비스를 넣었는지 적기</li></ul><p>이 항목은 관찰 기준의 예시일 뿐 선수를 평가한 결과가 아닙니다. 같은 표를 동호회 경기에 쓰면 내가 어디서 점수를 잃는지 알 수 있습니다.</p>","growthStory":"<p>ATP 바이오에 적힌 챌린저 타이틀과 주요 장면을 정리했습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"세바스티안 오프너 주요 기록(ATP 공식 바이오·기사, 2026년 12월 20일 확인)\" tabindex=\"0\"><table><caption>세바스티안 오프너 주요 기록(ATP 공식 바이오·기사, 2026년 12월 20일 확인)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">기록</th></tr></thead><tbody><tr><th scope=\"row\">2017년</th><td>윔블던 예선 통과 후 3회전, 당시 18위 잭 속을 5세트 끝에 이김</td></tr><tr><th scope=\"row\">2018년</th><td>아스타나 챌린저 타이틀</td></tr><tr><th scope=\"row\">2019년</th><td>푸에르토바야르타 챌린저 타이틀</td></tr><tr><th scope=\"row\">2022년</th><td>프라하 챌린저 타이틀</td></tr><tr><th scope=\"row\">2023년</th><td>잘츠부르크 챌린저 타이틀, 롤랑가로스 예선 통과 후 4회전</td></tr><tr><th scope=\"row\">2024년</th><td>1월 홍콩 4강(세 번째 ATP 투어 4강) 뒤 커리어 최고 37위, 6월 마요르카 결승 진출(알레한드로 타빌로에게 3-6, 4-6 패배)</td></tr><tr><th scope=\"row\">2026년</th><td>3월 생브리외와 티옹빌에서 챌린저 타이틀</td></tr></tbody></table></div><h3>그랜드슬램 단식 기록</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"세바스티안 오프너 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 20일 확인)\" tabindex=\"0\"><table><caption>세바스티안 오프너 그랜드슬램 단식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 20일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전</td><td>2024</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>4회전</td><td>2023</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전</td><td>2017, 2025</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2023</td></tr></tbody></table></div><h3>그랜드슬램 복식 기록</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"세바스티안 오프너 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 20일 확인)\" tabindex=\"0\"><table><caption>세바스티안 오프너 그랜드슬램 복식 대회별 최고 성적(롤랑가로스 공식 선수 페이지, 2026년 12월 20일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2024</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2024</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2023, 2024</td></tr></tbody></table></div><p>같은 페이지에 롤랑가로스 복식 본선 기록은 표시되지 않습니다.</p><h3>ATP 투어 복식</h3><p>롤랑가로스 공식 선수 페이지(2026년 12월 20일 확인)는 복식 타이틀 0개, 복식 최고 순위 240위를 표시하며, ATP 공식 자료에서 투어 복식 결승 기록은 찾을 수 없습니다.</p>","signatureMatch":{"title":"2024 마요르카 결승 vs 알레한드로 타빌로","date":"2024년 6월 29일","description":"오프너는 첫 ATP 투어 결승(ATP 바이오)인 잔디 코트 마요르카 결승에서 알레한드로 타빌로(Alejandro Tabilo)에게 3-6, 4-6으로 져 첫 투어 타이틀을 놓쳤습니다(ATP 기사). 영상을 볼 때는 각 세트에서 브레이크를 내준 게임의 첫 서비스 성공 여부를 적어 보세요(편집부 제안).","sourceUrl":"https://www.atptour.com/en/news/tabilo-ofner-mallorca-2024-final"},"fanAppeal":"<p>예선부터 시작해 2017년 윔블던 3회전, 2023년 롤랑가로스 4회전까지 오른 이야기가 대표적입니다(ATP 바이오, 편집부 정리). 2026년 3월에는 챌린저 타이틀 2개를 연달아 땄습니다(ATP 바이오).</p><p>함께 볼 만한 프로필: 2024 마요르카 결승 상대 <a href=\"/players/alejandro-tabilo\">알레한드로 타빌로</a>.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 20일.</strong></p><ul><li>2026년 3월 생브리외와 티옹빌 챌린저 타이틀(ATP 바이오).</li><li>2026년 5월 9일 로마 마스터스 1000 2회전에서 야닉 시너(Jannik Sinner)에게 3-6, 4-6으로 졌습니다(<a href=\"https://www.atptour.com/en/news/sinner-ofner-rome-2026-saturday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</li><li>2026년 그랜드슬램 단식: 롤랑가로스 1회전, 윔블던 2회전. 호주오픈과 US오픈은 단식 기록이 없습니다(롤랑가로스 공식 선수 페이지).</li><li>롤랑가로스 공식 선수 페이지(2026년 12월 20일 확인)는 현재 단식 순위를 122위로 표시합니다.</li></ul><p>순위는 매주 바뀌므로 <a href=\"https://www.atptour.com/en/players/sebastian-ofner/o513/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 사이트</a>에서 확인하세요.</p>","faq":[{"question":"세바스티안 오프너의 그랜드슬램 최고 성적은요?","answer":"2023년 롤랑가로스 4회전입니다. 예선 통과자로 올린 성적입니다(ATP 바이오, 롤랑가로스 공식 선수 페이지)."},{"question":"ATP 투어 타이틀이 있나요?","answer":"ATP 공식 자료 기준으로 투어 단식 결승은 2024년 마요르카가 처음이었고, 알레한드로 타빌로에게 3-6, 4-6으로 졌습니다. 챌린저 단식 타이틀은 6개입니다(ATP 바이오)."},{"question":"커리어 최고 순위는요?","answer":"ATP 바이오 기준 단식 37위(2024년 1월)입니다."},{"question":"챌린저 타이틀은 어디서 땄나요?","answer":"2018년 아스타나, 2019년 푸에르토바야르타, 2022년 프라하, 2023년 잘츠부르크, 2026년 생브리외와 티옹빌입니다(ATP 바이오)."},{"question":"복식 타이틀이나 복식 결승 기록이 있나요?","answer":"롤랑가로스 공식 선수 페이지는 복식 타이틀 0개, 복식 최고 240위를 표시합니다. 그랜드슬램 복식 최고 성적은 2024년 호주오픈과 윔블던 2회전입니다."}]}
    },
    'alexandre-muller': {
        name: '알렉상드르 뮐러', nameEn: 'Alexandre Muller', country: 'France', countryFlag: '🇫🇷', image: '/images/players/alexandre-muller.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "알렉상드르 뮐러는 프랑스 푸아시 출생의 오른손잡이 선수입니다. 2017년 롤랑가로스 와일드카드로 투어에 데뷔했고, 2023년 마라케시에서 첫 투어 결승, 2025년 1월 홍콩에서 첫 ATP 투어 단식 우승을 했습니다. ATP 공식 바이오 기준 단식 최고 순위는 2025년 8월 38위입니다.",
        detailedProfile: {"oneLineSummary":"2025년 홍콩에서 첫 ATP 투어 단식 우승을 한 프랑스 선수로, 2025년 8월 단식 최고 38위를 기록했습니다.","whyNotable":"<p>알렉상드르 뮐러(Alexandre Muller)는 프랑스 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/32341-a.muller\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>와 <a href=\"https://ausopen.com/players/france/alexandre-muller\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>에 따르면 출생지는 프랑스 푸아시, 오른손잡이이며 키는 롤랑가로스 페이지 1.82m, 호주오픈 페이지 183cm입니다. 백핸드 형태는 두 페이지 모두 적지 않았습니다.</p><p><a href=\"https://www.atptour.com/en/players/alexandre-muller/mp20/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 5월 22일 갱신)에 따르면 2025년 홍콩에서 첫 투어 우승을 했고 같은 해 8월 단식 최고 38위에 올랐습니다. 톱10 상대 승리는 2024년 로마의 루블레프(Rublev), 2025년 함부르크의 즈베레프(Zverev), 2025년 베이징의 하차노프(Khachanov)전입니다.</p>","playStyle":"<p>공식 자료가 뮐러의 경기 방식을 따로 평가하지 않아, 이 페이지는 스타일 평가나 능력치 점수를 싣지 않았습니다. <a href=\"https://www.atptour.com/en/news/muller-nishikori-hong-kong-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2025년 1월 5일)</a>는 그가 홍콩 대회 모든 경기에서 첫 세트를 내준 뒤 역전했다고 전했습니다.</p><h3>관전 메모표 (편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 메모표\" tabindex=\"0\"><table><caption>경기를 볼 때 직접 채우는 메모표(편집부 제안, 선수 분석 결과가 아님)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">첫 서비스 포인트</th><td>첫 서비스가 들어간 포인트의 득실</td></tr><tr><th scope=\"row\">세컨드 서비스 포인트</th><td>세컨드 서비스 포인트의 득실</td></tr><tr><th scope=\"row\">브레이크 포인트</th><td>만든 횟수와 살린 횟수</td></tr></tbody></table></div><p>첫 세트를 내준 경기에서 2세트 첫 서비스 게임을 어떻게 지키는지 따로 적어 보는 것도 방법입니다(편집부 제안).</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/alexandre-muller/mp20/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 5월 22일 갱신)의 주요 기록입니다.</p><ul><li>2016년 톱500, 2019년 톱250, 2023년 톱100 진입</li><li>2017년 롤랑가로스: 와일드카드로 투어 데뷔, 몬테이로(Monteiro)에게 패</li><li>2021년 호주오픈: 럭키 루저로 들어가 1회전에서 론데로(Londero)를 꺾고 투어 첫 승</li><li>2022년: 블루아에서 첫 챌린저 우승</li><li>2023년: 마라케시에서 첫 투어 4강·결승 진출</li><li>2025년: 홍콩 우승, 리우데자네이루 결승 진출(바이오는 커리어 최대 결승이라고 적음), 8월 최고 38위</li></ul><p><a href=\"https://www.atptour.com/en/news/muller-nishikori-hong-kong-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2025년 1월 5일)</a>에 따르면 홍콩 결승에서 니시코리 게이(Kei Nishikori)에게 첫 세트를 2-6으로 내준 뒤 2, 3세트를 따내 역전 우승했습니다.</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"뮐러 그랜드슬램 단식 본선 최고 성적\" tabindex=\"0\"><table><caption>알렉상드르 뮐러 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2021·2026년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전</td><td>2024년</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2023·2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2024년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/32341-a.muller\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록(2017~2026년). 호주오픈 2회전(2021·2026년)은 <a href=\"https://ausopen.com/players/france/alexandre-muller\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>(2026년 12월 9일 갱신)에도 같은 내용으로 나옵니다.</p>","fanAppeal":"<p>와일드카드 데뷔(2017년)부터 첫 투어 우승(2025년)까지 8년에 걸쳐 단계적으로 올라온 선수입니다(<a href=\"https://www.atptour.com/en/players/alexandre-muller/mp20/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a> 기준).</p>","recentForm":"<p><a href=\"https://ausopen.com/players/france/alexandre-muller\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>(2026년 12월 9일 멜버른 시각 갱신)에 단식 157위로 나옵니다. <a href=\"https://www.rolandgarros.com/en-us/players/32341-a.muller\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>(2026년 10월 저장본)의 2026년 단식 기록은 호주오픈 2회전, 롤랑가로스·윔블던 1회전이며, 2026년 US오픈 단식 본선 기록은 없습니다. 은퇴 발표는 공식 자료에서 찾지 못했습니다.</p>","faq":[{"question":"알렉상드르 뮐러의 최고 순위는?","answer":"ATP 공식 바이오에 따르면 2025년 8월의 38위입니다."},{"question":"ATP 투어 우승이 있나요?","answer":"2025년 1월 홍콩에서 첫 투어 단식 우승을 했습니다. 결승에서 니시코리 게이에게 첫 세트를 내준 뒤 역전했습니다."},{"question":"그랜드슬램 최고 성적은?","answer":"롤랑가로스 공식 선수 페이지 기준 네 대회 모두 2회전이 최고입니다. 호주오픈 2021·2026년, 롤랑가로스 2024년, 윔블던 2023·2024년, US오픈 2024년입니다."}]}
    },
    'francisco-comesana': {
        name: '프란시스코 코메사냐', nameEn: 'Francisco Comesana', country: 'Argentina', countryFlag: '🇦🇷', image: '/images/players/francisco-comesana.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "아르헨티나 마르델플라타 출신 ATP 선수입니다. 2024년 윔블던 본선 데뷔전에서 안드레이 루블료프를 이겼고, 2025년 리우데자네이루 8강에서 당시 2위 즈베레프를 이겼습니다. ATP 공식 바이오 기준 커리어 최고 순위는 2025년 8월 54위입니다.",
        detailedProfile: {"oneLineSummary":"아르헨티나 마르델플라타 출신 ATP 선수, 2024 윔블던 데뷔전에서 루블료프를 이겼고 커리어 최고 54위.","whyNotable":"<p>프란시스코 코메사냐(Francisco Comesaña)는 아르헨티나의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/42330-f.comesana\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지 마르델플라타, 키 1.77m, 오른손잡이로, <a href=\"https://ausopen.com/players/argentina/francisco-comesana\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 키 178cm, 오른손잡이로 표기합니다.</p><p><a href=\"https://www.atptour.com/en/players/francisco-comesana/c0df/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)의 주요 기록입니다.</p><ul><li>2023년: 6월 200위 안 진입, 챌린저 45승 21패로 그해 챌린저 최다승. 비첸차·리베레츠 챌린저 우승, 스코페·산타크루스 챌린저 결승 진출</li><li>2024년: 4월 100위 안 진입. 그랜드슬램 본선 데뷔인 윔블던 1회전에서 안드레이 루블료프(Andrey Rublev)를 이겨 첫 투어 승리이자 첫 톱10 승리를 거두고 2회전도 이겼습니다. US오픈 3회전</li><li>2025년: 리우데자네이루에서 첫 ATP 투어 8강·4강, 8강에서 당시 2위 즈베레프(Zverev)를 이긴 것이 바이오가 적은 최대 승리. 신시내티 마스터스 1000 4회전 뒤 8월 커리어 최고 54위</li><li>2026년: 롤랑가로스 3회전, 베레티니(Berrettini)에게 매치포인트 2개를 잡고도 마지막 세트 타이브레이크에서 패</li></ul>","playStyle":"<p><a href=\"https://www.atptour.com/en/players/francisco-comesana/c0df/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>는 어린 시절 축구를 좋아하다 일곱 살에 친구가 건넨 라켓으로 테니스를 시작했고, 매일 몇 시간씩 벽치기를 했다고 적었습니다. 기술 평가는 이번에 연 공식 페이지에 없고, 백핸드 형태도 나오지 않습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>상위 랭커와의 경기에서 리턴 게임 첫 두 포인트를 어떻게 시작하는지 적어 보기</li><li>긴 랠리 끝에 포인트를 끝내는 샷이 포핸드인지 백핸드인지 세어 보기</li><li>동호회 연습에 옮긴다면: 벽치기 시간을 정해 두고 연속 몇 번 이어지는지 기록하기</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"코메사냐 그랜드슬램 단식 결과(공식 페이지 기준, 2026년 12월 18일 확인)\" tabindex=\"0\"><table><caption>코메사냐 그랜드슬램 단식 결과(공식 페이지 기준, 2026년 12월 18일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">공식 페이지에서 확인한 결과</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전이 최고 성적(2026년), 통산 2회 출전</td><td><a href=\"https://ausopen.com/players/argentina/francisco-comesana\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 선수 페이지</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전이 최고 성적(2026년). 2025년 1회전, 2024년 불참</td><td><a href=\"https://www.rolandgarros.com/en-us/players/42330-f.comesana\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">윔블던</th><td>3회전(2024년, 그랜드슬램 본선 데뷔에서 2승)</td><td><a href=\"https://www.atptour.com/en/players/francisco-comesana/c0df/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a></td></tr><tr><th scope=\"row\">US오픈</th><td>3회전(2024년)</td><td><a href=\"https://www.atptour.com/en/players/francisco-comesana/c0df/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a></td></tr></tbody></table></div>","recentForm":"<p>2026년 12월 18일 확인한 <a href=\"https://ausopen.com/players/argentina/francisco-comesana\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 단식 순위를 138위(멜버른 시간 2026년 12월 9일 갱신)로 표기합니다. 2026년에는 호주오픈 2회전, 롤랑가로스 3회전을 기록했습니다. 순위는 매주 바뀌므로 ATP 공식 사이트에서 다시 확인하세요.</p>","faq":[{"question":"코메사냐가 루블료프를 이긴 경기는 언제인가요?","answer":"ATP 공식 바이오에 따르면 그랜드슬램 본선 데뷔인 2024년 윔블던 1회전에서 안드레이 루블료프를 이겼습니다. 첫 투어 승리이자 첫 톱10 상대 승리였습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2025년 8월의 54위입니다. 신시내티 마스터스 1000 4회전 직후였습니다."},{"question":"ATP 투어 우승이 있나요?","answer":"2026년 8월 갱신된 ATP 공식 바이오에는 ATP 투어 단식 우승이 없습니다. 챌린저 우승은 2023년 비첸차와 리베레츠 두 번입니다."}]}
    },
    'camilo-ugo-carabelli': {
        name: '카밀로 우고 카라벨리', nameEn: 'Camilo Ugo Carabelli', country: 'Argentina', countryFlag: '🇦🇷', image: '/images/players/camilo-ugo-carabelli.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "아르헨티나 부에노스아이레스 출신 ATP 선수입니다. 2022년 롤랑가로스에서 투어 본선 데뷔전을 이겼고, 2024년 챌린저 최다승(49승)을 기록했으며, 2025년 8월 커리어 최고 43위에 올랐습니다.",
        detailedProfile: {"oneLineSummary":"아르헨티나 부에노스아이레스 출신 ATP 선수로, 2025년 8월 커리어 최고 43위를 기록했습니다.","whyNotable":"<p>카밀로 우고 카라벨리(Camilo Ugo Carabelli)는 아르헨티나의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/38437-c.ugo%20carabelli\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 부에노스아이레스, 키를 1.85m, 오른손잡이로 적고 있습니다. 공식 프로필들은 백핸드 형태를 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/camilo-ugo-carabelli/u182/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>가 정리한 주요 기록입니다.</p><ul><li>2022년 1월 200위, 같은 해 8월 100위 안에 처음 진입.</li><li>2022년 롤랑가로스 예선을 세트 손실 없이 통과하고, 투어 본선 데뷔전에서 아슬란 카라체프(Aslan Karatsev)를 5세트 타이브레이크 끝에 이겼습니다.</li><li>2024년 챌린저 49승 16패로 그해 챌린저 최다승을 기록했고, 피라시카바·산타크루스·비야마리아에서 챌린저 우승을 차지했습니다.</li><li>바스타드와 우마그에서 연달아 투어 4강에 오른 뒤 2025년 7월 50위 안에 들었고, 2025년 8월 커리어 최고 43위를 기록했습니다.</li><li>리우데자네이루 대회에 럭키 루저로 들어가 첫 투어 8강과 4강에 올랐습니다(ATP 바이오에 연도 표기 없음).</li></ul>","playStyle":"<p>공식 자료가 그의 경기 방식을 평가한 내용은 확인하지 못했기 때문에 능력치나 구질 평가는 싣지 않습니다(편집부 정리).</p><p>기록으로 보이는 특징은 출전 경기 수가 많다는 점입니다. ATP 바이오 기준 2024년 한 해 챌린저에서만 65경기(49승 16패)를 치렀습니다. 동호인에게 주는 시사점(편집부 정리): 시즌 중 경기 수가 많을수록 회복 일정이 중요합니다. 본인의 주간 경기 수와 컨디션을 함께 적어 두면 무리한 주를 미리 알아챌 수 있습니다.</p>","growthStory":"<p>ATP 바이오에 따르면 주니어 시절 ITF 주니어 랭킹 최고 70위, 단식 2개·복식 4개 타이틀을 기록했습니다. 이후 챌린저 무대에서 승수를 쌓아 투어 본선에 자리를 잡았습니다.</p><p>아래 표는 공식 자료에서 확인한 메이저 단식 최고 성적입니다.</p><div class=\"table-wrapper\"><table><caption>카밀로 우고 카라벨리 그랜드슬램 단식 최고 성적 (2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전 (2025, 2026)</td><td><a href=\"https://ausopen.com/players/argentina/camilo-ugo-carabelli\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전 (2022, 2026)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/38437-c.ugo%20carabelli\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a></td></tr><tr><th scope=\"row\">윔블던</th><td>1회전 (2025, 2026)</td><td><a href=\"https://www.wimbledon.com/en_GB/scores/draws/2025_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2025</a>·<a href=\"https://www.wimbledon.com/en_GB/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 윔블던 대진표</a></td></tr><tr><th scope=\"row\">US오픈</th><td>1회전 (2024, 2025, 2026)</td><td><a href=\"https://www.usopen.org/en_US/scores/draws/2024_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2024 US오픈 대진표 등</a></td></tr></tbody></table></div>","recentForm":"<p><a href=\"https://ausopen.com/players/argentina/camilo-ugo-carabelli\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 프로필</a>은 2026년 12월 9일 기준 단식 순위를 65위로 적고 있습니다. 2026년 메이저에서는 롤랑가로스 2회전에서 안드레이 루블료프(Andrey Rublev)를 만났고, 호주오픈·윔블던·US오픈은 1회전에서 마쳤습니다(각 대회 공식 자료 기준). 순위는 매주 바뀌므로 공식 프로필에서 다시 확인하세요.</p>","faq":[{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오에 따르면 2025년 8월에 기록한 43위입니다."},{"question":"투어 본선 첫 승은 언제였나요?","answer":"ATP 바이오에 따르면 2022년 롤랑가로스 본선 데뷔전에서 아슬란 카라체프를 5세트 타이브레이크 끝에 이겼습니다."},{"question":"챌린저 우승 기록이 있나요?","answer":"ATP 바이오는 2024년 피라시카바, 산타크루스, 비야마리아 챌린저 우승을 적고 있습니다."}]}
    },
    'zizou-bergs': {
        name: '지주 베르그스', nameEn: 'Zizou Bergs', country: 'Belgium', countryFlag: '🇧🇪', image: '/images/players/zizou-bergs.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "벨기에 롬멀 출신의 오른손잡이 ATP 선수입니다. 챌린저 단식 타이틀 8개를 거쳐 2024년 6월 처음 톱100에 들었고, 2025년 오클랜드·스헤르토헨보스 결승에서 진 뒤 2026년 6월 이스트본에서 첫 ATP 투어 단식 타이틀을 땄습니다. 커리어 최고 순위는 2026년 8월의 33위입니다(ATP 공식 바이오).",
        detailedProfile: {"oneLineSummary":"2026년 이스트본에서 첫 ATP 투어 단식 타이틀을 딴 벨기에 선수, 커리어 최고 33위(2026년 8월).","whyNotable":"<p>지주 베르그스(Zizou Bergs)는 벨기에 롬멀(Lommel) 출신의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/36748-z.bergs\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키 1.85m, 오른손잡이로 적고 있고 백핸드 형태는 적지 않습니다.</p><ul><li>2026년 6월 이스트본 결승에서 첫 세트를 내준 뒤 <a href=\"/players/ugo-humbert\">위고 위베르</a>를 3-6, 6-1, 6-4로 이기고 첫 ATP 투어 단식 타이틀을 땄습니다. ATP는 그가 잔디 코트에서 ATP 투어 타이틀을 딴 첫 벨기에 남자 선수라고 적었습니다(<a href=\"https://www.atptour.com/en/news/bergs-humbert-eastbourne-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 6월 28일</a>).</li><li>그 전 2025년에는 오클랜드와 스헤르토헨보스에서 결승에 올랐지만 졌습니다.</li><li>2026년 10월 상하이 마스터스 1000에서 당시 세계 3위 <a href=\"/players/carlos-alcaraz\">카를로스 알카라스</a>를 7-5, 7-6(4)로 이기고 4회전에 올랐습니다. ATP는 순위 기준 커리어 최대 승리라고 적었습니다(<a href=\"https://www.atptour.com/en/news/alcaraz-bergs-shanghai-2026-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 10월 12일</a>).</li><li>커리어 최고 순위는 2026년 8월의 33위입니다(<a href=\"https://www.atptour.com/en/players/zizou-bergs/bu13/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>).</li></ul>","playStyle":"<p>이 페이지는 베르그스의 기술을 점수로 매기지 않습니다. 공식 기사에 나온 경기 기록만 옮깁니다.</p><ul><li>2026년 상하이 알카라스전에서 첫 서비스 포인트의 79%(47개 중 37개)를 따냈고, 상대 서비스 게임을 세 번 브레이크했습니다. 2세트 5-4에서 경기를 끝내려던 서비스 게임을 내줬지만 타이브레이크를 이겼습니다(<a href=\"https://www.atptour.com/en/news/alcaraz-bergs-shanghai-2026-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</li><li>2025년 상하이에서는 디알로(Diallo)를 상대로 매치 포인트 2개를 막고 첫 마스터스 1000 8강에 올랐습니다(<a href=\"https://www.atptour.com/en/players/zizou-bergs/bu13/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>).</li></ul><p>이는 각각 한 경기의 기록이며 경기 스타일 전체를 설명하는 근거는 아닙니다. 백핸드를 한 손으로 치는지 두 손으로 치는지는 ATP 바이오와 롤랑가로스 공식 페이지에 적혀 있지 않아, 위 프로필 상자의 백핸드 표시는 공식 출처로 확인되지 않은 값입니다.</p><h3>경기를 볼 때 확인할 점(편집부 정리)</h3><ul><li>첫 세트를 내준 경기에서 2세트 첫 세 게임을 어떻게 시작하는지 기록해 보세요.</li><li>매치 포인트를 맞았을 때 첫 서비스가 들어갔는지 확인해 보세요.</li></ul><p>위 항목은 관찰 방법의 제안이며 베르그스의 경기를 분석한 결과가 아닙니다.</p>","growthStory":"<h3>ATP 투어 단식 결승</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"베르그스 ATP 투어 단식 결승\" tabindex=\"0\"><table><caption>지주 베르그스 ATP 투어 단식 결승 기록(ATP 결승 보도 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">결과</th><th scope=\"col\">상대·점수</th></tr></thead><tbody><tr><th scope=\"row\">2025년 1월 오클랜드</th><td>결승 진출</td><td>가엘 몽피스(Gael Monfils)에게 3-6, 4-6 패</td></tr><tr><th scope=\"row\">2025년 6월 스헤르토헨보스</th><td>결승 진출</td><td>가브리엘 디알로(Gabriel Diallo)에게 5-7, 6-7(8) 패</td></tr><tr><th scope=\"row\">2026년 6월 이스트본</th><td>우승</td><td>위고 위베르(Ugo Humbert)에게 3-6, 6-1, 6-4 승</td></tr></tbody></table></div><p>근거: <a href=\"https://www.atptour.com/en/news/monfils-bergs-auckland-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 오클랜드 결승 기사(2025년 1월 11일)</a>, <a href=\"https://www.atptour.com/en/news/diallo-bergs-s-hertogenbosch-2025-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 스헤르토헨보스 결승 기사(2025년 6월 15일)</a>, <a href=\"https://www.atptour.com/en/news/bergs-humbert-eastbourne-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 이스트본 결승 기사(2026년 6월 28일)</a>. 롤랑가로스 공식 페이지는 투어 타이틀을 단식 1개, 복식 0개로 표시합니다.</p><h3>그랜드슬램 단식·복식 본선 최고 성적</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"베르그스 그랜드슬램 단식·복식 최고 성적\" tabindex=\"0\"><table><caption>지주 베르그스 그랜드슬램 단식·복식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기준, 2026년 11월 10일 저장본)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 최고 성적(연도)</th><th scope=\"col\">복식 최고 성적(연도)</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전(2023년, 2024년, 2025년, 2026년)</td><td>1회전(2026년)</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2024년)</td><td>2회전(2026년)</td></tr><tr><th scope=\"row\">윔블던</th><td>3회전(2026년)</td><td>1회전(2025년)</td></tr><tr><th scope=\"row\">US오픈</th><td>3회전(2025년, 2026년)</td><td>1회전(2024년, 2025년)</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/36748-z.bergs\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 단식(2022~2026년)·복식(2024~2026년) 기록. ATP 바이오에 따르면 2024년 롤랑가로스 3회전은 예선을 거쳐 올린 성적입니다. 같은 페이지는 복식 최고 순위를 265위로 표시합니다.</p><h3>챌린저에서 톱50까지(ATP 바이오 기준)</h3><ul><li>챌린저 단식 타이틀: 2021년 상트페테르부르크-1·릴·알마티, 2022년 일클리, 2023년 탤러해시·드러먼드빌·욧카이치, 2024년 탤러해시.</li><li>2021년 7월 톱200, 2024년 6월 톱100 진입. 2022년 일클리 챌린저를 예선부터 우승해 윔블던 와일드카드를 받았습니다.</li><li>2025년 개인 최다 31승, 마이애미에서 9위 루블레프(Rublev)를 이겼고 US오픈 3회전에 올랐습니다.</li><li>2026년 유나이티드컵에서 5위 오제알리아심(Auger-Aliassime)을 이겨 벨기에의 4강 진출에 힘을 보탰습니다.</li></ul>","signatureMatch":{"title":"2026 이스트본 결승 vs 위고 위베르","date":"2026년 6월(ATP 6월 28일 기사)","description":"베르그스가 첫 세트를 내준 뒤 위고 위베르를 3-6, 6-1, 6-4로 이기고 첫 ATP 투어 단식 타이틀을 딴 결승입니다. ATP 기사는 위베르가 1세트 4-3에서 브레이크해 세트를 가져갔고, 베르그스가 잔디 코트에서 ATP 투어 타이틀을 딴 첫 벨기에 남자 선수가 됐다고 적었습니다. 영상으로 다시 볼 때는 2세트 첫 세 게임에서 누가 먼저 브레이크 포인트를 만드는지 보면 역전의 출발점을 찾기 좋습니다(편집부 제안).","sourceUrl":"https://www.atptour.com/en/news/bergs-humbert-eastbourne-2026-final"},"fanAppeal":"<p>2025년 두 번의 결승에서 진 뒤 2026년 이스트본에서 세 번째 결승 만에 타이틀을 땄다고 <a href=\"https://www.atptour.com/en/news/bergs-humbert-eastbourne-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>가 정리했습니다. 2026년 10월에는 홈 대회인 브뤼셀에서 6번 시드로 출전해 1회전에서 토비 새뮤얼(Toby Samuel)을 6-3, 7-6(3)으로 이겼고(<a href=\"https://www.atptour.com/en/news/brussels-report-2026-tuesday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2026년 10월 20일</a>), 8강에서 얀레나르트 슈트루프(Jan-Lennard Struff)에게 졌습니다(<a href=\"https://www.atptour.com/en/video/highlights-struff-stuns-home-hope-bergs-in-brussels-2026-qfs\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 영상 페이지</a>).</p><h3>베르그스 경기 관전 메모표(편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"베르그스 경기 관전 메모표\" tabindex=\"0\"><table><caption>경기를 볼 때 직접 채우는 메모표(편집부 제안, 선수 분석 결과가 아님)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">경기 정보</th><td>공식 결과 페이지에서 대회, 라운드, 상대, 점수 확인</td></tr><tr><th scope=\"row\">첫 서비스 포인트</th><td>첫 서비스가 들어간 포인트의 득실</td></tr><tr><th scope=\"row\">브레이크 포인트</th><td>만든 횟수와 살린 횟수</td></tr></tbody></table></div><p>메모를 정리할 때는 <a href=\"/utility/match-video-review-template\">경기 영상 복기 템플릿</a>을 함께 쓰면 편합니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일. 아래는 2026년 시즌 기록입니다.</strong></p><ul><li>1월 유나이티드컵에서 오제알리아심을 이겼고 벨기에는 4강에 올랐습니다(<a href=\"https://www.atptour.com/en/players/zizou-bergs/bu13/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>).</li><li>6월 이스트본 우승으로 ATP 라이브 랭킹 37위가 됐고(<a href=\"https://www.atptour.com/en/news/bergs-humbert-eastbourne-2026-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>), 8월 커리어 최고 33위에 올랐습니다(ATP 바이오).</li><li>그랜드슬램 단식: 호주오픈·롤랑가로스 1회전, 윔블던·US오픈 3회전. 복식은 호주오픈 1회전, 롤랑가로스 2회전(<a href=\"https://www.rolandgarros.com/en-us/players/36748-z.bergs\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>).</li><li>10월 상하이에서 알카라스를 이기고 4회전 진출(당시 39위, <a href=\"https://www.atptour.com/en/news/alcaraz-bergs-shanghai-2026-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>), 브뤼셀에서는 1회전 승리(<a href=\"https://www.atptour.com/en/news/brussels-report-2026-tuesday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>) 뒤 8강에서 얀레나르트 슈트루프에게 패(<a href=\"https://www.atptour.com/en/video/highlights-struff-stuns-home-hope-bergs-in-brussels-2026-qfs\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 영상 페이지</a>).</li></ul><p>롤랑가로스 공식 선수 페이지의 2026년 11월 10일 저장본은 현재 단식 순위를 44위로 표시합니다(기준일 표기 없음). 순위는 매주 바뀌므로 경기 전에 공식 페이지에서 다시 확인하세요. 확인한 공식 자료에 은퇴나 장기 휴식 발표는 없습니다.</p>","faq":[{"question":"베르그스의 ATP 투어 타이틀은 몇 개인가요?","answer":"롤랑가로스 공식 페이지 기준 단식 1개, 복식 0개입니다. 2026년 6월 이스트본 결승에서 위고 위베르를 3-6, 6-1, 6-4로 이겼습니다."},{"question":"ATP 투어 결승에서 진 적이 있나요?","answer":"2025년 1월 오클랜드에서 가엘 몽피스에게 3-6, 4-6으로, 2025년 6월 스헤르토헨보스에서 가브리엘 디알로에게 5-7, 6-7(8)로 졌습니다(ATP 결승 보도)."},{"question":"그랜드슬램 최고 성적은?","answer":"단식은 3회전입니다. 롤랑가로스 2024년, 윔블던 2026년, US오픈 2025년과 2026년에 3회전에 올랐고, 호주오픈은 2023~2026년 모두 1회전이었습니다. 복식은 2026년 롤랑가로스 2회전이 최고이며, 호주오픈 1회전(2026년), 윔블던 1회전(2025년), US오픈 1회전(2024년, 2025년)입니다(롤랑가로스 공식 선수 페이지)."},{"question":"커리어 최고 순위는?","answer":"ATP 공식 바이오 기준 2026년 8월의 33위입니다."},{"question":"이름은 어떻게 읽나요?","answer":"영문 표기는 Zizou Bergs입니다. 이 페이지는 '지주 베르그스'로 적고, '베르흐스'로 검색해도 같은 선수 프로필로 안내합니다."}]}
    },
    'hamad-medjedovic': {
        name: '하마드 메제도비치', nameEn: 'Hamad Medjedovic', country: 'Serbia', countryFlag: '🇷🇸', image: '/images/players/hamad-medjedovic.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "세르비아의 ATP 선수입니다. 2023년 넥스트젠 ATP 파이널스에서 우승했고, 2024년 베오그라드와 2025년 마르세유에서 ATP 투어 결승에 올랐습니다. ATP 공식 바이오 기준 커리어 최고 순위는 2026년 5월의 56위입니다.",
        detailedProfile: {"oneLineSummary":"2023년 넥스트젠 ATP 파이널스 우승자로, ATP 커리어 최고 순위 56위(2026년 5월)를 기록한 세르비아 선수.","whyNotable":"<p>하마드 메제도비치(Hamad Medjedovic)는 세르비아의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/45423-h.medjedovic\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 세르비아 노비파자르(Novi Pazar), 키를 1.87m, 오른손잡이로 적고 있습니다. 공식 프로필은 백핸드 형태를 따로 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/hamad-medjedovic/m0jf/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신)가 정리한 주요 기록은 다음과 같습니다.</p><ul><li>2023년 넥스트젠 ATP 파이널스 우승. <a href=\"https://www.atptour.com/en/news/medjedovic-feature-jeddah-2024\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 12월 17일 기사</a>는 그가 제다에서 한 경기도 지지 않고 결승에서 1번 시드 아르튀르 피스(Arthur Fils)를 이겼다고 적었습니다.</li><li>2024년 베오그라드에서 첫 ATP 투어 결승 진출. 같은 ATP 기사에 따르면 결승에서 데니스 샤포발로프(Denis Shapovalov)에게 졌습니다.</li><li>2025년 1월 처음 100위 안에 들었고, 같은 해 마르세유에서 두 번째 ATP 투어 결승에 진출했습니다.</li><li>2026년 5월 커리어 최고 56위.</li><li>ATP 챌린저 결승 성적은 바이오 기준 6승 1패입니다.</li></ul>","playStyle":"<p>이 페이지는 선수의 기술을 점수로 매기지 않습니다. 공식 자료에 적힌 내용만 옮깁니다.</p><ul><li><a href=\"https://www.atptour.com/en/players/hamad-medjedovic/m0jf/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에서 본인이 꼽은 가장 좋은 샷은 포핸드, 좋아하는 코트는 클레이입니다.</li><li>롤랑가로스 공식 사이트의 <a href=\"https://www.rolandgarros.com/en-us/article/2026-edition-10-dangerous-unseeded-mens-hopes\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 대회 전망 기사</a>는 그가 2026년 로마에서 27번 시드 주앙 폰세카(Joao Fonseca)를 “힘으로 눌렀다(outmuscled)”고 표현했습니다.</li></ul><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>포핸드로 마무리하려고 코트 어느 쪽으로 돌아서는지</li><li>클레이와 하드코트에서 랠리 길이가 어떻게 달라지는지</li></ul><p>위 관찰 항목은 편집부가 제안하는 시청 방법이며, 공식 분석 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"메제도비치 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>메제도비치 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 프로필, 2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전</td><td>2026년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전</td><td>2023·2025·2026년</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2024·2025·2026년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/45423-h.medjedovic\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>의 연도별 그랜드슬램 기록. 롤랑가로스는 2023·2024년 1회전, 2025년 3회전, 2026년 2회전입니다.</p><h3>주니어와 성장 과정</h3><p><a href=\"https://www.atptour.com/en/players/hamad-medjedovic/m0jf/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 그는 노비파자르에서 자랐고, 더 나은 훈련 환경을 위해 10살에 베오그라드로 옮겼습니다. 주니어 최고 순위는 9위였고, 2019년 베를린(그레이드 1)과 뉴델리(그레이드 2) 주니어 대회에서 우승했습니다. 코치는 빅토르 트로이츠키(Viktor Troicki)입니다.</p><p>ATP 바이오가 적은 챌린저 우승은 2022년 뤼덴샤이트, 2023년 세케슈페헤르바르와 마우트하우젠 등이며, 오에이라스 챌린저 우승이 2025년 1월 100위 진입으로 이어졌다고 적고 있습니다.</p>","fanAppeal":"<p><a href=\"https://www.atptour.com/en/news/medjedovic-feature-jeddah-2024\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 12월 17일 기사</a>에서 메제도비치는 제다의 넥스트젠 ATP 파이널스를 두고 “어쩌면 내 인생 최고의 기억”이라고 말했습니다. 같은 기사는 2024년 시즌이 질병과 부상으로 흔들렸다고 적었습니다.</p><p>같은 세르비아 선수인 <a href=\"/players/laslo-djere\">라슬로 제레</a>의 페이지도 함께 볼 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일. 아래는 2026년 시즌 기록입니다.</strong></p><p>롤랑가로스 공식 사이트의 <a href=\"https://www.rolandgarros.com/en-us/article/2026-edition-10-dangerous-unseeded-mens-hopes\" target=\"_blank\" rel=\"noopener noreferrer\">2026년 대회 전망 기사</a>에 따르면 그는 2026년 클레이 시즌에 나폴리 챌린저에서 우승했고, 바르셀로나에서 3번 시드 알렉스 드 미노르(Alex de Minaur)를 이기며 4강에 올랐으며, 로마에서 처음으로 마스터스 1000 16강(4회전)에 진출했습니다. 이어 2026년 5월 커리어 최고 56위에 올랐습니다(ATP 공식 바이오).</p><p>2026년 그랜드슬램은 <a href=\"https://www.rolandgarros.com/en-us/players/45423-h.medjedovic\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a> 기준 호주오픈 2회전, 롤랑가로스 2회전, 윔블던 1회전, US오픈 1회전입니다. 현재 순위는 매주 바뀌므로 ATP 공식 사이트에서 직접 확인하세요.</p>","faq":[{"question":"메제도비치는 넥스트젠 ATP 파이널스에서 언제 우승했나요?","answer":"2023년 제다 대회에서 우승했습니다. ATP 기사에 따르면 대회에서 한 경기도 지지 않았고 결승에서 아르튀르 피스를 이겼습니다."},{"question":"ATP 투어 단식 우승이 있나요?","answer":"2026년 12월 확인한 롤랑가로스 공식 프로필은 단식 타이틀을 0개로 표기합니다. ATP 투어 결승은 2024년 베오그라드와 2025년 마르세유 두 번입니다."}]}
    },
    'jacob-fearnley': {
        name: '제이컵 펀리', nameEn: 'Jacob Fearnley', country: 'Great Britain', countryFlag: '🇬🇧', image: '/images/players/jacob-fearnley.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "영국의 ATP 선수입니다. 미국 텍사스크리스천대(TCU)에서 5년을 뛴 뒤 2024년 투어에 본격 진입해 챌린저 4개 대회에서 우승했습니다. 2025년 호주오픈과 롤랑가로스에서 3회전에 올랐고, ATP 공식 바이오 기준 커리어 최고 순위는 2025년 6월의 49위입니다.",
        detailedProfile: {"oneLineSummary":"대학 테니스를 거쳐 2025년 호주오픈·롤랑가로스 3회전에 오른 영국 선수, 커리어 최고 49위(2025년 6월).","whyNotable":"<p>제이컵 펀리(Jacob Fearnley)는 영국의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/43003-j.fearnley\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 우스터(Worcester), 키를 1.82m, 오른손잡이로 적고 있습니다. 공식 프로필은 백핸드 형태를 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/jacob-fearnley/f0by/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 29일 갱신)가 정리한 주요 기록은 다음과 같습니다.</p><ul><li>텍사스크리스천대(TCU)에서 5년을 뛰며 ITA 올아메리칸에 네 번 뽑혔고, 마지막 해에 팀의 전국 우승에 힘을 보탰습니다.</li><li>2023년 7월에는 순위가 없었지만 2024년 6월 500위, 8월 200위, 9월 100위 안에 들었습니다.</li><li>2024년 챌린저에서 27승 3패를 기록하며 노팅엄-2, 링컨, 렌, 오를레앙에서 우승했습니다.</li><li>2024년 윔블던에서 첫 투어 레벨 승리를 거둔 뒤 2회전에서 노박 조코비치(Novak Djokovic)에게 졌습니다.</li><li>2025년 호주오픈 1회전에서 닉 키리오스(Nick Kyrgios)를, 롤랑가로스 1회전에서 스탄 바브린카(Stan Wawrinka)를 이기고 두 대회 모두 3회전에 올랐습니다.</li><li>2025년 6월 커리어 최고 49위, 같은 해 퀸스클럽(런던)에서 첫 ATP 투어 8강.</li></ul>","playStyle":"<p>이 페이지는 선수의 기술을 점수로 매기지 않습니다. 공식 자료로 확인한 정보는 오른손잡이라는 점과 키 정도이며, 플레이 스타일을 설명한 공식 분석 기사는 이번에 찾지 못해 평가를 적지 않았습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>잔디(윔블던·퀸스클럽)와 클레이(롤랑가로스)에서 랠리 길이와 네트 접근이 어떻게 다른지</li><li>긴 경기에서 3세트 이후 서비스 게임 운영이 달라지는지</li></ul><p>위 항목은 편집부가 제안하는 관찰 방법이며 공식 분석이 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"펀리 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>펀리 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 프로필, 2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2025년</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2024·2026년</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전</td><td>2025·2026년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/43003-j.fearnley\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>. 같은 프로필은 2026년 호주오픈 1회전, 2025년 윔블던 1회전, 2026년 롤랑가로스 1회전도 보여 줍니다.</p><h3>주니어 시절</h3><p><a href=\"https://www.atptour.com/en/players/jacob-fearnley/f0by/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>에 따르면 그는 2017년 몰타 ITF 18세 이하 대회 1회전에서 야니크 시너를, 2018년 산셴소 주니어 대회 결승에서 카를로스 알카라스를 이겼고, 주니어 최고 순위는 27위였습니다.</p>","fanAppeal":"<p>펀리는 대학 테니스를 마치고 늦게 투어에 뛰어든 선수입니다. ATP 바이오의 숫자대로라면 순위가 없던 2023년 7월부터 100위 진입까지 1년 남짓 걸렸습니다. 대학 진학과 프로 전향 사이에서 고민하는 주니어 선수와 부모에게 참고가 될 사례입니다(편집부 의견).</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일. 아래는 2026년 시즌 기록입니다.</strong></p><p><a href=\"https://www.atptour.com/en/news/fearnley-newport-challenger-2026-title\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 7월 13일 기사</a>에 따르면 펀리는 뉴포트 챌린저(Cerity Partners Hall of Fame Open) 결승에서 4번 시드 애덤 월턴(Adam Walton)에게 챔피언십 포인트 6개를 막고 5-7, 7-6(8), 6-4로 이겼습니다. 같은 기사는 그가 챌린저 결승에서 5전 전승이라고 적었습니다.</p><p>2026년 그랜드슬램은 <a href=\"https://www.rolandgarros.com/en-us/players/43003-j.fearnley\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a> 기준 호주오픈 1회전, 롤랑가로스 1회전, 윔블던 2회전, US오픈 2회전입니다. 현재 순위는 매주 바뀌므로 ATP 공식 사이트에서 직접 확인하세요.</p>","faq":[{"question":"펀리는 대학 테니스 출신인가요?","answer":"네. ATP 공식 바이오에 따르면 미국 텍사스크리스천대에서 5년을 뛰었고 마지막 해에 팀이 전국 우승을 했습니다."},{"question":"펀리의 그랜드슬램 최고 성적은?","answer":"2025년 호주오픈과 2025년 롤랑가로스 3회전입니다."}]}
    },
    'billy-harris': {
        name: '빌리 해리스', nameEn: 'Billy Harris', country: 'Great Britain', countryFlag: '🇬🇧', image: '/images/players/billy-harris.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "빌리 해리스는 영국 노팅엄 출생의 오른손잡이 선수입니다. ATP 기사에 따르면 약 3년 반 동안 밴에서 생활하며 유럽 대회를 돌았고, 2024년 퀸즈 클럽 8강과 이스트본 4강을 거쳐 같은 해 9월 단식 최고 101위에 올랐습니다. 그랜드슬램 최고 성적은 2025년 윔블던 2회전입니다.",
        detailedProfile: {"oneLineSummary":"영국 선수로, 2024년 이스트본에서 첫 ATP 투어 4강에 올랐고 같은 해 9월 단식 최고 101위를 기록했습니다.","whyNotable":"<p>빌리 해리스(Billy Harris)는 영국 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/31039-b.harris\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>에 따르면 출생지는 노팅엄, 키 1.93m, 오른손잡이입니다. 백핸드 형태는 페이지에 나오지 않습니다.</p><p><a href=\"https://www.atptour.com/en/news/harris-united-cup-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2024년 12월 29일)</a>에 따르면 그는 침대와 줄 매는 기계를 실은 밴으로 약 3년 반 동안 유럽을 돌며 주차장이나 길가에서 자면서 대회에 나갔습니다. 같은 기사에 따르면 2024년 시즌 전까지 그의 최고 순위는 199위였고, 그해 9월 최고 101위까지 올랐습니다.</p>","playStyle":"<p>공식 자료가 해리스의 경기 방식을 따로 평가하지 않아, 이 페이지는 서비스 속도나 능력치 점수를 싣지 않았습니다. 다만 <a href=\"https://www.atptour.com/en/players/billy-harris/hd68/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>에 적힌 투어 레벨 주요 성과(퀸즈 8강, 이스트본 4강)는 모두 2024년 잔디 코트 대회에서 나왔습니다.</p><h3>관전 메모표 (편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 메모표\" tabindex=\"0\"><table><caption>경기를 볼 때 직접 채우는 메모표(편집부 제안, 선수 분석 결과가 아님)</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">첫 서비스 포인트</th><td>첫 서비스가 들어간 포인트의 득실</td></tr><tr><th scope=\"row\">세컨드 서비스 포인트</th><td>세컨드 서비스 포인트의 득실</td></tr><tr><th scope=\"row\">브레이크 포인트</th><td>만든 횟수와 살린 횟수</td></tr></tbody></table></div><p>위 표는 관전용 편집부 제안이며, 이 선수의 기술을 분석한 결과가 아닙니다.</p>","growthStory":"<p><a href=\"https://www.atptour.com/en/players/billy-harris/hd68/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2025년 8월 23일 갱신)의 주요 기록입니다.</p><ul><li>2021년 12월 톱500, 2023년 12월 톱200 진입</li><li>ITF 월드 테니스 투어 결승 5승 6패, 가장 최근 ITF 우승은 2022년 M25 노팅엄</li><li>2023년: 소피아에서 투어 데뷔, 1회전에서 휘슬러(Huesler)를 꺾고 투어 첫 승. 레스 프랑케세스 델 바예스 챌린저에서 예선 통과 후 결승 진출</li><li>2024년: 퀸즈 클럽에 와일드카드로 나가 1회전에서 세계 32위 에체베리(Etcheverry)를 꺾고(바이오는 커리어 최대 승리라고 적음) 첫 ATP 8강, 다음 주 이스트본에서 첫 ATP 4강, 9월 최고 101위</li></ul><p>2024년 12월 기사 시점에 그는 유나이티드컵 영국 대표팀의 남자 단식 1번 선수였습니다(<a href=\"https://www.atptour.com/en/news/harris-united-cup-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>).</p><div class=\"table-wrapper\" role=\"region\" aria-label=\"해리스 그랜드슬램 단식 본선 최고 성적\" tabindex=\"0\"><table><caption>빌리 해리스 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 페이지 기록표 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">단식 본선 최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2025년</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2025년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/31039-b.harris\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 연도별 그랜드슬램 단식 기록(2024~2026년). 이 표에는 호주오픈과 롤랑가로스 단식 본선 기록이 없습니다.</p>","fanAppeal":"<p>밴에서 생활하며 하위 투어를 돈 끝에 20대 후반에 톱100 문턱까지 올라온 경력이 이 선수의 가장 큰 이야깃거리입니다(<a href=\"https://www.atptour.com/en/news/harris-united-cup-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 기사 시점 나이를 29세로 적음).</p>","recentForm":"<p><a href=\"https://www.rolandgarros.com/en-us/players/31039-b.harris\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>(2026년 12월 18일 확인)의 그랜드슬램 단식 기록은 2024년 윔블던 1회전, 2025년 윔블던 2회전·US오픈 1회전, 2026년 윔블던 1회전이고, 같은 페이지에 현재 단식 순위 166위(날짜 표기 없음)와 최고 101위가 나옵니다. 은퇴 발표는 공식 자료에서 찾지 못했습니다.</p>","faq":[{"question":"빌리 해리스의 최고 순위는?","answer":"ATP 공식 바이오에 따르면 2024년 9월의 101위입니다. 롤랑가로스 공식 선수 페이지도 최고 순위를 101위로 적고 있습니다."},{"question":"밴에서 살았다는 이야기는 사실인가요?","answer":"ATP 기사(2024년 12월 29일)에 따르면 침대와 줄 매는 기계를 실은 밴으로 약 3년 반 동안 유럽을 돌며 대회에 나갔습니다."},{"question":"ATP 투어 최고 성적은?","answer":"ATP 공식 바이오 기준 2024년 이스트본 4강입니다. 그 전 주 퀸즈 클럽에서는 첫 ATP 8강에 올랐습니다."},{"question":"그랜드슬램 최고 성적은?","answer":"롤랑가로스 공식 선수 페이지 기준 2025년 윔블던 2회전입니다."}]}
    },
    'thiago-seyboth-wild': {
        name: '치아구 세이보치 빌드', nameEn: 'Thiago Seyboth Wild', country: 'Brazil', countryFlag: '🇧🇷', image: '/images/players/thiago-seyboth-wild.png', gender: 'male', plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "브라질의 ATP 선수입니다. 2018년 US오픈 주니어 단식에서 우승했고, 2020년 산티아고에서 19세 와일드카드로 첫 ATP 투어 타이틀을 땄습니다. 2023년 롤랑가로스에서 다닐 메드베데프를 이기고 3회전에 올랐으며, 커리어 최고 순위는 2024년 5월의 58위입니다.",
        detailedProfile: {"oneLineSummary":"2020년 산티아고 ATP 투어 우승, 2023년 롤랑가로스 3회전 기록이 있는 브라질 선수입니다.","whyNotable":"<p>치아구 세이보치 빌드(Thiago Seyboth Wild)는 브라질 마레샬 칸지두 혼동(Marechal Candido Rondon) 출신의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/37719-t.seyboth%20wild\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>는 키 1.85m, 오른손잡이로 적고 있으며 백핸드 형태는 적지 않습니다.</p><p><a href=\"https://www.atptour.com/en/players/thiago-seyboth-wild/sx91/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2024년 8월 24일 갱신)가 적은 주요 기록입니다.</p><ul><li>2018년 US오픈 남자 주니어 단식에서 무세티(Musetti)를 이기고 우승했습니다.</li><li>2020년 산티아고에서 19세 와일드카드로 출전해 결승에서 루드(Ruud)를 이기고 첫 ATP 투어 타이틀을 땄습니다.</li><li>2023년 롤랑가로스 본선 데뷔에서 당시 세계 2위 다닐 메드베데프(Daniil Medvedev)를 이겼고, 바이오는 이를 커리어 최대 승리이자 그랜드슬램 첫 승으로 적었습니다.</li><li>2024년 인디언웰스·마이애미·마드리드 3회전 뒤 5월 커리어 최고 58위에 올랐습니다.</li></ul>","playStyle":"<p>이 페이지는 선수의 기술을 점수로 매기지 않습니다. 공식 자료가 그의 경기 방식을 따로 설명하지 않기 때문에, 기록을 볼 때 참고할 점만 정리했습니다.</p><h3>경기를 볼 때 확인할 점 (편집부 정리)</h3><ul><li>남미 시즌(리우·산티아고 등) 성적과 다른 시기 성적의 차이</li><li>그랜드슬램 5세트 경기에서 후반 세트 운영</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"세이보치 빌드 그랜드슬램 단식 최고 성적\" tabindex=\"0\"><table><caption>세이보치 빌드 그랜드슬램 단식 본선 최고 성적(롤랑가로스 공식 선수 프로필, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적</th><th scope=\"col\">해당 연도</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전</td><td>2024·2025년</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전</td><td>2023년</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전</td><td>2024년</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전</td><td>2020·2024년</td></tr></tbody></table></div><p>근거: <a href=\"https://www.rolandgarros.com/en-us/players/37719-t.seyboth%20wild\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>의 연도별 그랜드슬램 단식 기록.</p><h3>첫 챌린저 우승과 첫 ATP 타이틀</h3><p><a href=\"https://www.atptour.com/en/news/five-things-to-know-thiago-seyboth-wild\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2020년 2월 27일 기사</a>에 따르면 그는 2019년 11월 과야킬에서 6일 동안 6경기를 이기고 첫 ATP 챌린저 타이틀을 땄습니다. 몇 달 뒤 2020년 산티아고에서 ATP 투어 첫 타이틀을 땄습니다(<a href=\"https://www.atptour.com/en/players/thiago-seyboth-wild/sx91/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>).</p>","fanAppeal":"<p><a href=\"https://www.atptour.com/en/news/five-things-to-know-thiago-seyboth-wild\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2020년 2월 기사</a>는 그가 여섯 살 때 구스타보 쿠에르텐(Gustavo Kuerten)을 처음 만났다고 소개했습니다. 브라질 테니스 팬이라면 함께 찾아볼 만한 이야기입니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li><a href=\"https://www.rolandgarros.com/en-us/players/37719-t.seyboth%20wild\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>: 2026년 롤랑가로스 예선 1회전을 이기고 2회전에서 졌습니다. 이 페이지에 기록된 가장 최근 그랜드슬램 본선은 2025년 호주오픈 1회전입니다.</li><li><a href=\"https://ausopen.com/players/brazil/thiago-seyboth-wild\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>가 2026년 12월 9일 갱신으로 표시한 단식 순위는 87위입니다.</li></ul><p>은퇴를 알린 공식 발표는 찾지 못했습니다. ATP 공식 바이오는 2024년 8월 이후 갱신되지 않았습니다.</p>","faq":[{"question":"ATP 투어 우승은 몇 번인가요?","answer":"ATP 공식 바이오와 롤랑가로스 공식 프로필 기준 1회, 2020년 산티아고입니다."},{"question":"커리어 최고 순위는?","answer":"ATP 공식 바이오 기준 2024년 5월의 58위입니다."},{"question":"그랜드슬램 최고 성적은?","answer":"2023년 롤랑가로스 3회전입니다. 이 대회에서 다닐 메드베데프를 이겼습니다."}]}
    },
    'joao-lucas-reis-da-silva': {
        name: '주앙 루카스 헤이스 다 시우바', nameEn: 'Joao Lucas Reis da Silva', country: 'Brazil', countryFlag: '🇧🇷', image: '/images/players/joao-lucas-reis-da-silva.png', gender: 'male', plays: 'Left-handed', backhand: 'Two-handed',
        longBio: '주앙 루카스 헤이스 다 시우바는 브라질 출신의 남자 프로 테니스 선수다. 투어 레벨 적응력을 키워 가는 과정이 중요한 자원이다. 왼손 각도와 현대적인 베이스라인 패턴을 앞세워 투어 무대에서 경쟁력을 넓혀가고 있다.',
        detailedProfile: {
            oneLineSummary: '브라질 출신의 남자 프로 선수로, 왼손 각도와 현대적인 베이스라인 패턴이 돋보이는 투어 자원이다.',
            whyNotable: `<p>주앙 루카스 헤이스 다 시우바는 투어 레벨 적응력을 키워 가는 과정이 중요한 자원이다. 폭발적인 하이라이트 한 장면만으로 설명되기보다, 자신의 장점을 반복 가능한 패턴으로 연결해 경기의 흐름을 만들어 간다는 점에서 가치가 크다.</p>`,
            playStyle: `<p>주앙 루카스 헤이스 다 시우바의 플레이는 왼손 각도와 현대적인 베이스라인 패턴을 앞세운 전개로 정리할 수 있다. 왼손 플레이어답게 코스 선택과 타점 조절이 분명하며, 서브 이후 첫 두세 번의 볼 교환에서 주도권을 잡는 장면이 자주 나온다.</p>`,
            growthStory: `<p>주앙 루카스 헤이스 다 시우바는 투어 레벨 경험을 쌓으면서 경기 운영의 완성도를 끌어올리는 단계에 있다. 단기적인 이변보다 시즌 전체를 통해 랭킹과 매치 경쟁력을 높여 가는 성장 곡선이 더 중요한 선수다.</p>`,
            signatureMatch: {
                title: '2024 남미 투어 성장 확인 경기',
                date: '2024',
                description: '왼손 코스 활용과 안정된 패턴 연결로 상위 무대 적응 가능성을 보여준 경기다.'
            },
            hexagonStats: [
                { name: '서브', score: 7.4, description: '첫 서브의 안정감과 무료 포인트 생산력.' },
                { name: '포핸드', score: 7.8, description: '주도권을 잡는 핵심 공격 수단.' },
                { name: '백핸드', score: 7.4, description: '랠리 균형과 방향 전환 완성도.' },
                { name: '움직임', score: 7.8, description: '코트 커버와 타점 진입 속도.' },
                { name: '리턴', score: 7.2, description: '상대 서브를 중립 이상으로 돌려놓는 능력.' },
                { name: '멘탈', score: 7.7, description: '접전 상황에서의 선택과 집중력.' }
            ],
            fanAppeal: `<p>왼손 자원의 희소성과 성장 스토리 덕분에 중장기 추적 가치가 높다.</p>`,
            recentForm: `<p>최근 흐름에서는 랠리 안정감과 패턴 선택의 일관성이 핵심 지표다. 일정이 누적되는 구간에서 기본기가 유지되면 상위권 선수와의 경기에서도 충분히 변수로 작용할 수 있다.</p>`,
            faq: [
                {
                    question: '주앙 루카스 헤이스 다 시우바의 가장 큰 강점은 무엇인가요?',
                    answer: '왼손 각도와 현대적인 베이스라인 패턴이 가장 큰 강점이다. 무리한 변칙보다 자신이 잘하는 전개를 반복해 상대를 흔드는 방식에서 강점이 분명하다.'
                },
                {
                    question: '주앙 루카스 헤이스 다 시우바를 볼 때 체크할 포인트는 무엇인가요?',
                    answer: '왼손 플레이어로서의 코스 선택, 서브 다음 볼의 연결, 그리고 위기 상황에서도 템포를 유지하는지를 보면 이 선수의 경기 수준을 빠르게 파악할 수 있다.'
                }
            ]
        }
    },
    'nishesh-basavareddy': {
        name: '니셰시 바사바레디', nameEn: 'Nishesh Basavareddy', country: 'USA', countryFlag: '🇺🇸', image: '/images/players/nishesh-basavareddy.png', gender: 'male', plays: "Right-handed", backhand: 'Two-handed',
        longBio: "미국의 오른손잡이 ATP 선수입니다. 스탠퍼드대에서 두 시즌을 뛴 뒤 2024년 12월 프로로 전향했고, ATP 공식 바이오 기준 커리어 최고 순위는 2025년 6월 99위입니다. 2026년 롤랑가로스 1회전에서 테일러 프리츠를 이겨 첫 톱10 상대 승리를 거뒀습니다.",
        detailedProfile: {"oneLineSummary":"스탠퍼드대 출신 미국 오른손잡이, 커리어 최고 99위(2025년 6월)와 2026 롤랑가로스 프리츠전 승리.","whyNotable":"<p>니셰시 바사바레디(Nishesh Basavareddy)는 미국의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/47331-n.basavareddy\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 미국 뉴포트비치, 키를 1.8m, 오른손잡이로 표기합니다.</p><p><a href=\"https://www.atptour.com/en/players/nishesh-basavareddy/b0nn/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 29일 갱신)에 따르면 스탠퍼드대에서 두 시즌을 뛰며 ITA 올아메리칸에 두 번 뽑혔고, 2024년 12월 프로로 전향했습니다. 2025년 3월 처음 100위 안에 들었고, 커리어 최고 순위는 2025년 6월의 99위입니다.</p><ul><li>2022년: US오픈 주니어 남자 복식 우승(파트너 바리스 Baris)</li><li>2024년: 티뷰론, 푸에르토바야르타 챌린저 단식 우승, 넥스트 젠 ATP 파이널스 출전</li><li>2025년: 오클랜드에서 첫 ATP 투어 4강, 넥스트 젠 ATP 파이널스 4강</li><li>2026년: 서배너 챌린저 우승, 롤랑가로스 1회전에서 세계 9위 테일러 프리츠(Taylor Fritz) 승리</li></ul><p>ATP 바이오에는 ATP 투어 단식 우승 기록이 없고, 챌린저 결승 전적은 3승 5패로 적혀 있습니다.</p>","playStyle":"<p>공식 자료로 확인되는 경기 특징은 많지 않습니다. 롤랑가로스 공식 페이지가 확인해 주는 것은 오른손잡이라는 점이며, 백핸드를 한 손으로 치는지 두 손으로 치는지는 이번에 연 공식 페이지에 나오지 않습니다. <a href=\"https://www.atptour.com/en/players/nishesh-basavareddy/b0nn/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>는 10대 시절 무릎 수술을 두 번 받았다고 적고 있습니다.</p><h3>경기를 볼 때 기록해 볼 점 (편집부 정리)</h3><ul><li>세트마다 첫 서비스가 들어간 게임과 아닌 게임의 결과를 나눠 적어 보기</li><li>브레이크 포인트에서 어떤 샷으로 포인트가 끝났는지 메모하기</li><li>동호회 경기에서도 같은 표를 써서 내 서비스 게임 결과를 비교해 보기</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"바사바레디 그랜드슬램 단식 최고 성적(롤랑가로스 공식 페이지 기준, 2026년 12월 19일 확인)\" tabindex=\"0\"><table><caption>바사바레디 그랜드슬램 단식 최고 성적(롤랑가로스 공식 페이지 기준, 2026년 12월 19일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">출처</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전(2026년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/47331-n.basavareddy\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전(2026년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/47331-n.basavareddy\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">윔블던</th><td>1회전(2025년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/47331-n.basavareddy\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr><tr><th scope=\"row\">US오픈</th><td>1회전(2025년, 2026년)</td><td><a href=\"https://www.rolandgarros.com/en-us/players/47331-n.basavareddy\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a></td></tr></tbody></table></div><p>호주오픈 본선 데뷔는 2025년 와일드카드였습니다(<a href=\"https://www.atptour.com/en/players/nishesh-basavareddy/b0nn/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>). <a href=\"https://www.atptour.com/en/news/fritz-basavareddy-roland-garros-2026-r1\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 5월 24일)</a>에 따르면 2026년 롤랑가로스에는 미국 와일드카드로 출전해 1회전에서 7번 시드 프리츠를 7-6(5), 7-6(5), 6-7(9), 6-1로 이겼고, 이는 그의 첫 톱10 상대 승리였습니다. 같은 기사는 2000년 잔마이클 갬빌(Jan-Michael Gambill)이 니콜라스 키퍼(Nicolas Kiefer)를 이긴 뒤 롤랑가로스에서 톱10 선수를 이긴 첫 미국 남자 선수라고 적었습니다.</p>","recentForm":"<p><a href=\"https://www.atptour.com/en/news/basavareddy-savannah-challenger-2026-title\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사(2026년 4월 27일)</a>에 따르면 2026년 서배너 챌린저 결승에서 잭 케네디(Jack Kennedy)를 6-3, 6-0으로 이겨 2024년 이후 첫 챌린저 우승을 차지했습니다. 2026년 12월 19일 확인한 <a href=\"https://www.rolandgarros.com/en-us/players/47331-n.basavareddy\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 현재 단식 순위를 109위로 표기합니다(갱신일 표기 없음). 이 페이지에는 2026년 US오픈 1회전 기록도 있습니다.</p>","faq":[{"question":"바사바레디는 왼손잡이인가요?","answer":"아닙니다. 롤랑가로스 공식 선수 페이지는 오른손잡이로 표기합니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 2025년 6월의 99위입니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"롤랑가로스 공식 페이지 기준 2026년 호주오픈과 2026년 롤랑가로스 2회전입니다. 2026년 롤랑가로스 1회전에서 테일러 프리츠를 이긴 것이 첫 톱10 상대 승리였습니다."},{"question":"우승 기록이 있나요?","answer":"ATP 투어 단식 우승은 없습니다. 챌린저 단식에서 2024년 티뷰론, 푸에르토바야르타, 2026년 서배너 우승을 했고, 2022년 US오픈 주니어 복식 우승 기록이 있습니다."}]}
    },
    'soonwoo-kwon': {
        name: '권순우', nameEn: 'Soonwoo Kwon', country: 'South Korea', countryFlag: '🇰🇷', image: '/images/players/soonwoo-kwon.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "경북 상주 출신의 한국 남자 단식 선수입니다. 2021년 아스타나와 2023년 애들레이드 2에서 ATP 투어 단식 타이틀을 땄고, 커리어 최고 순위는 52위입니다(ATP 공식 바이오, 롤랑가로스 공식 선수 페이지). 그랜드슬램 최고 성적은 2021년 롤랑가로스 3회전입니다. ATP는 2026년 5월 그가 군 복무 중 챌린저 대회에 나서고 있다고 전했습니다.",
        detailedProfile: {"oneLineSummary":"2021년 아스타나·2023년 애들레이드에서 ATP 투어 단식 2회 우승한 한국 선수.","whyNotable":"<p>권순우(Soonwoo Kwon)는 경북 상주 출신의 한국 남자 단식 선수입니다(<a href=\"https://www.rolandgarros.com/en-us/players/34679-s.kwon\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>). 오른손잡이이고, 키는 1.80m로 적혀 있습니다. 같은 페이지는 백핸드를 한 손으로 치는지 두 손으로 치는지 적지 않습니다.</p><ul><li>ATP 투어 단식 우승 2회: 2021년 아스타나, 2023년 애들레이드 2(<a href=\"https://www.atptour.com/en/players/soonwoo-kwon/kf17/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>)</li><li>2021년 아스타나 우승으로 2003년 시드니의 이형택 이후 처음 ATP 투어 단식 타이틀을 딴 한국 남자 선수가 됐고, ATP는 오픈 시대 두 번째 한국 남자 ATP 투어 우승자라고 적었습니다(<a href=\"https://www.atptour.com/en/news/soonwoo-kwon-first-time-winner-spotlight-2021-nur-sultan\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2021년 9월 26일</a>).</li><li>2023년 애들레이드 우승 뒤 ATP는 그를 ATP 투어 타이틀을 여러 개 딴 첫 한국 선수라고 소개했습니다(<a href=\"https://www.atptour.com/en/news/bautista-agut-kwon-adelaide-2-2023-saturday-final\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사, 2023년 1월 14일</a>).</li><li>커리어 최고 단식 순위: 52위(ATP 바이오는 2021년 아스타나 우승 뒤 도달했다고 적음, 롤랑가로스 공식 페이지도 최고 52위로 표시)</li></ul>","playStyle":"<p>이 페이지는 권순우의 경기 방식을 점수로 매기지 않습니다. 공식 자료에 나온 사실만 옮깁니다.</p><ul><li><a href=\"https://www.atptour.com/en/players/soonwoo-kwon/kf17/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>: 본인이 가장 좋아하는 코트는 하드코트입니다. 선수의 선호를 적은 것이지 기술 평가가 아닙니다.</li><li><a href=\"https://www.rolandgarros.com/en-us/players/34679-s.kwon\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 페이지</a>: 오른손잡이. 백핸드 형태는 이 페이지가 연 공식 자료에 나오지 않습니다.</li><li><a href=\"https://www.atptour.com/en/news/bautista-agut-kwon-adelaide-2-2023-saturday-final\" target=\"_blank\" rel=\"noopener noreferrer\">2023년 애들레이드 결승 기사</a>: 예선 마지막 라운드에서 졌다가 럭키 루저로 본선에 들어가 우승했고, ATP는 2018년 마르코 체키나토 이후 첫 럭키 루저 투어 우승이라고 적었습니다.</li></ul><h3>경기를 볼 때 확인할 질문 (편집부 정리)</h3><ul><li>3세트 타이브레이크 같은 마지막 고비에서 첫 공을 어디로 보내는가?</li><li>챌린저와 ATP 투어 경기에서 랠리 길이가 어떻게 달라지는가?</li></ul><p>동호회 경기에서는 타이브레이크 포인트마다 내가 어디로 첫 공을 보냈는지 적어 보세요. 관찰 방법 제안이며 권순우의 기술 분석이 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"권순우 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>권순우 그랜드슬램 단식 최고 성적(2026년 12월 19일 확인, 롤랑가로스 공식 선수 페이지 기준)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2회전(2022)</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2021)</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전(2021, 2026)</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전(2020, 2022)</td></tr></tbody></table></div><p><a href=\"https://www.rolandgarros.com/en-us/players/34679-s.kwon\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>의 그랜드슬램 표는 2018~2026년 본선 기록을 보여 줍니다. 위 표는 그 표에서 대회별 최고 성적과 해당 연도를 옮긴 것입니다.</p><h3>성장 과정</h3><ul><li>열 살에 테니스를 시작했고 열여섯 살에 서울로 옮겼습니다(ATP 바이오).</li><li>2019년 요코하마·서울 챌린저 우승, 2021년 비엘라 챌린저 우승(ATP 바이오).</li><li>2021년 이스트본에서 럭키 루저로 4강(ATP 바이오).</li><li>2022년 데이비스컵 파이널스 조별 경기에서 당시 13위 <a href=\"/players/felix-auger-aliassime\">오제알리아심</a>(Auger-Aliassime)을 이겼고, ATP 바이오는 이를 커리어 최대 승리로 적었습니다.</li><li>2023년 2월 도하 대회 뒤 어깨 부상으로 약 6개월 쉬었고 US오픈에서 복귀했습니다(ATP 바이오).</li></ul><p>근거: <a href=\"https://www.atptour.com/en/players/soonwoo-kwon/kf17/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2024년 5월 23일 갱신본).</p>","signatureMatch":{"title":"2023 애들레이드 2 결승 vs 로베르토 바우티스타 아굿","date":"2023년 1월 14일","description":"럭키 루저로 본선에 들어간 권순우가 로베르토 바우티스타 아굿(Roberto Bautista Agut)을 6-4, 3-6, 7-6(4)로 이긴 결승입니다. ATP 기사는 경기 시간을 약 2시간 43분으로 적었고, 3세트 타이브레이크 3-4에서 권순우가 네 포인트를 연달아 따냈다고 전했습니다. 영상을 볼 때는 그 네 포인트에서 랠리가 몇 번 오갔는지 직접 세어 보세요. 이는 독자가 할 기록이며 이 페이지가 계산한 값이 아닙니다.","sourceUrl":"https://www.atptour.com/en/news/bautista-agut-kwon-adelaide-2-2023-saturday-final"},"fanAppeal":"<p>한국 남자 선수의 ATP 투어 단식 우승은 흔하지 않습니다. 2021년 아스타나 기사에서 ATP는 이형택(2003년 시드니) 이후 처음이라고 적었습니다. 같은 세대 한국 선수의 기록은 <a href=\"/players/hyeon-chung\">정현</a>, <a href=\"/players/duckhee-lee\">이덕희</a>, <a href=\"/players/seongchan-hong\">홍성찬</a> 페이지에서 함께 볼 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><ul><li>2026년 5월 11일 <a href=\"https://www.atptour.com/en/news/kwon-wuxi-challenger-2026-title\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>는 권순우가 18개월 군 복무를 하는 중이며, 우시(Wuxi) 챌린저 결승을 6-2, 7-6(2)로 이겨 2026년 세 번째 챌린저 타이틀을 땄다고 적었습니다. 앞선 두 타이틀은 1월 판티엣 1, 4월 광주 챌린저였습니다. 같은 기사에서 본인은 윔블던과 US오픈에 나갈 순위가 확보돼 있다고 말했습니다.</li><li><a href=\"https://www.atptour.com/-/media/files/rankings-and-stats/atp-challenger-tour-media-guide.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 챌린저 투어 2026 자료</a>(2026년 11월 16일 갱신)는 2026년 챌린저 단식 우승 3회, 19승 5패로 적고 있습니다.</li><li><a href=\"https://www.rolandgarros.com/en-us/players/34679-s.kwon\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 2026년 윔블던 2회전을 기록하고, 단식 순위를 140위로 표시합니다(2026년 12월 12일 저장본 기준).</li></ul><p>이 페이지가 연 공식 자료에는 은퇴 발표가 없습니다. 최신 일정과 순위는 ATP 공식 사이트에서 다시 확인하세요.</p>","faq":[{"question":"권순우의 ATP 투어 단식 우승은 몇 번인가요?","answer":"2회입니다. 2021년 아스타나에서 제임스 덕워스(James Duckworth)를, 2023년 애들레이드 2에서 로베르토 바우티스타 아굿을 결승에서 이겼습니다(ATP 공식 바이오와 ATP 기사)."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"52위입니다. ATP 바이오는 2021년 아스타나 우승 뒤 도달했다고 적고, 롤랑가로스 공식 선수 페이지도 최고 52위로 표시합니다. 정확한 날짜는 이 두 자료에 나오지 않습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2021년 롤랑가로스 3회전입니다. 호주오픈은 2022년 2회전, 윔블던은 2021년과 2026년 2회전, US오픈은 2020년과 2022년 2회전이 최고 기록입니다(롤랑가로스 공식 선수 페이지, 2026년 12월 19일 확인)."},{"question":"2026년에는 무엇을 했나요?","answer":"ATP는 2026년 5월 기사에서 그가 18개월 군 복무 중이라고 적었습니다. 같은 해 판티엣 1, 광주, 우시 챌린저에서 우승했고 윔블던 본선 2회전에 올랐습니다."}]}
    },
    'seongchan-hong': {
        name: '홍성찬', nameEn: 'Seongchan Hong', country: 'South Korea', countryFlag: '🇰🇷', image: '/images/players/seongchan-hong.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: '홍성찬은 한국 남자 테니스의 차세대 유망주로, ATP 챌린저 대회에서 활발히 활동하며 투어 진입을 노리는 떠오르는 신성입니다.',
        detailedProfile: {
            oneLineSummary: '한국 남자 테니스의 미래, ATP 투어 진입을 향해 도약하는 차세대 에이스.',
            whyNotable: `
                <div class="highlight-box">
                    <div class="highlight-box-title">🌟 한국 테니스의 넥스트 제너레이션</div>
                    <p>ATP 챌린저 대회에서 꾸준히 성적을 올리며 한국 남자 테니스의 미래를 이끌어갈 선수로 주목받고 있습니다. 공격적인 베이스라인 테니스와 강한 서브가 특징입니다.</p>
                </div>
            `,
            playStyle: `
                <p><strong>"공격형 베이스라이너 (The Aggressive Baseliner)"</strong></p>
                <p>강한 포핸드를 중심으로 공격적인 테니스를 구사합니다. 선배 세대보다 파워풀한 플레이가 특징이며, 서브 능력도 발전하고 있습니다.</p>
            `,
            hexagonStats: [
                { name: '포핸드 (Forehand)', score: 8, description: '공격의 핵심 무기인 강력한 포핸드.' },
                { name: '서브 (Serve)', score: 7.5, description: '한국 선수치고 위력적인 서브.' },
                { name: '체력 (Stamina)', score: 8, description: '젊은 나이답게 풍부한 체력.' },
                { name: '백핸드 (Backhand)', score: 7.5, description: '안정적이며 성장 중인 백핸드.' },
                { name: '멘탈 (Mental)', score: 7, description: '경험이 쌓이며 점점 강해지는 중.' },
                { name: '네트 플레이 (Net Play)', score: 7, description: '다양한 상황 대처 능력 성장 중.' }
            ],
            growthStory: `
                <p>한국 주니어 대회에서 두각을 나타낸 뒤 국제 무대로 진출, 챌린저 대회를 중심으로 경험을 쌓고 있습니다.</p>
                <p>권순우, 정현의 뒤를 잇는 한국 남자 테니스의 차세대 주자로 기대를 모으고 있습니다.</p>
            `,
            recentForm: `
                <p><strong>"챌린저에서 투어로, 도약의 시기"</strong></p>
                <p>ATP 챌린저 대회에서 성적을 올리며 본투어 진입을 위한 랭킹 포인트를 쌓고 있습니다.</p>
            `,
            faq: [
                {
                    question: '홍성찬 선수의 목표는?',
                    answer: 'ATP 본투어 안착과 그랜드슬램 본선 출전이 단기 목표이며, 한국 남자 테니스의 새로운 역사를 쓰는 것이 장기 목표입니다.'
                }
            ]
        }
    },
    'duckhee-lee': {
        name: '이덕희', nameEn: 'Duckhee Lee', country: 'South Korea', countryFlag: '🇰🇷', image: '/images/players/duckhee-lee.png', gender: 'male',
        plays: 'Right-handed', backhand: 'Two-handed',
        longBio: "충북 제천 출신의 한국 남자 선수입니다. ATP 공식 바이오는 두 살 때 청각장애 진단을 받았다고 적고 있으며, ITF는 그가 2019년 윈스턴세일럼 오픈에서 청각장애 선수 최초로 ATP 본선 경기를 이겼다고 소개했습니다. 커리어 최고 순위는 2017년 4월 10일 130위입니다.",
        detailedProfile: {"oneLineSummary":"2019년 윈스턴세일럼에서 청각장애 선수 첫 ATP 본선 승리를 기록한 한국 선수.","whyNotable":"<p>이덕희(Duckhee Lee)는 충북 제천 출신의 한국 남자 선수입니다(<a href=\"https://www.rolandgarros.com/en-us/players/31078-d.lee\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>, <a href=\"https://ausopen.com/players/south-korea/duckhee-lee\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>). 두 페이지 모두 오른손잡이로 적고 있고, 호주오픈 페이지는 키 170cm, 프로 전향 2013년으로 적습니다.</p><ul><li>국제테니스연맹(ITF)은 2019년 9월 30일 <a href=\"https://www.world.tennis/en/news-and-media/articles/duckhee-lee-qa/\" target=\"_blank\" rel=\"noopener noreferrer\">인터뷰 기사</a>에서 그가 2019년 윈스턴세일럼 오픈에서 ATP 본선 경기를 이겨, 청각장애 선수로는 처음으로 ATP 본선 승리를 거두며 역사를 썼다고 소개했습니다.</li><li><a href=\"https://www.atptour.com/en/players/duckhee-lee/le01/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 그가 두 살 때 청각장애(deaf) 진단을 받았다고 적고 있습니다.</li><li>커리어 최고 단식 순위: 130위(2017년 4월 10일, ATP 바이오). 롤랑가로스 공식 페이지도 최고 130위로 표시합니다.</li></ul>","playStyle":"<p>이 페이지는 이덕희의 경기 방식을 점수로 매기거나, 청각장애가 경기에 어떤 영향을 주는지 추측하지 않습니다. 공식 자료에 나온 내용만 옮깁니다.</p><ul><li><a href=\"https://www.atptour.com/en/players/duckhee-lee/le01/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>: 본인이 가장 좋아하는 샷은 포핸드, 코트는 하드코트, 대회는 US오픈입니다. 선수 본인의 선호이지 기술 평가가 아닙니다.</li><li>같은 바이오는 그가 고향과 스페인에서 훈련한다고 적고 있습니다(2017년 6월 29일 갱신본 기준).</li><li><a href=\"https://www.world.tennis/en/news-and-media/articles/duckhee-lee-qa/\" target=\"_blank\" rel=\"noopener noreferrer\">ITF 인터뷰</a>에서 본인은 들을 수 없기 때문에 부모님이 늘 더 큰 사랑을 주었다고 말했습니다. 기사는 극복해야 할 장벽이 많다고도 적었습니다.</li></ul><h3>동호회에서 생각해 볼 점 (편집부 정리)</h3><p>청각장애가 있는 회원과 함께 칠 때는 점수 확인과 인/아웃 판정을 손짓이나 점수판처럼 눈으로 보이는 방법으로 미리 정해 두면 서로 편합니다. 이는 편집부 제안이며 이덕희 선수의 방식을 설명한 것이 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"이덕희 연도별 주요 기록\" tabindex=\"0\"><table><caption>이덕희 주니어·프로 초기 주요 기록(ATP 공식 바이오, 2017년 6월 29일 갱신본)</caption><thead><tr><th scope=\"col\">연도</th><th scope=\"col\">기록</th></tr></thead><tbody><tr><th scope=\"row\">2012</th><td>6~10월 ITF 주니어 대회 5회 우승(30승 1패)</td></tr><tr><th scope=\"row\">2013</th><td>4월 15일, 만 14세에 일본 쓰쿠바 퓨처스 2회전 진출로 첫 ATP 순위 포인트</td></tr><tr><th scope=\"row\">2014</th><td>3월 24일 주니어 랭킹 3위, US오픈 주니어 8강</td></tr><tr><th scope=\"row\">2015</th><td>호주오픈 주니어 8강</td></tr><tr><th scope=\"row\">2016</th><td>7월 11일 첫 200위 진입, 가오슝 챌린저 첫 결승 진출, ITF 퓨처스 3회 우승(고후, 가루이자와, 룽옌)</td></tr><tr><th scope=\"row\">2017</th><td>데이비스컵에서 투어 레벨 단식 데뷔, 4월 10일 커리어 최고 130위</td></tr></tbody></table></div><p>근거: <a href=\"https://www.atptour.com/en/players/duckhee-lee/le01/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>. 일곱 살 때 테니스를 치던 사촌을 따라 운동을 시작했다고 적혀 있습니다. 바이오는 2017년 6월 이후 기록을 담고 있지 않습니다.</p><p>그랜드슬램은 롤랑가로스·호주오픈 공식 선수 페이지 어디에도 본선 경기 기록이 표시되지 않습니다. ATP 바이오에 따르면 2017년 호주오픈에서는 예선 3라운드에서 졌습니다.</p>","fanAppeal":"<p>이덕희의 기록은 숫자보다 의미로 기억되는 경우가 많습니다. ITF가 '역사를 썼다'고 표현한 2019년 윈스턴세일럼 승리가 대표적입니다. 같은 세대 한국 선수는 <a href=\"/players/soonwoo-kwon\">권순우</a>, <a href=\"/players/seongchan-hong\">홍성찬</a>, <a href=\"/players/hyeon-chung\">정현</a> 페이지에서 볼 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 19일.</strong></p><p><a href=\"https://ausopen.com/players/south-korea/duckhee-lee\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 2026년 12월 9일(멜버른 시간) 갱신 기준 단식 1623위, 복식 1269위로 표시합니다. 이 페이지가 연 공식 자료에는 은퇴 발표가 없지만, 2019년 이후의 경기 기록을 정리한 공식 자료도 찾지 못해 최근 경기 결과는 적지 않았습니다. 최신 기록은 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"이덕희가 2019년에 남긴 기록은 무엇인가요?","answer":"ITF는 2019년 9월 기사에서 그가 윈스턴세일럼 오픈에서 ATP 본선 경기를 이겨 청각장애 선수 최초의 ATP 본선 승리를 거뒀다고 소개했습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오 기준 130위이며, 2017년 4월 10일에 도달했습니다. 롤랑가로스 공식 선수 페이지도 최고 130위로 표시합니다."},{"question":"어떤 우승 기록이 있나요?","answer":"ATP 바이오에 따르면 2016년 고후·가루이자와(일본), 룽옌(중국) ITF 퓨처스 대회에서 우승했고, 2012년에는 ITF 주니어 대회에서 5회 우승했습니다. ATP 투어와 챌린저 단식 타이틀은 바이오에 없습니다."}]}
    },
    "learner-tien": {
        name: "러너 티엔",
        nameEn: "Learner Tien",
        country: "United States",
        countryFlag: "🇺🇸",
        gender: "male",
        plays: "Left-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "미국의 왼손잡이 ATP 선수입니다. 2025년 메스와 2026년 제네바에서 ATP 투어 타이틀을 땄고, 2025년 넥스트 젠 ATP 파이널스에서 우승했습니다. 그랜드슬램 최고 성적은 2026년 호주오픈 8강이며, ATP 바이오는 커리어 최고 순위를 12위(2026년 8월)로 적고 있습니다.",
        detailedProfile: {"oneLineSummary":"2025 넥스트 젠 ATP 파이널스 우승, 2026 호주오픈 8강에 오른 미국의 왼손잡이 선수.","whyNotable":"<p>러너 티엔(Learner Tien)은 미국의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/49322-l.tien\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 미국 캘리포니아주 어바인, 키를 1.80m, 주로 쓰는 손을 왼손으로 적고 있습니다. 생년월일은 이 페이지가 연 공식 자료에 나오지 않아 적지 않았습니다.</p><p>주목할 기록은 다음과 같습니다(<a href=\"https://www.atptour.com/en/players/learner-tien/t0ha/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>, 2026년 8월 26일 갱신본 기준).</p><ul><li>2025년 메스(Metz)에서 첫 ATP 투어 타이틀, 2026년 제네바에서 두 번째 ATP 투어 타이틀</li><li>2025년 넥스트 젠 ATP 파이널스 우승. ATP 바이오는 이 대회 첫 왼손잡이 챔피언이라고 적고 있습니다. 2024년 같은 대회에서는 결승에 올랐습니다.</li><li>2026년 호주오픈 8강, 첫 그랜드슬램 8강</li><li>커리어 최고 순위 12위(2026년 8월, ATP 바이오 표기. 날짜는 월까지만 나옵니다)</li></ul><p>현재 순위는 매주 바뀌고, 이 페이지는 ATP 순위 페이지를 직접 열어 확인하지 못했으므로 적지 않았습니다. 이 페이지의 외부 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 티엔의 경기 방식을 점수로 매기지 않습니다. 공식 자료에서 확인한 내용만 옮깁니다.</p><ul><li><a href=\"https://www.rolandgarros.com/en-us/players/49322-l.tien\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 프로필</a>: 왼손잡이. 백핸드를 한 손으로 치는지 두 손으로 치는지는 이 프로필에 나오지 않습니다.</li><li><a href=\"https://www.atptour.com/en/players/learner-tien/t0ha/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>: 본인이 꼽은 가장 좋아하는 샷은 백핸드, 가장 좋아하는 코트는 하드코트입니다. 이는 선수 본인의 선호를 적은 것이지 기술 평가가 아닙니다.</li><li><a href=\"https://www.atptour.com/en/news/tien-khachanov-us-open-2026-r4\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2026 US오픈 4회전 기사</a>에서 상대였던 카렌 하차노프는 티엔이 코트 바깥까지 밀려나서도 받아 내는 플레이를 좋아해 경기가 매우 힘들었다는 취지로 말했습니다. 한 경기 상대 선수의 평가입니다.</li></ul><h3>경기를 볼 때 확인할 질문 (편집부 정리)</h3><ul><li>왼손 포핸드 크로스가 오른손잡이 상대의 백핸드 쪽으로 몇 번 이어지는가?</li><li>코트 바깥으로 밀린 뒤 다음 공을 어디로 보내 랠리를 되돌리는가?</li><li>5세트 경기 후반에 랠리 길이가 달라지는가?</li></ul><p>동호회 경기에서 왼손잡이 상대를 만나면 내 백핸드 쪽으로 오는 크로스 공을 몇 번 받았는지 세어 보는 것부터 시작해 보세요. 이는 관찰 방법의 제안이며 티엔의 기술 분석이 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"러너 티엔 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>러너 티엔 그랜드슬램 단식 최고 성적(2026년 12월 18일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>8강(2026)</td><td>롤랑가로스 공식 프로필, ATP 바이오</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2026)</td><td>롤랑가로스 공식 프로필·기사</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전(2025, 2026)</td><td>롤랑가로스 공식 프로필, 2026 윔블던 대진표</td></tr><tr><th scope=\"row\">US오픈</th><td>4회전(2026)</td><td>롤랑가로스 공식 프로필, 2026 US오픈 대진표</td></tr></tbody></table></div><p>롤랑가로스 공식 프로필의 그랜드슬램 표는 2022~2026년을 보여 줍니다. US오픈은 2022·2023·2024·2025년 모두 1회전이었고, 2026년 4회전이 최고 기록입니다. 롤랑가로스는 2025년 1회전, 2026년 3회전이었으며 2026년 3회전에서 플라비오 코볼리에게 2-6, 2-6, 3-6으로 졌습니다(<a href=\"https://www.rolandgarros.com/en-us/article/2026-edition-r3-cobolli-tien\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 기사</a>).</p><h3>주니어에서 투어까지</h3><ul><li>2023년 호주오픈 남자 주니어 단식 결승 진출(결승 상대 알렉산더 블록스), 같은 대회 주니어 복식 우승</li><li>2023년 US오픈 남자 주니어 단식 결승 진출(결승 상대 주앙 폰세카)</li><li>ITF M15 대회 우승 4회(샌디에이고 2회, 랜초샌타페이, 레이크우드), 첫 챌린저 우승은 블룸필드힐스</li><li>ATP 250 메스(2025), 제네바(2026) 우승</li></ul><p>근거: <a href=\"https://www.atptour.com/en/players/learner-tien/t0ha/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>. 바이오는 각 ITF·챌린저 우승의 연도를 모두 적지는 않아, 연도가 없는 항목은 연도를 비워 두었습니다.</p>","signatureMatch":{"title":"2026 US오픈 4회전 vs 카렌 하차노프","date":"2026년 9월","description":"14번 시드였던 티엔이 하차노프에게 5-7, 6-4, 7-6(6), 1-6, 4-6으로 진 경기입니다. ATP 기사는 경기 시간을 3시간 50분으로 적었고, 몸싸움 같은 접전이었다고 표현했습니다. 패배했지만 티엔의 US오픈 최고 성적(4회전)이 나온 대회입니다. 영상을 볼 때는 3세트 타이브레이크와 4세트 이후 티엔의 첫 서브 뒤 랠리가 어떻게 달라지는지 직접 기록해 보세요. 이 기록은 독자가 할 항목이며 이 페이지가 계산한 값이 아닙니다.","sourceUrl":"https://www.atptour.com/en/news/tien-khachanov-us-open-2026-r4"},"fanAppeal":"<p>티엔과 <a href=\"/players/alexander-blockx\">알렉산더 블록스</a>는 주니어 시절부터 이어진 맞대결 이야기가 있습니다. ATP 바이오에 따르면 2023년 호주오픈 주니어 결승에서는 블록스가 이겼고, 2025년 넥스트 젠 ATP 파이널스 결승에서는 티엔이 이겼습니다. 두 선수의 페이지를 함께 보면 같은 세대 선수가 투어에 자리 잡는 과정을 비교할 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>2026년 시즌 그랜드슬램 결과는 호주오픈 8강, 롤랑가로스 3회전, 윔블던 2회전(1회전 달리보르 스브르치나 상대 승리, 2회전 예선 통과자 로만 사피울린에게 패, <a href=\"https://www.wimbledon.com/en_GB/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 윔블던 대진표</a>), US오픈 4회전(<a href=\"https://www.usopen.org/en_US/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 US오픈 대진표</a>)입니다. 이 페이지가 확인한 가장 최근 공식 경기 기록은 2026년 9월 US오픈 4회전입니다. 그 뒤 일정과 현재 순위는 ATP 공식 사이트에서 다시 확인하세요.</p>","faq":[{"question":"러너 티엔은 왼손잡이인가요?","answer":"네. 롤랑가로스 공식 선수 프로필은 왼손잡이로 적고 있습니다. 백핸드를 한 손으로 치는지 두 손으로 치는지는 이 페이지가 확인한 공식 자료에 나오지 않습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2026년 호주오픈 8강입니다. 롤랑가로스는 2026년 3회전, 윔블던은 2025년과 2026년 2회전, US오픈은 2026년 4회전이 최고 기록입니다(2026년 12월 18일 확인)."},{"question":"넥스트 젠 ATP 파이널스 성적은 어땠나요?","answer":"ATP 바이오에 따르면 2024년 결승에 올랐고 2025년에 우승했습니다. 2025년 결승 상대는 알렉산더 블록스였습니다."}]},
    },
    "juncheng-shang": {
        name: "상쥔청",
        nameEn: "Juncheng Shang",
        country: "China",
        countryFlag: "🇨🇳",
        gender: "male",
        plays: "Left-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "중국의 왼손잡이 ATP 선수입니다. 2024년 청두에서 첫 ATP 투어 타이틀을 땄고, ATP 바이오는 커리어 최고 순위를 47위(2024년 10월)로 적고 있습니다. 그랜드슬램 최고 성적은 2024년 호주오픈과 US오픈 3회전입니다.",
        detailedProfile: {"oneLineSummary":"2024 청두에서 첫 ATP 투어 타이틀을 따고 커리어 최고 47위에 오른 중국의 왼손잡이 선수.","whyNotable":"<p>상쥔청(Juncheng Shang)은 중국의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/47153-j.shang\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 중국 베이징, 키를 1.80m, 주로 쓰는 손을 왼손으로 적고 있습니다.</p><p><a href=\"https://www.atptour.com/en/players/juncheng-shang/s0re/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신본)가 적은 주요 기록은 다음과 같습니다.</p><ul><li>2024년 청두 대회에서 첫 ATP 투어 타이틀(바이오는 당시 19위 로렌초 무세티를 이긴 기록을 함께 적음)</li><li>2024년 5월 100위 안에 진입. 바이오는 중국 10대 선수로는 처음이라고 적고 있습니다.</li><li>2024년 호주오픈 3회전. 바이오는 오픈 시대 중국 남자 선수로는 처음이라고 적고 있습니다.</li><li>커리어 최고 47위(2024년 10월)</li><li>2024년 넥스트 젠 ATP 파이널스 출전 자격 획득</li></ul><p>현재 순위는 ATP 순위 페이지를 직접 열어 확인하지 못해 적지 않았습니다. 이 페이지의 외부 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 상쥔청의 경기 방식을 점수로 매기지 않습니다. 공식 자료로 확인한 사실은 왼손잡이라는 점(롤랑가로스 공식 프로필)뿐이며, 백핸드 유형과 구체적인 전술 특징은 이 페이지가 연 공식 자료에 나오지 않습니다. 근거 없는 설명을 덧붙이지 않기 위해 경기 방식 서술은 생략했습니다.</p><h3>경기를 볼 때 확인할 질문 (편집부 정리)</h3><ul><li>왼손 포핸드를 상대 백핸드 쪽으로 몇 번 연속 보내는가?</li><li>짧은 공이 왔을 때 바로 마무리하려 하는가, 한 번 더 랠리를 이어 가는가?</li><li>하드코트와 다른 코트에서 랠리 길이가 달라지는가?</li></ul><p>직접 본 경기에서 이 세 가지를 표로 적어 두면, 기사나 해설에 기대지 않고 선수의 패턴을 비교할 수 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"상쥔청 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>상쥔청 그랜드슬램 단식 최고 성적(2026년 12월 18일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전(2024)</td><td>롤랑가로스 공식 프로필, ATP 바이오</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전(2023)</td><td>롤랑가로스 공식 프로필</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전(2024)</td><td>롤랑가로스 공식 프로필</td></tr><tr><th scope=\"row\">US오픈</th><td>3회전(2024)</td><td>롤랑가로스 공식 프로필</td></tr></tbody></table></div><p>롤랑가로스 공식 프로필의 표는 2023~2026년을 보여 줍니다. 2023년 호주오픈에서는 예선을 거쳐 1회전에서 오테를 이기고 첫 투어 레벨 승리를 거뒀습니다(ATP 바이오).</p><h3>연도별 주요 기록</h3><ul><li>2022년: 리우데자네이루에서 와일드카드로 ATP 투어 데뷔, 렉싱턴에서 첫 챌린저 타이틀</li><li>2023년: 호주오픈 예선 통과 후 첫 투어 레벨 승리</li><li>2024년: 홍콩에서 첫 ATP 투어 4강, 애틀랜타에서 두 번째 4강, 5월 100위 진입, 청두에서 첫 ATP 투어 타이틀, 10월 커리어 최고 47위</li><li>2025년: 상하이 마스터스 1000 3회전(당시 10위 카렌 하차노프에게 승리)</li></ul><p>근거: <a href=\"https://www.atptour.com/en/players/juncheng-shang/s0re/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>.</p>","signatureMatch":{"title":"2024 청두 대회, 첫 ATP 투어 타이틀","date":"2024년","description":"ATP 바이오는 상쥔청이 2024년 청두에서 첫 ATP 투어 타이틀을 땄고, 이 대회에서 당시 19위 로렌초 무세티를 이겼다고 적고 있습니다. 바이오에는 결승 상대와 스코어가 나오지 않아 이 페이지도 적지 않았습니다. 같은 해 10월 그는 커리어 최고 47위에 올랐습니다. 아래 링크는 ATP 공식 바이오입니다.","sourceUrl":"https://www.atptour.com/en/players/juncheng-shang/s0re/bio"},"fanAppeal":"<p>같은 중국 선수 <a href=\"/players/yunchaokete-bu\">부윈차오커터</a>와 함께 보면 2024년 전후 중국 남자 테니스 선수들이 ATP 투어에 올라온 과정을 비교할 수 있습니다. 두 선수의 커리어 최고 순위와 첫 투어 성과는 각자의 ATP 바이오에 적힌 대로 옮겼습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>롤랑가로스 공식 프로필에 따르면 2026년 그랜드슬램 결과는 호주오픈 2회전, US오픈 1회전이며, 롤랑가로스와 윔블던 기록은 없습니다. <a href=\"https://www.usopen.org/en_US/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 US오픈 대진표</a>에서는 1회전에서 마르코 트룽헬리티에게 졌습니다. 이 페이지가 확인한 가장 최근 공식 경기 기록은 2026년 8~9월 US오픈 1회전입니다. 롤랑가로스·윔블던에 나오지 않은 이유는 이 페이지가 연 공식 자료에 나오지 않아 적지 않았습니다. 최신 일정과 순위는 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"상쥔청과 상 쥔청은 같은 선수인가요?","answer":"네. 중국의 Juncheng Shang(Shang Juncheng) 선수를 가리킵니다. 이 페이지는 '상쥔청'으로 적습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오에 따르면 47위이며, 2024년 10월에 기록했습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2024년 호주오픈과 2024년 US오픈 3회전입니다. 윔블던은 2024년 2회전, 롤랑가로스는 2023년 1회전이 최고 기록입니다(롤랑가로스 공식 프로필, 2026년 12월 18일 확인)."}]},
    },
    "yunchaokete-bu": {
        name: "부윈차오커터",
        nameEn: "Yunchaokete Bu",
        country: "China",
        countryFlag: "🇨🇳",
        gender: "male",
        plays: "Right-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "중국의 오른손잡이 ATP 선수입니다. 2024년 항저우와 베이징에서 ATP 투어 4강에 올랐고, ATP 바이오는 커리어 최고 순위를 64위(2025년 4월), 챌린저 타이틀을 5개로 적고 있습니다. 그랜드슬램 최고 성적은 2026년 US오픈 2회전입니다.",
        detailedProfile: {"oneLineSummary":"2024 베이징 ATP 500 4강에 오르고 커리어 최고 64위를 기록한 중국 선수.","whyNotable":"<p>부윈차오커터(Yunchaokete Bu)는 중국의 ATP 선수입니다. <a href=\"https://www.atptour.com/en/players/yunchaokete-bu/y09v/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 그의 전체 이름이 부윈차오커터(Buyunchaokete)이며 '부(Bu)' 또는 미국식 이름 '버트(Bert)'로 불린다고 적고 있습니다. <a href=\"https://www.rolandgarros.com/en-us/players/42302-y.bu\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 중국 신장, 키를 1.85m, 주로 쓰는 손을 오른손으로 적고 있습니다.</p><p>ATP 바이오(2026년 9월 1일 갱신본)의 주요 기록은 다음과 같습니다.</p><ul><li>2024년 항저우와 베이징에서 ATP 투어 4강. 항저우 4강은 중국 선수끼리 맞붙은 첫 ATP 투어 4강(장즈전에게 패), 베이징 4강에서는 당시 1위 야닉 시너에게 졌습니다.</li><li>베이징 4강으로 가는 길에 당시 6위 안드레이 루블료프에게 승리</li><li>2024년 9월 100위 안에 진입, 커리어 최고 64위(2025년 4월)</li><li>챌린저 우승 5회: 서울(2023), 우시·그랜비(2024), 버밍엄·일클리(2026)</li></ul><p>ATP 투어 단식 타이틀은 바이오에 없습니다. 현재 순위는 ATP 순위 페이지를 열어 확인하지 못해 적지 않았습니다.</p>","playStyle":"<p>이 페이지는 부윈차오커터의 경기 방식을 점수로 매기지 않습니다. 공식 자료로 확인한 사실은 오른손잡이(롤랑가로스 공식 프로필)라는 점과, ATP 바이오에 적힌 본인 선호뿐입니다. 바이오는 그가 가장 좋아하는 샷을 포핸드로 적고 있습니다. 이는 본인의 선호이며 기술 평가가 아닙니다. 백핸드 유형은 이 페이지가 연 공식 자료에 나오지 않습니다.</p><h3>경기를 볼 때 확인할 질문 (편집부 정리)</h3><ul><li>랠리 중 포핸드로 돌아서서 치는 공이 얼마나 되는가?</li><li>상위 랭커를 상대로 한 경기와 비슷한 순위 선수와의 경기에서 랠리 길이가 다른가?</li></ul>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"부윈차오커터 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>부윈차오커터 그랜드슬램 단식 최고 성적(2026년 12월 18일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전(2025, 2026)</td><td>롤랑가로스 공식 프로필</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전(2025)</td><td>롤랑가로스 공식 프로필</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전(2025)</td><td>롤랑가로스 공식 프로필</td></tr><tr><th scope=\"row\">US오픈</th><td>2회전(2026)</td><td>롤랑가로스 공식 프로필, 2026 US오픈 대진표</td></tr></tbody></table></div><p>롤랑가로스 공식 프로필의 표는 2024~2026년을 보여 줍니다. US오픈은 2024·2025년 1회전, 2026년에는 럭키 루저로 본선에 올라 2회전까지 갔습니다(<a href=\"https://www.usopen.org/en_US/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 US오픈 대진표</a>).</p><h3>연도별 주요 기록</h3><ul><li>2019년: 호주오픈 주니어 단식 3회전(홀게르 루네에게 승리). 주니어 최고 5위</li><li>2022년: 1월 첫 ATP 랭킹 포인트, 데이비스컵으로 투어 레벨 데뷔</li><li>2023년: 서울 챌린저 우승, 상하이 마스터스 와일드카드로 ATP 투어 데뷔해 1회전에서 미오미르 케츠마노비치에게 승리</li><li>2024년: 우시·그랜비 챌린저 우승, 항저우·베이징 4강, 9월 100위 진입</li><li>2025년: 4월 커리어 최고 64위</li><li>2026년: 버밍엄·일클리 챌린저 우승</li></ul><p>근거: <a href=\"https://www.atptour.com/en/players/yunchaokete-bu/y09v/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>. 바이오는 챌린저 통산 91승 46패, 결승 5승 5패로 적고 있습니다.</p>","signatureMatch":{"title":"2024 베이징 ATP 500 4강 진출","date":"2024년","description":"ATP 바이오에 따르면 부윈차오커터는 2024년 베이징 대회에서 당시 6위 안드레이 루블료프를 이기고 4강에 올랐고, 4강에서 당시 1위 야닉 시너에게 졌습니다. 같은 해 항저우에서도 4강에 올랐습니다. 바이오에는 각 경기의 스코어가 나오지 않아 이 페이지도 적지 않았습니다. 아래 링크는 ATP 공식 바이오입니다.","sourceUrl":"https://www.atptour.com/en/players/yunchaokete-bu/y09v/bio"},"fanAppeal":"<p>한국 팬에게는 접점이 있습니다. ATP 바이오가 첫 번째로 적은 챌린저 우승이 2023년 서울 대회입니다. 같은 중국 선수 <a href=\"/players/juncheng-shang\">상쥔청</a>의 페이지와 함께 보면 두 선수가 ATP 투어에 자리 잡은 시기와 방식을 비교할 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>ATP 바이오에 따르면 2026년에는 버밍엄과 일클리 챌린저에서 우승했습니다. 롤랑가로스 공식 프로필의 2026년 그랜드슬램 기록은 호주오픈 1회전, US오픈 2회전입니다. 이 페이지가 확인한 가장 최근 공식 경기 기록은 2026년 US오픈 2회전입니다. 최신 일정과 순위는 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"이름을 어떻게 불러야 하나요?","answer":"ATP 공식 바이오는 전체 이름을 Buyunchaokete로 적고, '부(Bu)' 또는 미국식 이름 '버트(Bert)'로 불린다고 소개합니다. 이 페이지는 '부윈차오커터'로 적습니다."},{"question":"ATP 투어 우승 기록이 있나요?","answer":"2026년 12월 18일 확인한 ATP 바이오에는 ATP 투어 단식 타이틀이 없습니다. 최고 성적은 2024년 항저우와 베이징 4강이며, 챌린저에서는 5번 우승했습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오에 따르면 64위이며, 2025년 4월에 기록했습니다."}]},
    },
    "ethan-quinn": {
        name: "이선 퀸",
        nameEn: "Ethan Quinn",
        country: "United States",
        countryFlag: "🇺🇸",
        gender: "male",
        plays: "Right-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "미국의 오른손잡이 ATP 선수입니다. 조지아대학교 소속으로 2023년 NCAA 단식에서 우승했고, 2026년 3월 피닉스 챌린저 175에서 우승했습니다. 그랜드슬램 최고 성적은 2025년 롤랑가로스와 2026년 호주오픈 3회전이며, ATP 바이오는 커리어 최고 순위를 48위(2026년 4월)로 적고 있습니다.",
        detailedProfile: {"oneLineSummary":"2023 NCAA 단식 챔피언 출신으로 2026 피닉스 챌린저 175에서 우승한 미국 선수.","whyNotable":"<p>이선 퀸(Ethan Quinn)은 미국의 ATP 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/48134-e.quinn\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 출생지를 미국 캘리포니아주 프레즈노, 키를 1.90m, 주로 쓰는 손을 오른손으로 적고 있습니다.</p><p><a href=\"https://www.atptour.com/en/players/ethan-quinn/q02l/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 5월 22일 갱신본)의 주요 기록은 다음과 같습니다.</p><ul><li>조지아대학교에 2022년 1월 조기 입학, 2023년 NCAA 단식 우승으로 US오픈 본선 와일드카드 획득</li><li>2024년 샴페인 챌린저에서 한 세트도 내주지 않고 첫 챌린저 우승</li><li>2025년 6월 100위 진입, 롤랑가로스 3회전</li><li>2026년 호주오픈 3회전, 피닉스 챌린저 우승</li><li>커리어 최고 48위(2026년 4월)</li></ul><p>현재 순위는 ATP 순위 페이지를 열어 확인하지 못해 적지 않았습니다. 이 페이지의 외부 링크는 새 창에서 열립니다.</p>","playStyle":"<p>이 페이지는 이선 퀸의 경기 방식을 점수로 매기지 않습니다. 공식 자료로 확인한 사실은 오른손잡이(롤랑가로스 공식 프로필)라는 점입니다. 백핸드 유형은 이 페이지가 연 공식 자료에 나오지 않습니다.</p><p><a href=\"https://www.atptour.com/en/news/quinn-phoenix-challenger-2026-title\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2026 피닉스 챌린저 우승 기사</a>는 그가 이 대회에서 치른 타이브레이크 6번 가운데 5번을 이겼다고 적었습니다. 타이브레이크에서 무엇을 생각하느냐는 질문에 퀸은 \"그냥 크게 치는 것(Just to play big)\"이라고 답했습니다. 한 대회의 기록과 본인 발언이며, 그의 경기 전체를 대표한다고 볼 근거는 없습니다.</p><h3>경기를 볼 때 확인할 질문 (편집부 정리)</h3><ul><li>타이브레이크에서 첫 공을 치는 방식이 다른 게임과 다른가?</li><li>4:4 이후 게임에서 랠리 길이가 줄어드는가?</li></ul><p>동호회 경기에서도 타이브레이크 점수만 따로 적어 두면, 내가 압박 상황에서 어떻게 치는지 확인할 수 있습니다(편집부 제안).</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"이선 퀸 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>이선 퀸 그랜드슬램 단식 최고 성적(2026년 12월 18일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>3회전(2026)</td><td>롤랑가로스 공식 프로필, ATP 바이오</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>3회전(2025)</td><td>롤랑가로스 공식 프로필, ATP 바이오</td></tr><tr><th scope=\"row\">윔블던</th><td>2회전(2025, 2026)</td><td>롤랑가로스 공식 프로필, 2025·2026 윔블던 대진표</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전(2023, 2025)</td><td>롤랑가로스 공식 프로필</td></tr></tbody></table></div><p>롤랑가로스 공식 프로필의 표는 2023·2025·2026년 행을 보여 줍니다. ATP 바이오에 따르면 2025년 롤랑가로스 3회전은 당시 17위 그리고르 디미트로프의 기권으로 얻은 승리를 거쳐 오른 것이고, 2026년 호주오픈 3회전은 후베르트 후르카치를 이기고 오른 것입니다. 2022년 US오픈에서는 예선에 와일드카드로 나섰습니다.</p><h3>연도별 주요 기록</h3><ul><li>2022년: USTA 18세 이하 전국선수권 단식 결승 진출·복식 우승</li><li>2023년: NCAA 단식 우승, ITA 단·복식 올아메리칸, SEC 올해의 신인. 뉴포트에서 와일드카드로 첫 ATP 승리(당시 434위)</li><li>2024년: 샴페인 챌린저 우승</li><li>2025년: 202위로 시작해 6월 100위 진입. ATP 바이오는 투어 레벨 대회 예선 통과 9회로 전체 선수 중 가장 많았다고 적고 있습니다.</li><li>2026년: 호주오픈 3회전, 피닉스 챌린저 175 우승, 4월 커리어 최고 48위</li></ul><p>근거: <a href=\"https://www.atptour.com/en/players/ethan-quinn/q02l/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>.</p>","signatureMatch":{"title":"2026 피닉스 챌린저 175 결승 vs 마르코스 히론","date":"2026년 3월","description":"ATP 기사에 따르면 8번 시드였던 이선 퀸이 같은 미국의 마르코스 히론을 7-6(1), 4-6, 7-5로 이기고 우승했습니다. 기사는 이 대회를 ATP 챌린저 175 등급으로 소개했고, 그가 대회에서 치른 타이브레이크 6번 중 5번을 이겼다고 적었습니다. 영상을 볼 때는 1세트 타이브레이크에서 퀸이 첫 두 포인트를 어떻게 풀었는지 직접 기록해 보세요. 이는 독자가 할 기록이며 이 페이지가 계산한 값이 아닙니다.","sourceUrl":"https://www.atptour.com/en/news/quinn-phoenix-challenger-2026-title"},"fanAppeal":"<p>미국 대학 테니스(NCAA)를 거쳐 프로로 온 경로가 이 선수의 특징입니다. ATP 바이오에 따르면 2023년 NCAA 단식 우승이 US오픈 본선 와일드카드로 이어졌고, 같은 해 뉴포트에서 첫 ATP 승리를 거뒀습니다. 대학 진학과 프로 전향 사이에서 고민하는 주니어 선수와 부모에게 참고가 될 만한 공식 기록입니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>롤랑가로스 공식 프로필의 2026년 그랜드슬램 기록은 호주오픈 3회전, 롤랑가로스 1회전, 윔블던 2회전입니다. <a href=\"https://www.wimbledon.com/en_GB/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 윔블던 대진표</a>에서는 1회전에서 14번 시드 루치아노 다르데리를 넘어 2회전에 올랐습니다. <a href=\"https://www.usopen.org/en_US/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 US오픈 본선 대진표</a>에는 이름이 없습니다. 이 페이지가 확인한 가장 최근 그랜드슬램 출전은 2026년 윔블던 2회전입니다. US오픈에 나오지 않은 이유는 이 페이지가 연 공식 자료에 나오지 않아 적지 않았습니다. 최신 일정과 순위는 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"이선 퀸은 대학을 나왔나요?","answer":"ATP 공식 바이오에 따르면 조지아대학교에 2022년 1월 조기 입학했고, 2023년 NCAA 단식 챔피언이 됐습니다. 졸업 여부는 바이오에 나오지 않습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2025년 롤랑가로스와 2026년 호주오픈 3회전입니다. 윔블던은 2025·2026년 2회전, US오픈은 1회전이 최고 기록입니다(롤랑가로스 공식 프로필, 2026년 12월 18일 확인)."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오에 따르면 48위이며, 2026년 4월에 기록했습니다."}]},
    },
    "alexander-blockx": {
        name: "알렉산더 블록스",
        nameEn: "Alexander Blockx",
        country: "Belgium",
        countryFlag: "🇧🇪",
        gender: "male",
        plays: "Right-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "벨기에의 오른손잡이 ATP 선수입니다. 2023년 호주오픈 주니어 단식에서 우승했고, 2026년 마드리드 마스터스 1000 4강과 US오픈 8강에 올랐습니다. ATP 바이오는 커리어 최고 순위를 32위(2026년 7월)로 적고 있습니다.",
        detailedProfile: {"oneLineSummary":"2023 호주오픈 주니어 챔피언으로 2026 마드리드 4강과 US오픈 8강에 오른 벨기에 선수.","whyNotable":"<p>알렉산더 블록스(Alexander Blockx)는 벨기에의 ATP 선수입니다. <a href=\"https://www.atptour.com/en/players/alexander-blockx/b0pg/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>는 그가 앤트워프에서 태어났다고 적고, <a href=\"https://www.rolandgarros.com/fr-fr/players/47993-a.blockx\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 프로필</a>은 키를 1.93m, 주로 쓰는 손을 오른손으로 적고 있습니다.</p><p>ATP 바이오(2026년 8월 27일 갱신본)와 ATP 기사의 주요 기록은 다음과 같습니다.</p><ul><li>2023년 호주오픈 남자 주니어 단식 우승(결승 상대 러너 티엔)</li><li>2025년 넥스트 젠 ATP 파이널스 결승 진출(러너 티엔에게 패)</li><li>2026년 마드리드 마스터스 1000 4강. 바이오는 당시 5위 펠릭스 오제알리아심과 디펜딩 챔피언 카스페르 루드를 이겼고, 다비드 고팽·크리스토프 로쿠스에 이어 세 번째 벨기에 마스터스 1000 4강 진출자라고 적고 있습니다.</li><li>2026년 에스토릴에서 첫 ATP 투어 결승 진출, 커리어 최고 32위(2026년 7월)</li><li>2026년 US오픈 8강(<a href=\"https://www.atptour.com/en/news/blockx-cerundolo-us-open-2026-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>)</li></ul><p>ATP 투어 단식 타이틀은 바이오에 없습니다. 현재 순위는 ATP 순위 페이지를 열어 확인하지 못해 적지 않았습니다.</p>","playStyle":"<p>이 페이지는 블록스의 경기 방식을 점수로 매기지 않습니다. 공식 자료로 확인한 사실은 오른손잡이(롤랑가로스 공식 프로필)라는 점입니다. 백핸드 유형은 이 페이지가 연 공식 자료에 나오지 않습니다.</p><p><a href=\"https://www.atptour.com/en/news/blockx-cerundolo-us-open-2026-monday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP의 2026 US오픈 4회전 기사</a>는 그가 마지막 고비에서 깊은 공으로 프란시스코 세룬돌로의 베이스라인 실수를 끌어냈고, 위너 36개를 기록했으며, 맞은 브레이크 포인트 17개 가운데 14개를 지켰다고 적었습니다. 한 경기의 기록이며, 그의 경기 전체를 대표한다고 볼 근거는 없습니다.</p><h3>경기를 볼 때 확인할 질문 (편집부 정리)</h3><ul><li>브레이크 포인트에서 첫 공의 깊이가 평소와 다른가?</li><li>세트 후반에 랠리 공의 깊이가 달라지는가?</li></ul><p>동호회 경기에서도 브레이크 포인트를 몇 번 맞았고 몇 번 지켰는지만 따로 적어 보면, 압박 상황의 내 선택을 돌아볼 수 있습니다(편집부 제안).</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"알렉산더 블록스 그랜드슬램 최고 성적\" tabindex=\"0\"><table><caption>알렉산더 블록스 그랜드슬램 단식 최고 성적(2026년 12월 18일 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">최고 성적(연도)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전(2026)</td><td>롤랑가로스 공식 프로필, ATP 바이오</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2회전(2026)</td><td>롤랑가로스 공식 프로필</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전(2026)</td><td>롤랑가로스 공식 프로필, 2026 윔블던 대진표</td></tr><tr><th scope=\"row\">US오픈</th><td>8강(2026)</td><td>롤랑가로스 공식 프로필, ATP 기사</td></tr></tbody></table></div><p>ATP 바이오에 따르면 2026년 호주오픈이 그의 그랜드슬램 본선 데뷔였고, 럭키 루저로 본선에 올랐습니다. 롤랑가로스 공식 프로필에는 2026년 이전 그랜드슬램 단식 본선 기록이 없습니다. 2026년 윔블던 1회전 상대는 2번 시드 알렉산더 즈베레프였습니다(<a href=\"https://www.wimbledon.com/en_GB/scores/draws/2026_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">2026 윔블던 대진표</a>).</p><h3>연도별 주요 기록</h3><ul><li>2023년: 호주오픈 주니어 단식 우승, 같은 대회 주니어 복식 결승 진출(주앙 폰세카와 짝), 앤트워프에서 예선을 거쳐 ATP 투어 데뷔</li><li>2024년: 고베 챌린저 우승</li><li>2025년: 오에이라스·브라티슬라바 챌린저 우승, 신시내티에서 예선을 거쳐 첫 ATP 투어 승리(마르코스 히론 상대), 넥스트 젠 ATP 파이널스 결승 진출</li><li>2026년: 3월 100위 진입, 캔버라 챌린저 우승, 에스토릴 첫 ATP 투어 결승, 마드리드 4강, 7월 커리어 최고 32위, US오픈 8강</li></ul><p>근거: <a href=\"https://www.atptour.com/en/players/alexander-blockx/b0pg/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>, <a href=\"https://www.atptour.com/en/news/blockx-reaction-madrid-2026-qf\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 마드리드 기사</a>. 바이오는 챌린저 통산 72승 38패, 결승 4승 2패로 적고 있습니다.</p>","signatureMatch":{"title":"2026 US오픈 4회전 vs 프란시스코 세룬돌로","date":"2026년 9월 7일","description":"28번 시드였던 블록스가 세룬돌로를 6-3, 4-6, 7-5, 7-5로 이기고 8강에 오른 경기입니다. ATP 기사 제목은 그가 벨기에 테니스의 역사를 썼다고 표현했습니다. 기사는 그가 1년 전 116위였다고 적었습니다. 그는 8강에서 카렌 하차노프와 경기하던 중 기권했습니다. 영상을 볼 때는 4세트 후반 블록스의 랠리 공이 베이스라인에서 얼마나 깊었는지, 상대 실수가 어느 쪽에서 나왔는지 직접 기록해 보세요. 이는 독자가 할 기록입니다.","sourceUrl":"https://www.atptour.com/en/news/blockx-cerundolo-us-open-2026-monday"},"fanAppeal":"<p><a href=\"/players/learner-tien\">러너 티엔</a>과의 인연이 이 선수를 보는 재미입니다. ATP 바이오에 따르면 2023년 호주오픈 주니어 결승에서는 블록스가 티엔을 이겼고, 2025년 넥스트 젠 ATP 파이널스 결승에서는 티엔이 이겼습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>2026년은 블록스가 처음 그랜드슬램 본선에 나선 해입니다. 롤랑가로스 공식 프로필의 2026년 기록은 호주오픈 1회전, 롤랑가로스 2회전, 윔블던 1회전, US오픈 8강입니다. US오픈 8강에서는 하차노프와 경기 중 기권했습니다(<a href=\"https://www.atptour.com/en/news/blockx-khachanov-us-open-2026-wednesday\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>). 이 페이지는 기권 원인을 진단하거나 해석하지 않습니다. 이 페이지가 확인한 가장 최근 공식 경기 기록은 2026년 9월 US오픈 8강입니다. 최신 일정과 순위는 ATP 공식 사이트에서 확인하세요.</p>","faq":[{"question":"블록스는 주니어 시절 어떤 기록이 있나요?","answer":"ATP 공식 바이오에 따르면 2023년 호주오픈 남자 주니어 단식에서 러너 티엔을 꺾고 우승했고, 같은 대회 주니어 복식에서는 주앙 폰세카와 짝을 이뤄 결승에 올랐습니다."},{"question":"ATP 투어 우승이 있나요?","answer":"2026년 12월 18일 확인한 ATP 바이오에는 ATP 투어 단식 타이틀이 없습니다. 2026년 에스토릴에서 첫 ATP 투어 결승에 올랐고, 챌린저에서는 4번 우승했습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"2026년 US오픈 8강입니다. 롤랑가로스는 2026년 2회전, 호주오픈과 윔블던은 2026년 1회전이 최고 기록입니다(롤랑가로스 공식 프로필, 2026년 12월 18일 확인)."}]},
    },
    "henrique-rocha": {
        name: "엔히크 호샤",
        nameEn: "Henrique Rocha",
        country: "Portugal",
        countryFlag: "🇵🇹",
        gender: "male",
        plays: "Right-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "포르투갈 포르투 출신의 오른손잡이 선수입니다. 무르시아 ATP 챌린저에서 첫 단식 정상에 오른 뒤 2024년 3월 200위 안에 들었고, 2024년 데이비스컵에서 카스페르 루드를 이겼으며, 2025년 롤랑가로스에서 예선을 통과해 3회전에 올랐습니다. ATP의 2026 챌린저 통계 자료는 그의 2026시즌 챌린저 단식 타이틀을 3개로 집계했고, 롤랑가로스 공식 선수 페이지는 단식 커리어 최고 순위를 99위로 표시합니다.",
        detailedProfile: {"oneLineSummary":"2025 롤랑가로스에 예선을 거쳐 3회전까지 오른 포르투갈 포르투 출신의 오른손잡이 선수.","whyNotable":"<p>엔히크 호샤(Henrique Rocha)는 포르투갈 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/47289-h.rocha\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 출생지를 포르투, 키를 1.80m, 오른손잡이로 적고 있습니다(2026년 12월 확인, 생년월일은 표기 없음).</p><p><a href=\"https://www.atptour.com/en/players/henrique-rocha/r0go/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2025년 5월 24일 갱신본)에 적힌 주요 기록은 다음과 같습니다.</p><ul><li>2023년 에스토릴에서 예선을 통과해 ATP 투어 데뷔</li><li>무르시아 ATP 챌린저에서 첫 단식 정상에 오른 뒤 2024년 3월 처음 200위 안 진입</li><li>2024년 데이비스컵 노르웨이전에서 당시 9위 카스페르 루드를 이김(바이오는 이를 커리어 최대 승리로 표기)</li><li>2025년 롤랑가로스에서 예선을 통과해 그랜드슬램 본선 데뷔</li></ul><p>ATP가 2026년 11월 16일 갱신한 <a href=\"https://www.atptour.com/~/media/files/rankings-and-stats/atp-challenger-tour-media-guide\" target=\"_blank\" rel=\"noopener noreferrer\">2026 ATP 챌린저 통계 자료</a>는 2026시즌 챌린저 단식 타이틀 순위표에 호샤를 3개로 올리고, 포르투갈 선수가 2026년에 따낸 챌린저 타이틀 4개 가운데 3개를 호샤의 것으로 적었습니다. 같은 자료의 ‘ATP 랭킹 100위 안 첫 진입’ 표에는 그의 첫 진입일이 10월 26일로 올라 있습니다. 이 자료에는 각 타이틀의 대회 이름이 나와 있지 않습니다.</p><p><a href=\"https://www.rolandgarros.com/en-us/players/47289-h.rocha\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 단식 커리어 최고 순위(Best singles ranking)를 99위로 표시합니다(2026년 12월 18일 확인). 이 페이지에는 99위에 오른 날짜가 적혀 있지 않습니다.</p><p><a href=\"https://ausopen.com/players/portugal/henrique-rocha\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 2026년 12월 9일(멜버른 시간) 갱신 기준 단식 순위를 116위로 표시했습니다. 이 값은 그날의 순위이며 커리어 최고 순위가 아닙니다.</p>","playStyle":"<p>호샤의 경기에 대해 공식 자료에 남은 말은 주로 코치들의 평가입니다. <a href=\"https://www.atptour.com/en/news/rocha-challenger-2024-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 9월 4일 기사</a>에서 당시 코치 페드루 소자(Pedro Sousa)는 15세 때의 그를 두고 “포핸드와 순간적인 폭발력이 15세 아이로서는 아주 좋고 인상적이었다(His forehand, his explosion were very good and impressive for a kid who was 15)”고 말했습니다.</p><p><a href=\"https://www.atptour.com/en/news/rocha-roland-garros-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 5월 31일 기사</a>에서는 코치 안드레 로페스(Andre Lopes)가 “His shots are really, really fast and he can play really hard”(샷이 정말, 정말 빠르고 아주 세게 칠 수 있다)고 말했고, 롤랑가로스에서의 상승세를 “He's breaking his own barriers, setting challenges day by day”(스스로의 한계를 깨며 날마다 새 목표를 세우고 있다)라고 표현했습니다.</p><p>두 말은 각 코치의 개인 평가이며, 구속이나 통계로 확인된 수치가 아닙니다. 백핸드가 한 손인지 두 손인지는 공식 자료에 적혀 있지 않습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"호샤 그랜드슬램 결과\" tabindex=\"0\"><table><caption>호샤 그랜드슬램 본선 최고 성적(2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">본선 최고 성적</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">롤랑가로스</th><td>2025년 3회전(예선 통과)</td><td>롤랑가로스 선수 페이지·ATP 2025년 5월 31일 기사</td></tr></tbody></table></div><p>ATP 기사에 따르면 2025년 롤랑가로스에서 그는 예선 마지막 라운드에서 뤼카 방 아슈를 이겼고, 본선 1회전에서 니콜로즈 바실라시빌리를 5세트 끝에, 2회전에서 그해 마이애미 우승자 야쿠프 멘시크를 두 세트를 먼저 내준 뒤 5세트 끝에 이겼습니다. 같은 기사는 그가 3회전에서 알렉산더 부블리크와 만난다고 전했고, 롤랑가로스 선수 페이지는 그해 최종 성적을 3회전으로 적고 있습니다.</p><h3>성장 과정</h3><p><a href=\"https://www.atptour.com/en/news/rocha-challenger-2024-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2024년 9월 기사</a>에 따르면 그는 포르투 출신으로, 15세에 약 300km 떨어진 리스본으로 옮겨 포르투갈 테니스협회에서 훈련했습니다. ATP 바이오는 그와 누누 마르케스가 1978년 이후 ATP 챌린저 우승을 거둔 포르투갈 10대 선수 두 명이라고 적고 있습니다.</p>","signatureMatch":{"title":"2025 롤랑가로스 2회전 vs 야쿠프 멘시크","date":"2025년 5월","description":"ATP 2025년 5월 31일 기사에 따르면 호샤는 이 경기에서 두 세트를 먼저 내준 뒤 5세트 끝에 그해 마이애미 우승자 야쿠프 멘시크를 이겼습니다. 코치 안드레 로페스는 같은 기사에서 두 세트를 내주고 3세트에서도 브레이크를 당한 상황이라 역전이 매우 어려웠다고 돌아봤습니다. 예선을 거쳐 처음 나선 그랜드슬램 본선에서 3회전에 오른 승리입니다.","sourceUrl":"https://www.atptour.com/en/news/rocha-roland-garros-2025-feature"},"fanAppeal":"<p>호샤는 국가대항전에서 이름을 알린 선수입니다. <a href=\"https://www.atptour.com/en/players/henrique-rocha/r0go/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>는 2024년 데이비스컵 노르웨이전에서 당시 9위 카스페르 루드를 이긴 경기를 그의 커리어 최대 승리로 적었습니다. 같은 바이오는 그가 2025년 롤랑가로스에서 1991년 롤랑가로스의 누누 마르케스 이후 그랜드슬램 경기에 나선 가장 어린 포르투갈 남자 선수가 됐다고 적고 있습니다.</p><p>2024년 ATP 챌린저 오스트라바에서는 파리아(Faria)와 짝을 이뤄 복식 우승도 거뒀습니다(ATP 바이오).</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>ATP의 <a href=\"https://www.atptour.com/~/media/files/rankings-and-stats/atp-challenger-tour-media-guide\" target=\"_blank\" rel=\"noopener noreferrer\">2026 ATP 챌린저 통계 자료</a>(2026년 11월 16일 갱신)는 2026시즌 그의 챌린저 단식 우승을 3회로 집계했습니다. <a href=\"https://ausopen.com/players/portugal/henrique-rocha\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 2026년 12월 9일 갱신 기준 단식 순위를 116위로, 호주오픈 출전 종목을 남자 단식 예선으로 표시하고 있습니다. <a href=\"https://www.rolandgarros.com/en-us/players/47289-h.rocha\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a>에 따르면 그는 2026년 롤랑가로스 남자 단식 예선에 11번 시드로 나서 1회전에서 좀보르 피로시(Zsombor Piros)(헝가리)를 6-4 7-6(4)로 이겼고, 2회전에서 보르나 고요(크로아티아)에게 3-6 6-3 6-7(9)로 졌습니다. 은퇴나 장기 공백을 알린 공식 발표는 찾지 못했습니다. 최신 순위는 ATP 공식 사이트에서 직접 확인하세요.</p>","faq":[{"question":"엔히크 호샤는 어느 나라 선수인가요?","answer":"포르투갈 선수입니다. 롤랑가로스 공식 선수 페이지는 출생지를 포르투로 적고 있습니다. 포르투갈어 발음에 가깝게 ‘엔히크 호샤’로 표기했으며, 영문 표기는 Henrique Rocha입니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"이 페이지가 확인한 공식 자료 기준으로 2025년 롤랑가로스 3회전입니다. 예선을 통과한 뒤 본선에서 니콜로즈 바실라시빌리와 야쿠프 멘시크를 이겼습니다."},{"question":"2026년에는 어떤 성적을 냈나요?","answer":"ATP의 2026 챌린저 통계 자료(2026년 11월 16일 갱신)는 그의 2026시즌 챌린저 단식 우승을 3회로 집계했고, ATP 랭킹 100위 안 첫 진입일을 10월 26일로 적었습니다. 롤랑가로스 공식 선수 페이지는 단식 커리어 최고 순위를 99위로 표시하며, 그 순위에 오른 날짜는 적혀 있지 않습니다. 같은 페이지에 따르면 2026년 롤랑가로스에서는 예선 1회전에서 좀보르 피로시(Zsombor Piros)를 이기고 2회전에서 보르나 고요에게 졌습니다. 호주오픈 공식 선수 페이지는 2026년 12월 9일 기준 단식 116위로 표시했습니다."}]},
    },
    "tseng-chun-hsin": {
        name: "쩡춘신",
        nameEn: "Tseng Chun-hsin",
        country: "Chinese Taipei",
        countryFlag: "🇹🇼",
        gender: "male",
        plays: "Right-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "대만 타이베이 출신의 오른손잡이 선수입니다. 2018년 롤랑가로스·윔블던 주니어 단식을 우승하고 주니어 세계 1위로 시즌을 마쳤으며, 성인 무대에서는 2022년 8월 커리어 최고 83위에 올랐고 네 그랜드슬램 모두 본선 1회전에 나섰습니다.",
        detailedProfile: {"oneLineSummary":"2018년 롤랑가로스·윔블던 주니어 단식을 우승하고 그해 주니어 1위로 마친 대만 선수.","whyNotable":"<p>쩡춘신(Tseng Chun-hsin)은 대만(국제대회 표기 Chinese Taipei) 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/40467-ch.tseng\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>와 <a href=\"https://ausopen.com/players/chinese-taipei/chun-hsin-tseng\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 출생지를 타이베이, 키를 1.75m(175cm), 오른손잡이로 적고 있습니다(2026년 12월 확인).</p><p><a href=\"https://www.atptour.com/en/players/chun-hsin-tseng/t0ap/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2025년 8월 23일 갱신본)에 따르면 그는 2018년 주니어 세계 1위로 시즌을 마쳤습니다. 그해 롤랑가로스와 윔블던 주니어 단식에서 우승했고, 호주오픈 주니어 결승, US오픈 주니어 4강에 올랐습니다. 그해 주니어 그랜드슬램 단식 전적은 21승 2패입니다.</p><p>성인 무대에서는 2022년 6월 100위 안에 들었고, 같은 해 8월 커리어 최고 83위에 올랐습니다(ATP 바이오). 호주오픈 공식 선수 페이지는 2026년 12월 9일(멜버른 시간) 갱신 기준 단식 순위를 255위로 표시했습니다.</p>","playStyle":"<p>이 페이지가 연 공식 자료에는 쩡춘신의 경기 방식을 수치로 설명한 내용이 없습니다. <a href=\"https://www.atptour.com/en/players/chun-hsin-tseng/t0ap/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>가 전하는 배경은 다음과 같습니다. 6세에 아버지와 테니스를 시작했고, 13세부터 17세까지 프랑스 무라토글루 아카데미에서 지냈으며, 이후 독일에서 벤야민 에브라힘자데 코치와 훈련했습니다.</p><p>백핸드가 한 손인지 두 손인지는 이 페이지가 연 공식 자료에 적혀 있지 않습니다. 롤랑가로스·호주오픈 선수 페이지도 오른손잡이라는 점만 적고 있습니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"쩡춘신 그랜드슬램 결과\" tabindex=\"0\"><table><caption>쩡춘신 그랜드슬램 본선 최고 성적(2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">본선 최고 성적</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>1회전(2022년, 2023년)</td><td>호주오픈 선수 페이지(2022년은 와일드카드 데뷔, ATP 바이오)</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전(2022년)</td><td>롤랑가로스 선수 페이지</td></tr><tr><th scope=\"row\">윔블던</th><td>1회전(2022년, 2025년; 2025년은 알렉산다르 부키치에게 패)</td><td>롤랑가로스 선수 페이지, 윔블던 2025 남자 단식 대진표</td></tr><tr><th scope=\"row\">US오픈</th><td>1회전(2022년, 2025년; 2025년은 지주 베르그스에게 3-6 4-6 3-6 패)</td><td>롤랑가로스 선수 페이지, US오픈 2025 남자 단식 대진표</td></tr></tbody></table></div><p>2022년에는 네 그랜드슬램 모두 본선 1회전에 나섰다는 기록이 <a href=\"https://www.rolandgarros.com/en-us/players/40467-ch.tseng\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a>의 연도별 표에 있습니다. 2025년 US오픈 1회전 기록은 <a href=\"https://www.usopen.org/en_US/scores/draws/2025_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">US오픈 2025 남자 단식 대진표</a>, 2025년 윔블던 1회전 기록은 <a href=\"https://www.wimbledon.com/en_GB/scores/draws/2025_MS_draw.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">윔블던 2025 남자 단식 대진표</a>에서 확인했습니다. <a href=\"https://www.rolandgarros.com/en-us/players/40467-ch.tseng\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a>는 2026년 롤랑가로스 예선 1회전에서 다비드 고팽에게 3-6 1-6으로 진 기록도 보여 줍니다.</p><h3>챌린저와 투어 기록(ATP 바이오)</h3><ul><li>2021년 마이아-2 챌린저에서 첫 챌린저 우승</li><li>2022년 로스카보스에서 채펠을 이기고 ATP 투어 첫 승, 그해 넥스트 젠 ATP 파이널스 출전 자격 획득</li><li>2024년 우마그에서 럭키 루저로 8강, 전 우승자 파비오 포니니를 이김</li><li>2024년 비첸차 챌린저에서 커리어 다섯 번째·여섯 번째 챌린저 우승, 2025년 같은 대회 타이틀 방어</li><li>2025년 리우데자네이루에서 예선 통과 뒤 당시 28위 알레한드로 타빌로를 이김, 바이오는 이를 커리어 최대 승리로 표기</li></ul>","signatureMatch":{"title":"2018 윔블던 주니어 단식 우승","date":"2018년","description":"ATP 공식 바이오에 따르면 쩡춘신은 2018년 롤랑가로스와 윔블던 주니어 단식을 우승했고, 그해를 주니어 세계 1위로 마쳤습니다. 결승 상대와 점수는 이 페이지가 연 자료에 없어 적지 않았습니다.","sourceUrl":"https://www.atptour.com/en/players/chun-hsin-tseng/t0ap/bio"},"fanAppeal":"<p><a href=\"https://www.atptour.com/en/players/chun-hsin-tseng/t0ap/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 바이오</a>는 그가 2022년 호주오픈에서 와일드카드로 그랜드슬램 본선에 데뷔하기 전, 대만 대표로 데이비스컵에서 투어 레벨 경기 5승을 거뒀다고 적고 있습니다. 주니어 시절 그랜드슬램 두 대회를 우승한 선수가 성인 무대에서 어떤 길을 걸어왔는지 위 기록으로 따라가 볼 수 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p><a href=\"https://www.rolandgarros.com/en-us/players/40467-ch.tseng\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 선수 페이지</a>에 따르면 2026년 롤랑가로스에서는 예선 1회전에서 다비드 고팽에게 졌습니다. <a href=\"https://ausopen.com/players/chinese-taipei/chun-hsin-tseng\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 선수 페이지</a>는 2026년 12월 9일 갱신 기준 단식 순위를 255위로 표시하고 있습니다. 은퇴나 장기 공백을 알린 공식 발표는 찾지 못했습니다. 최신 순위는 ATP 공식 사이트에서 직접 확인하세요.</p>","faq":[{"question":"쩡춘신과 청춘신, 같은 선수인가요?","answer":"네. 영문 표기는 Tseng Chun-hsin이며 국내에서 여러 한글 표기가 쓰입니다. 이 페이지는 ‘쩡춘신’으로 통일했습니다."},{"question":"주니어 시절 성적은 어땠나요?","answer":"ATP 공식 바이오에 따르면 2018년 롤랑가로스와 윔블던 주니어 단식을 우승했고, 호주오픈 주니어 결승과 US오픈 주니어 4강에 올라 그해를 주니어 세계 1위로 마쳤습니다."},{"question":"성인 그랜드슬램 최고 성적은 무엇인가요?","answer":"네 대회 모두 본선 1회전입니다. 호주오픈은 2022년과 2023년, 롤랑가로스는 2022년, 윔블던과 US오픈은 2022년과 2025년에 본선 1회전에 나섰습니다(롤랑가로스 공식 선수 페이지와 각 대회 공식 선수 페이지·대진표)."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오는 2022년 8월 83위로 적고 있습니다."}]},
    },
    "terence-atmane": {
        name: "테랑스 아트만",
        nameEn: "Terence Atmane",
        country: "France",
        countryFlag: "🇫🇷",
        gender: "male",
        plays: "Left-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "2002년 1월 9일생 프랑스의 왼손잡이 선수입니다. 2025년 신시내티 마스터스에서 예선을 거쳐 4강에 올랐고, 2026년 4월 커리어 최고 41위를 기록했습니다.",
        detailedProfile: {"oneLineSummary":"2025 신시내티 마스터스에서 예선을 거쳐 4강에 오른 프랑스의 왼손잡이 선수.","whyNotable":"<p>테랑스 아트만(Terence Atmane)은 프랑스 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/43979-t.atmane\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 2002년 1월 9일생, 출생지 생마르탱불로뉴, 키 1.93m, 왼손잡이로 적고 있습니다(2026년 12월 확인).</p><p>가장 큰 결과는 2025년 8월 신시내티 마스터스 1000입니다. <a href=\"https://www.atptour.com/en/news/atmane-five-things-to-know-august-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 8월 15일 기사</a>에 따르면 그는 예선을 통과해 당시 세계 4위 테일러 프리츠와 9위 홀게르 루네를 이기고 4강에 올라 야닉 시너와 만났습니다. 같은 기사는 그가 이 대회 전까지 투어 대회 3회전을 넘은 적도, 톱10 선수를 이긴 적도 없었다고 적었습니다.</p><p><a href=\"https://www.atptour.com/en/players/terence-atmane/a0gc/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 8월 28일 갱신본)는 2026년 마이애미 마스터스 1000에서 당시 8위 펠릭스 오제알리아심을 이긴 뒤 2026년 4월 커리어 최고 41위에 올랐다고 적고 있습니다. 이 페이지는 현재 순위를 적지 않습니다.</p>","playStyle":"<p><a href=\"https://www.atptour.com/en/news/atmane-roland-garros-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 5월 26일 기사</a>의 필자 그랜트 톰슨은 아트만의 경기를 “자유분방하고 위험을 감수하는, 고위험 고수익 스타일”이라고 표현했습니다. 아트만 본인은 같은 기사에서 “나는 보통 선수보다 감정적이다. 생각을 더 많이 하기 때문”이라고 말했습니다.</p><p>이 설명은 기사 필자와 선수 본인의 말이며 통계로 확인된 평가가 아닙니다. 백핸드 유형은 공식 자료에서 확인하지 못했습니다.</p><h3>관전 기록표 (편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 기록표\" tabindex=\"0\"><table><caption>경기를 볼 때 직접 채우는 기록표</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">포인트 초반 3구</th><td>세 번째 타구 안에 포인트를 끝낸 횟수</td></tr><tr><th scope=\"row\">긴 랠리</th><td>9구 이상 랠리의 득실</td></tr><tr><th scope=\"row\">브레이크 포인트</th><td>위기에서 고른 첫 타구(강타·안전한 공)</td></tr></tbody></table></div><p>이 표는 기록 형식을 보여 주는 편집부 제안이며, 선수에 대한 분석 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"아트만 그랜드슬램 결과\" tabindex=\"0\"><table><caption>아트만 그랜드슬램 본선 결과(2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">확인한 최고 성적(본선)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2024년 1회전(예선 통과, 다닐 메드베데프에게 한 세트를 따냄)</td><td>ATP 바이오</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>1회전(2024·2025·2026년)</td><td>롤랑가로스 선수 페이지</td></tr><tr><th scope=\"row\">윔블던</th><td>2026년 1회전(프랜시스 티아포에게 7-6(6) 6-1 4-6 6-4로 패)</td><td>윔블던 2026 본선 대진표</td></tr><tr><th scope=\"row\">US오픈</th><td>2026년 1회전(하우메 무나르 상대)</td><td>US오픈 2026 본선 대진표</td></tr></tbody></table></div><p>위 표는 이 페이지가 연 공식 자료에서 확인한 본선 결과만 담았습니다. 2025·2026년 호주오픈, 2025년 윔블던·US오픈 본선 결과는 확인하지 못해 넣지 않았습니다.</p><h3>챌린저 기록</h3><p><a href=\"https://www.atptour.com/en/news/atmane-five-things-to-know-august-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 8월 기사</a>는 그가 커리어 통산 챌린저 단식 4회 우승을 거뒀고, 그중 두 번은 2025년 부산과 광저우 하드코트 대회였다고 적고 있습니다. ATP 바이오는 2023년 9월 장자강과 광저우 챌린저 우승도 적고 있습니다.</p>","signatureMatch":{"title":"2025 신시내티 8강 vs 홀게르 루네","date":"2025년 8월","description":"ATP 기사에 따르면 아트만은 예선을 통과해 출전한 2025년 신시내티 마스터스 1000에서 당시 4위 테일러 프리츠와 9위 홀게르 루네를 이기고 4강에 올랐습니다. 이 대회 전에는 투어 대회 3회전을 넘은 적이 없었습니다. 점수는 이 페이지가 연 자료에 없어 적지 않았습니다.","sourceUrl":"https://www.atptour.com/en/news/atmane-five-things-to-know-august-2025"},"fanAppeal":"<p>코트 밖 이야기도 많습니다. <a href=\"https://www.atptour.com/en/news/atmane-five-things-to-know-august-2025\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 기사</a>에 따르면 그의 별명은 ‘마법사(The Magician)’이고 카드 마술을 연습합니다. 2007년부터 포켓몬 카드를 모아 왔고, 고양이 세 마리를 키웁니다. 7세에 비디오게임 버추어 테니스와 Wii 스포츠를 하다 테니스를 시작했고, 우상은 페르난도 곤살레스라고 합니다.</p><p>한국 팬에게는 부산 챌린저 우승(2025년, ATP 기사)이 접점입니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>2026년 4월 마이애미에서 오제알리아심을 이기고 커리어 최고 41위에 올랐습니다(ATP 바이오). 그랜드슬램에서는 2026년 롤랑가로스, 윔블던, US오픈 모두 1회전에서 대회를 마쳤습니다(각 대회 공식 자료). 은퇴나 장기 공백을 알린 공식 발표는 찾지 못했습니다. 최근 순위는 ATP 공식 사이트에서 직접 확인하세요.</p>","faq":[{"question":"아트만은 왼손잡이인가요?","answer":"네. 롤랑가로스 공식 선수 페이지는 왼손잡이로 적고 있고, ATP 기사도 그를 ‘the lefty’라고 부릅니다."},{"question":"가장 큰 성적은 무엇인가요?","answer":"2025년 신시내티 마스터스 1000 4강입니다. 예선을 통과해 출전했고, 당시 4위 테일러 프리츠와 9위 홀게르 루네를 이겼습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오(2026년 8월 28일 갱신본)는 2026년 4월 41위로 적고 있습니다."}]},
    },
    "emilio-nava": {
        name: "에밀리오 나바",
        nameEn: "Emilio Nava",
        country: "United States",
        countryFlag: "🇺🇸",
        gender: "male",
        plays: "Right-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "미국 캘리포니아 출신 선수입니다. 2019년 호주오픈·US오픈 주니어 단식 결승에 올랐고, 2025년 챌린저 여러 대회 우승을 거쳐 2026년 3월 커리어 최고 74위를 기록했습니다.",
        detailedProfile: {"oneLineSummary":"2019 호주오픈·US오픈 주니어 단식 결승에 올랐고 2026년 3월 커리어 최고 74위를 기록한 미국 선수.","whyNotable":"<p>에밀리오 나바(Emilio Nava)는 미국 캘리포니아 출신 선수입니다. <a href=\"https://www.atptour.com/en/news/nava-roland-garros-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 5월 28일 기사</a>에 따르면 어머니 소치틀(Xochitl)은 테니스, 아버지 에두아르도(Eduardo)는 육상 종목 올림픽 출전 선수이고, 사촌은 전 100위권 선수 에르네스토 에스코베도입니다.</p><p><a href=\"https://www.atptour.com/en/players/emilio-nava/n0am/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>(2026년 5월 23일 갱신본)의 주요 기록입니다.</p><ul><li>주니어 시절 2019년 호주오픈과 US오픈 남자 주니어 단식 결승 진출</li><li>2022년 8월 200위, 2025년 9월 100위 안 진입</li><li>2025년 로스카보스에서 첫 ATP 투어 8강(2회전에서 매치 포인트 4개를 막음)</li><li>2025년 아순시온·콘셉시온·사라소타 챌린저 우승</li><li>2026년 3월 산티아고 8강 뒤 커리어 최고 74위</li><li>2026년 마드리드 마스터스 1000에서 매치 포인트 3개를 막고 당시 17위 발랑탱 바셰로를 이김(바이오는 이를 커리어 최대 승리로 표기)</li></ul><p>이 페이지는 현재 순위를 적지 않습니다.</p>","playStyle":"<p>상대 선수의 말이 남아 있습니다. <a href=\"https://www.atptour.com/en/news/nava-roland-garros-2025-feature\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2025년 5월 28일 기사</a>에서 홀게르 루네는 나바를 “매우 폭발적이고 매우 적극적인 선수”라고 했고, “많은 샷을 크게 치려 한다”고 말했습니다. <a href=\"https://www.rolandgarros.com/en-us/article/2026-edition-the-slow-burn-of-emilio-nava\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 2026년 5월 19일 기사</a>에서 나바 본인은 “감정을 담아 치는 걸 좋아하지만 감정적으로 치지는 않으려 한다”고 말했습니다.</p><p>이 표현들은 상대 선수와 본인의 말이며, 구속 같은 수치로 확인된 내용이 아닙니다. 백핸드 유형은 공식 자료에서 확인하지 못했습니다.</p><h3>관전 기록표 (편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 기록표\" tabindex=\"0\"><table><caption>경기를 볼 때 직접 채우는 기록표</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">포인트 초반 3구</th><td>세 번째 타구 안에 포인트를 끝낸 횟수</td></tr><tr><th scope=\"row\">긴 랠리</th><td>9구 이상 랠리의 득실</td></tr><tr><th scope=\"row\">브레이크 포인트</th><td>위기에서 고른 첫 타구(강타·안전한 공)</td></tr></tbody></table></div><p>이 표는 기록 형식을 보여 주는 편집부 제안이며, 선수에 대한 분석 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"나바 그랜드슬램 결과\" tabindex=\"0\"><table><caption>나바 그랜드슬램 본선 결과(2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">확인한 최고 성적(본선)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">호주오픈</th><td>2026년 2회전(본선 1승)</td><td>ATP 바이오·호주오픈 3회전 진출자 기사</td></tr><tr><th scope=\"row\">롤랑가로스</th><td>2025년 2회전(1회전 승리, 2회전 상대 홀게르 루네)</td><td>ATP 바이오·ATP 2025년 5월 28일 기사</td></tr><tr><th scope=\"row\">윔블던</th><td>2026년 1회전(이그나시오 부세에게 7-6(3) 3-6 7-5 6-0으로 패)</td><td>윔블던 2026 본선 대진표</td></tr><tr><th scope=\"row\">US오픈</th><td>2022년 2회전(1회전 승리), 2021년 와일드카드로 본선 데뷔</td><td>ATP 바이오</td></tr></tbody></table></div><p>호주오픈 2026년 행은 ATP 바이오의 ‘본선 승리’ 기록과, <a href=\"https://ausopen.com/articles/news/numbers-32-players-remaining-ao-2026\" target=\"_blank\" rel=\"noopener noreferrer\">호주오픈 공식 기사</a>의 3회전 진출자 32명 명단에 그가 없다는 점을 함께 근거로 했습니다. 2025년 롤랑가로스 2회전 경기의 점수, 2025년 US오픈 본선 결과는 이 페이지가 연 공식 자료에서 확인하지 못했습니다.</p><h3>훈련 배경</h3><p>ATP 바이오에 따르면 그는 2023년 말까지 약 4년 동안 스페인 비예나의 후안 카를로스 페레로 아카데미(Equelite)에서 훈련했습니다.</p>","signatureMatch":{"title":"2026 마드리드 vs 발랑탱 바셰로","date":"2026년 4~5월(마드리드 마스터스 1000)","description":"ATP 공식 바이오에 따르면 나바는 2026년 마드리드 마스터스 1000에서 매치 포인트 3개를 막고 당시 17위 발랑탱 바셰로를 이겼고, 바이오는 이를 커리어 최대 승리로 적었습니다. 점수와 라운드는 이 페이지가 연 자료에 없어 적지 않았습니다.","sourceUrl":"https://www.atptour.com/en/players/emilio-nava/n0am/bio"},"fanAppeal":"<p>나바는 테니스 가족 이야기로 자주 소개됩니다. 부모가 모두 올림픽 출전 선수이고 사촌도 투어 선수였습니다(ATP 2025년 5월 기사). <a href=\"https://www.rolandgarros.com/en-us/article/2026-edition-the-slow-burn-of-emilio-nava\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 2026년 기사</a>는 그가 2019년 17세에 주니어 세계 5위에 올랐다고 적고 있습니다.</p><p>ATP 바이오는 2025년 챌린저에서 19연승을 기록했다고 적고 있습니다.</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>2026년에는 3월 커리어 최고 74위(ATP 바이오), 마드리드에서 바셰로전 승리가 있었습니다. <a href=\"https://www.rolandgarros.com/en-us/article/2026-edition-the-slow-burn-of-emilio-nava\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 2026년 5월 19일 기사</a>에 따르면 그는 2026년 롤랑가로스 예선 1회전에서 부윈차오커터를 7-6(4), 7-6(3)으로 이겼습니다. 2026년 윔블던에서는 1회전에서 이그나시오 부세에게 졌고, 2026년 US오픈 본선 대진표에는 이름이 없습니다. 은퇴나 장기 공백을 알린 공식 발표는 찾지 못했습니다. 최근 순위는 ATP 공식 사이트에서 직접 확인하세요.</p>","faq":[{"question":"나바의 부모도 선수였나요?","answer":"ATP 2025년 5월 기사에 따르면 어머니 소치틀은 테니스, 아버지 에두아르도는 육상 종목에서 올림픽에 출전했습니다."},{"question":"주니어 시절 성적은 어땠나요?","answer":"ATP 공식 바이오에 따르면 2019년 호주오픈과 US오픈 주니어 단식에서 결승에 올랐습니다. 롤랑가로스 기사는 2019년 주니어 세계 5위까지 올랐다고 적고 있습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 공식 바이오(2026년 5월 23일 갱신본)는 2026년 3월 74위로 적고 있습니다."}]},
    },
    "federico-cina": {
        name: "페데리코 치나",
        nameEn: "Federico Cina",
        country: "Italy",
        countryFlag: "🇮🇹",
        gender: "male",
        plays: "Right-handed",
        backhand: "Two-handed",
        image: "/images/players/placeholder-tennis-player.svg",
        longBio: "이탈리아 팔레르모 출신의 오른손잡이 선수입니다. 2025년 마이애미에서 투어 데뷔승을 거뒀고, 2026년 푸네 챌린저 우승과 롤랑가로스 본선 첫 승을 거쳐 2026년 11월 커리어 최고 135위에 올랐습니다.",
        detailedProfile: {"oneLineSummary":"2026 롤랑가로스에서 예선을 거쳐 그랜드슬램 첫 승을 거두고 넥스트 젠 ATP 파이널스 자격을 얻은 이탈리아 선수.","whyNotable":"<p>페데리코 치나(Federico Cina)는 이탈리아 팔레르모 출신 선수입니다. <a href=\"https://www.rolandgarros.com/en-us/players/49347-f.cina\" target=\"_blank\" rel=\"noopener noreferrer\">롤랑가로스 공식 선수 페이지</a>는 키 1.85m, 오른손잡이로 적고 있습니다(2026년 12월 확인, 생년월일 표기 없음). 코치는 아버지 프란체스코로, 전 WTA 7위 로베르타 빈치를 지도했던 전직 선수입니다(<a href=\"https://www.atptour.com/en/players/federico-cina/c0nb/bio\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 공식 바이오</a>).</p><p>ATP 바이오(2026년 8월 29일 갱신본)의 주요 기록입니다.</p><ul><li>2024년 1월 주니어 세계 4위, 2024년 롤랑가로스 주니어 복식 결승(사카모토와 짝)</li><li>2025년 마이애미에서 와일드카드로 ATP 투어 데뷔, 2007년 이후 출생 선수로는 처음으로 마스터스 1000 승리</li><li>2026년 푸네에서 첫 ATP 챌린저 우승(결승에서 챔피언십 포인트 5개를 막음)</li><li>2026년 롤랑가로스 본선 데뷔, 1회전에서 라일리 오펠카를 이김</li></ul><p><a href=\"https://www.atptour.com/en/news/cina-meet-the-next-gen-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 12월 1일 기사</a>는 그가 2026년 11월 커리어 최고 135위에 올랐고, 2026년 넥스트 젠 ATP 파이널스(12월 9~13일, 레조칼라브리아) 출전 자격을 처음 얻었다고 전했습니다. 이 페이지는 현재 순위를 적지 않습니다.</p>","playStyle":"<p><a href=\"https://www.atptour.com/en/news/cina-meet-the-next-gen-2026\" target=\"_blank\" rel=\"noopener noreferrer\">ATP 2026년 12월 1일 기사</a>는 치나의 경기가 공격적인 접근과 양쪽 스트로크를 바탕으로 한다고 소개했습니다. 치나 본인은 “싸울 때는 늘 좋은 경기가 된다. 많이 배우고 내 경기를 앞으로 가져갈 수 있다”고 말했습니다. 같은 기사에서 플라비오 코볼리는 “재능이 많아서 내 조언이 필요 없다”고 했습니다.</p><p>이는 ATP 기사와 선수들의 말이며 통계로 확인된 평가가 아닙니다. 백핸드 유형은 공식 자료에서 확인하지 못했습니다.</p><h3>관전 기록표 (편집부 정리)</h3><div class=\"table-wrapper\" role=\"region\" aria-label=\"관전 기록표\" tabindex=\"0\"><table><caption>경기를 볼 때 직접 채우는 기록표</caption><thead><tr><th scope=\"col\">항목</th><th scope=\"col\">기록 방법</th></tr></thead><tbody><tr><th scope=\"row\">포인트 초반 3구</th><td>세 번째 타구 안에 포인트를 끝낸 횟수</td></tr><tr><th scope=\"row\">긴 랠리</th><td>9구 이상 랠리의 득실</td></tr><tr><th scope=\"row\">브레이크 포인트</th><td>위기에서 고른 첫 타구(강타·안전한 공)</td></tr></tbody></table></div><p>이 표는 기록 형식을 보여 주는 편집부 제안이며, 선수에 대한 분석 결과가 아닙니다.</p>","growthStory":"<div class=\"table-wrapper\" role=\"region\" aria-label=\"치나 그랜드슬램 결과\" tabindex=\"0\"><table><caption>치나 그랜드슬램 본선 결과(2026년 12월 확인)</caption><thead><tr><th scope=\"col\">대회</th><th scope=\"col\">확인한 최고 성적(본선)</th><th scope=\"col\">근거</th></tr></thead><tbody><tr><th scope=\"row\">롤랑가로스</th><td>2026년 2회전(예선 통과, 1회전 라일리 오펠카 승리, 2회전 예스퍼르 더용에게 3-6 1-6 3-6 패)</td><td>ATP 바이오·롤랑가로스 선수·경기 페이지</td></tr><tr><th scope=\"row\">US오픈</th><td>2026년 1회전(예선 통과, 알렉스 미헬센 상대)</td><td>US오픈 2026 본선 대진표</td></tr></tbody></table></div><p>2026년 윔블던 본선 대진표에는 그의 이름이 없습니다. 호주오픈 본선 기록은 이 페이지가 연 공식 자료에서 확인하지 못했습니다. ATP 바이오는 2025년 헤르소니소스-2 챌린저 결승 진출과 2023년 US오픈 주니어 단식 4강도 적고 있습니다.</p>","signatureMatch":{"title":"2026 롤랑가로스 1회전 vs 라일리 오펠카","date":"2026년 5월","description":"ATP 공식 바이오와 ATP 기사에 따르면 치나는 예선을 통과해 처음 나선 2026년 롤랑가로스 본선 1회전에서 라일리 오펠카를 5세트 끝에 이겨 그랜드슬램 첫 승을 거뒀습니다. 바이오는 그가 오픈 시대 롤랑가로스 남자 단식에서 야닉 시너 다음으로 어린 이탈리아 승리 선수가 됐다고 적고 있습니다.","sourceUrl":"https://www.atptour.com/en/players/federico-cina/c0nb/bio"},"fanAppeal":"<p>ATP 바이오에 따르면 그는 세 살 때부터 집에서 아버지에게 테니스를 배웠습니다. 마이애미 데뷔전에서 마스터스 1000 승리를 거둔 첫 2007년 이후 출생 선수라는 기록도 있습니다.</p><p>2026년 넥스트 젠 ATP 파이널스에는 와일드카드 피에를루이지 바실레와 함께 이탈리아 선수로 출전 자격을 얻었습니다(ATP 2026년 12월 1일 기사).</p>","recentForm":"<p><strong>자료 확인: 2026년 12월 18일.</strong></p><p>2026년은 첫 챌린저 우승(푸네), 롤랑가로스 본선 첫 승, US오픈 본선 출전(1회전), 11월 커리어 최고 135위(ATP 2026년 12월 1일 기사)로 이어진 시즌입니다. 2026년 넥스트 젠 ATP 파이널스 결과는 이 페이지가 확인하지 못해 적지 않습니다. 최근 순위는 ATP 공식 사이트에서 직접 확인하세요.</p>","faq":[{"question":"치나의 코치는 누구인가요?","answer":"ATP 공식 바이오에 따르면 아버지 프란체스코입니다. 전직 선수이며 전 WTA 7위 로베르타 빈치를 지도했습니다."},{"question":"그랜드슬램 최고 성적은 무엇인가요?","answer":"이 페이지가 확인한 공식 자료 기준으로 2026년 롤랑가로스 2회전입니다. 예선을 통과해 1회전에서 라일리 오펠카를 이겼고, 2회전에서 예스퍼르 더용에게 3-6, 1-6, 3-6으로 졌습니다."},{"question":"커리어 최고 순위는 몇 위인가요?","answer":"ATP 2026년 12월 1일 기사는 2026년 11월 135위로 적고 있습니다. ATP 바이오(2026년 8월 29일 갱신본)에는 그 이전 기록인 2026년 6월 174위가 적혀 있습니다."}]},
    },
};
