/**
 * Server Component: rendered immediately in the HTML with zero opacity/blur/
 * transform entrance gating, so text and buttons are always visible even if
 * JavaScript is slow, blocked, or disabled.
 */
export function HeroContent() {
  return (
    <div className="flex w-full max-w-lg flex-col items-center text-center md:items-start md:text-left">
      {/* 1. Name (single H1) */}
      <h1 className="font-sans text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground">
        Arham Khan
      </h1>

      {/* 2. Tagline on two lines — 16px from name */}
      <p className="mt-4 font-sans text-base font-medium leading-snug tracking-[0.02em] text-foreground/85 sm:text-lg">
        <span className="block">Full-Stack Web Developer</span>
        <span className="block text-muted-foreground">
          I build digital experiences that feel alive
        </span>
      </p>

      {/* 3. Short 2-line paragraph — 24px from tagline */}
      <p className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
        I design and build fast, modern web applications with clean interfaces,
        reliable APIs, and thoughtful AI-powered workflows.
      </p>

      {/* 4. Primary & secondary CTAs — 32px from paragraph */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:justify-start">
        <a
          href="#projects"
          className="inline-flex items-center justify-center rounded-full bg-[var(--cta-bg)] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--cta-fg)] transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:bg-[var(--cta-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none sm:px-7 sm:py-3.5"
        >
          Explore My Work
        </a>
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-foreground transition-colors duration-200 hover:border-foreground/50 hover:bg-[var(--recessed)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none sm:px-7 sm:py-3.5"
        >
          Let&apos;s Connect
        </a>
      </div>
    </div>
  );
}
