import { skillGroups } from "@/data/skills";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { SkillBadge } from "./SkillBadge";

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="What I build with"
          description="Tools and technologies I use across web development, automation, and my ongoing data science studies."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-border bg-background-elevated p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{group.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <SkillBadge key={skill} label={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
