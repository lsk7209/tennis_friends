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
    title: "테니스 플레이 스타일 테스트",
    description:
      "14개 질문 점수로 7가지 플레이 성향 중 가까운 유형을 확인합니다.",
    icon: Sparkles,
    status: "완료",
    features: ["14개 객관식 질문", "7가지 성향 유형 중 하나로 결과 표시", "유형별 강점·개선점·추천 훈련 예시", "실력·레벨 판정이 아닌 자기 점검용"],
    gradient: "from-purple-500 via-pink-500 to-red-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-pink-50 to-red-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-pink-500",
    category: "성향 분석",
  },
  {
    id: "ntrp-test",
    title: "NTRP 실력 테스트",
    description:
      "15개 질문에 스스로 답해 NTRP 참고 구간과 다음 연습 방향을 확인하세요.",
    icon: BarChart3,
    status: "완료",
    features: ["15개 질문", "비공식 자가 진단", "다음 연습 방향", "이 기기에 저장"],
    gradient: "from-blue-500 via-cyan-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    category: "실력 자가 점검",
  },
  {
    id: "utr-calculator",
    title: "UTR 참고 추정 계산기",
    description:
      "상대 UTR과 게임 수를 넣어 비공식 참고용 UTR 추정치를 계산합니다.",
    icon: Calculator,
    status: "완료",
    features: ["최대 10경기", "게임 수 가중", "비공식 추정치", "계산식 공개"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-purple-500",
    category: "실력 추정",
  },
  {
    id: "shoe-recommender",
    title: "테니스화 유형 고르기",
    description:
      "발볼·플레이 스타일·우선순위를 고르면 먼저 신어 볼 신발 유형과 착화 체크리스트를 보여줍니다.",
    icon: Footprints,
    status: "완료",
    features: ["조건 3가지", "유형 3가지", "착화 체크리스트", "모델·가격 없음"],
    gradient: "from-orange-500 via-red-500 to-yellow-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "장비 추천",
  },
  {
    id: "calorie-calculator",
    title: "테니스 칼로리 계산기",
    description:
      "체중·시간·테니스 항목을 넣어 METs 공식으로 소모 열량을 참고용으로 어림합니다.",
    icon: Flame,
    status: "완료",
    features: ["METs 6개 항목", "출처 링크", "추정치 표시", "산식 공개"],
    gradient: "from-green-500 via-yellow-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-green-50 via-yellow-50 to-orange-50",
    iconBg: "bg-gradient-to-br from-green-500 to-yellow-500",
    category: "건강 관리",
  },
  {
    id: "string-tension",
    title: "스트링 텐션 계산기",
    description:
      "라켓·스트링·성향·타구감을 골라 Wilson 재질별 구간에서 출발한 시작 텐션 범위를 참고용으로 확인하세요.",
    icon: Settings,
    status: "완료",
    features: ["5단계 선택", "Wilson 구간에서 출발", "lb·kg 표시", "계산 규칙 공개"],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-green-500 to-emerald-500",
    category: "장비 설정",
  },
  {
    id: "injury-risk",
    title: "부상 예방 참고 점검",
    description:
      "10개 질문에 답해 습관별 편집 기준 참고 점수와 일반 안내를 확인하세요.",
    icon: Shield,
    status: "완료",
    features: ["10개 질문", "편집부 기준", "4단계 구간", "진료 신호 안내"],
    gradient: "from-red-500 via-orange-500 to-amber-500",
    bgColor: "bg-gradient-to-br from-red-50 via-orange-50 to-amber-50",
    iconBg: "bg-gradient-to-br from-red-500 to-orange-500",
    category: "건강 관리",
  },
  {
    id: "equipment-recommendation",
    title: "라켓·스트링 후보 찾기",
    description:
      "4개 질문에 답하면 도구 안의 짧은 목록에서 규칙에 따라 라켓·스트링 후보를 3개씩 보여줍니다.",
    icon: Target,
    status: "완료",
    features: ["4개 질문", "라켓 8종 목록", "스트링 6종 목록", "가격·구매처 없음"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-purple-500",
    category: "장비 추천",
  },
  {
    id: "match-analyzer",
    title: "경기 분석 도구",
    description:
      "직접 센 서브·리턴·위너·에러 기록을 넣고 5가지 비율과 참고 등급을 확인하세요.",
    icon: TrendingUp,
    status: "완료",
    features: ["6단계 입력", "5가지 비율", "A~F 등급", "개선 제안"],
    gradient: "from-blue-500 via-indigo-500 to-purple-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-indigo-500",
    category: "경기 분석",
  },
  {
    id: "tennis-dictionary",
    title: "테니스 용어 사전",
    description:
      "47개 테니스 용어를 검색하고 즐겨찾기를 이 브라우저에 저장합니다.",
    icon: Book,
    status: "완료",
    features: ["47개 용어", "분류별 보기", "용어·설명 검색", "즐겨찾기 저장"],
    gradient: "from-emerald-500 via-green-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "교육 도구",
  },
  {
    id: "training-planner",
    title: "훈련 계획 수립",
    description:
      "실력·체력 상태·주당 시간·집중 영역을 고르면 규칙에 따라 주간 일정과 중간 점검 항목이 든 훈련 계획 예시를 보여줍니다.",
    icon: Calculator,
    status: "완료",
    features: ["5단계 입력", "4~18주 계획", "주간 일정표", "중간 점검 항목"],
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "훈련 계획",
  },
  {
    id: "court-booking",
    title: "코트 예약 흐름 데모",
    description:
      "예시 코트로 예약 흐름을 체험하는 데모이며, 입력은 전송되지 않습니다.",
    icon: Calendar,
    status: "완료",
    features: ["예시 데이터", "예약 단계 체험", "입력 전송 없음", "실제 결제 없음"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-blue-500",
    category: "코트 예약",
  },
  {
    id: "opponent-analyzer",
    title: "상대별 경기 플랜",
    description:
      "상대 스타일·강도·약점을 고르거나 적으면 초반에 시험할 플랜 문장을 보여 줍니다.",
    icon: Users,
    status: "완료",
    features: ["스타일 4가지", "약점 직접 입력", "주의 포인트", "플랜 텍스트 복사"],
    gradient: "from-orange-500 via-red-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "경기 분석",
  },
  {
    id: "tennis-diet",
    title: "하루 에너지 소비 추정",
    description:
      "키·체중·나이·활동량·테니스 빈도로 하루 에너지 소비를 참고용으로 어림합니다.",
    icon: Heart,
    status: "완료",
    features: ["성인 전용", "추정치 표시", "산식 공개", "균형 식사 예시"],
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
    category: "영양 관리",
  },
  {
    id: "fitness-test",
    title: "체력 테스트",
    description:
      "직접 잰 6가지 체력 기록을 넣고 편집 기준점 대비 0~100점으로 비교하세요.",
    icon: Activity,
    status: "완료",
    features: ["6가지 측정", "편집부 기준점", "측정 방법 안내", "항목별 점수"],
    gradient: "from-amber-500 via-yellow-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50",
    iconBg: "bg-gradient-to-br from-amber-500 to-yellow-500",
    category: "체력 관리",
  },
  {
    id: "goal-setting",
    title: "테니스 목표 설정",
    description:
      "목표 값·기한을 적고 +1·+5로 진행률을 이 브라우저에 기록합니다.",
    icon: Award,
    status: "완료",
    features: ["현재 값·목표 값·단위·기한 입력", "+1·+5 버튼으로 진행 값 기록", "완료 개수와 완료율 표시", "이 브라우저에만 저장(서버 전송 없음)"],
    gradient: "from-lime-500 via-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-lime-50 via-green-50 to-emerald-50",
    iconBg: "bg-gradient-to-br from-lime-500 to-green-500",
    category: "목표 관리",
  },
  {
    id: "nutrition-guide",
    title: "테니스 영양 가이드",
    description:
      "NHS 균형 식사 안내를 바탕으로 평소 식사 기본과 경기 전후 식사 기록표를 확인하세요.",
    icon: Zap,
    status: "완료",
    features: ["NHS 안내 요약", "식사 기록표", "인쇄용 양식", "출처 링크"],
    gradient: "from-yellow-400 via-orange-400 to-amber-400",
    bgColor: "bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50",
    iconBg: "bg-gradient-to-br from-yellow-400 to-orange-400",
    category: "영양 관리",
  },
  {
    id: "mental-training",
    title: "멘탈 루틴 연습",
    description:
      "경기 중 긴장할 때 쓸 2~5분 멘탈 루틴 6가지를 골라 단계대로 연습하세요.",
    icon: Brain,
    status: "완료",
    features: ["루틴 6가지", "4개 분류", "NHS 호흡법", "편집부 루틴"],
    gradient: "from-pink-400 via-rose-400 to-red-400",
    bgColor: "bg-gradient-to-br from-pink-50 via-rose-50 to-red-50",
    iconBg: "bg-gradient-to-br from-pink-400 to-rose-400",
    category: "멘탈 관리",
  },
  {
    id: "court-conditions",
    title: "코트 환경 적합도 체크",
    description:
      "코트 표면·조명·날씨를 넣고 편집부 감점표로 참고 점수를 봅니다.",
    icon: MapPin,
    status: "완료",
    features: ["표면·조명·날씨 6가지", "감점표 공개", "LTA 기준 표면 팁", "온열질환 응급 안내"],
    gradient: "from-sky-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-sky-500 to-blue-500",
    category: "코트 정보",
  },
  {
    id: "weather-check",
    title: "날씨 적합성 체크",
    description:
      "예보에서 본 6가지 수치로 야외 테니스 참고 점수를 계산합니다.",
    icon: Globe,
    status: "완료",
    features: ["수치 6가지 직접 입력", "3단계 판정", "WHO·NHS 자외선 안내", "예보 조회 없음"],
    gradient: "from-cyan-500 via-teal-500 to-green-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-teal-50 to-green-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-teal-500",
    category: "환경 분석",
  },
  {
    id: "apparel-recommendation",
    title: "테니스 의류 고르기",
    description:
      "카테고리와 날씨를 고르면 일반 의류·신발·액세서리 6가지 중 맞는 품목을 추립니다.",
    icon: Award,
    status: "완료",
    features: ["일반 품목 6개", "카테고리·날씨 2가지 조건", "AAOS 신발 시착 팁", "가격·제품 추천 없음"],
    gradient: "from-fuchsia-500 via-pink-500 to-rose-500",
    bgColor: "bg-gradient-to-br from-fuchsia-50 via-pink-50 to-rose-50",
    iconBg: "bg-gradient-to-br from-fuchsia-500 to-pink-500",
    category: "장비 추천",
  },
  {
    id: "price-comparison",
    title: "장비 최종가 비교 계산기",
    description:
      "직접 확인한 상품가·배송비·할인액을 넣어 판매처별 최종 예상액을 비교하세요.",
    icon: TrendingIcon,
    status: "완료",
    features: ["직접 입력", "배송비·할인 반영", "단위당 최종가", "1372 상담 안내"],
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "쇼핑 도우미",
  },
  {
    id: "coaching-match",
    title: "테니스 코치 고르기 체크리스트",
    description:
      "목표·시간대·예산을 고르면 레슨 상담 때 물어볼 질문 목록을 만들어 복사할 수 있습니다.",
    icon: Users,
    status: "완료",
    features: ["코치 추천 없음", "질문 목록 생성", "목록 복사", "목표 메모 칸"],
    gradient: "from-violet-500 via-purple-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "코칭 준비",
  },
  {
    id: "match-recorder",
    title: "경기 기록장",
    description:
      "날짜·상대·세트 점수·메모를 이 브라우저에 저장하는 경기 기록장입니다.",
    icon: Trophy,
    status: "완료",
    features: ["세트별 게임 수", "세트 수 기준 승·패·미정", "개선 항목 체크", "이 브라우저에 저장"],
    gradient: "from-amber-500 via-yellow-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50",
    iconBg: "bg-gradient-to-br from-amber-500 to-yellow-500",
    category: "경기 분석",
  },
  {
    id: "string-pattern-analyzer",
    title: "스트링 패턴 비교",
    description:
      "4가지 스트링 패턴과 실력·성향을 고르면 편집부 기준 점수와 장단점을 보여 줍니다.",
    icon: Target,
    status: "완료",
    features: ["4가지 패턴", "편집부 기준 점수", "장점·주의점", "참고 텐션 예시"],
    gradient: "from-indigo-500 via-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-blue-500",
    category: "장비 분석",
  },
  {
    id: "tournament-schedule",
    title: "테니스 대회 공식 일정·참가 안내",
    description:
      "KTA·KATO·KATA 공식 일정 페이지로 이동해 대회와 참가 요강을 확인하세요.",
    icon: Calendar,
    status: "완료",
    features: ["주최 단체 3곳", "공식 일정 링크", "신청은 주최 측", "준비 도구 연결"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500",
    category: "대회 관리",
  },
  {
    id: "ranking-calculator",
    title: "랭킹 흐름 시뮬레이터",
    description:
      "현재 랭킹과 경기 결과를 넣어 예상 포인트와 순위 흐름을 참고용으로 봅니다.",
    icon: TrendingUp,
    status: "완료",
    features: ["대회 등급 3단계", "승률 표시", "다음 목표 간격", "협회 산식 아님"],
    gradient: "from-purple-500 via-violet-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-violet-500",
    category: "랭킹 관리",
  },
  {
    id: "swing-analyzer",
    title: "스윙 영상 복기 가이드",
    description:
      "직접 찍은 포핸드 영상을 볼 때 확인할 준비 자세·옆으로 서기·타점·마무리 네 가지와 촬영·메모 방법을 안내합니다.",
    icon: TrendingUp,
    status: "완료",
    features: ["준비 자세·옆으로 서기·타점·마무리", "정면·측면 촬영 팁", "복기 메모 표·템플릿 연결", "읽기용 안내(자동 분석 없음)"],
    gradient: "from-purple-500 via-violet-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-violet-500",
    category: "기술 향상",
  },
  {
    id: "serve-velocity-calculator",
    title: "서브 속도 추정 계산기",
    description:
      "직접 잰 거리와 시간을 넣으면 서브 구간 평균 속도를 km/h로 계산합니다.",
    icon: Zap,
    status: "완료",
    features: ["거리÷시간 계산", "km/h·m/s", "편집부 참고 구분", "ITF 코트 치수"],
    gradient: "from-orange-500 via-red-500 to-rose-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-rose-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "기술 분석",
  },
  {
    id: "forehand-stability-test",
    title: "포핸드 안정성 자가 기록",
    description:
      "포핸드 연습 과제 4가지를 순서대로 하며 친 공·들어간 공 개수를 직접 입력하면 그대로 다시 보여 줍니다.",
    icon: Target,
    status: "완료",
    features: ["연습 과제 4개", "직접 입력 기록", "자동 측정 없음", "기록 저장 안 됨"],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-green-500 to-emerald-500",
    category: "기술 향상",
  },
  {
    id: "flexibility-test",
    title: "유연성 테스트",
    description:
      "다섯 가지 동작을 직접 해 보고 편함·당김·통증 중 느낌을 기록하는 자가 점검입니다.",
    icon: Activity,
    status: "완료",
    features: ["5가지 동작", "느낌 3단계", "Mayo·AAOS", "각도·등급 없음"],
    gradient: "from-teal-500 via-cyan-500 to-blue-500",
    bgColor: "bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50",
    iconBg: "bg-gradient-to-br from-teal-500 to-cyan-500",
    category: "체력 관리",
  },
  {
    id: "reaction-test",
    title: "반응 속도 테스트",
    description:
      "화면이 초록색으로 바뀔 때 눌러 10회 반응 시간과 평균을 확인하는 테스트입니다.",
    icon: Zap,
    status: "완료",
    features: ["10회 측정", "난이도 3단계", "평균·최고 기록", "S~D 등급 표시"],
    gradient: "from-orange-500 via-red-500 to-rose-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-rose-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "체력 관리",
  },
  {
    id: "focus-training",
    title: "테니스 집중 루틴",
    description:
      "호흡·명상·시각화 중 하나를 골라 타이머에 맞춰 안내를 따라 하는 연습입니다.",
    icon: Target,
    status: "완료",
    features: ["3가지 프로그램", "5~10분 타이머", "4-4-4 호흡", "측정 없음"],
    gradient: "from-purple-500 via-violet-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-violet-500",
    category: "멘탈 관리",
  },
  // === 개발 예정 항목 ===
  {
    id: "video-analyzer",
    title: "테니스 동영상 분석",
    description:
      "올린 플레이 영상을 돌려 보며 자세를 메모하는 기능을 만들 예정입니다.",
    icon: Gamepad2,
    status: "개발 예정",
    features: ["영상 업로드", "구간 메모", "자세 체크", "개발 예정"],
    gradient: "from-red-500 via-rose-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-red-50 via-rose-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-red-500 to-rose-500",
    category: "기술 분석",
  },
  {
    id: "stress-manager",
    title: "스트레스 관리",
    description:
      "경기 전후 긴장 정도를 스스로 점검하고 호흡법을 안내할 예정입니다.",
    icon: Heart,
    status: "개발 예정",
    features: ["긴장 자가 점검", "호흡 안내", "루틴 메모", "개발 예정"],
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
    category: "멘탈 관리",
  },
  {
    id: "backhand-mastery-guide",
    title: "백핸드 연습 가이드",
    description:
      "한손·양손 백핸드의 그립과 연습 드릴을 정리할 예정입니다.",
    icon: RotateCcw,
    status: "개발 예정",
    features: ["한손·양손", "그립 안내", "연습 드릴", "개발 예정"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-blue-500",
    category: "기술 향상",
  },
  {
    id: "volley-specialist-trainer",
    title: "발리 연습 가이드",
    description:
      "네트 앞 발리 기본기와 상황별 연습 방법을 정리할 예정입니다.",
    icon: Gamepad2,
    status: "개발 예정",
    features: ["발리 기본기", "상황별 연습", "드릴 목록", "개발 예정"],
    gradient: "from-pink-500 via-rose-500 to-red-500",
    bgColor: "bg-gradient-to-br from-pink-50 via-rose-50 to-red-50",
    iconBg: "bg-gradient-to-br from-pink-500 to-rose-500",
    category: "기술 향상",
  },
  {
    id: "mental-resilience-builder",
    title: "멘탈 리셋 가이드",
    description:
      "실점 뒤 마음을 가다듬는 포인트 사이 루틴을 정리할 예정입니다.",
    icon: Brain,
    status: "개발 예정",
    features: ["리셋 루틴", "포인트 사이", "자가 점검", "개발 예정"],
    gradient: "from-violet-500 via-purple-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "멘탈 강화",
  },
  {
    id: "tactical-decision-maker",
    title: "전술 선택 가이드",
    description:
      "경기 상황별로 고려할 전술 선택지를 예시와 함께 정리할 예정입니다.",
    icon: Lightbulb,
    status: "개발 예정",
    features: ["상황 선택", "전술 선택지", "예시 설명", "개발 예정"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-purple-500",
    category: "전술 분석",
  },
  {
    id: "game-situation-advisor",
    title: "스코어 상황 가이드",
    description:
      "스코어 상황별로 참고할 플레이 선택을 안내할 예정입니다.",
    icon: BarChart3,
    status: "개발 예정",
    features: ["스코어별 안내", "중요 포인트", "예시 설명", "개발 예정"],
    gradient: "from-lime-500 via-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-lime-50 via-green-50 to-emerald-50",
    iconBg: "bg-gradient-to-br from-lime-500 to-green-500",
    category: "전술 분석",
  },
  {
    id: "tennis-academy-finder",
    title: "테니스 아카데미 파인더",
    description:
      "지역별 테니스 레슨·아카데미 정보를 찾아보는 기능을 만들 예정입니다.",
    icon: School,
    status: "개발 예정",
    features: ["지역 검색", "레슨 정보", "목록 보기", "개발 예정"],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-green-500 to-emerald-500",
    category: "교육 리소스",
  },
  {
    id: "tennis-quiz-challenge",
    title: "테니스 퀴즈 챌린지",
    description:
      "규칙·용어 등 테니스 상식을 묻는 퀴즈를 해설과 함께 만들 예정입니다.",
    icon: Brain,
    status: "개발 예정",
    features: ["규칙 문제", "용어 문제", "정답 해설", "개발 예정"],
    gradient: "from-pink-500 via-rose-500 to-red-500",
    bgColor: "bg-gradient-to-br from-pink-50 via-rose-50 to-red-50",
    iconBg: "bg-gradient-to-br from-pink-500 to-rose-500",
    category: "엔터테인먼트",
  },
  {
    id: "doubles-positioning-simulator",
    title: "복식 포지셔닝 가이드",
    description:
      "서브·리턴·로브 상황에서 복식 두 사람이 지킬 위치 원칙을 정리한 읽기 자료입니다.",
    icon: Users,
    status: "완료",
    features: ["상황 3가지", "원칙 3개", "읽기용 가이드", "복식 도구 연결"],
    gradient: "from-sky-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-sky-500 to-blue-500",
    category: "복식 전략",
  },
  {
    id: "shot-selection-trainer",
    title: "샷 선택 트레이너",
    description:
      "8가지 코트 상황에서 샷을 골라 보고 해설과 점수를 확인하는 퀴즈입니다.",
    icon: Target,
    status: "완료",
    features: ["8가지 상황", "3지선다", "상황별 해설", "24점 만점"],
    gradient: "from-red-500 via-orange-500 to-amber-500",
    bgColor: "bg-gradient-to-br from-red-50 via-orange-50 to-amber-50",
    iconBg: "bg-gradient-to-br from-red-500 to-orange-500",
    category: "전략 훈련",
  },
  {
    id: "tiebreak-pressure-simulator",
    title: "타이브레이크 판단 퀴즈",
    description:
      "타이브레이크 7개 점수 상황에서 선택지를 골라 해설과 S~C 등급을 확인합니다.",
    icon: Brain,
    status: "완료",
    features: ["7개 상황", "3지선다", "선택별 해설", "21점 만점"],
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "전략 훈련",
  },
  {
    id: "serve-placement-mapper",
    title: "서브 코스 가이드",
    description:
      "듀스·애드 코트와 중요 포인트별 서브 코스 조합을 정리한 읽기 자료입니다.",
    icon: Crosshair,
    status: "완료",
    features: ["상황 3가지", "코스 팁 3개", "읽기용 가이드", "서브 속도 연결"],
    gradient: "from-blue-500 via-cyan-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    category: "전략 가이드",
  },
  {
    id: "return-position-calculator",
    title: "리턴 위치 계산기",
    description:
      "서브 속도·구질·코트·리턴 성향을 고르면 베이스라인 기준 시작 위치를 참고용으로 보여 줍니다.",
    icon: Gauge,
    status: "완료",
    features: ["조건 4가지", "베이스라인 기준 m", "스플릿스텝 팁", "참고용 추정"],
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "리턴 분석",
  },
  {
    id: "matchday-packing-checklist",
    title: "경기일 준비물 체크리스트",
    description:
      "날씨와 단식·복식을 고르면 경기일 준비물 목록을 만들어 체크할 수 있습니다.",
    icon: CheckCircle,
    status: "완료",
    features: ["날씨 4가지", "단식·복식 구분", "체크 완료율", "기본 6개 항목"],
    gradient: "from-slate-500 via-gray-500 to-zinc-500",
    bgColor: "bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50",
    iconBg: "bg-gradient-to-br from-slate-500 to-gray-500",
    category: "경기 준비",
  },
  {
    id: "hydration-planner",
    title: "수분 섭취 플래너",
    description:
      "체중·시간·기온 등을 넣으면 경기 전·중·후 물 양을 참고용으로 어림합니다.",
    icon: Waves,
    status: "완료",
    features: ["전·중·후 물 양", "편집 추정 공식", "NHS·질병관리청", "119 신고 신호"],
    gradient: "from-cyan-500 via-sky-500 to-blue-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-sky-50 to-blue-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-sky-500",
    category: "건강 관리",
  },
  {
    id: "sleep-readiness-check",
    title: "수면 준비도 체크",
    description:
      "수면과 몸 상태 5가지를 넣어 오늘 연습 강도를 정할 참고 점수를 확인합니다.",
    icon: Moon,
    status: "완료",
    features: ["입력 5가지", "편집 기준 점수", "강도 3구간", "CDC·NHS 안내"],
    gradient: "from-indigo-500 via-blue-500 to-slate-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-blue-50 to-slate-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-blue-500",
    category: "건강 관리",
  },
  {
    id: "recovery-routine-generator",
    title: "회복 루틴 체크리스트",
    description:
      "가벼운 연습 후·강한 경기 후·연속 일정 중에 할 일을 정리한 고정 체크리스트입니다.",
    icon: Heart,
    status: "완료",
    features: ["상황 3가지", "공식 자료 근거", "진료 신호 안내", "고정 목록"],
    gradient: "from-rose-500 via-pink-500 to-red-500",
    bgColor: "bg-gradient-to-br from-rose-50 via-pink-50 to-red-50",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
    category: "회복 관리",
  },
  {
    id: "warmup-routine-builder",
    title: "워밍업 루틴 빌더",
    description:
      "가용 시간과 경기 유형 등을 고르면 10가지 동작 중 워밍업 예시 순서를 보여 줍니다.",
    icon: Flame,
    status: "완료",
    features: ["5~20분 선택", "동작 10가지", "편집 규칙 예시", "AHA·Mayo"],
    gradient: "from-orange-500 via-red-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-red-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    category: "훈련 준비",
  },
  {
    id: "cooldown-routine-builder",
    title: "쿨다운 루틴 빌더",
    description:
      "운동 강도·부위·시간을 고르면 12가지 동작 중 쿨다운 예시 순서를 보여 줍니다.",
    icon: Activity,
    status: "완료",
    features: ["5~15분 선택", "동작 12가지", "편집 규칙 예시", "AHA·NHS 근거"],
    gradient: "from-teal-500 via-emerald-500 to-green-500",
    bgColor: "bg-gradient-to-br from-teal-50 via-emerald-50 to-green-50",
    iconBg: "bg-gradient-to-br from-teal-500 to-emerald-500",
    category: "회복 관리",
  },
  {
    id: "practice-drill-generator",
    title: "연습 드릴 생성기",
    description:
      "목표·난이도·파트너로 고른 드릴을 20~60분 세션에 무작위로 배치합니다.",
    icon: Sparkles,
    status: "완료",
    features: ["6가지 목표 × 3단계 난이도", "혼자 또는 파트너 연습 선택", "워밍업 6분·쿨다운 4분 포함 시간 맞춤", "새로 생성 시 드릴 순서 다시 섞기"],
    gradient: "from-purple-500 via-indigo-500 to-blue-500",
    bgColor: "bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-indigo-500",
    category: "훈련 계획",
  },
  {
    id: "practice-wall-drill-planner",
    title: "벽치기 25분 연습 루틴",
    description:
      "혼자 벽치기할 때 쓸 25분 연습 순서와 주의할 점을 정리했습니다.",
    icon: FileText,
    status: "완료",
    features: ["4구간 순서", "총 25분", "주의 3가지", "고정 루틴"],
    gradient: "from-amber-500 via-yellow-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50",
    iconBg: "bg-gradient-to-br from-amber-500 to-yellow-500",
    category: "훈련 계획",
  },
  {
    id: "tournament-budget-calculator",
    title: "대회 예산 계산기",
    description:
      "직접 확인한 참가비·교통·숙박·식비 등을 넣어 대회 준비 금액을 계산합니다.",
    icon: Calculator,
    status: "완료",
    features: ["6개 비용 항목", "여유분 0~30%", "항목별 비중", "주최 단체 링크"],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    bgColor: "bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50",
    iconBg: "bg-gradient-to-br from-green-500 to-emerald-500",
    category: "경기 준비",
  },
  {
    id: "doubles-rotation-generator",
    title: "복식 로테이션·대진표 생성기",
    description:
      "참가자와 코트 수를 넣으면 휴식을 고르게 돌리는 라운드별 복식 조를 짭니다.",
    icon: Users,
    status: "완료",
    features: ["휴식 균등 분배", "파트너 반복 줄임", "텍스트 복사", "4~24명"],
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "경기 준비",
  },
  {
    id: "tennis-scoring-quiz",
    title: "테니스 점수 계산 퀴즈",
    description:
      "듀스·타이브레이크·노애드 등 점수 규칙을 12문제로 풀고 해설을 확인합니다.",
    icon: BookOpen,
    status: "완료",
    features: ["12문제", "즉시 해설", "ITF 규칙 기준", "문항별 결과"],
    gradient: "from-sky-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-sky-500 to-blue-500",
    category: "교육 도구",
  },
  {
    id: "tennis-terms-quiz",
    title: "테니스 용어 퀴즈",
    description:
      "설명을 보고 용어를 맞히는 10문제 퀴즈로, 다시 풀면 47개 용어에서 문제를 새로 뽑습니다.",
    icon: Book,
    status: "완료",
    features: ["10문제", "47개 용어 중", "정답 단어 가림", "문항별 결과"],
    gradient: "from-teal-500 via-cyan-500 to-sky-500",
    bgColor: "bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-50",
    iconBg: "bg-gradient-to-br from-teal-500 to-cyan-500",
    category: "교육 도구",
  },
  {
    id: "court-surface-advisor",
    title: "코트 표면 가이드",
    description:
      "ITF 코트 속도 5단계 기준과 하드·클레이·잔디·실내 코트에서 직접 확인할 점, 코트 기록표를 정리했습니다.",
    icon: MapPin,
    status: "완료",
    features: ["ITF 속도 5단계", "표면별 점검 4개", "코트 기록표", "정적 안내"],
    gradient: "from-lime-500 via-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-lime-50 via-green-50 to-emerald-50",
    iconBg: "bg-gradient-to-br from-lime-500 to-green-500",
    category: "코트 정보",
  },
  {
    id: "rally-consistency-tracker",
    title: "랠리 일관성 점검 가이드",
    description:
      "랠리를 기록할 때 랠리 길이·실수 위치·볼 높이 기준을 정리한 표입니다.",
    icon: BarChart,
    status: "완료",
    features: ["기록 항목 3개", "추적 팁 3개", "정적 안내", "범실 분석 연결"],
    gradient: "from-blue-500 via-indigo-500 to-violet-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-indigo-500",
    category: "경기 분석",
  },
  {
    id: "unforced-error-audit",
    title: "범실 분석 가이드",
    description:
      "범실을 기술·선택·압박 세 유형으로 나눠 복기하는 기준을 정리했습니다.",
    icon: AlertTriangle,
    status: "완료",
    features: ["3가지 유형", "복기 질문 4개", "정적 안내", "영상 복기 연결"],
    gradient: "from-yellow-500 via-orange-500 to-red-500",
    bgColor: "bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50",
    iconBg: "bg-gradient-to-br from-yellow-500 to-orange-500",
    category: "경기 분석",
  },
  {
    id: "match-video-review-template",
    title: "경기 영상 복기 템플릿",
    description:
      "경기 정보를 넣고 20개 항목을 체크·메모하면 영역별 요약을 보여 줍니다.",
    icon: Video,
    status: "완료",
    features: ["4개 영역", "20개 항목", "항목별 메모", "텍스트 복사"],
    gradient: "from-fuchsia-500 via-pink-500 to-rose-500",
    bgColor: "bg-gradient-to-br from-fuchsia-50 via-pink-50 to-rose-50",
    iconBg: "bg-gradient-to-br from-fuchsia-500 to-pink-500",
    category: "경기 분석",
  },
  {
    id: "tennis-goal-streak-tracker",
    title: "테니스 목표 연속 달성 가이드",
    description:
      "작은 연습 목표의 연속 달성 주 수를 직접 세는 방법을 안내합니다.",
    icon: Calendar,
    status: "완료",
    features: ["예·아니오로 셀 수 있는 목표 예시", "주간 연속 기록표 예시", "기록이 끊겼을 때 다시 시작하는 법", "NHS 활동 지침 참고 링크"],
    gradient: "from-violet-500 via-purple-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
    category: "목표 관리",
  },
  {
    id: "equipment-maintenance-scheduler",
    title: "장비 관리 스케줄러",
    description:
      "플레이 빈도·스트링 종류로 장비 점검 간격을 편집 기준 공식으로 계산합니다.",
    icon: Settings2,
    status: "완료",
    features: ["스트링·오버그립·신발·라켓 점검 간격", "카드마다 계산 공식 표시", "12개월 차 점검 타임라인", "상태 기준 점검 체크리스트"],
    gradient: "from-slate-500 via-gray-500 to-zinc-500",
    bgColor: "bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50",
    iconBg: "bg-gradient-to-br from-slate-500 to-gray-500",
    category: "장비 관리",
  },
  {
    id: "grip-size-checker",
    title: "그립 사이즈 확인 가이드",
    description:
      "그립 표기 읽는 법과 자·검지로 재는 법을 LTA와 제조사 안내로 정리했습니다.",
    icon: Hand,
    status: "완료",
    features: ["사이즈 표기", "자 측정법", "검지 확인법", "오버그립"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-cyan-500 to-blue-500",
    category: "장비 관리",
  },
  {
    id: "overgrip-replacement-reminder",
    title: "오버그립 교체 시기 가이드",
    description:
      "LTA가 안내하는 오버그립 교체 신호와 내 교체 주기를 찾는 기록표를 정리했습니다.",
    icon: RotateCcw,
    status: "완료",
    features: ["LTA 교체 신호 4개", "흡수형·접착형", "교체 기록표", "정적 안내"],
    gradient: "from-green-500 via-teal-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-green-50 via-teal-50 to-cyan-50",
    iconBg: "bg-gradient-to-br from-green-500 to-teal-500",
    category: "장비 관리",
  },
  {
    id: "string-replacement-reminder",
    title: "스트링 교체 시기 가이드",
    description:
      "HEAD·Wilson이 안내하는 스트링 교체 경험칙과 교체 신호, 교체 기록표를 정리했습니다.",
    icon: Clock,
    status: "완료",
    features: ["제조사 경험칙", "교체 신호 4개", "교체 기록표", "정적 안내"],
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    bgColor: "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50",
    iconBg: "bg-gradient-to-br from-orange-500 to-amber-500",
    category: "장비 관리",
  },
  {
    id: "shoe-wear-tracker",
    title: "테니스화 마모 점검표",
    description:
      "밑창·쿠셔닝·옆면·미끄러짐을 보며 교체 시점을 직접 점검합니다.",
    icon: Footprints,
    status: "완료",
    features: ["밑창·쿠셔닝·갑피 세 부위 점검 카드", "교체 판단 질문 4개", "손으로 옮겨 적는 기록표 양식", "AAOS 코트화 안내 출처 링크"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50",
    iconBg: "bg-gradient-to-br from-indigo-500 to-purple-500",
    category: "장비 관리",
  },
  {
    id: "doubles-chemistry-test",
    title: "복식 케미 테스트",
    description:
      "10개 질문에 답하면 파트너와의 소통·역할 분담을 점수로 자가 점검합니다.",
    icon: Users,
    status: "완료",
    features: ["10개 질문", "30점 만점", "4단계 등급", "등급별 조언"],
    gradient: "from-pink-500 via-rose-500 to-red-500",
    bgColor: "bg-gradient-to-br from-pink-50 via-rose-50 to-red-50",
    iconBg: "bg-gradient-to-br from-pink-500 to-rose-500",
    category: "복식 전략",
  },
  {
    id: "partner-compatibility-check",
    title: "복식 파트너 점검 가이드",
    description:
      "복식 파트너와 템포·소통·전술 선호가 맞는지 살필 기준을 정리했습니다.",
    icon: Heart,
    status: "완료",
    features: ["점검 기준 3개", "경기 전 체크 3개", "정적 안내", "복식 케미 연결"],
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    bgColor: "bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
    category: "복식 전략",
  },
  {
    id: "junior-development-roadmap",
    title: "주니어 성장 로드맵",
    description:
      "부모·코치가 주니어의 훈련량·휴식·지도 환경을 점검하는 표입니다.",
    icon: School,
    status: "완료",
    features: ["훈련량 점검표", "번아웃 신호", "지도 환경 점검", "AAP·USTA"],
    gradient: "from-blue-500 via-sky-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-sky-500",
    category: "성장 가이드",
  },
  {
    id: "adult-beginner-roadmap",
    title: "성인 입문자 로드맵",
    description:
      "영국·미국 테니스협회 입문 과정을 참고해 성인 입문자가 익힐 순서와 단계별 점검표를 정리했습니다.",
    icon: BookOpen,
    status: "완료",
    features: ["협회 입문 과정 2개", "익힐 순서 3단계", "단계 점검표", "정적 안내"],
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    bgColor: "bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
    category: "입문 가이드",
  },
  {
    id: "tennis-time-availability-planner",
    title: "주간 테니스 시간 배분 가이드",
    description:
      "NHS 성인 신체활동 권장량을 기준으로 주간 시간 구간별 배분 예시와 주간 계획표를 정리했습니다.",
    icon: Clock,
    status: "완료",
    features: ["NHS 주간 권장량", "시간대별 3안", "주간 계획표", "정적 안내"],
    gradient: "from-slate-500 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50",
    iconBg: "bg-gradient-to-br from-slate-500 to-blue-500",
    category: "일정 관리",
  },
  {
    id: "travel-pack-planner",
    title: "원정 대회 짐 싸기 체크리스트",
    description:
      "원정 대회 장비·서류·회복 용품과 출발 전 확인 사항을 정리했습니다.",
    icon: MapPin,
    status: "완료",
    features: ["장비", "옷·신발", "대회 서류", "출발 전 확인"],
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
            테니스 자가 점검, 계산기, 훈련·장비 안내 도구를 한곳에 모았습니다.
            <br className="hidden md:block" />
            결과는 참고용이니 중요한 판단은 코치나 전문가와 상의하세요.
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
                아직 사용할 수 없는 준비 중인 도구입니다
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
              필요한 계산기나 점검 도구가 있다면 알려 주세요.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8 rounded-full relative z-10"
            >
              <a href="mailto:contact@tennisfrens.com?subject=%EB%8F%84%EA%B5%AC%20%EC%A0%9C%EC%95%88">
                메일로 기능 제안하기
              </a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
