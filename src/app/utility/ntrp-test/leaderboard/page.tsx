import Link from "next/link";
import { LockKeyhole, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-white py-12 dark:bg-gray-950">
      <div className="container mx-auto max-w-3xl container-padding">
        <Card>
          <CardContent className="p-8 text-center sm:p-12">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100"><Trophy className="h-8 w-8 text-yellow-700" aria-hidden="true" /></div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">공개 리더보드는 운영하지 않습니다</h1>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600 dark:text-gray-300">TennisFriends는 로그인 없이 이용하는 공개 도구입니다. 방문자 점수를 모아 순위를 만드는 기능이 없고 다른 방문자의 결과를 공개하지 않으며, NTRP 기록은 사용 중인 브라우저에만 저장됩니다.</p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600 dark:text-gray-300">
              공식 NTRP 등급(1.5~7.0, 0.5 단위)은 USTA 리그·대회 경기 결과로 산출됩니다. 이 사이트의 자가점검 점수는 그 등급이 아니므로 다른 사람과 순위를 매기는 데 쓰기 어렵습니다(출처:{" "}
              <a href="https://www.usta.com/en/home/coach-organize/tennis-tool-center/run-usta-programs/national/understanding-ntrp-ratings.html" target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                USTA 공식 NTRP 안내
                <span className="sr-only"> (새 창에서 열림)</span>
              </a>
              ).
            </p>
            <div className="mx-auto mt-6 flex max-w-md items-start gap-3 rounded-lg bg-emerald-50 p-4 text-left text-sm text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100"><LockKeyhole className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" /><span>샘플 점수를 실제 사용자 순위처럼 표시하지 않습니다.</span></div>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button asChild><Link href="/utility/ntrp-test">NTRP 테스트하기</Link></Button><Button asChild variant="outline"><Link href="/utility/ntrp-test/stats">내 기록 보기</Link></Button></div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
