import type { PlayerData } from "@/types/player";

type PlayerSeed = {
  slug: string;
  name: string;
  nameEn: string;
  country: string;
  countryFlag: string;
  gender: "male" | "female";
  plays: "Right-handed" | "Left-handed";
  backhand: "One-handed" | "Two-handed";
  identity: string;
  strength: string;
  growth: string;
  matchUse: string;
  weakness: string;
  signatureMatch?: NonNullable<NonNullable<PlayerData["detailedProfile"]>["signatureMatch"]>;
};

const playerSeeds: PlayerSeed[] = [
  {
    slug: "elina-avanesyan",
    name: "엘리나 아바네샨",
    nameEn: "Elina Avanesyan",
    country: "Armenia",
    countryFlag: "🇦🇲",
    gender: "female",
    plays: "Right-handed",
    backhand: "Two-handed",
    identity: "끈질긴 수비와 안정적인 랠리 운영이 돋보이는 아르메니아 선수",
    strength: "낮은 실수율, 방향 전환, 상대 공격을 한 번 더 받아내는 수비력",
    growth: "그랜드슬램 본선 경험을 통해 큰 경기에서의 대응력을 키워왔습니다.",
    matchUse: "상대가 조급해질 때까지 깊은 랠리를 유지하며 범실을 유도합니다.",
    weakness: "공격 전환이 늦어지면 강한 파워형 선수에게 밀릴 수 있습니다.",
  },
];

const buildPlayer = (seed: PlayerSeed): PlayerData => ({
  name: seed.name,
  nameEn: seed.nameEn,
  country: seed.country,
  countryFlag: seed.countryFlag,
  gender: seed.gender,
  plays: seed.plays,
  backhand: seed.backhand,
  longBio: `${seed.identity}입니다. ${seed.growth} 강점은 ${seed.strength}이며, 경기에서는 ${seed.matchUse} 약점 보완 포인트는 ${seed.weakness}`,
  detailedProfile: {
    oneLineSummary: seed.identity,
    whyNotable: `${seed.identity}. ${seed.growth}`,
    playStyle: `<p>${seed.name}의 플레이는 <strong>${seed.strength}</strong>로 요약됩니다. 경기에서는 ${seed.matchUse}</p><p>보완 과제는 ${seed.weakness}</p>`,
    growthStory: seed.growth,
    signatureMatch: seed.signatureMatch ?? {
      title: `${seed.name}의 경기 운영 포인트`,
      description: seed.matchUse,
    },
    fanAppeal: `${seed.identity}라는 점에서 성장 과정을 지켜보기 좋은 선수입니다.`,
    faq: [
      {
        question: `${seed.name}의 가장 큰 강점은 무엇인가요?`,
        answer: seed.strength,
      },
      {
        question: `${seed.name}의 플레이에서 주목할 패턴은 무엇인가요?`,
        answer: seed.matchUse,
      },
      {
        question: `이 선수가 보완해야 할 점은 무엇인가요?`,
        answer: seed.weakness,
      },
    ],
  },
});

export const SCHEDULED_20_PLAYERS: Record<string, PlayerData> =
  Object.fromEntries(
    playerSeeds.map((seed) => [seed.slug, buildPlayer(seed)]),
  ) as Record<string, PlayerData>;
