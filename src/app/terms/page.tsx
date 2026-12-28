import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '이용약관 | 테니스프렌즈',
    description: '테니스프렌즈 이용약관입니다. 가입 없이 쓰는 글·선수 정보·무료 도구의 이용 조건과, 브라우저에만 저장되는 기록 및 참고용 결과의 한계를 안내합니다.',
    alternates: {
        canonical: 'https://tennisfrens.com/terms',
    },
    openGraph: {
        title: '이용약관 | 테니스프렌즈',
        description: '가입 없이 쓰는 글·선수 정보·무료 도구의 이용 조건과 참고용 결과의 한계를 안내합니다.',
        url: 'https://tennisfrens.com/terms',
        type: 'website',
    },
    robots: {
        index: true,
        follow: true,
    },
};

const boxClass = 'bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800';
const titleClass = 'text-xl font-bold mb-4 flex items-center gap-2';
const listClass = 'list-decimal pl-5 space-y-3 text-gray-800 dark:text-gray-200';
const linkClass = 'text-blue-700 dark:text-blue-300 underline';

function SectionBar() {
    return <span className="w-1.5 h-6 bg-blue-500 rounded-full inline-block" aria-hidden="true"></span>;
}

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
            <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:py-16">
                {/* Header */}
                <header className="mb-12 text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
                        이용약관
                    </h1>
                    <p className="text-gray-700 dark:text-gray-300">
                        테니스프렌즈를 이용할 때 적용되는 조건입니다.
                    </p>
                </header>

                {/* Content */}
                <div className="prose prose-lg dark:prose-invert max-w-none space-y-12">

                    <section>
                        <p className="leading-relaxed">
                            본 약관은 <strong>테니스프렌즈</strong>(tennisfrens.com, 이하 &lsquo;사이트&rsquo;) 운영자가 제공하는 온라인 서비스(이하 &lsquo;서비스&rsquo;)의 이용 조건을 정합니다. 서비스는 회원가입이나 로그인 없이 누구나 무료로 이용할 수 있습니다.
                        </p>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제1조 (목적)
                        </h2>
                        <p className="text-gray-800 dark:text-gray-200">
                            본 약관은 운영자가 운영하는 웹사이트의 이용과 관련하여 운영자와 이용자 간의 권리, 의무 및 책임 사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
                        </p>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제2조 (정의)
                        </h2>
                        <ol className={listClass}>
                            <li>&lsquo;서비스&rsquo;란 사이트에서 제공하는 테니스 관련 블로그 글, 선수 정보, 퀴즈와 무료 도구를 말합니다. 사이트와 연결된 네이버 카페는 네이버에서 운영되는 별도의 서비스이며 이 약관의 서비스에 포함되지 않습니다.</li>
                            <li>&lsquo;이용자&rsquo;란 서비스를 이용하는 모든 사람을 말합니다. 사이트에는 회원 제도가 없습니다.</li>
                            <li>&lsquo;콘텐츠&rsquo;란 서비스 안에서 제공되는 글, 이미지, 표, 데이터 등 모든 정보를 말합니다.</li>
                            <li>&lsquo;기기 내 기록&rsquo;이란 NTRP 결과, 경기 기록, 목표처럼 이용자가 도구를 쓰는 동안 이용자의 브라우저에만 저장되는 정보를 말합니다.</li>
                        </ol>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제3조 (약관의 효력 및 변경)
                        </h2>
                        <ol className={listClass}>
                            <li>본 약관은 서비스 화면에 게시함으로써 효력이 발생합니다.</li>
                            <li>운영자는 관련 법령을 위반하지 않는 범위에서 본 약관을 변경할 수 있으며, 변경된 약관은 적용일자 7일 전부터 서비스 내에 공지합니다.</li>
                            <li>이용자가 변경된 약관에 동의하지 않는 경우 서비스 이용을 중단할 수 있습니다. 회원 계정이 없으므로 별도의 탈퇴 절차는 없습니다.</li>
                        </ol>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제4조 (서비스의 내용)
                        </h2>
                        <p className="mb-4 text-gray-800 dark:text-gray-200">운영자가 제공하는 서비스는 다음과 같습니다.</p>
                        <ol className={listClass}>
                            <li>테니스 기술·전술·장비·규칙·건강 관련 블로그 글</li>
                            <li>프로 테니스 선수 프로필</li>
                            <li>
                                자가 점검과 계산·기록 도구: 15문항 NTRP 비공식 자가점검, 플레이 스타일 진단, 스트링 텐션 계산기, 장비 추천, 경기 기록, 목표 설정, 훈련 계획, 부상 위험 자가 점검, 영양 가이드 등 (
                                <Link href="/utility" className={linkClass}>전체 도구 목록</Link>)
                            </li>
                            <li>테니스 규칙·점수 퀴즈</li>
                            <li>네이버 카페로 이동하는 링크</li>
                        </ol>
                        <p className="mt-4 text-gray-800 dark:text-gray-200">
                            코트 예약 도구처럼 &lsquo;데모&rsquo;로 표시된 도구는 흐름을 체험하는 화면이며, 실제 예약이나 결제가 이루어지지 않습니다.
                        </p>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제5조 (기기 내 기록)
                        </h2>
                        <ol className={listClass}>
                            <li>기기 내 기록은 사이트 서버로 전송되지 않고 이용자의 브라우저에만 저장됩니다. 운영자는 이 기록을 보거나 백업하거나 복구할 수 없습니다.</li>
                            <li>브라우저의 사이트 데이터를 지우거나, 다른 기기나 브라우저로 접속하거나, 저장소 사용이 막힌 환경에서는 기록이 보이지 않거나 사라질 수 있습니다.</li>
                            <li>자세한 저장 항목과 삭제 방법은 <Link href="/privacy" className={linkClass}>개인정보처리방침</Link>에서 확인할 수 있습니다.</li>
                        </ol>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제6조 (이용자의 의무)
                        </h2>
                        <p className="mb-4 text-gray-800 dark:text-gray-200">이용자는 다음 행위를 하여서는 안 됩니다.</p>
                        <ol className={listClass}>
                            <li>타인의 정보를 도용하는 행위</li>
                            <li>서비스 운영을 방해하는 행위</li>
                            <li>서비스를 이용하여 법령이나 사회 질서에 어긋나는 행위를 하는 것</li>
                            <li>운영자 또는 제3자의 지식재산권을 침해하는 행위</li>
                            <li>서비스의 콘텐츠를 무단으로 복제, 배포, 전송하는 행위</li>
                        </ol>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제7조 (참고용 결과와 면책)
                        </h2>
                        <ol className={listClass}>
                            <li>NTRP 자가점검, 부상 위험 자가 점검, 영양 가이드 등 도구의 결과와 글의 내용은 일반적인 참고 자료이며, 공식 등급이나 코치의 평가, 의료진의 진단·치료를 대체하지 않습니다. 몸에 이상이 있거나 부상이 의심되면 의료진과 상담하세요.</li>
                            <li>대회 규정, 코트 운영 방침, 장비 사양처럼 바뀔 수 있는 정보는 각 글에 연결된 공식 출처에서 최신 내용을 확인하세요.</li>
                            <li>운영자는 천재지변, 시스템 장애 등 불가항력으로 인한 서비스 중단에 대해 책임을 지지 않습니다. 다만 운영자의 고의 또는 중대한 과실로 인한 경우에는 그러하지 않습니다.</li>
                            <li>이용자가 서비스를 이용하여 기대하는 수익을 얻지 못하거나 서비스를 통해 얻은 자료로 인해 손해를 입은 경우 운영자는 이에 대해 책임을 지지 않습니다. 다만 운영자의 고의 또는 중대한 과실로 인한 손해는 그러하지 않습니다.</li>
                            <li>글이나 도구 결과에서 틀린 내용을 발견하면 <Link href="/contact" className={linkClass}>문의하기</Link> 페이지로 알려 주세요. 운영자는 알려 준 내용을 확인해 바로잡도록 노력합니다.</li>
                        </ol>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제8조 (외부 링크)
                        </h2>
                        <p className="text-gray-800 dark:text-gray-200">
                            서비스에는 네이버 카페, 공식 규정·대회·제조사 페이지 등 외부 사이트로 가는 링크가 있습니다. 외부 사이트의 내용과 이용 조건, 개인정보 처리는 각 사이트의 정책을 따릅니다.
                        </p>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제9조 (지식재산권)
                        </h2>
                        <ol className={listClass}>
                            <li>서비스 내 운영자가 제작한 콘텐츠에 대한 저작권 및 기타 지식재산권은 운영자에게 귀속됩니다.</li>
                            <li>글에서 인용한 공식 규정, 대회 자료, 제조사 자료 등의 원문에 대한 권리는 각 권리자에게 있습니다.</li>
                            <li>이용자는 서비스를 이용하면서 얻은 정보를 운영자의 사전 승인 없이 상업적으로 이용하거나 제3자에게 제공할 수 없습니다.</li>
                        </ol>
                    </section>

                    <section className={boxClass}>
                        <h2 className={titleClass}>
                            <SectionBar />
                            제10조 (문의 및 분쟁 해결)
                        </h2>
                        <ol className={listClass}>
                            <li>서비스나 약관에 관한 문의는 <Link href="/contact" className={linkClass}>문의하기</Link> 페이지의 이메일(contact@tennisfrens.com)로 보낼 수 있습니다.</li>
                            <li>서비스 이용과 관련하여 분쟁이 발생한 경우, 운영자와 이용자는 상호 협의하여 원만하게 해결하도록 노력합니다.</li>
                            <li>본 약관에 명시되지 않은 사항에 대해서는 관련 법령에 따릅니다.</li>
                        </ol>
                    </section>

                    <section aria-labelledby="terms-history" className="pt-8 border-t border-gray-200 dark:border-gray-800">
                        <h2 id="terms-history" className={titleClass}>
                            <SectionBar />
                            부칙 및 개정 이력
                        </h2>
                        <p className="mb-3 text-gray-800 dark:text-gray-200">
                            본 약관은 <strong>2026년 12월 28일</strong> 공고하고 <strong>2027년 1월 11일</strong>부터 시행합니다. 시행일 전까지는 종전 약관이 적용됩니다.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-gray-800 dark:text-gray-200">
                            <li>2027년 1월 11일 시행: 회원 관련 조항 삭제(회원 제도 없음), 기기 내 기록·외부 링크·인용 자료 권리 조항 추가, 면책 조항에 운영자의 고의 또는 중대한 과실 예외 명시, 오류 신고 경로 추가</li>
                            <li>2025년 1월 1일 시행: 종전 약관</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
}
