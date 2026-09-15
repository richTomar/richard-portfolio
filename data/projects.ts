import { siteConfig } from "@/lib/site-config";
import type { Project, ProjectStatus } from "@/lib/types";

const rawProjects: Project[] = [
  {
    slug: "northlake-stem-academy",
    name: "Northlake STEM Academy",
    category: "Full-Stack & Web Development",
    status: "live",
    problem:
      "Prospective families need clear, credible information about a school's programs, admissions process, and campus before enrolling.",
    built:
      "A deployed Next.js website covering academic stages from Kindergarten through Senior High, admissions, campus facilities, and news — including a built-in AI assistant that answers common questions about the school.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://northlake-stem-academy.vercel.app/",
    repoUrl: "https://github.com/richTomar/northlake-stem-academy",
    repoIsDirect: true,
    notes: ["Covered by automated end-to-end and accessibility tests (Playwright + axe-core)."],
  },
  {
    slug: "crown-craft-barbershop",
    name: "Crown & Craft Barbershop",
    category: "Full-Stack & Web Development",
    status: "live",
    problem:
      "A local barbershop needed an online presence for customers to see services and pricing and book appointments, instead of relying only on walk-ins and calls.",
    built:
      "A deployed Next.js website with a services and pricing list, barber profiles, an appointment-booking flow, and a photo gallery.",
    techStack: ["Next.js", "Responsive Design"],
    liveUrl: "https://crown-craft-barbershop-two.vercel.app/",
    repoUrl: siteConfig.links.github,
    repoIsDirect: false,
  },
  {
    slug: "rejuvenate-fitness-club",
    name: "Rejuvenate Fitness Club",
    category: "Full-Stack & Web Development",
    status: "completed",
    problem: "A fitness club wanted a professional website to represent its brand and services online.",
    built:
      "A complete Next.js website built end-to-end, from layout and content structure through to deployment-ready code.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    repoUrl: "https://github.com/richTomar/rejuvenate-fitness-club",
    repoIsDirect: true,
  },
  {
    slug: "ai-customer-communication-system",
    name: "AI Customer Communication System",
    category: "AI & Automation",
    status: "completed",
    problem:
      "Responding to routine customer messages by hand is slow and repetitive for small businesses.",
    built:
      "An automated communication workflow built in n8n that uses AI to read and respond to customer messages, reducing manual back-and-forth.",
    techStack: ["n8n", "Workflow Automation", "AI / LLM Integration"],
    repoUrl: siteConfig.links.github,
    repoIsDirect: false,
  },
  {
    slug: "sportflow",
    name: "SportFlow",
    category: "Full-Stack & Web Development",
    status: "in-development",
    problem:
      "Fans and organizers don't have one clean place to follow live scores, fixtures, and results across competitions.",
    built:
      "A Next.js sports platform in active development, intended to bring together live scores, fixtures, results, competitions, and news.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "date-fns"],
    repoUrl: "https://github.com/richTomar/sport-flow",
    repoIsDirect: true,
  },
  {
    slug: "trade-trust-ai-trade-assistant",
    name: "Trade-Trust — AI Trade Assistant",
    category: "AI & Automation",
    status: "in-development",
    problem:
      "Trade-related decisions often rely on scattered or hard-to-verify information.",
    built:
      "An AI trade assistant, currently in development, aimed at surfacing clearer, more trustworthy information to support trade decisions.",
    techStack: ["AI / LLM Integration"],
    repoUrl: siteConfig.links.github,
    repoIsDirect: false,
  },
];

// Status priority: Live before Completed before In Development. Enforced
// here with an explicit stable sort (rather than relying on array order, or
// sorting in the UI) so the guarantee holds even if entries above are ever
// reordered or a new project is added in the wrong spot. Within a status,
// the order above is preserved (Array.prototype.sort is stable).
const statusRank: Record<ProjectStatus, number> = {
  live: 0,
  completed: 1,
  "in-development": 2,
};

export const projects: Project[] = [...rawProjects].sort(
  (a, b) => statusRank[a.status] - statusRank[b.status]
);
