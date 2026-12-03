import { isActive, type Club } from "@/data/mock";
export const FILTER_DEFINITIONS = [
  {
    key: "interest",
    label: "Interest",
    options: [
      "Music",
      "Sports",
      "Career",
      "Arts",
      "Tech",
      "Service",
      "Gaming",
      "Culture",
      "Food",
      "Outdoors",
      "Film",
      "Dance",
      "Academic",
    ],
  },
  {
    key: "category",
    label: "Category",
    options: [
      "Academic",
      "Arts & Media",
      "Culture & Food",
      "Hobby & Gaming",
      "Music",
      "Service",
      "Sports & Recreation",
      "Tech",
    ],
  },
  {
    key: "activity",
    label: "Activity type",
    options: ["Social", "Service", "Competitive", "Academic"],
  },
  { key: "day", label: "Meeting day", options: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
  { key: "hours", label: "Time per week", options: ["1-2 hrs", "3-4 hrs", "5+ hrs"] },
  { key: "dues", label: "Dues", options: ["Free", "Paid"] },
  {
    key: "size",
    label: "Club size",
    options: ["Small (under 25)", "Medium (25-75)", "Large (75+)"],
  },
  { key: "join", label: "How to join", options: ["Open", "Application", "Interview"] },
  { key: "format", label: "Meeting format", options: ["In person", "Hybrid", "Online"] },
  {
    key: "active",
    label: "Active status",
    options: ["Active (updated in last 30 days)", "Not recently updated"],
  },
] as const;
export type FilterKey = (typeof FILTER_DEFINITIONS)[number]["key"];
export type OrganizationFilters = Partial<Record<FilterKey, string[]>>;
function valuesFor(club: Club, key: FilterKey): string[] {
  switch (key) {
    case "interest":
      return club.interests;
    case "category":
      return [club.category];
    case "activity":
      return [club.activityType];
    case "day":
      return club.meetsDay.split(" and ");
    case "hours":
      return [club.hoursPerWeek <= 2 ? "1-2 hrs" : club.hoursPerWeek <= 4 ? "3-4 hrs" : "5+ hrs"];
    case "dues":
      return [club.dues === 0 ? "Free" : "Paid"];
    case "size":
      return [
        club.memberCount < 25
          ? "Small (under 25)"
          : club.memberCount <= 75
            ? "Medium (25-75)"
            : "Large (75+)",
      ];
    case "join":
      return [club.joinType];
    case "format":
      return [club.format];
    case "active":
      return [isActive(club) ? "Active (updated in last 30 days)" : "Not recently updated"];
  }
}
export function filterOrganizations(
  clubs: Club[],
  filters: OrganizationFilters,
  query = "",
): Club[] {
  const term = query.trim().toLowerCase();
  return clubs.filter((club) => {
    const matchesQuery =
      !term ||
      [club.name, club.cardDescription, club.whatWeDo, ...club.interests].some((value) =>
        value.toLowerCase().includes(term),
      );
    return (
      matchesQuery &&
      FILTER_DEFINITIONS.every(({ key }) => {
        const selections = filters[key] ?? [];
        return (
          !selections.length || selections.some((value) => valuesFor(club, key).includes(value))
        );
      })
    );
  });
}
export function toggleFilter(
  filters: OrganizationFilters,
  key: FilterKey,
  option: string,
): OrganizationFilters {
  const current = filters[key] ?? [];
  return {
    ...filters,
    [key]: current.includes(option)
      ? current.filter((value) => value !== option)
      : [...current, option],
  };
}
