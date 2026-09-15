import { education } from "@/data/education";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section id="education" className="border-y border-border bg-background-elevated/40 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Education" title="Academic background" />
        <div className="mt-10 space-y-6">
          {education.map((entry) => (
            <div
              key={entry.institution}
              className="flex flex-col gap-2 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-start sm:justify-between"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {entry.institution}
                </h3>
                <p className="mt-1 text-sm text-accent-secondary">{entry.program}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {entry.detail}
                </p>
              </div>
              <p className="font-mono text-xs uppercase tracking-wide text-muted sm:text-right">
                {entry.period}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
