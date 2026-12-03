import { JOIN_RULES, type Club, type ClubEvent } from "@/data/mock";
import { upcomingEvents } from "@/lib/discovery";
export function joiningFacts(club: Club) {
  return {
    meets: `${club.meetsDay} ${club.meetsTime}, ${club.room}`,
    time: `about ${club.hoursPerWeek} hrs / week`,
    dues: club.dues === 0 ? "Free" : `$${club.dues}/semester`,
    requirements: JOIN_RULES[club.joinType].requirements,
    steps: JOIN_RULES[club.joinType].steps,
  };
}
export function canMarkInterested(club: Pick<Club, "accepting">) {
  return club.accepting;
}
export function clubUpcomingEvents(events: ClubEvent[], clubId: number) {
  return upcomingEvents(
    events.filter((event) => event.clubId === clubId),
    3,
  );
}
