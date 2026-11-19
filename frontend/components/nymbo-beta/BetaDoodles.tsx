type P = { className?: string };
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
} as const;

export function DoodleUnderline({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 200 12" preserveAspectRatio="none" strokeWidth={2.5} className={className}>
      <path vectorEffect="non-scaling-stroke" d="M2 7 C14 2 26 11 40 6 S66 2 80 7 S106 11 120 6 S146 2 160 7 S186 10 198 5" />
    </svg>
  );
}

export function DoodleSprig({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 72 128" strokeWidth={2} className={className}>
      <path d="M14 124 C16 90 28 52 50 8" />
      <path d="M17 100 C6 99 3 86 9 79 C18 81 22 91 17 100" />
      <path d="M25 68 C36 68 46 60 45 50 C34 50 26 57 25 68" />
      <path d="M32 47 C22 46 15 38 17 28 C28 29 34 37 32 47" />
      <path d="M41 26 C51 27 60 20 60 10 C49 10 42 16 41 26" />
    </svg>
  );
}

export function DoodleCheckbox({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 48 48" strokeWidth={2.5} className={className}>
      <path d="M8 12 C16 10 26 11 36 10 C37 20 36 30 37 40 C27 41 17 40 9 41 C10 31 8 21 8 12" />
      <path d="M15 25 L22 33 L40 8" />
    </svg>
  );
}

export function DoodleHouse({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 64 64" strokeWidth={2.5} className={className}>
      <path d="M8 33 L32 10 L56 31" />
      <path d="M14 28 L14 54 L50 54 L50 28" />
      <path d="M27 54 L27 40 L37 40 L37 54" />
      <path d="M44 20 V12 H50 V25" />
    </svg>
  );
}
