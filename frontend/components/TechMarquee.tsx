'use client';

import React from "react";
import { techStack } from "../constants";
import Divider from "./Divider";
import {
  SiReact,
  SiTypescript,
  SiGreensock,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiWordpress,
  SiNextdotjs,
  SiFramer,
  SiRedux,
  SiPostgresql,
} from "@icons-pack/react-simple-icons";

const iconComponentMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "React JS": SiReact,
  "TypeScript": SiTypescript,
  "GSAP": SiGreensock,
  "TailwindCSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  "Express": SiExpress,
  "MongoDB": SiMongodb,
  "WordPress": SiWordpress,
  "Next.js": SiNextdotjs,
  "Framer Motion": SiFramer,
  "Redux": SiRedux,
  "PostgreSQL": SiPostgresql,
};

const TechMarquee: React.FC = () => {
  return (
    <section id="tech-stack" className="reveal py-20 border-y border-[var(--color-border)] overflow-hidden relative" style={{ backgroundColor: "var(--color-bg)" }}>
      <h2 className="heading-2 mb-10 text-center">
        Our Tech Stack
      </h2>
      {/* Edge fade gradients */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[var(--color-bg)] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[var(--color-bg)] to-transparent z-10 pointer-events-none"></div>
      <div className="flex animate-marquee whitespace-nowrap gap-16 md:gap-24 items-center">
        {[...techStack, ...techStack, ...techStack].map((tech, index) => {
          const IconComp = iconComponentMap[tech];
          return (
            <div
              key={index}
              className="flex items-center justify-center group cursor-default select-none opacity-70 dark:opacity-40 hover:opacity-100 transition-opacity duration-500 min-w-[80px]"
              title={tech}
            >
              {IconComp ? (
                <IconComp
                  className="h-12 w-12 md:h-14 md:w-14 group-hover:scale-110 transition-transform duration-500 text-slate-800 dark:text-white fill-current"
                />
              ) : (
                <span className="text-2xl md:text-4xl font-black text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] transition-colors">{tech}</span>
              )}
            </div>
          );
        })}
      </div>
      <Divider />
    </section>
  );
};

export default TechMarquee;
