"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiPython,
  SiDjango,
  SiFastapi,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiClaude,
  SiVercel,
  SiGoogle,
  SiProbot,
  SiCanvas,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import type { SkillCategory } from "./skill-playground";

const LazySkillPlayground = dynamic(() => import("./skill-playground"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[430px] items-center justify-center">
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
        Loading playground…
      </span>
    </div>
  ),
});

type Skill = {
  name: string;
  label: string;
  description: string;
  icon: IconType;
  color: string;
  category: SkillCategory;
};

const skillCategories: Record<SkillCategory, Skill[]> = {
  frontend: [
    {
      name: "React",
      label: "Frontend",
      description: "Component-based interfaces",
      icon: SiReact,
      color: "#61DAFB",
      category: "frontend",
    },
    {
      name: "Next.js",
      label: "Framework",
      description: "Production React applications",
      icon: SiNextdotjs,
      color: "currentColor",
      category: "frontend",
    },
    {
      name: "JavaScript",
      label: "Language",
      description: "Interactive web experiences",
      icon: SiJavascript,
      color: "#F7DF1E",
      category: "frontend",
    },
    {
      name: "HTML5",
      label: "Markup",
      description: "Semantic web structure",
      icon: SiHtml5,
      color: "#E34F26",
      category: "frontend",
    },
    {
      name: "CSS3",
      label: "Styling",
      description: "Responsive visual systems",
      icon: SiCss,
      color: "#1572B6",
      category: "frontend",
    },
    {
      name: "Tailwind",
      label: "CSS",
      description: "Utility-first styling",
      icon: SiTailwindcss,
      color: "#06B6D4",
      category: "frontend",
    },
  ],
  backend: [
    {
      name: "Python",
      label: "Language",
      description: "Backend & automation",
      icon: SiPython,
      color: "#3776AB",
      category: "backend",
    },
    {
      name: "Django",
      label: "Framework",
      description: "Full-stack Python framework",
      icon: SiDjango,
      color: "#44B78B",
      category: "backend",
    },
    {
      name: "FastAPI",
      label: "API",
      description: "High-performance APIs",
      icon: SiFastapi,
      color: "#009688",
      category: "backend",
    },
    {
      name: "PostgreSQL",
      label: "Database",
      description: "Relational data systems",
      icon: SiPostgresql,
      color: "#4169E1",
      category: "backend",
    },
    {
      name: "REST APIs",
      label: "Architecture",
      description: "Scalable API architecture",
      icon: SiFastapi,
      color: "#8B5CF6",
      category: "backend",
    },
  ],
  ai: [
    {
      name: "Claude",
      label: "AI Assistant",
      description: "Advanced AI development & reasoning",
      icon: SiClaude,
      color: "#D97757",
      category: "ai",
    },
    {
      name: "ChatGPT",
      label: "AI Assistant",
      description: "AI-powered development & research",
      icon: SiProbot,
      color: "#10A37F",
      category: "ai",
    },
    {
      name: "v0",
      label: "UI Generation",
      description: "AI-powered interface generation",
      icon: SiVercel,
      color: "currentColor",
      category: "ai",
    },
    {
      name: "Google Stitch",
      label: "UI Design",
      description: "AI-powered UI & UX generation",
      icon: SiGoogle,
      color: "#4285F4",
      category: "ai",
    },
    {
      name: "Antigravity",
      label: "AI Development",
      description: "AI-assisted software development",
      icon: SiGoogle,
      color: "#34A853",
      category: "ai",
    },
    {
      name: "Flow",
      label: "AI Video",
      description: "AI-powered cinematic video creation",
      icon: SiGoogle,
      color: "#EA4335",
      category: "ai",
    },
  ],
  tools: [
    {
      name: "Git",
      label: "Version Control",
      description: "Version control",
      icon: SiGit,
      color: "#F05032",
      category: "tools",
    },
    {
      name: "GitHub",
      label: "Collaboration",
      description: "Code collaboration",
      icon: SiGithub,
      color: "currentColor",
      category: "tools",
    },
    {
      name: "Postman",
      label: "API Testing",
      description: "API development & testing",
      icon: SiPostman,
      color: "#FF6C37",
      category: "tools",
    },
    {
      name: "VS Code",
      label: "Code Editor",
      description: "Development environment",
      icon: VscVscode,
      color: "#007ACC",
      category: "tools",
    },
    {
      name: "Canva",
      label: "Design",
      description: "Visual design & graphics",
      icon: SiCanvas,
      color: "#00C4CC",
      category: "tools",
    },
  ],
};

const playgroundSkills: Skill[] = [
  skillCategories.frontend[0],
  skillCategories.frontend[1],
  skillCategories.frontend[2],
  skillCategories.frontend[3],
  skillCategories.frontend[4],
  skillCategories.frontend[5],
  skillCategories.backend[0],
  skillCategories.backend[1],
  skillCategories.backend[2],
  skillCategories.backend[3],
  skillCategories.tools[0],
  skillCategories.tools[1],
  skillCategories.tools[2],
  skillCategories.tools[3],
  skillCategories.ai[1],
];

const categories: { id: SkillCategory; label: string }[] = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "ai", label: "AI" },
  { id: "tools", label: "Tools" },
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] =
    useState<SkillCategory>("frontend");
  const [showPlayground, setShowPlayground] = useState(false);
  const playgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = playgroundRef.current;
    if (!el || showPlayground) return;
    if (typeof IntersectionObserver === "undefined") {
      setShowPlayground(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShowPlayground(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [showPlayground]);

  const currentSkills = skillCategories[activeCategory];

  return (
    <section
      id="skills"
      className="skills-section bg-background px-6 py-24 text-foreground sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADER */}
        <div className="mb-12">
          <div className="mb-5 flex items-center gap-3">
            <span
              className="h-px w-8 bg-[var(--section-label-bar)]"
              aria-hidden="true"
            />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--section-label)]">
              Skills
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Things I build with.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                A focused toolkit for building modern interfaces, intelligent
                applications, and reliable digital products.
              </p>
            </div>

            <span className="hidden text-xs uppercase tracking-[0.18em] text-muted-foreground lg:block">
              My digital toolkit
            </span>
          </div>
        </div>

        {/* CATEGORY TABS */}
        <div className="skill-tabs-wrap mb-10 border-b border-border">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-6 sm:gap-10"
          >
            {categories.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={`skill-tab ${active ? "active" : ""}`}
                >
                  {category.label}
                  {active && <span className="skill-tab-indicator" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* LEFT — SKILLS */}
          <div>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Expertise
                </p>

                <h3 className="mt-2 text-2xl font-medium tracking-[-0.03em]">
                  {categories.find((c) => c.id === activeCategory)?.label}
                </h3>
              </div>

              <span className="text-xs text-muted-foreground">
                {String(currentSkills.length).padStart(2, "0")} skills
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {currentSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div key={skill.name} className="skill-card rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="skill-icon-container shrink-0">
                        <Icon
                          size={22}
                          style={{ color: skill.color }}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                          {skill.label}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs leading-5 text-muted-foreground">
                      {skill.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT — LAZY-LOADED INTERACTIVE PLAYGROUND */}
          <div className="skill-playground">
            <div className="skill-playground-label left-6 top-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--section-label)]">
                Skill Playground
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Interactive toolkit
              </p>
            </div>

            <div className="skill-playground-label right-6 top-5">
              <div className="skill-playground-badge">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--section-label)]"
                  aria-hidden="true"
                />
                <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
                  Drag the icons
                </span>
              </div>
            </div>

            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="select-none text-[70px] font-semibold tracking-[-0.08em] text-foreground opacity-[0.04] sm:text-[100px]">
                STACK
              </span>
            </div>

            {/* Inset drag arena keeps icons away from edge labels and footer */}
            <div
              ref={playgroundRef}
              className="skill-playground-arena"
            >
              {showPlayground ? (
                <LazySkillPlayground
                  skills={playgroundSkills}
                  activeCategory={activeCategory}
                  constraintsRef={playgroundRef}
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    Interactive toolkit ready on scroll
                  </span>
                </div>
              )}
            </div>

            <div className="skill-playground-footer">
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                15 technologies
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Move · Explore · Play
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM STATEMENT */}
        <div className="mt-16 border-t border-border pt-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-6 text-muted-foreground">
              I prefer a focused toolkit over an endless list of technologies —
              choosing the right tool for the problem matters more than the
              number of tools I know.
            </p>
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Always learning
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
