import Article from '@/components/blog/Article';
import TOC from '@/components/blog/TOC';
import { FAQ } from '@/components/blog/FAQ';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export const metadata = {
    title: '테니스 시작하기 가이드 — 준비물, 라켓 사양, 레슨 고르기, 기본 용어',
    description: '테니스를 처음 시작할 때 필요한 준비물, 라켓 사양을 보는 법, 레슨장 고르는 질문, ITF 규칙에 나오는 기본 용어와 코트 매너를 정리했습니다. 비용은 시설마다 달라 직접 확인하는 방법을 안내합니다.',
    keywords: ['테니스 시작', '테니스 입문', '테니스 준비물', '테니스 용어', '테니스 점수', '테니스 에티켓', '테니스 레슨 고르기'],
    alternates: {
        canonical: 'https://tennisfrens.com/blog/tennis-starting-complete-guide',
    },
    openGraph: {
        title: '테니스 시작하기 가이드 — 준비물, 라켓 사양, 레슨 고르기, 기본 용어',
        description: '준비물, 라켓 사양 보는 법, 레슨장 확인 질문, ITF 규칙 기본 용어와 코트 매너까지 입문자가 처음 확인할 것을 정리했습니다.',
        url: 'https://tennisfrens.com/blog/tennis-starting-complete-guide',
        siteName: 'TennisFriends',
        locale: 'ko_KR',
        type: 'article',
    },
    twitter: {
        card: 'summary_large_image',
        title: '테니스 시작하기 가이드 — 준비물부터 첫 게임까지',
        description: '준비물, 라켓 사양, 레슨장 확인 질문, 기본 용어와 코트 매너를 한 번에 확인하세요.',
    },
    robots: {
        index: true,
        follow: true,
    },
};

const tocItems: Array<{ id: string; text: string; depth: 2 | 3 }> = [
    { id: 'start-plan', text: '1. 처음 정할 세 가지', depth: 2 },
    { id: 'preparation', text: '2. 준비물: 자료가 말하는 것과 확인할 것', depth: 2 },
    { id: 'racket', text: '3. 라켓은 사양부터 봅니다', depth: 2 },
    { id: 'finding-lessons', text: '4. 레슨장과 코치 찾는 법', depth: 2 },
    { id: 'dictionary', text: '5. 규칙에 나오는 기본 용어', depth: 2 },
    { id: 'etiquette', text: '6. 코트 매너', depth: 2 },
    { id: 'stages', text: '7. 첫 게임까지 단계별 체크', depth: 2 },
    { id: 'sources', text: '참고한 자료', depth: 2 },
];

const faqs = [
    {
        q: '테니스를 시작하는 데 총 비용이 얼마나 드나요?',
        a: '이 글은 금액을 제시하지 않습니다. 레슨비, 코트 이용료, 장비값은 지역·시설·시간대·인원에 따라 달라지고, 편집부가 확인할 수 있는 공식 평균 자료가 없었기 때문입니다. 레슨장에 실제 레슨 시간, 코트비 포함 여부, 라켓 대여 가능 여부를 묻고 직접 비교하세요.'
    },
    {
        q: '운동을 잘 못하는데 시작할 수 있을까요?',
        a: '영국테니스협회(LTA) 안내는 동기나 실력과 관계없이 누구나 칠 수 있다고 말합니다. 다만 얼마나 빨리 랠리가 되는지는 사람마다 다르므로, 이 글은 기간을 약속하지 않습니다.'
    },
    {
        q: '라켓은 꼭 새로 사야 하나요?',
        a: '아닙니다. USTA에 실린 글은 친구가 쓰지 않는 라켓을 빌려 시작하거나, 매장·센터에서 소액으로 데모 라켓을 써 보는 방법을 소개합니다(미국 기준 글). 국내에서는 레슨장 대여 여부를 먼저 묻고, 중고를 살 때는 실물로 균열과 그로밋 상태를 확인하세요.'
    },
    {
        q: '게임은 언제부터 할 수 있나요?',
        a: '개인차가 커서 개월 수로 정하지 않습니다. 이 글의 단계별 체크처럼 랠리, 서브, 점수 계산이 어느 정도 되는지를 보고 코치와 상의해 정하는 편이 현실적입니다.'
    }
];

export default function TennisStartingCompleteGuidePage() {
    const title = '테니스 시작하기 가이드 — 준비물, 라켓 사양, 레슨 고르기, 기본 용어';
    const excerpt = '처음 테니스를 시작할 때 무엇을 준비하고, 라켓은 어떤 사양부터 보고, 레슨장에는 무엇을 물어야 하는지 정리했습니다. ITF 규칙에 나오는 기본 용어와 코트 매너, 첫 게임까지의 단계별 체크도 담았습니다.';

    return (
        <Article
            title={title}
            excerpt={excerpt}
            date="2026-01-26"
            slug="tennis-starting-complete-guide"
            author="TennisFriends"
        >
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950 p-6 rounded-lg mb-8 border border-emerald-100 dark:border-emerald-900">
                <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300">
                        입문자용
                    </Badge>
                    <Badge className="bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300">
                        확인 질문 포함
                    </Badge>
                </div>
                <p className="article-summary text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                    테니스를 처음 시작하면 무엇을 사야 하는지, 어디서 배워야 하는지, 코트에서 오가는 말은 무슨 뜻인지가 한꺼번에 궁금해집니다. 이 글은 USTA·LTA·ITF 같은 테니스 기관의 공개 자료로 확인한 내용과 편집부 의견을 나눠 정리했습니다. 비용은 시설마다 달라 숫자 대신 확인할 질문으로 안내합니다.
                </p>
            </div>

            <TOC items={tocItems} />

            <section id="start-plan" className="mb-16">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">1. 처음 정할 세 가지</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                    아래 세 가지는 편집부가 제안하는 출발 질문입니다. 처음 2주 안에 답을 정해 두면 장비를 먼저 사 놓고 쓰지 않는 일을 줄일 수 있습니다.
                </p>
                <ol className="list-decimal pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                    <li><strong>어디서 칠까</strong>: 실내 연습장 레슨인지, 실외 코트 레슨인지, 공공 코트를 직접 예약할지</li>
                    <li><strong>무엇으로 칠까</strong>: 레슨장 대여 라켓, 지인에게 빌린 라켓, 데모 라켓, 직접 구매 중 무엇으로 시작할지</li>
                    <li><strong>누구와 칠까</strong>: 코치와 레슨으로 시작할지, 친구와 먼저 공을 주고받을지</li>
                </ol>
            </section>

            <section id="preparation" className="mb-16">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">2. 준비물: 자료가 말하는 것과 확인할 것</h2>
                <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <table className="w-full text-sm text-left">
                        <caption className="p-3 text-left text-gray-600 dark:text-gray-400">입문 준비물별 공개 자료 내용과 직접 확인할 것</caption>
                        <thead className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
                            <tr>
                                <th scope="col" className="px-4 py-3">준비물</th>
                                <th scope="col" className="px-4 py-3">자료가 말하는 것</th>
                                <th scope="col" className="px-4 py-3">내가 확인할 것</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">라켓과 공</th>
                                <td className="px-4 py-3">USTA에 실린 2020년 글은 가장 기본으로 라켓과 공이 필요하다고 말합니다. LTA는 라켓, 공, 함께 칠 사람으로 시작하라고 하고, 더 느린 공(compression balls)이 시작을 쉽게 할 수 있다고 안내합니다.</td>
                                <td className="px-4 py-3">레슨장에서 공을 제공하는지, 느린 공으로 연습할 수 있는지</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">신발</th>
                                <td className="px-4 py-3">같은 USTA 글은 지지력이 좋고, 코트에 지워지지 않는 자국을 남길 수 있는 검은 밑창이 아닌 운동화를 신으라고 합니다.</td>
                                <td className="px-4 py-3">시설에 신발 규정(밑창 색, 코트 전용화)이 있는지</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">라켓 빌리기</th>
                                <td className="px-4 py-3">USTA 글은 친구의 쓰지 않는 라켓을 빌리거나, 대부분의 센터·매장에서 소액으로 데모 라켓을 써 볼 수 있다고 소개합니다. 미국 기준 설명입니다.</td>
                                <td className="px-4 py-3">국내 레슨장·매장의 대여·시타 가능 여부와 조건</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">옷</th>
                                <td className="px-4 py-3">확인한 기관 자료에서 구체적인 기준을 찾지 못했습니다.</td>
                                <td className="px-4 py-3">움직이기 편한 운동복이면 충분한지 레슨장에 물어보기 (편집부 의견)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                    신발은 <Link href="/blog/tennis-shoes-selection-guide" className="text-indigo-600 underline">테니스화 고르는 기준</Link>에서 더 자세히 볼 수 있습니다.
                </p>
            </section>

            <section id="racket" className="mb-16">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">3. 라켓은 사양부터 봅니다</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                    국제테니스연맹(ITF)의 <a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">2026 테니스 규칙</a> 부록 II는 라켓 전체 길이를 73.7cm(29.0인치), 전체 폭을 31.7cm(12.5인치) 이하로 정하고, 줄을 친 타구면은 길이 39.4cm(15.5인치), 폭 29.2cm(11.5인치)를 넘지 않도록 합니다. 대회에 나갈 계획이 있다면 길이 표기를 확인하세요.
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                    입문용 사양에 대해서는 USTA 사이트에 실린 <a href="https://www.usta.com/en/home/improve/gear-up/national/how-does-a-racquet-s-size--weight-and-length-affect-my-strokes-.html" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">2017년 TENNIS Magazine 제공 글</a>이 헤드 100~115제곱인치, 무게 9.5~11온스(약 269~312g, 힘이 있으면 무거운 쪽), 길이는 필요가 분명해질 때까지 표준 27인치를 제안합니다. 오래된 잡지 글이고 규칙이 아니므로, 출발점으로만 보고 시타로 확인하세요.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    무게·헤드·그립을 더 자세히 비교하려면 <Link href="/blog/tennis-racket-selection-guide" className="text-indigo-600 underline">라켓 고르는 기준</Link>을 참고하세요. 이 글은 특정 모델이나 가격을 추천하지 않습니다.
                </p>
            </section>

            <section id="finding-lessons" className="mb-16">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">4. 레슨장과 코치 찾는 법</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    레슨장은 집이나 직장에서 꾸준히 다닐 수 있는 거리인지가 먼저입니다. 그다음 아래 항목을 상담이나 체험 레슨에서 직접 확인해 보세요. 아래 목록은 편집부가 정리한 확인 항목입니다.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white dark:bg-gray-800 border-2 border-amber-100 dark:border-amber-900">
                        <CardContent className="p-6">
                            <h3 className="text-lg font-bold mb-3 text-amber-700 dark:text-amber-300">레슨장 고를 때 확인할 것</h3>
                            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                                <li>실내(연습장) / 실외(코트) 여부와 날씨·계절에 따른 운영</li>
                                <li>1회 실제 레슨 시간, 주당 횟수, 개인·그룹 인원</li>
                                <li>레슨비에 코트 사용료·공 비용이 포함되는지</li>
                                <li>결석·보강 규정과 환불 기준</li>
                                <li>레슨 외 연습(볼머신, 대관)을 할 수 있는지</li>
                            </ul>
                        </CardContent>
                    </Card>
                    <Card className="bg-white dark:bg-gray-800 border-2 border-amber-100 dark:border-amber-900">
                        <CardContent className="p-6">
                            <h3 className="text-lg font-bold mb-3 text-amber-700 dark:text-amber-300">체험 레슨에서 볼 것</h3>
                            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                                <li>그립·준비 자세 같은 기본을 설명하고 교정해 주는지</li>
                                <li>공만 많이 던져 주기보다 무엇을 고칠지 짚어 주는지</li>
                                <li>내 목표(취미, 게임, 대회)와 수준에 맞춰 계획을 이야기하는지</li>
                                <li>통증이나 불편함을 말했을 때 쉬어 가도록 안내하는지</li>
                                <li>질문하기 편하고 설명이 이해하기 쉬운지</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                    * 코치 자격이나 경력이 궁금하면 상담 때 직접 물어보세요. 자격 종류는 기관마다 다르며, 이 글은 특정 레슨장이나 자격을 추천하지 않습니다.
                </p>
            </section>

            <section id="dictionary" className="mb-16">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">5. 규칙에 나오는 기본 용어</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                    아래 뜻은 ITF 2026 테니스 규칙에서 확인한 내용입니다. 동호회마다 노애드처럼 다른 방식을 쓰는 경우가 있으니 경기 전에 확인하세요.
                </p>
                <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <table className="w-full text-sm text-left">
                        <caption className="p-3 text-left text-gray-600 dark:text-gray-400">입문자가 먼저 알아 둘 테니스 용어와 ITF 규칙 근거</caption>
                        <thead className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
                            <tr>
                                <th scope="col" className="px-4 py-3">용어</th>
                                <th scope="col" className="px-4 py-3">뜻</th>
                                <th scope="col" className="px-4 py-3">규칙 근거</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">듀스 (Deuce)</th>
                                <td className="px-4 py-3">양쪽이 3포인트씩 딴 상태. 듀스 직후 연속으로 2포인트를 따야 게임을 가져가고, 어드밴티지를 가진 쪽이 다음 포인트를 잃으면 다시 듀스가 됩니다.</td>
                                <td className="px-4 py-3">규칙 5a</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">폴트 (Fault)</th>
                                <td className="px-4 py-3">규칙 19가 “서비스는 다음의 경우 폴트”라며 열거한 경우에 해당하는 서비스 실패. 구체적인 경우는 규칙 본문을 확인하세요.</td>
                                <td className="px-4 py-3">규칙 19</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">더블 폴트</th>
                                <td className="px-4 py-3">연속 두 번 폴트를 하면 서버가 포인트를 잃습니다. 규칙 본문에는 “더블 폴트”라는 말 대신 이 설명이 나옵니다.</td>
                                <td className="px-4 py-3">규칙 24a</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">풋 폴트</th>
                                <td className="px-4 py-3">서브 동작 중 서버의 발 위치 규정을 어긴 경우</td>
                                <td className="px-4 py-3">규칙 18</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">렛 (Let)</th>
                                <td className="px-4 py-3">서브한 공이 네트·스트랩·밴드에 닿고 나머지는 정상이면 서비스 렛이 되어 그 서비스는 무효이고 다시 서브합니다. 렛이 선언되면 포인트를 다시 하지만, 두 번째 서비스에서 서비스 렛이 나온 경우는 그 서비스만 다시 합니다.</td>
                                <td className="px-4 py-3">규칙 22a, 23</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section id="etiquette" className="mb-16">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">6. 코트 매너</h2>
                <Card className="bg-pink-50 dark:bg-pink-950/20 border-pink-100 dark:border-pink-900/50">
                    <CardContent className="p-6">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">아래는 동호인 코트에서 흔히 지키는 매너를 편집부가 정리한 것으로, 규칙 조항이 아닙니다.</p>
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">코트 뒤를 지나갈 때</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    다른 코트 뒤로 지나갈 때는 <strong>포인트가 끝날 때까지 기다렸다가</strong> 빠르게 이동합니다. 랠리 중에 뒤에서 움직이면 시야를 가릴 수 있습니다.
                                </p>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">공을 돌려줄 때</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    옆 코트에서 공이 넘어왔다면 그쪽 포인트가 끝난 뒤, 상대가 받기 좋게 돌려줍니다.
                                </p>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">인·아웃 콜</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    심판 없는 경기에서 누가 어떻게 콜할지는 대회·클럽의 규정을 따릅니다. 첫 게임 전에 그 모임의 방식을 물어보세요.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <div className="mt-4 text-center">
                    <Link href="/blog/tennis-etiquette-and-manners" className="inline-flex items-center text-pink-600 font-bold hover:underline">
                        테니스 에티켓 가이드 전체 보기
                    </Link>
                </div>
            </section>

            <section id="stages" className="mb-16">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">7. 첫 게임까지 단계별 체크</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                    배우는 속도는 사람마다 달라서 아래 단계에는 기간을 붙이지 않았습니다. 편집부가 제안하는 확인표이며, 다음 단계로 넘어갈지는 코치와 상의하세요.
                </p>
                <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <table className="w-full text-sm text-left">
                        <caption className="p-3 text-left text-gray-600 dark:text-gray-400">첫 게임까지 단계별 확인표 (편집부 예시, 기간 기준 아님)</caption>
                        <thead className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
                            <tr>
                                <th scope="col" className="px-4 py-3">단계</th>
                                <th scope="col" className="px-4 py-3">해 볼 것</th>
                                <th scope="col" className="px-4 py-3">다음 단계로 갈 신호</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">공 맞히기</th>
                                <td className="px-4 py-3">그립과 준비 자세, 코치가 보내 주는 공 치기</td>
                                <td className="px-4 py-3">준비 자세를 스스로 다시 잡을 수 있다</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">랠리</th>
                                <td className="px-4 py-3">서비스 라인 안쪽에서 짧게 주고받기, 벽치기</td>
                                <td className="px-4 py-3">몇 번 이어지는 랠리가 자주 나온다</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">서브와 점수</th>
                                <td className="px-4 py-3">서브 토스 연습, 위 용어표로 점수 부르기</td>
                                <td className="px-4 py-3">듀스와 렛 상황을 설명할 수 있다</td>
                            </tr>
                            <tr>
                                <th scope="row" className="px-4 py-3 font-medium">첫 게임</th>
                                <td className="px-4 py-3">비슷한 수준끼리 복식 몇 게임</td>
                                <td className="px-4 py-3">모임의 콜 방식과 순서를 알고 들어간다</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section id="sources" className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">참고한 자료</h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li><a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">ITF, 2026 Rules of Tennis</a>: 부록 II 라켓 규격, 규칙 5a·18·19·22a·23·24a 용어</li>
                    <li><a href="https://www.usta.com/en/home/stay-current/midwest/chicago/how-to-start-playing-tennis--or-pick-the-racquet-up-again-.html" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">USTA, How to Start Playing Tennis (Or Pick the Racquet Up Again) (2020)</a>: 라켓과 공, 신발 밑창, 라켓 빌리기·데모. 미국 기준 글입니다.</li>
                    <li><a href="https://www.lta.org.uk/play-compete/getting-started/adult-tennis/" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">LTA, Getting started</a>: 라켓·공·함께 칠 사람, 느린 공, 누구나 칠 수 있다는 안내</li>
                    <li><a href="https://www.usta.com/en/home/improve/gear-up/national/how-does-a-racquet-s-size--weight-and-length-affect-my-strokes-.html" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">USTA, How does a racquet&apos;s size, weight and length affect my strokes? (2017)</a>: 입문자 헤드·무게·길이 제안. TENNIS Magazine 제공 글입니다.</li>
                </ul>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">모든 자료는 2026년 12월 24일에 확인했습니다. “편집부”로 표시한 목록과 표는 위 자료를 바탕으로 한 예시입니다.</p>
            </section>

            <section id="faq" className="mb-12">
                <FAQ items={faqs} />
            </section>

            <section className="mb-12">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl text-center">
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed font-medium">
                        처음에는 장비보다 꾸준히 갈 수 있는 레슨 한 곳과 함께 칠 사람 한 명이 더 중요합니다. 위 질문을 들고 가까운 레슨장 몇 곳에 상담해 보세요.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/blog/tennis-racket-selection-guide" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full font-bold transition shadow-lg">
                            라켓 사양 비교하기
                        </Link>
                        <Link href="/blog/tennis-shoes-selection-guide" className="bg-white hover:bg-gray-50 text-emerald-600 px-6 py-3 rounded-full font-bold transition shadow-lg border border-emerald-200">
                            테니스화 고르기
                        </Link>
                    </div>
                </div>
            </section>
        </Article>
    );
}
