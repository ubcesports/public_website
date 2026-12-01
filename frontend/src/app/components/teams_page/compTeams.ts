import teamsData from "../../../data/comp-teams/2026-2027.json";

export type CompPlayer = {
  fullName: string;
  ign?: string;
  role?: string;
};

export type CompAchievement = {
  placement: string;
  term: string;
  event: string;
};

export type CompTeam = {
  // Slug of the department page this team shows up on, e.g. "lol"
  department: string;
  game: string;
  imageSrc: string;
  teamName: string;
  division?: string;
  players: CompPlayer[];
  achievements?: CompAchievement[];
};

// 2026-2027 rosters, sourced from the "UBC Competitive Players 2026-2027" sheet.
export const COMP_TEAMS: CompTeam[] = teamsData;
