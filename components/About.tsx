import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="About"
          title="A student building in the open"
        />
        <div className="space-y-5 text-base leading-relaxed text-muted">
          <p>
            I&apos;m a Level 200 student at the{" "}
            <span className="text-foreground">Open University of Kenya</span>,
            pursuing a Data Science and AI-focused education. Alongside my
            coursework, I build practical, real-world projects across web
            development, data science, AI, and automation.
          </p>
          <p>
            My approach is hands-on: rather than only studying theory, I ship
            working websites for real clients, build AI-driven automation
            systems, and take on projects that push me to learn by doing.
          </p>
          <p>
            I&apos;m actively looking for internship opportunities,
            collaborations, hackathons, and academic opportunities where I can
            keep growing as a developer and future data scientist.
          </p>
        </div>
      </Container>
    </section>
  );
}
