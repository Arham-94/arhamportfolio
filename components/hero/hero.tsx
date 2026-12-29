import { HeroContent } from "./hero-content";
import { SplineRobot } from "./spline-robot";

export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-background"
    >
      {/* Atmospheric gradient — theme-aware via CSS variable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--hero-gradient)" }}
      />

      {/* Technical grid — very faint, faded cleanly at edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(75% 70% at 50% 48%, black 15%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(75% 70% at 50% 48%, black 15%, transparent 82%)",
        }}
      />

      {/* Soft radial illumination — desktop/tablet only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 hidden h-[56vmin] w-[56vmin] -translate-y-1/2 md:block"
        style={{ background: "var(--hero-glow)" }}
      />

      {/* Single shared container aligned with Navbar (inset-x-3/sm:inset-x-5 + max-w-6xl) */}
      <div className="relative z-10 w-full px-3 pb-12 pt-28 sm:px-5 md:py-28">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-6 lg:gap-8">
          <div className="flex justify-center md:justify-start">
            <HeroContent />
          </div>

          <div className="w-full">
            <SplineRobot />
          </div>
        </div>
      </div>
    </section>
  );
}
