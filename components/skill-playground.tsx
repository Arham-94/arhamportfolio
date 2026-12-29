"use client";

import type { RefObject } from "react";
import { motion } from "motion/react";
import type { IconType } from "react-icons";

export type SkillCategory = "frontend" | "backend" | "ai" | "tools";

export type PlaygroundSkillItem = {
  name: string;
  icon: IconType;
  color: string;
  category: SkillCategory;
};

/*
 * Safe percentage coordinates inside the inset playground arena
 * (between top header labels and bottom footer labels).
 * Leaves room for the 76px tile width/height so icons never clip or overlap.
 */
const initialPositions = [
  { x: 2, y: 4 },
  { x: 27, y: 1 },
  { x: 52, y: 5 },
  { x: 76, y: 2 },
  { x: 12, y: 31 },
  { x: 38, y: 28 },
  { x: 64, y: 33 },
  { x: 80, y: 57 },
  { x: 2, y: 58 },
  { x: 26, y: 54 },
  { x: 51, y: 59 },
  { x: 14, y: 78 },
  { x: 37, y: 79 },
  { x: 60, y: 78 },
  { x: 79, y: 27 },
];

export default function SkillPlayground({
  skills,
  activeCategory,
  constraintsRef,
}: {
  skills: PlaygroundSkillItem[];
  activeCategory: SkillCategory;
  constraintsRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <>
      {skills.map((skill, index) => {
        const Icon = skill.icon;
        const position = initialPositions[index % initialPositions.length];
        const isActive = skill.category === activeCategory;

        return (
          <motion.div
            key={`${skill.name}-${index}`}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.06}
            dragMomentum={false}
            whileHover={{ scale: 1.07, zIndex: 20 }}
            whileDrag={{ scale: 1.12, zIndex: 100 }}
            initial={{ opacity: isActive ? 1 : 0.88, scale: 0.96 }}
            animate={{ opacity: isActive ? 1 : 0.86, scale: 1 }}
            transition={{ duration: 0.25 }}
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              color: skill.color,
            }}
            className={`skill-draggable ${isActive ? "is-active" : ""}`}
            aria-label={`Drag ${skill.name}`}
          >
            <Icon size={26} style={{ color: skill.color }} aria-hidden="true" />
            <span className="mt-1.5 max-w-[64px] truncate text-[9px] font-medium text-foreground">
              {skill.name}
            </span>
          </motion.div>
        );
      })}
    </>
  );
}
