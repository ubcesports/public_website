import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export type ExecDisplayGroup = "president" | "vp" | "central_director" | "game_director";

export type ExecSocialPlatform =
  "instagram" | "x" | "twitch" | "youtube" | "tiktok" | "linkedin" | "github";

export type ExecSocialLink = {
  platform: ExecSocialPlatform;
  url: string;
};

export type ExecProfile = {
  fullName: string;
  avatarUrl: string | null;
  title: string;
  displayGroup: ExecDisplayGroup;
  socials: ExecSocialLink[];
};

export type GroupedExecs = Partial<Record<ExecDisplayGroup, ExecProfile[]>>;

// Each section gets one header bar, and each display group inside it gets its own panel.
export const EXEC_SECTIONS: { label: string; groups: ExecDisplayGroup[] }[] = [
  { label: "PRESIDENTS", groups: ["president"] },
  { label: "VICE PRESIDENTS", groups: ["vp"] },
  { label: "CENTRAL DIRECTORS", groups: ["central_director"] },
  { label: "GAME DIRECTORS", groups: ["game_director"] },
];

export const SOCIAL_PLATFORM_ORDER: ExecSocialPlatform[] = [
  "instagram",
  "x",
  "twitch",
  "youtube",
  "tiktok",
  "linkedin",
  "github",
];

type RawExec = {
  name: string;
  role: "president" | "vp" | "central_director" | "game_director";
  departments: string[];
  profile_image: string | null;
  socials: Partial<Record<string, string>>;
};

const EXECS_DIR = path.join(process.cwd(), "src", "data", "execs");

const ROLE_TO_GROUP: Record<RawExec["role"], ExecDisplayGroup> = {
  president: "president",
  vp: "vp",
  central_director: "central_director",
  game_director: "game_director",
};

const ROLE_LABELS: Record<RawExec["role"], string> = {
  president: "President",
  vp: "VP",
  central_director: "Director",
  game_director: "Director",
};

const isSafeUrl = (url: string) => {
  try {
    return ["https:", "http:"].includes(new URL(url).protocol);
  } catch {
    return false;
  }
};

// e.g. "Director, Software Development & Marketing", or "VP, Strategy, Human Resources & Software Development"
const formatTitle = (exec: RawExec) => {
  const label = ROLE_LABELS[exec.role];
  // Presidents list "President" as their department, so don't repeat it
  const departments = exec.departments.filter((department) => department !== label);
  return departments.length > 0
    ? `${label}, ${[departments.slice(0, -1).join(", "), departments.at(-1)].filter(Boolean).join(" & ")}`
    : label;
};

const toExecProfile = (exec: RawExec): ExecProfile => ({
  fullName: exec.name,
  avatarUrl: exec.profile_image,
  title: formatTitle(exec),
  displayGroup: ROLE_TO_GROUP[exec.role],
  socials: Object.entries(exec.socials ?? {})
    .filter(
      (entry): entry is [ExecSocialPlatform, string] =>
        SOCIAL_PLATFORM_ORDER.includes(entry[0] as ExecSocialPlatform) &&
        typeof entry[1] === "string" &&
        isSafeUrl(entry[1]),
    )
    .map(([platform, url]) => ({ platform, url }))
    .sort(
      (a, b) =>
        SOCIAL_PLATFORM_ORDER.indexOf(a.platform) - SOCIAL_PLATFORM_ORDER.indexOf(b.platform),
    ),
});

const readLatestExecs = async (): Promise<RawExec[]> => {
  const files = (await readdir(EXECS_DIR)).filter((file) => file.endsWith(".json")).sort();
  const latest = files.at(-1);
  if (!latest) return [];
  return JSON.parse(await readFile(path.join(EXECS_DIR, latest), "utf-8"));
};

// Reads the latest year's file (e.g. 2026-2027.json) from src/data/execs, keeping JSON order within each group.
export async function getExecProfiles(): Promise<GroupedExecs> {
  const grouped: GroupedExecs = {};
  for (const exec of await readLatestExecs()) {
    const group = ROLE_TO_GROUP[exec.role];
    (grouped[group] ??= []).push(toExecProfile(exec));
  }
  return grouped;
}

// Department page slug -> department name used in the execs JSON
const DEPARTMENT_NAMES: Record<string, string> = {
  cs2: "CS2",
  fgc: "FGC",
  geoguessr: "GeoGuessr",
  lol: "League of Legends",
  ow: "Overwatch",
  r6: "R6",
  rg: "Rhythm Games",
  rivals: "Marvel Rivals",
  rl: "Rocket League",
  smashultimate: "SSBU",
  splatoon: "Splatoon",
  ssbm: "SSBM",
  tetris: "Tetris",
  tft: "Teamfight Tactics",
  val: "Valorant",
};

export async function getDepartmentDirectors(slug: string): Promise<ExecProfile[]> {
  const name = DEPARTMENT_NAMES[slug];
  if (!name) return [];
  return (await readLatestExecs())
    .filter((exec) => exec.role === "game_director" && exec.departments.includes(name))
    .map(toExecProfile);
}
