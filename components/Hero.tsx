import { Button } from "./Button";
import { Container } from "./Container";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  const resumeUrl = siteConfig.links.resume;

  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(480px circle at 20% 0%, rgba(139,124,246,0.10), transparent 65%)",
        }}
      />
      <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="font-mono text-sm tracking-[0.15em]">
            <span className="text-accent-secondary">Data Science &amp; AI Student</span>
            <span className="text-muted"> · Full-Stack Developer</span>
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {siteConfig.tagline} This portfolio showcases real, proof-of-work
            projects across applied AI, automation, and full-stack web
            development.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects" variant="primary">
              View Projects
            </Button>
            {resumeUrl ? (
              <Button href={resumeUrl} variant="secondary" download>
                Download Resume
              </Button>
            ) : null}
            <Button href="#contact" variant="ghost">
              Contact
              <span aria-hidden>→</span>
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-manipulation inline-flex items-center gap-2 py-1 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              <GitHubIcon /> GitHub
            </a>
            {siteConfig.links.linkedin ? (
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-manipulation inline-flex items-center gap-2 py-1 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div
            aria-hidden
            className="flex h-52 w-52 items-center justify-center rounded-2xl border border-border bg-background-elevated font-display text-5xl font-semibold text-accent sm:h-60 sm:w-60"
          >
            RO
          </div>
        </div>
      </Container>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.44-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}
