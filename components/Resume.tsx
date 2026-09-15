import { siteConfig } from "@/lib/site-config";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function Resume() {
  const resumeUrl = siteConfig.links.resume;

  return (
    <section id="resume" className="border-y border-border bg-background-elevated/40 py-20 sm:py-28">
      <Container className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
        <SectionHeading
          eyebrow="Resume"
          title="Want the full picture?"
          description={
            resumeUrl
              ? "Download my resume for a complete summary of my education, skills, and project experience."
              : "My resume is still being put together. In the meantime, feel free to reach out directly."
          }
        />
        {resumeUrl ? (
          <Button href={resumeUrl} variant="primary" download className="shrink-0">
            Download Resume
            <span aria-hidden>↓</span>
          </Button>
        ) : (
          <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
            <span className="inline-flex items-center rounded-full border border-dashed border-border px-4 py-2 text-sm font-medium text-muted">
              Resume coming soon
            </span>
            <Button href="#contact" variant="secondary">
              Contact Me Instead
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
