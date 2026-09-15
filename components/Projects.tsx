import { projects } from "@/data/projects";
import { Container } from "./Container";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="Real projects, shown honestly"
          description="A mix of deployed sites, completed builds, and projects still in development — labeled accurately, not dressed up."
        />

        {/* Ordered by status (Live, then Completed, then In Development) via
            data/projects.ts — not grouped by category, since a category
            grouping would put some In Development / Completed projects
            ahead of Live ones. */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
