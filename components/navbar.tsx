"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Track active section so the current nav link receives the accent sparingly.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = LINKS.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }
        let bestId = "";
        let bestRatio = 0;
        for (const [id, ratio] of visibleMap.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActiveHref(bestId ? `#${bestId}` : "");
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-5 sm:top-5">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-border bg-[var(--nav-surface)] px-4 py-3 shadow-[var(--shadow-nav)] backdrop-blur-xl sm:px-6"
      >
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground font-mono text-sm font-bold text-background"
            aria-hidden="true"
          >
            Ak
          </span>
          <span className="sr-only font-sans text-sm font-semibold tracking-tight text-foreground sm:not-sr-only sm:inline">
            Arham Khan
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-lg px-3 py-2 font-sans text-sm transition-colors duration-200 ${
                    isActive
                      ? "font-medium text-[var(--nav-active-text)]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-[var(--nav-active-bar)]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right actions: Theme switcher + CTA (desktop) / menu toggle (mobile) */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href="#contact"
            className="hidden rounded-lg bg-[var(--cta-bg)] px-4 py-2 font-sans text-sm font-medium text-[var(--cta-fg)] transition-colors duration-200 hover:bg-[var(--cta-hover)] md:inline-block"
          >
            Get in touch
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={
              open ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
          >
            <div className="relative h-4 w-5" aria-hidden="true">
              <span
                className="absolute left-0 block h-0.5 w-5 bg-foreground transition-all duration-300"
                style={{
                  top: open ? "7px" : "2px",
                  transform: open ? "rotate(45deg)" : "none",
                }}
              />
              <span
                className="absolute left-0 top-[7px] block h-0.5 w-5 bg-foreground transition-opacity duration-200"
                style={{ opacity: open ? 0 : 1 }}
              />
              <span
                className="absolute left-0 block h-0.5 w-5 bg-foreground transition-all duration-300"
                style={{
                  top: open ? "7px" : "12px",
                  transform: open ? "rotate(-45deg)" : "none",
                }}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown panel */}
      <div
        id="mobile-nav-panel"
        hidden={!open}
        className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-border bg-[var(--surface-elevated-mobile)] shadow-[var(--shadow-nav)] backdrop-blur-xl md:hidden"
      >
        <ul className="flex flex-col p-2">
          {LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-4 py-3 font-sans text-base transition-colors duration-200 hover:bg-muted ${
                    isActive
                      ? "bg-[var(--recessed)] font-medium text-[var(--nav-active-text)]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
