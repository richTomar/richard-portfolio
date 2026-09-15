import type { Project } from "@/lib/types";
import { SkillBadge } from "./SkillBadge";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-background-elevated p-6 transition-colors duration-150 hover:border-accent/50">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold leading-snug text-foreground">
          {project.name}
        </h3>
        <StatusBadge status={project.status} />
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="font-mono text-[0.6875rem] uppercase tracking-wide text-muted">Problem</dt>
          <dd className="mt-1 leading-relaxed text-muted">{project.problem}</dd>
        </div>
        <div>
          <dt className="font-mono text-[0.6875rem] uppercase tracking-wide text-muted">What I built</dt>
          <dd className="mt-1 leading-relaxed text-foreground/90">{project.built}</dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <SkillBadge key={tech} label={tech} />
        ))}
      </div>

      {project.notes && project.notes.length > 0 ? (
        <ul className="mt-3 space-y-1">
          {project.notes.map((note) => (
            <li key={note} className="flex items-start gap-1.5 text-xs leading-relaxed text-muted">
              <span aria-hidden className="mt-0.5 text-accent-secondary">
                ✓
              </span>
              {note}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-manipulation inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            View Live
            <span aria-hidden>→</span>
          </a>
        ) : null}
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-manipulation inline-flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-accent"
          >
            {project.repoIsDirect ? "View Repository" : "GitHub Profile"}
            <span aria-hidden>→</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
