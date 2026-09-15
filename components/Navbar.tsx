"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "./Container";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#data-ai", label: "Data & AI" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Closing is always instant (state resets here, not in an effect) — only
  // opening gets an entrance transition, see the effect below.
  const closeMenu = useCallback(() => {
    setOpen(false);
    setEntered(false);
  }, []);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        toggleButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, closeMenu]);

  // Lock background scroll while the menu is open. Plain `overflow: hidden`
  // on body doesn't reliably stop scrolling on iOS Safari, so the body is
  // pinned with `position: fixed` at its current offset and released again
  // (restoring scroll position) on close.
  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const { style } = document.body;
    const previous = {
      position: style.position,
      top: style.top,
      width: style.width,
      overflow: style.overflow,
    };

    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.width = "100%";
    style.overflow = "hidden";

    return () => {
      style.position = previous.position;
      style.top = previous.top;
      style.width = previous.width;
      style.overflow = previous.overflow;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  // Trigger the entrance transition a frame after mount, so the browser
  // registers the "closed" state before animating to "open". Closing itself
  // is instant (no exit animation, reset happens in closeMenu above) to
  // keep dismissal fast and reliable.
  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, [open]);

  return (
    <header
      className="sticky top-0 z-50 border-b border-border/80 pt-[env(safe-area-inset-top,0px)]"
    >
      {/* Separate blur layer behind the interactive content: keeping
          backdrop-filter off the sticky element itself avoids a known
          WebKit hit-testing quirk where sticky + backdrop-filter on the
          same box can make touches miss the element after scrolling. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-background/80 backdrop-blur" />

      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-foreground"
        >
          Richard Tetteh Omar
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent/90 md:inline-flex"
        >
          Get in Touch
        </a>

        <button
          ref={toggleButtonRef}
          type="button"
          className="touch-manipulation inline-flex items-center justify-center rounded-md p-2.5 text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => (open ? closeMenu() : setOpen(true))}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            className="h-6 w-6"
            aria-hidden="true"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
            )}
          </svg>
        </button>
      </Container>

      {open ? (
        <div
          className="fixed inset-x-0 bottom-0 z-40 top-[calc(4rem+env(safe-area-inset-top,0px)+1px)] md:hidden"
        >
          {/* Backdrop: tapping anywhere outside the menu panel closes it. */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-black/50 transition-opacity duration-150 ease-out ${
              entered ? "opacity-100" : "opacity-0"
            }`}
            onClick={closeMenu}
          />

          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className={`relative border-t border-border bg-background transition-[opacity,transform] duration-150 ease-out ${
              entered ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
            }`}
          >
            <Container className="flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="touch-manipulation rounded-md px-2 py-2.5 text-sm text-muted transition-colors hover:bg-background-elevated hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="touch-manipulation mt-2 rounded-full bg-accent px-4 py-2.5 text-center text-sm font-medium text-background"
              >
                Get in Touch
              </a>
            </Container>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
