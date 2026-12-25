import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, Swords } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "테니스 플레이 스타일 테스트 | TennisFriends",
  description: "14개 질문의 답을 점수로 더해 7가지 플레이 성향 유형 중 하나를 보여 주는 자기 점검 테스트입니다.",
  openGraph: {
    title: "테니스 플레이 스타일 테스트",
    description: "14개 질문으로 7가지 플레이 성향 유형 중 가장 가까운 하나를 확인합니다.",
    type: "website",
    url: "https://tennisfrens.com/utility/play-style-test",
    locale: "ko_KR",
    siteName: "TennisFriends",
  },
};

// 결과 유형 이름은 src/lib/playStyleTest.ts 의 playStyleResults 와 같아야 합니다.
const styles = [
  { name: "공격가형", summary: "첫 전략에서 '강한 서브로 압박', 실수·집중력 저하·스트레스 문항에서 '더 공격적으로 밀어붙인다', 상대 실수에 '더 강하게 압박한다'를 고를 때 (3점 보기가 있는 질문 5개)" },
  { name: "전략가형", summary: "'상대 패턴 파악', '원인을 분석한다', '각도로 리턴한다'처럼 분석·각도 보기를 고를 때 (3점 보기가 있는 질문 14개)" },
  { name: "수비형", summary: "'안정적으로 버틴다', '안전한 샷으로 돌아간다'처럼 안정 보기를 고를 때 (3점 보기가 있는 질문 13개)" },
  { name: "올라운더형", summary: "'상황에 맞게 조절한다', '상황 보며 조절'처럼 상황에 맞춘다는 보기를 고를 때 (3점 보기가 있는 질문 12개)" },
  { name: "본능형", summary: "'감으로 승부', '예상 밖의 샷을 시도한다'처럼 감각·즉흥 보기를 고를 때 (3점 보기가 있는 질문 14개)" },
  { name: "파워 베이스라인형", summary: "긴 랠리에서 '더 강하게 밀어붙인다', 강한 샷에 '더 강하게 받아친다', 강한 서브에 '강하게 리턴한다', 상대가 네트에 오면 '강한 패싱샷'을 고르고, 네트로 들어가는 보기는 고르지 않을 때 (3점 보기가 있는 질문 5개)" },
  { name: "네트러시형", summary: "'네트로 전진한다', '앞으로 들어가 발리나 스매시로 끝낸다', '네트로 붙어 압박한다', '리턴하고 바로 네트로 들어간다'를 고를 때 (3점 보기가 있는 질문 4개)" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <BreadcrumbSchema items={[
        { name: '홈', item: getSiteUrl() },
        { name: '유틸리티', item: `${getSiteUrl()}/utility` },
        { name: '플레이 스타일 테스트', item: `${getSiteUrl()}/utility/play-style-test` }
      ]} />
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="border-pink-100 bg-gradient-to-br from-pink-50 via-white to-orange-50">
          <CardHeader>
            <Badge className="w-fit bg-pink-600 text-white">Play Style</Badge>
            <h1 className="mt-3 text-4xl font-semibold leading-none">
              테니스 플레이 스타일 테스트
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              14개 질문에 하나씩 답하면, 각 답에 붙은 점수를 7개 유형별로 더해 가장 점수가 높은 유형 하나를 보여 줍니다.
              실력이나 NTRP 레벨을 재는 테스트가 아니라, 내가 어떤 선택을 자주 하는지 돌아보는 자기 점검용입니다.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm font-semibold text-slate-700">결과로 나올 수 있는 7가지 유형</p>
            <ul id="result-types" className="grid gap-3 sm:grid-cols-2">
              {styles.map((style) => (
                <li key={style.name} className="rounded-xl border bg-white p-4 text-sm">
                  <span className="block font-semibold text-slate-900">{style.name}</span>
                  <span className="mt-1 block leading-6 text-muted-foreground">{style.summary}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="bg-pink-600 hover:bg-pink-700"><Link href="/utility/play-style-test/test">
                  <Sparkles className="mr-2 h-4 w-4" />
                  테스트 시작
                </Link></Button>
              <Button asChild variant="outline"><Link href="#how-it-works">
                  <ArrowRight className="mr-2 h-4 w-4" />
                  계산 방식 보기
                </Link></Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Swords className="h-5 w-5 text-pink-600" />
              결과를 읽는 방법
            </CardTitle>
          </CardHeader>
          <CardContent id="how-it-works" className="space-y-3 text-sm leading-6 text-muted-foreground">
            <p>
              각 보기에는 7개 유형별 점수(0~3점)가 정해져 있고, 고른 답의 점수를 모두 더해 합계가 가장 큰 유형이 결과가 됩니다.
              합계가 같으면 위 목록에서 앞에 있는 유형이 결과로 나옵니다(공격가형 → 전략가형 → 수비형 → 올라운더형 → 본능형 → 파워 베이스라인형 → 네트러시형 순).
            </p>
            <p>
              유형마다 3점이 붙는 보기 수가 다릅니다. 전략가형·본능형은 14개 질문 모두에, 수비형은 13개, 올라운더형은 12개 질문에 3점 보기가 있지만,
              공격가형은 5개, 파워 베이스라인형은 5개, 네트러시형은 4개 질문에만 있습니다. 공격적인 보기 안에서는 실수·스트레스 문항에서 &lsquo;더 공격적으로&rsquo;를 많이 고르면 공격가형,
              뒤에서 강하게 받아치는 보기를 고르면 파워 베이스라인형, 앞으로 들어가는 보기를 고르면 네트러시형 쪽으로 점수가 모입니다.
            </p>
            <p>
              참고로 TennisFriends 편집팀이 14개 질문의 가능한 답 조합(5의 14제곱 가지)을 모두 계산해 보니(2026년 12월), 올라운더형 약 25%, 전략가형·수비형 각각 약 22%, 본능형 약 17%, 공격가형 약 10%,
              파워 베이스라인형·네트러시형 각각 약 2%였습니다. 실제 답은 무작위가 아니므로 이 비율은 &lsquo;어느 유형이 흔한가&rsquo;가 아니라 계산 구조를 보여 주는 숫자일 뿐입니다.
            </p>
            <p>
              결과 화면의 강점·개선점·추천 훈련과 육각형 그래프는 그 유형에 대해 TennisFriends 편집팀이 미리 적어 둔 설명입니다.
              내 답변으로 실력을 측정한 값이 아닙니다.
            </p>
            <p>
              프로 경기에서 쓰는 플레이 스타일 분류는 실제 경기 데이터로 정합니다. 예를 들어 ATP 투어는 TennisViz 데이터로 선수를 빅 서버,
              서브 앤 발리어, 올코트, 공격형 베이스라이너, 안정형 베이스라이너, 카운터펀처 같은 유형으로 나눈다고 소개합니다(
              <a href="https://www.atptour.com/en/news/insights-playing-styles" target="_blank" rel="noopener noreferrer" className="font-semibold text-pink-700 underline">ATP Tour, 2022년 8월 5일</a>
              ). 이 테스트는 그런 경기 데이터가 아니라 내 답만 쓰므로, 같은 유형의 선수를 찾아 주지 않습니다.
            </p>
            <p>
              결과는 다음 연습에서 살릴 장면과 보완할 장면을 한두 개 고르는 출발점으로 쓰세요. 실제 경기 영상이나 점수 기록과 함께 보면 더 정확합니다.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
