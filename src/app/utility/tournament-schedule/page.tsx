import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo/metadata-helpers";
import TournamentOrganizerGuide from "./TournamentScheduleClient";

export const metadata: Metadata = generatePageMetadata({
  title: "테니스 대회 공식 일정·참가 안내",
  description:
    "KTA·KATO·KATA 공식 일정에서 참가 부문, 자격, 접수 방법을 확인하세요.",
  path: "/utility/tournament-schedule",
  type: "website",
  tags: ["테니스 대회", "대회 일정", "동호인 테니스 대회"],
});

export default function TournamentSchedulePage() {
  return <TournamentOrganizerGuide />;
}
