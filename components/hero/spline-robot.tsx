"use client";

import {
  Component,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";

const SCENE_URL =
  "https://prod.spline.design/fhRFWr5h6pUAtLxO/scene.splinecode";

const SplineCanvas = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => null,
});

interface SplineAppLike {
  stop?: () => void;
  play?: () => void;
  dispose?: () => void;
}

class SplineErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function RobotPlaceholder({
  status,
  isMobile,
  onLoadClick,
}: {
  status: "idle" | "loading" | "error";
  isMobile: boolean;
  onLoadClick: () => void;
}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center rounded-3xl border border-border bg-[var(--bot-backdrop)] p-6 text-center shadow-[var(--shadow-soft)]">
      {/* Subtle inner glow behind the bot silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{ background: "var(--bot-glow)" }}
      />

      {/* Minimal geometric bot silhouette (pure CSS, zero network cost) */}
      <div
        aria-hidden="true"
        className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/15 bg-black/35 shadow-[0_20px_50px_-20px_oklch(0_0_0_/_0.8)] motion-safe:animate-[robot-float_7s_ease-in-out_infinite]"
      >
        {/* Antenna */}
        <span className="absolute -top-3.5 left-1/2 h-3.5 w-px -translate-x-1/2 bg-white/25" />
        <span
          className="absolute -top-5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full"
          style={{ background: "var(--status-dot)" }}
        />
        {/* Visor */}
        <div className="flex h-10 w-16 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5">
          <span className="h-2.5 w-2.5 rounded-full bg-white" />
          <span className="h-2.5 w-2.5 rounded-full bg-white" />
        </div>
      </div>

      <p className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">
        {status === "loading"
          ? "Loading 3D Greeting Bot…"
          : status === "error"
            ? "Interactive 3D Bot"
            : "Interactive 3D Greeting Bot"}
      </p>

      {isMobile && status !== "loading" ? (
        <button
          type="button"
          onClick={onLoadClick}
          className="relative mt-4 inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-white/50 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          {status === "error" ? "Retry 3D Bot" : "Tap to load 3D bot"}
        </button>
      ) : status === "error" ? (
        <p className="relative mt-2 text-xs text-white/65">
          3D scene unavailable on this connection.
        </p>
      ) : status === "loading" ? (
        <div
          aria-hidden="true"
          className="relative mt-4 h-px w-28 overflow-hidden rounded-full bg-white/20"
        >
          <div className="h-full w-1/2 animate-pulse bg-white/80" />
        </div>
      ) : null}
    </div>
  );
}

export function SplineRobot() {
  const containerRef = useRef<HTMLDivElement>(null);
  const splineAppRef = useRef<SplineAppLike | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [shouldMount, setShouldMount] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(true);

  // Detect desktop vs mobile and load Spline on desktop only after user
  // interaction or an extended idle period so it never hurts LCP or TBT.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);

    let triggered = false;
    let idleId: number | undefined;
    let timerId: number | undefined;

    const triggerLoad = () => {
      if (triggered || mq.matches) return;
      triggered = true;
      cleanupTriggers();
      setShouldMount(true);
    };

    const onUserInteract = () => {
      triggerLoad();
    };

    const interactionEvents = ["pointerdown", "pointermove", "keydown", "scroll"];

    const cleanupTriggers = () => {
      for (const evt of interactionEvents) {
        window.removeEventListener(evt, onUserInteract);
      }
      const win = window as Window & {
        cancelIdleCallback?: (id: number) => void;
      };
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };

    const scheduleDesktopLoad = () => {
      if (mq.matches || triggered) return;
      for (const evt of interactionEvents) {
        window.addEventListener(evt, onUserInteract, { passive: true, once: true });
      }
      // Wait well past initial paint/hydration before auto-loading on idle.
      timerId = window.setTimeout(() => {
        if (mq.matches || triggered) return;
        const win = window as Window & {
          requestIdleCallback?: (
            cb: () => void,
            opts?: { timeout: number },
          ) => number;
        };
        if (typeof win.requestIdleCallback === "function") {
          idleId = win.requestIdleCallback(triggerLoad, { timeout: 2000 });
        } else {
          triggerLoad();
        }
      }, 4500);
    };

    if (document.readyState === "complete") {
      scheduleDesktopLoad();
    } else {
      window.addEventListener("load", scheduleDesktopLoad, { once: true });
    }

    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("load", scheduleDesktopLoad);
      cleanupTriggers();
    };
  }, []);

  // Observe visibility to pause/resume Spline rendering when off-screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
        const app = splineAppRef.current;
        if (!app) return;
        try {
          if (entry.isIntersecting) {
            app.play?.();
          } else {
            app.stop?.();
          }
        } catch {
          // Ignore runtime pause errors.
        }
      },
      { rootMargin: "150px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Clean up WebGL context on unmount.
  useEffect(() => {
    return () => {
      try {
        splineAppRef.current?.dispose?.();
      } catch {
        // Ignore dispose errors.
      }
      splineAppRef.current = null;
    };
  }, []);

  const handleTapLoad = () => {
    setFailed(false);
    setLoaded(false);
    setShouldMount(true);
  };

  const handleLoad = (app: unknown) => {
    const instance = app as SplineAppLike;
    splineAppRef.current = instance;
    setLoaded(true);
    setFailed(false);
    if (!inView) {
      try {
        instance.stop?.();
      } catch {
        // Ignore pause errors.
      }
    }
  };

  const handleError = () => {
    setFailed(true);
    setLoaded(false);
    setShouldMount(false);
  };

  const placeholderStatus: "idle" | "loading" | "error" = failed
    ? "error"
    : shouldMount && !loaded
      ? "loading"
      : "idle";

  return (
    <div
      ref={containerRef}
      className="spline-robot-canvas relative h-[300px] w-full overflow-hidden rounded-3xl border border-border bg-[var(--bot-backdrop)] shadow-[var(--shadow-soft)] sm:h-[360px] md:h-[440px] lg:h-[490px]"
    >
      {/* Ambient glow behind dark 3D scene so it blends nicely in both themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--bot-glow)" }}
      />

      {/* Lightweight placeholder (always present until crossfade completes) */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
          loaded ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <RobotPlaceholder
          status={placeholderStatus}
          isMobile={isMobile}
          onLoadClick={handleTapLoad}
        />
      </div>

      {/* Interactive Spline scene (client-only, crossfaded in after load) */}
      {shouldMount && !failed && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={!loaded}
        >
          <SplineErrorBoundary onError={handleError}>
            <SplineCanvas
              scene={SCENE_URL}
              onLoad={handleLoad}
              onError={handleError}
              style={{ width: "100%", height: "100%" }}
            />
          </SplineErrorBoundary>
        </div>
      )}

      {/* Subtle status badge */}
      {loaded && (
        <div className="pointer-events-none absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1 backdrop-blur-sm">
          <span
            className="h-1.5 w-1.5 rounded-full motion-safe:animate-[status-pulse_2.5s_ease-in-out_infinite]"
            style={{ background: "var(--status-dot)" }}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
            Interactive
          </span>
        </div>
      )}
    </div>
  );
}
