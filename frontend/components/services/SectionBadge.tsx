'use client';

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollViewport } from "@/utils/animations";
import type { LucideIcon } from "lucide-react";

export type BadgeVariant = "primary" | "secondary" | "accent" | "danger";

interface SectionBadgeProps {
  children: React.ReactNode;
  icon?: LucideIcon;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  primary: {
    background: "rgba(0, 159, 168, 0.12)",
    color: "var(--color-primary)",
    border: "1px solid rgba(0, 159, 168, 0.25)",
  },
  secondary: {
    background: "rgba(17, 19, 77, 0.08)",
    color: "var(--color-text)",
    border: "1px solid var(--color-border)",
  },
  accent: {
    background: "rgba(0, 159, 168, 0.10)",
    color: "var(--color-primary)",
    border: "1px solid rgba(0, 159, 168, 0.25)",
  },
  danger: {
    background: "rgba(239, 68, 68, 0.10)",
    color: "#ef4444",
    border: "1px solid rgba(239, 68, 68, 0.22)",
  },
};

const SectionBadge: React.FC<SectionBadgeProps> = ({
  children,
  icon: Icon,
  variant = "primary",
  className = "",
}) => {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={scrollViewport}
      className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black tracking-[0.25em] uppercase mb-4 ${className}`}
      style={variantStyles[variant]}
    >
      {Icon && <Icon size={14} />}
      {children}
    </motion.div>
  );
};

export default SectionBadge;
