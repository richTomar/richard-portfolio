import { achievements } from "@/data/education";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Certifications & Achievements"
          title="Proof of work, not just claims"
          description="I don't yet hold formal certifications — my Data Science & AI coursework is still in progress. In the meantime, here's what I've actually shipped."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className="rounded-2xl border border-border bg-background-elevated p-6"
            >
              <h3 className="font-display text-base font-semibold text-foreground">
                {achievement.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {achievement.detail}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
