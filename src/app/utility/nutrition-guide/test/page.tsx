import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NutritionGuideTest() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-16" aria-labelledby="nutrition-test-retired-title">
      <h1 id="nutrition-test-retired-title" className="text-2xl font-bold text-gray-900">
        개인 맞춤 영양 계획 도구는 더 이상 제공하지 않습니다
      </h1>
      <p className="mt-4 text-base leading-7 text-gray-700">
        이 주소에서 운영하던 입력형 영양 계획 도구는 개인에게 믿을 수 있는 계획을 만들어 낼 수 없어서 제공을 종료했습니다.
      </p>
      <p className="mt-3 text-base leading-7 text-gray-700">
        대신 테니스 영양 가이드에서 NHS 균형 식사 안내를 바탕으로 한 평소 식사 기본과, 경기·연습 전후 식사를 스스로 적어 보는 기록표를 볼 수 있습니다.
        개인에게 맞춘 식사 계획이 필요하거나 질환·음식 알레르기가 있다면 담당 의료진이나 등록 영양사와 상의하세요.
      </p>
      <div className="mt-8">
        <Button asChild>
          <Link href="/utility/nutrition-guide">테니스 영양 가이드로 가기</Link>
        </Button>
      </div>
    </section>
  );
}
