import { siteConfig } from "@/lib/site-config";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-border pt-10 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))]">
      <Container className="flex flex-col items-center gap-4 text-center text-sm text-muted sm:flex-row sm:justify-between sm:text-left">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="touch-manipulation py-1 hover:text-foreground">
            GitHub
          </a>
          {siteConfig.links.linkedin ? (
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-manipulation py-1 hover:text-foreground"
            >
              LinkedIn
            </a>
          ) : null}
          <a href={`mailto:${siteConfig.email}`} className="touch-manipulation py-1 hover:text-foreground">
            Email
          </a>
        </div>
      </Container>
    </footer>
  );
}
