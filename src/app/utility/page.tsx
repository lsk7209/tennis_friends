"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Settings,
  Shield,
  Trophy,
  Calculator,
  Target,
  TrendingUp,
  Zap,
  Brain,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Calendar,
  RotateCcw,
  AlertTriangle,
  Lightbulb,
  FileText,
  Crosshair,
  Video,
  BarChart,
  Gauge,
  Waves,
  Hand,
  Settings2,
  Moon,
  School,
  BookOpen,
  Users,
  MapPin,
  Book,
  Activity,
  Heart,
  TrendingUp as TrendingIcon,
  Clock,
  Award,
  Globe,
  Gamepad2,
  Footprints,
  Flame,
} from "lucide-react";
import type { UtilityMetadata } from "@/lib/utilities";
import { getUtilityContract, UTILITY_CONTRACT_LABELS } from "@/lib/utility-contracts";

// ============================================
// 유틸리티 메타데이터 관리 시스템
// ============================================
const utilitiesMetadata: UtilityMetadata[] = [
  {
    id: "play-style-test",
    title: "테니스 플레이 스타일 진단",
    description:
      "7가지 플레이 스타일 중 당신의 고유한 테니스 성향을 발견하고 맞춤형 조언을 받으세요.",
    icon: Sparkles,
    status: "완료",
    features: [
      "7가지 스타일",
      "맞춤형 조언",
      "프로 선수 비교",
      "훈련 루틴 추천",
    ],
    gradient: "from-purple-500 via-pink-500 to-red-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-pink-50 to-red-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-pink-500",
    category: "성향 분석",
  },
  {
    id: "ntrp-test",
    title: "NTRP 실력 테스트",
    description:
      "15개 질문으로 현재 경기 수준을 참고용으로 점검하고 개선 방향을 확인하세요.",
    icon: BarChart3,
    status: "완료",
    features: ["15개 질문", "비공식 자가 진단", "개선 방향 제시", "기기 내 기록"],
    gradient: "from-blue-500 via-cyan-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    category: "실력 측정",
  },
  {
    id: "utr-calculator",
    title: "UTR 레이팅 계산기",
    description:
      "경기 결과를 입력하면 예상 UTR(Universal Tennis Rating)을 계산해드립니다.",
    icon: Calculator,
    status: "완료",
    features: ["경기 결과 분석", "전 세계 표준", "레벨 추정", "성장 추적"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-purple-500",
    category: "실력 측정",
  },
  {
    id: "shoe-recommender",
    title: "AI 테니스화 추천기",
    description:
      "발 모양과 플레이 스타일을 분석하여 최적의 테니스화를 추천해드립니다.",
    icon: Footprints,
    status: "완료",
    features: ["발볼 분석", "스타일 매칭", "브랜드 비교", "최저가 확인"],
    gradient: "from-orange-500 via-red-500 to-yellow-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "장비 추천",
  },
  {
    id: "calorie-calculator",
    title: "테니스 칼로리 계산기",
    description:
      "운동 강도와 시간을 고려하여 정확한 칼로리 소모량을 계산해드립니다.",
    icon: Flame,
    status: "완료",
    features: ["단/복식 구분", "METs 기반", "운동 효과 분석", "다이어트"],
    gradient: "from-green-500 via-yellow-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-green-50 via-yellow-50 to-orange-50",
    iconBg: "bg-gradient-to-br from-green-500 to-yellow-500",
    category: "건강 관리",
  },
  {
    id: "string-tension",
    title: "스트링 텐션 계산기",
    description:
      "라켓, 스트링, 플레이 스타일에 따라 최적의 텐션을 계산해드립니다.",
    icon: Settings,
    status: "완료",
    features: ["맞춤형 계산", "장비별 조정", "전문가 추천"],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-green-500 to-emerald-500",
    category: "장비 설정",
  },
  {
    id: "injury-risk",
    title: "부상 위험 예측",
    description:
      "데이터 기반 분석으로 부상 위험도를 체크하고 안전한 플레이를 위한 조언을 받으세요.",
    icon: Shield,
    status: "완료",
    features: ["위험도 평가", "예방 가이드", "안전한 플레이", "개인별 맞춤"],
    gradient: "from-red-500 via-orange-500 to-amber-500",
    bgColor: "bg-gradient-to-br from-red-50 via-orange-50 to-amber-50",
    iconBg: "bg-gradient-to-br from-red-500 to-orange-500",
    category: "건강 관리",
  },
  {
    id: "equipment-recommendation",
    title: "장비 추천 시스템",
    description:
      "플레이 스타일과 실력에 맞는 최적의 라켓과 스트링을 추천해드립니다.",
    icon: Target,
    status: "완료",
    features: ["맞춤 추천", "브랜드별 비교", "가격대별 옵션", "리뷰 연동"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-purple-500",
    category: "장비 추천",
  },
  {
    id: "match-analyzer",
    title: "경기 분석 도구",
    description:
      "경기 데이터를 분석하여 전술적 개선점을 찾아보세요. 서브, 리턴, 네트 플레이 등 세부 통계를 분석하여 경기력을 객관적으로 평가합니다.",
    icon: TrendingUp,
    status: "완료",
    features: ["경기 분석", "전술 개선", "통계 시각화", "성과 추적"],
    gradient: "from-blue-500 via-indigo-500 to-purple-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-indigo-500",
    category: "경기 분석",
  },
  {
    id: "tennis-dictionary",
    title: "테니스 용어 사전",
    description:
      "자주 헷갈리는 테니스 용어를 검색하고 자세한 설명을 확인하세요. 초보자도 쉽게 이해할 수 있는 쉬운 설명과 예시를 제공합니다.",
    icon: Book,
    status: "완료",
    features: ["용어 검색", "상세 설명", "예시 제공", "즐겨찾기"],
    gradient: "from-emerald-500 via-green-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "교육 도구",
  },
  {
    id: "training-planner",
    title: "훈련 계획 수립",
    description: "개인 실력과 목표에 맞는 체계적인 훈련 계획을 세워보세요.",
    icon: Calculator,
    status: "완료",
    features: ["개인별 계획", "목표 설정", "진도 추적", "조정 가이드"],
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "훈련 계획",
  },
  {
    id: "court-booking",
    title: "코트 예약 흐름 데모",
    description: "예시 코트 데이터로 예약 흐름을 체험하는 데모입니다.",
    icon: Calendar,
    status: "완료",
    features: ["가상 코트", "예약 단계 체험", "결과 예시", "실제 결제 없음"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-blue-500",
    category: "코트 예약",
  },
  {
    id: "opponent-analyzer",
    title: "상대 분석 도구",
    description: "상대의 플레이 스타일을 분석하고 약점을 파악하세요.",
    icon: Users,
    status: "완료",
    features: ["스타일 분석", "약점 파악", "전략 추천", "경기 기록"],
    gradient: "from-orange-500 via-red-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "경기 분석",
  },
  {
    id: "tennis-diet",
    title: "테니스 다이어트 계산기",
    description: "테니스 선수 맞춤 영양 계산과 식단 추천을 받아보세요.",
    icon: Heart,
    status: "완료",
    features: ["영양 계산", "식단 추천", "칼로리 관리", "체중 목표"],
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
    category: "영양 관리",
  },
  {
    id: "fitness-test",
    title: "체력 테스트",
    description: "테니스에 필요한 체력 요소들을 종합적으로 측정하세요.",
    icon: Activity,
    status: "완료",
    features: [
      "종합 체력 측정",
      "세부 데이터 분석",
      "개선 방향 제시",
      "진척도 추적",
    ],
    gradient: "from-amber-500 via-yellow-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50",
    iconBg: "bg-gradient-to-br from-amber-500 to-yellow-500",
    category: "체력 관리",
  },
  {
    id: "goal-setting",
    title: "목표 설정 도구",
    description: "단기 및 장기 목표를 설정하고 달성 계획을 세워보세요.",
    icon: Award,
    status: "완료",
    features: ["SMART 목표", "진척도 관리", "동기 부여", "성과 분석"],
    gradient: "from-lime-500 via-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-lime-50 via-green-50 to-emerald-50",
    iconBg: "bg-gradient-to-br from-lime-500 to-green-500",
    category: "목표 관리",
  },
  {
    id: "nutrition-guide",
    title: "테니스 영양 가이드",
    description: "경기 전후와 훈련에 최적화된 영양 섭취 가이드를 제공합니다.",
    icon: Zap,
    status: "완료",
    features: ["영양 계획", "수분 보충", "에너지 관리", "회복 가이드"],
    gradient: "from-yellow-400 via-orange-400 to-amber-400",
    bgColor: "bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50",
    iconBg: "bg-gradient-to-br from-yellow-400 to-orange-400",
    category: "영양 관리",
  },
  {
    id: "mental-training",
    title: "멘탈 트레이닝",
    description:
      "경기 중 집중력과 멘탈 강화를 위한 심리적 훈련 프로그램입니다.",
    icon: Brain,
    status: "완료",
    features: ["집중력 향상", "스트레스 관리", "자신감 증진", "멘탈 강화"],
    gradient: "from-pink-400 via-rose-400 to-red-400",
    bgColor: "bg-gradient-to-br from-pink-50 via-rose-50 to-red-50",
    iconBg: "bg-gradient-to-br from-pink-400 to-rose-400",
    category: "멘탈 관리",
  },
  {
    id: "court-conditions",
    title: "코트 환경 자가점검",
    description: "직접 확인한 코트와 날씨 조건으로 플레이 참고 점수를 확인하세요. 실시간 조회는 제공하지 않습니다.",
    icon: MapPin,
    status: "완료",
    features: ["코트 환경 직접 입력", "참고 점수", "주의 항목"],
    gradient: "from-sky-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-sky-500 to-blue-500",
    category: "코트 정보",
  },
  {
    id: "weather-check",
    title: "날씨 적합성 체크",
    description: "테니스 플레이에 최적화된 날씨 조건을 분석합니다.",
    icon: Globe,
    status: "완료",
    features: ["날씨 분석", "플레이 적합도", "예상 영향", "대안 추천"],
    gradient: "from-cyan-500 via-teal-500 to-green-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-teal-50 to-green-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-teal-500",
    category: "환경 분석",
  },
  {
    id: "apparel-recommendation",
    title: "테니스 의류 추천",
    description:
      "플레이 스타일, 날씨, 예산에 맞는 최적의 테니스 의류를 추천해드립니다.",
    icon: Award,
    status: "완료",
    features: ["맞춤 추천", "날씨 기반", "브랜드 비교", "가격 정보"],
    gradient: "from-fuchsia-500 via-pink-500 to-rose-500",
    bgColor: "bg-gradient-to-br from-fuchsia-50 via-pink-50 to-rose-50",
    iconBg: "bg-gradient-to-br from-fuchsia-500 to-pink-500",
    category: "장비 추천",
  },
  {
    id: "price-comparison",
    title: "테니스 용품 가격 비교",
    description:
      "다양한 온라인 스토어의 테니스 용품 가격을 비교하고 최저가로 구매하세요.",
    icon: TrendingIcon,
    status: "완료",
    features: ["가격 비교", "스토어 연동", "할인 정보", "배송비 계산"],
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "쇼핑 도우미",
  },
  {
    id: "coaching-match",
    title: "테니스 레슨 선택 체크리스트",
    description: "레슨 등록 전에 목표, 수업료, 보강·취소 조건을 비교할 질문을 정리하세요.",
    icon: Users,
    status: "완료",
    features: ["레슨 비교 질문", "체험 수업 점검", "등록 전 조건 확인"],
    gradient: "from-violet-500 via-purple-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "코칭 서비스",
  },
  {
    id: "match-recorder",
    title: "경기 기록 시스템",
    description: "개인 경기 결과를 기록하고 분석하세요.",
    icon: Trophy,
    status: "완료",
    features: ["경기 기록", "통계 분석", "성과 추적", "개선 포인트"],
    gradient: "from-amber-500 via-yellow-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50",
    iconBg: "bg-gradient-to-br from-amber-500 to-yellow-500",
    category: "경기 분석",
  },
  {
    id: "string-pattern-analyzer",
    title: "스트링 패턴 분석기",
    description:
      "라켓의 스트링 패턴(16x19, 18x20 등)을 분석하고 플레이 스타일에 맞는 최적의 선택을 도와드립니다.",
    icon: Target,
    status: "완료",
    features: ["패턴 분석", "플레이 스타일 추천", "장단점 비교", "장력 가이드"],
    gradient: "from-indigo-500 via-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-blue-500",
    category: "장비 분석",
  },
  {
    id: "tournament-schedule",
    title: "테니스 대회 공식 일정·참가 안내",
    description: "KTA·KATO·KATA 주최 단체의 공식 일정과 참가 방법을 확인하세요.",
    icon: Calendar,
    status: "완료",
    features: ["공식 일정", "참가 요강", "대회 준비"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500",
    category: "대회 관리",
  },
  {
    id: "ranking-calculator",
    title: "랭킹 계산기",
    description:
      "경기 결과를 입력하여 랭킹 변화를 예측하고 목표 달성을 위한 전략을 세워보세요.",
    icon: TrendingUp,
    status: "완료",
    features: ["랭킹 예측", "포인트 계산", "전략 제안", "목표 설정"],
    gradient: "from-purple-500 via-violet-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-violet-500",
    category: "랭킹 관리",
  },
  {
    id: "swing-analyzer",
    title: "스윙 분석 도구",
    description:
      "라켓 스윙 궤적을 분석하여 최적의 타격 포인트와 스윙 경로를 찾아드립니다.",
    icon: TrendingUp,
    status: "완료",
    features: ["스윙 궤적 분석", "타격 포인트 측정", "자세 교정", "비교 분석"],
    gradient: "from-purple-500 via-violet-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-violet-500",
    category: "기술 분석",
  },
  {
    id: "serve-velocity-calculator",
    title: "서브 속도 계산기",
    description: "서브 속도를 측정하고 개선 방법을 제시합니다.",
    icon: Zap,
    status: "완료",
    features: ["속도 측정", "궤적 분석", "회전 분석", "개선 가이드"],
    gradient: "from-orange-500 via-red-500 to-rose-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-rose-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "기술 분석",
  },
  {
    id: "forehand-stability-test",
    title: "포핸드 안정성 테스트",
    description: "포핸드 타격의 일관성과 정확도를 측정합니다.",
    icon: Target,
    status: "완료",
    features: ["안정성 측정", "정확도 분석", "약점 파악", "개선 전략"],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-green-500 to-emerald-500",
    category: "기술 분석",
  },
  {
    id: "flexibility-test",
    title: "유연성 테스트",
    description:
      "테니스에 필요한 관절 가동범위를 측정하고 개선 방법을 제시합니다.",
    icon: Activity,
    status: "완료",
    features: [
      "관절 가동범위 측정",
      "개선 운동 추천",
      "진척도 추적",
      "부상 리스크 평가",
    ],
    gradient: "from-teal-500 via-cyan-500 to-blue-500",
    bgColor: "bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50",
    iconBg: "bg-gradient-to-br from-teal-500 to-cyan-500",
    category: "체력 관리",
  },
  {
    id: "reaction-test",
    title: "반응 속도 테스트",
    description: "테니스 공에 대한 반응 속도를 측정합니다.",
    icon: Zap,
    status: "완료",
    features: ["반응 속도 측정", "순발력 훈련", "게임형 테스트", "개선 추적"],
    gradient: "from-orange-500 via-red-500 to-rose-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-rose-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "체력 관리",
  },
  {
    id: "focus-training",
    title: "집중력 훈련",
    description:
      "테니스 경기 중 필요한 집중력을 향상시키는 다양한 훈련 프로그램입니다.",
    icon: Target,
    status: "완료",
    features: ["명상 훈련", "호흡법", "시각화", "집중력 측정"],
    gradient: "from-purple-500 via-violet-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-violet-500",
    category: "멘탈 관리",
  },
  // === 개발 예정 항목 ===
  {
    id: "video-analyzer",
    title: "테니스 동영상 분석",
    description: "플레이 동영상을 업로드하여 AI가 자동으로 분석합니다.",
    icon: Gamepad2,
    status: "개발 예정",
    features: ["동영상 분석", "자세 교정", "기술 개선", "비교 분석"],
    gradient: "from-red-500 via-rose-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-red-50 via-rose-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-red-500 to-rose-500",
    category: "기술 분석",
  },
  {
    id: "stress-manager",
    title: "스트레스 관리",
    description: "경기 전후 스트레스 수준을 측정하고 관리 방법을 제시합니다.",
    icon: Heart,
    status: "개발 예정",
    features: ["스트레스 측정", "심박수 분석", "호흡 가이드", "릴렉스 기법"],
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
    category: "멘탈 관리",
  },
  {
    id: "backhand-mastery-guide",
    title: "백핸드 마스터 가이드",
    description: "백핸드 기술의 모든 것을 배워보세요.",
    icon: RotateCcw,
    status: "개발 예정",
    features: ["기술 선택", "그립 가이드", "스윙 최적화", "드릴 추천"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-blue-500",
    category: "기술 향상",
  },
  {
    id: "volley-specialist-trainer",
    title: "발리 전문 트레이너",
    description: "네트 플레이의 핵심인 발리 기술을 집중적으로 훈련합니다.",
    icon: Gamepad2,
    status: "개발 예정",
    features: ["발리 기술 훈련", "상황별 전략", "실전 연습", "기술 향상"],
    gradient: "from-pink-500 via-rose-500 to-red-500",
    bgColor: "bg-gradient-to-br from-pink-50 via-rose-50 to-red-50",
    iconBg: "bg-gradient-to-br from-pink-500 to-rose-500",
    category: "기술 향상",
  },
  {
    id: "mental-resilience-builder",
    title: "멘탈 회복력 빌더",
    description: "경기 중 흔들리는 멘탈을 강화합니다.",
    icon: Brain,
    status: "개발 예정",
    features: ["스트레스 관리", "집중력 강화", "마인드셋 구축", "회복력 향상"],
    gradient: "from-violet-500 via-purple-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "멘탈 강화",
  },
  {
    id: "tactical-decision-maker",
    title: "전술적 의사결정 도우미",
    description: "경기 상황에 따른 최적의 전술을 추천합니다.",
    icon: Lightbulb,
    status: "개발 예정",
    features: ["상황 분석", "전술 추천", "전략적 판단", "실시간 조언"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-purple-500",
    category: "전술 분석",
  },
  {
    id: "game-situation-advisor",
    title: "경기 상황 어드바이저",
    description: "현재 경기 상황을 분석하여 최적의 플레이를 제안합니다.",
    icon: BarChart3,
    status: "개발 예정",
    features: [
      "상황 분석",
      "최적 플레이 제안",
      "중요 순간 전략",
      "실시간 조언",
    ],
    gradient: "from-lime-500 via-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-lime-50 via-green-50 to-emerald-50",
    iconBg: "bg-gradient-to-br from-lime-500 to-green-500",
    category: "전술 분석",
  },
  {
    id: "tennis-academy-finder",
    title: "테니스 아카데미 파인더",
    description: "주변 지역의 테니스 아카데미를 찾아드립니다.",
    icon: School,
    status: "개발 예정",
    features: ["아카데미 검색", "코치 프로필", "수업료 비교", "커리큘럼 분석"],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-green-500 to-emerald-500",
    category: "교육 리소스",
  },
  {
    id: "tennis-quiz-challenge",
    title: "테니스 퀴즈 챌린지",
    description: "테니스 지식을 테스트하는 재미있는 퀴즈 게임입니다.",
    icon: Brain,
    status: "개발 예정",
    features: ["지식 테스트", "재미있는 게임", "다양한 주제", "IQ 향상"],
    gradient: "from-pink-500 via-rose-500 to-red-500",
    bgColor: "bg-gradient-to-br from-pink-50 via-rose-50 to-red-50",
    iconBg: "bg-gradient-to-br from-pink-500 to-rose-500",
    category: "엔터테인먼트",
  },
  {
    id: "doubles-positioning-simulator",
    title: "복식 포지셔닝 시뮬레이터",
    description: "복식 경기의 주요 포메이션과 간격 배치를 시뮬레이션합니다.",
    icon: Users,
    status: "완료",
    features: ["포메이션 분석", "간격 조절", "역할 분배", "상황별 시나리오"],
    gradient: "from-sky-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-sky-500 to-blue-500",
    category: "복식 전략",
  },
  {
    id: "shot-selection-trainer",
    title: "샷 선택 트레이너",
    description:
      "공의 높이, 깊이, 코트 위치에 따라 최적의 샷을 선택하는 연습을 합니다.",
    icon: Target,
    status: "완료",
    features: ["의사결정 훈련", "리스크 관리", "패턴 분석", "복습 모드"],
    gradient: "from-red-500 via-orange-500 to-amber-500",
    bgColor: "bg-gradient-to-br from-red-50 via-orange-50 to-amber-50",
    iconBg: "bg-gradient-to-br from-red-500 to-orange-500",
    category: "전략 훈련",
  },
  {
    id: "tiebreak-pressure-simulator",
    title: "타이브레이크 압박 시뮬레이터",
    description:
      "고압 상황의 타이브레이크 포인트에서 루틴과 의사결정을 훈련합니다.",
    icon: Brain,
    status: "완료",
    features: ["압박 모드", "스코어 상태", "루틴 설정", "메모 기록"],
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "멘탈 훈련",
  },
  {
    id: "serve-placement-mapper",
    title: "서브 배치 맵퍼",
    description: "스코어와 사이드에 따라 1st/2nd 서브 타겟 위치를 매핑합니다.",
    icon: Crosshair,
    status: "완료",
    features: ["타겟 존 설정", "듀스/애드 구분", "서브 계획", "내보내기"],
    gradient: "from-blue-500 via-cyan-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    category: "서브 분석",
  },
  {
    id: "return-position-calculator",
    title: "리턴 포지션 계산기",
    description:
      "서브 속도와 코트 서피스에 따라 최적의 리턴 깊이를 계산합니다.",
    icon: Gauge,
    status: "완료",
    features: ["서브 속도 입력", "서피스 모드", "깊이 범위", "맞춤 팁"],
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "리턴 분석",
  },
  {
    id: "matchday-packing-checklist",
    title: "경기일 준비물 체크리스트",
    description:
      "라켓, 의류, 수분 보충, 회복 장비 등 경기일 준비물을 체계적으로 관리합니다.",
    icon: CheckCircle,
    status: "완료",
    features: ["맞춤 리스트", "날씨별 프리셋", "알림 기능", "원정 모드"],
    gradient: "from-slate-500 via-gray-500 to-zinc-500",
    bgColor: "bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50",
    iconBg: "bg-gradient-to-br from-slate-500 to-gray-500",
    category: "경기 준비",
  },
  {
    id: "hydration-planner",
    title: "수분 보충 플래너",
    description:
      "날씨와 경기 시간에 따라 필요한 수분 및 전해질 섭취량을 계산합니다.",
    icon: Waves,
    status: "완료",
    features: ["수분 목표량", "고온 모드", "전해질 계산", "섭취 추적"],
    gradient: "from-cyan-500 via-sky-500 to-blue-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-sky-50 to-blue-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-sky-500",
    category: "건강 관리",
  },
  {
    id: "sleep-readiness-check",
    title: "수면 컨디션 체크",
    description: "경기 또는 강도 높은 훈련 전 수면 품질을 점검합니다.",
    icon: Moon,
    status: "완료",
    features: ["컨디션 점수", "수면 진단", "주의 사항", "개선 제안"],
    gradient: "from-indigo-500 via-blue-500 to-slate-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-blue-50 to-slate-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-blue-500",
    category: "건강 관리",
  },
  {
    id: "recovery-routine-generator",
    title: "회복 루틴 생성기",
    description:
      "경기 후 운동 부하와 신체 상태에 맞는 회복 루틴을 자동 생성합니다.",
    icon: Heart,
    status: "완료",
    features: ["부하 기반 계획", "모빌리티", "주의 사항", "시간 관리"],
    gradient: "from-rose-500 via-pink-500 to-red-500",
    bgColor: "bg-gradient-to-br from-rose-50 via-pink-50 to-red-50",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
    category: "회복 관리",
  },
  {
    id: "warmup-routine-builder",
    title: "워밍업 루틴 빌더",
    description: "경기 시간과 목표에 맞는 워밍업 시퀀스를 구성합니다.",
    icon: Flame,
    status: "완료",
    features: ["시간별 프리셋", "모빌리티", "활성화 운동", "코트 루틴"],
    gradient: "from-orange-500 via-red-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "훈련 준비",
  },
  {
    id: "cooldown-routine-builder",
    title: "쿨다운 루틴 빌더",
    description: "경기 후 피로를 줄이기 위한 쿨다운 시퀀스를 구성합니다.",
    icon: Activity,
    status: "완료",
    features: ["스트레칭 메뉴", "회복 블록", "시간 계획", "다음 준비"],
    gradient: "from-teal-500 via-emerald-500 to-green-500",
    bgColor: "bg-gradient-to-br from-teal-50 via-emerald-50 to-green-50",
    iconBg: "bg-gradient-to-br from-teal-500 to-emerald-500",
    category: "회복 관리",
  },
  {
    id: "practice-drill-generator",
    title: "연습 드릴 생성기",
    description:
      "일관성과 패턴 플레이를 위한 집중 훈련 세션을 자동 생성합니다.",
    icon: Sparkles,
    status: "완료",
    features: ["목표별 드릴", "단계별 진행", "파트너 모드", "템플릿"],
    gradient: "from-purple-500 via-indigo-500 to-blue-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-indigo-500",
    category: "훈련 계획",
  },
  {
    id: "practice-wall-drill-planner",
    title: "벽치기 훈련 플래너",
    description:
      "반복 횟수, 시간, 스트로크 포커스로 솔로 벽치기 훈련을 계획합니다.",
    icon: FileText,
    status: "완료",
    features: ["솔로 모드", "반복 목표", "스트로크 집중", "인터벌 설정"],
    gradient: "from-amber-500 via-yellow-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50",
    iconBg: "bg-gradient-to-br from-amber-500 to-yellow-500",
    category: "훈련 계획",
  },
  {
    id: "tournament-budget-calculator",
    title: "대회 예산 계산기",
    description: "교통, 숙박, 장비, 식비 등 대회 참가 비용을 예측합니다.",
    icon: Calculator,
    status: "완료",
    features: ["비용 항목별", "교통비 합산", "예산 한도", "비교 분석"],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-green-500 to-emerald-500",
    category: "경기 준비",
  },
  {
    id: "doubles-rotation-generator",
    title: "복식 로테이션·대진표 생성기",
    description: "참가자와 코트 수를 넣으면 휴식을 고르게 돌리는 라운드별 복식 조를 짭니다.",
    icon: Users,
    status: "완료",
    features: ["휴식 균등 분배", "파트너 반복 최소화", "텍스트 복사", "최대 24명"],
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "경기 준비",
  },
  {
    id: "tennis-scoring-quiz",
    title: "테니스 점수 계산 퀴즈",
    description: "듀스, 타이브레이크, 노애드, 매치 타이브레이크까지 12문제로 점수 규칙을 확인합니다.",
    icon: BookOpen,
    status: "완료",
    features: ["12문제", "즉시 해설", "ITF 규칙 기준", "오답 복습"],
    gradient: "from-sky-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-sky-500 to-blue-500",
    category: "경기 준비",
  },
  {
    id: "tennis-terms-quiz",
    title: "테니스 용어 퀴즈",
    description: "설명을 보고 용어를 맞히는 10문제 퀴즈입니다. 풀 때마다 다른 용어가 나옵니다.",
    icon: Book,
    status: "완료",
    features: ["10문제", "매번 새 세트", "정답 단어 가림", "오답 복습"],
    gradient: "from-teal-500 via-cyan-500 to-sky-500",
    bgColor: "bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-50",
    iconBg: "bg-gradient-to-br from-teal-500 to-cyan-500",
    category: "경기 준비",
  },
  {
    id: "court-surface-advisor",
    title: "코트 서피스 어드바이저",
    description: "코트 표면별 훈련 포커스와 장비 선택을 가이드합니다.",
    icon: MapPin,
    status: "완료",
    features: ["서피스별 프리셋", "훈련 가이드", "장비 추천", "움직임 팁"],
    gradient: "from-lime-500 via-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-lime-50 via-green-50 to-emerald-50",
    iconBg: "bg-gradient-to-br from-lime-500 to-green-500",
    category: "전략 가이드",
  },
  {
    id: "rally-consistency-tracker",
    title: "랠리 일관성 트래커",
    description: "랠리 길이, 에러, 성공 추세를 기록하고 추적합니다.",
    icon: BarChart,
    status: "완료",
    features: ["랠리 카운트", "에러 기록", "추세 분석", "히스토리"],
    gradient: "from-blue-500 via-indigo-500 to-violet-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-indigo-500",
    category: "경기 분석",
  },
  {
    id: "unforced-error-audit",
    title: "비강제 에러 분석기",
    description: "스트로크, 코트 존, 스코어 상태별 에러 패턴을 분석합니다.",
    icon: AlertTriangle,
    status: "완료",
    features: ["에러 분류", "상황 태그", "패턴 발견", "개선 전략"],
    gradient: "from-yellow-500 via-orange-500 to-red-500",
    bgColor: "bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50",
    iconBg: "bg-gradient-to-br from-yellow-500 to-orange-500",
    category: "경기 분석",
  },
  {
    id: "match-video-review-template",
    title: "경기 영상 리뷰 템플릿",
    description:
      "경기 영상 리뷰 시 전술과 의사결정 패턴을 체계적으로 기록합니다.",
    icon: Video,
    status: "완료",
    features: ["리뷰 가이드", "태그 분류", "메모 기록", "요약 정리"],
    gradient: "from-fuchsia-500 via-pink-500 to-rose-500",
    bgColor: "bg-gradient-to-br from-fuchsia-50 via-pink-50 to-rose-50",
    iconBg: "bg-gradient-to-br from-fuchsia-500 to-pink-500",
    category: "경기 분석",
  },
  {
    id: "tennis-goal-streak-tracker",
    title: "목표 달성 스트릭 트래커",
    description: "훈련 주간별 습관과 단기 목표 달성을 추적합니다.",
    icon: Calendar,
    status: "완료",
    features: ["습관 스트릭", "주간 목표", "진행 현황", "알림 기능"],
    gradient: "from-violet-500 via-purple-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "목표 관리",
  },
  {
    id: "equipment-maintenance-scheduler",
    title: "장비 관리 스케줄러",
    description: "스트링 교체, 그립 교환, 신발 점검을 한곳에서 관리합니다.",
    icon: Settings2,
    status: "완료",
    features: ["교체 주기", "알림 설정", "사용 기록", "메모"],
    gradient: "from-slate-500 via-gray-500 to-zinc-500",
    bgColor: "bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50",
    iconBg: "bg-gradient-to-br from-slate-500 to-gray-500",
    category: "장비 관리",
  },
  {
    id: "grip-size-checker",
    title: "그립 사이즈 체커",
    description:
      "손 치수와 그립감 선호도를 기반으로 최적의 그립 사이즈를 추정합니다.",
    icon: Hand,
    status: "완료",
    features: ["손 측정", "핏 가이드", "편안함 평가", "맞춤 팁"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-blue-500",
    category: "장비 관리",
  },
  {
    id: "overgrip-replacement-reminder",
    title: "오버그립 교체 알림",
    description: "사용량과 환경 조건에 따라 오버그립 교체 시기를 알려줍니다.",
    icon: RotateCcw,
    status: "완료",
    features: ["사용량 알림", "습도 참고", "마모 추적", "교체 시기"],
    gradient: "from-green-500 via-teal-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-green-50 via-teal-50 to-cyan-50",
    iconBg: "bg-gradient-to-br from-green-500 to-teal-500",
    category: "장비 관리",
  },
  {
    id: "string-replacement-reminder",
    title: "스트링 교체 알림",
    description: "타구 횟수와 스트링 상태를 추적하여 교체 시기를 알려줍니다.",
    icon: Clock,
    status: "완료",
    features: ["타구 카운트", "텐션 메모", "알림 설정", "교체 이력"],
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-amber-500",
    category: "장비 관리",
  },
  {
    id: "shoe-wear-tracker",
    title: "테니스화 마모 트래커",
    description:
      "아웃솔 마모와 지지력 저하를 모니터링하여 교체 시기를 판단합니다.",
    icon: Footprints,
    status: "완료",
    features: ["마모 표시", "거리 기록", "서피스 메모", "교체 안내"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-purple-500",
    category: "장비 관리",
  },
  {
    id: "doubles-chemistry-test",
    title: "복식 케미 테스트",
    description: "복식 파트너와의 소통 스타일과 역할 균형을 점검합니다.",
    icon: Users,
    status: "완료",
    features: ["파트너 테스트", "역할 적합도", "스타일 매칭", "점수 산출"],
    gradient: "from-pink-500 via-rose-500 to-red-500",
    bgColor: "bg-gradient-to-br from-pink-50 via-rose-50 to-red-50",
    iconBg: "bg-gradient-to-br from-pink-500 to-rose-500",
    category: "복식 전략",
  },
  {
    id: "partner-compatibility-check",
    title: "파트너 궁합 체크",
    description: "파트너 간의 템포, 포지셔닝, 전술 성향을 비교 분석합니다.",
    icon: Heart,
    status: "완료",
    features: ["궁합 분석", "스타일 비교", "주의 사항", "맞춤 팁"],
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
    category: "복식 전략",
  },
  {
    id: "junior-development-roadmap",
    title: "주니어 성장 로드맵",
    description: "연령별 적합한 우선순위로 주니어 테니스 성장을 설계합니다.",
    icon: School,
    status: "완료",
    features: ["연령별 단계", "기술 포커스", "대회 준비", "성장 가이드"],
    gradient: "from-blue-500 via-sky-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-sky-500",
    category: "성장 가이드",
  },
  {
    id: "adult-beginner-roadmap",
    title: "성인 입문자 로드맵",
    description:
      "테니스를 처음 시작하는 성인을 위한 첫 3개월 현실적 목표를 설정합니다.",
    icon: BookOpen,
    status: "완료",
    features: ["90일 플랜", "단계별 목표", "추천 드릴", "성취 목표"],
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "입문 가이드",
  },
  {
    id: "tennis-time-availability-planner",
    title: "테니스 시간 플래너",
    description:
      "직장, 출장, 회복 부하를 고려하여 주간 테니스 시간을 계획합니다.",
    icon: Clock,
    status: "완료",
    features: ["주간 계획", "부하 균형", "회복 슬롯", "한눈에 보기"],
    gradient: "from-slate-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-slate-500 to-blue-500",
    category: "일정 관리",
  },
  {
    id: "travel-pack-planner",
    title: "원정 짐 싸기 플래너",
    description: "대회 원정이나 주말 경기를 위한 짐 싸기 리스트를 구성합니다.",
    icon: MapPin,
    status: "완료",
    features: ["여행 프리셋", "준비물 리스트", "날씨 반영", "알림 기능"],
    gradient: "from-cyan-500 via-teal-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-teal-500",
    category: "경기 준비",
  },
];

export default function UtilityPage() {
  const activeUtilities = utilitiesMetadata.filter((u) => u.status === "완료");
  const plannedUtilities = utilitiesMetadata.filter(
    (u) => u.status === "개발 예정",
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      {/* 헤더 섹션 */}
      <div className="bg-court-ink text-white pt-24 pb-20 px-4 relative overflow-hidden">
        <span
          aria-hidden="true"
          className="absolute top-1/2 right-8 -translate-y-1/2 font-black leading-none select-none pointer-events-none hidden md:block"
          style={{
            fontFamily:
              "var(--font-archivo-black, 'Archivo Black', sans-serif)",
            fontSize: "clamp(160px, 20vw, 320px)",
            color: "rgba(223,255,28,0.04)",
            letterSpacing: "-0.05em",
          }}
        >
          {activeUtilities.length}
        </span>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-volt mb-4">
            Tennis Tools
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight flex items-center justify-center gap-4">
            <span className="p-3 bg-white/10 rounded-sm border border-white/10">
              <Settings className="w-10 h-10 md:w-12 md:h-12 text-accent-volt" />
            </span>
            테니스 유틸리티
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
            당신의 테니스 라이프를 더 스마트하게 만들어줄
            <br className="hidden md:block" />
            전문적인 분석 도구와 계산기들을 만나보세요.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-10 relative z-20">
        {/* 1. 사용 가능한 도구들 (Active) */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              지금 바로 사용하기
            </h2>
            <Badge className="bg-blue-600 ml-2 shadow-sm shadow-blue-500/30">
              {activeUtilities.length}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeUtilities.map((utility) => {
              const Icon = utility.icon;
              const contract = getUtilityContract(utility);
              return (
                <Link
                  href={`/utility/${utility.id}`}
                  key={utility.id}
                  className="group block h-full"
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden bg-white dark:bg-gray-800 ring-1 ring-gray-100 dark:ring-gray-700 hover:ring-2 hover:ring-blue-500 hover:-translate-y-1">
                    <div className={`h-2 ${utility.iconBg} w-full`} />
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div
                          className={`p-3 rounded-xl ${utility.bgColor} group-hover:scale-110 transition-transform duration-300 shadow-inner`}
                        >
                          <Icon
                            className={`w-8 h-8 ${utility.gradient.split(" ")[1].replace("via-", "text-")}`}
                          />
                        </div>
                        <Badge
                          variant="secondary"
                          className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-medium"
                        >
                          {utility.category}
                        </Badge>
                      </div>

                      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {utility.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-5 line-clamp-2 text-sm leading-relaxed min-h-[40px]">
                        {utility.description}
                      </p>

                      <div className="mb-4 flex flex-wrap gap-2 text-xs" aria-label="도구 상태">
                        <Badge variant="outline">{UTILITY_CONTRACT_LABELS[contract.releaseState]}</Badge>
                        <Badge variant="outline">{UTILITY_CONTRACT_LABELS[contract.dataOrigin]}</Badge>
                        <Badge variant="outline">{UTILITY_CONTRACT_LABELS[contract.verificationState]}</Badge>
                      </div>

                      <div className="pt-4 border-t border-gray-100 dark:border-gray-700/50">
                        <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                          시작하기 <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 2. 개발 예정 도구들 (Roadmap) */}
        <section className="relative py-12">
          <div className="absolute inset-x-0 -top-8 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent" />

          <div className="flex items-center gap-3 mb-8 mt-4 opacity-80">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Lightbulb className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                출시 예정 (Coming Soon)
              </h2>
              <p className="text-sm text-gray-500">
                투표가 많은 기능을 우선적으로 개발합니다
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 opacity-75 hover:opacity-100 transition-opacity duration-300">
            {plannedUtilities.map((utility) => {
              const Icon = utility.icon;
              return (
                <Card
                  key={utility.id}
                  className="border border-dashed border-gray-300 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/30 hover:bg-white dark:hover:bg-gray-800 transition-colors cursor-default"
                >
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg grayscale">
                        <Icon className="w-5 h-5 text-gray-400" />
                      </div>
                      <h3 className="font-semibold text-gray-700 dark:text-gray-300 truncate">
                        {utility.title}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500 line-clamp-2 mb-3">
                      {utility.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <Badge
                        variant="outline"
                        className="text-[10px] text-gray-400 border-gray-200"
                      >
                        {utility.category}
                      </Badge>
                      <span className="text-[10px] font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                        준비 중
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* CTA Box */}
          <div className="mt-16 bg-gradient-to-r from-gray-900 to-blue-900 rounded-2xl p-8 md:p-12 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4 relative z-10">
              원하시는 기능이 없나요?
            </h3>
            <p className="text-blue-200 mb-8 max-w-xl mx-auto relative z-10">
              테니스 프렌즈는 여러분의 의견으로 성장합니다.
              <br />
              필요한 계산기나 분석 도구가 있다면 언제든 알려주세요.
            </p>
            <Button
              size="lg"
              className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8 rounded-full relative z-10"
            >
              기능 제안하기
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
