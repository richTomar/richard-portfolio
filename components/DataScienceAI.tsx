import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

const focusAreas = [
  "Python for data analysis",
  "Statistics & probability foundations",
  "Machine learning fundamentals",
  "AI-driven workflow automation",
];

export function DataScienceAI() {
  return (
    <section id="data-ai" className="border-y border-border bg-background-elevated/40 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="Data Science & AI"
          title="Learning the theory, applying it in practice"
          description="My Data Science and AI education at Open University of Kenya is still in progress. I pair that coursework with hands-on AI and automation projects so the theory doesn't stay theoretical — and I look for ways to fold AI into web projects too, not just standalone experiments."
        />

        <div>
          <ul className="space-y-3">
            {focusAreas.map((area) => (
              <li key={area} className="flex items-center gap-3 text-sm text-foreground/85">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                {area}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl border border-border bg-background p-6">
            <p className="text-sm leading-relaxed text-muted">
              For example, the{" "}
              <span className="text-foreground">Northlake STEM Academy</span> website — a
              full-stack project in the Featured Projects section below — includes a built-in
              AI assistant that answers common admissions questions, alongside a dedicated
              AI customer-communication workflow built with n8n.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
