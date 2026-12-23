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
