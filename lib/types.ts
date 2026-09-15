export type ProjectStatus = "live" | "completed" | "in-development";

export type ProjectCategory = "AI & Automation" | "Full-Stack & Web Development";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** The problem this project addresses. */
  problem: string;
  /** What was actually built. */
  built: string;
  /** Confirmed technologies used — never guessed. */
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** True when repoUrl points at the project's own repo, false when it falls back to the GitHub profile. */
  repoIsDirect?: boolean;
  /** Short, verified extra facts worth calling out (e.g. testing setup). */
  notes?: string[];
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export type EducationEntry = {
  institution: string;
  program: string;
  period: string;
  detail: string;
};

export type Achievement = {
  title: string;
  detail: string;
};
