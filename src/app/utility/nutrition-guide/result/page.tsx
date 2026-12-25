import { AccessibleErrorState } from '@/components/AccessibleErrorState';

export default function NutritionGuideResult() {
  return (
    <AccessibleErrorState
      title="이 영양 계획 결과는 더 이상 제공하지 않습니다"
      description="개인 맞춤 영양 계획 도구는 개인에게 믿을 수 있는 계획을 만들어 낼 수 없어서 제공을 종료했고, 예전 결과 주소도 더 이상 결과를 보여 주지 않습니다. NHS 균형 식사 안내(Eatwell Guide)를 바탕으로 한 평소 식사 기본과 경기 전후 식사 기록표는 테니스 영양 가이드에서 볼 수 있습니다. 개인에게 맞춘 식사 계획이 필요하거나 질환·음식 알레르기가 있다면 담당 의료진이나 등록 영양사와 상의하세요."
      actionLabel="테니스 영양 가이드로 가기"
      actionHref="/utility/nutrition-guide"
    />
  );
}
