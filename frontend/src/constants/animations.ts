import type { Variants } from "framer-motion";

// ─── Page Transitions ───────────────────────────────────────────────
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
};

// ─── Fade ───────────────────────────────────────────────────────────
export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0 },
};

// ─── Slide Up ───────────────────────────────────────────────────────
export const slideUp: Variants = {
  initial: { y: 30, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
  exit: { y: -20, opacity: 0, transition: { duration: 0.2 } },
};

// ─── Scale In ───────────────────────────────────────────────────────
export const scaleIn: Variants = {
  initial: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
  exit: { scale: 0.95, opacity: 0, transition: { duration: 0.2 } },
};

// ─── Stagger Children (lists) ───────────────────────────────────────
export const staggerContainer: Variants = {
  animate: {
  transition: { staggerChildren: 0.08, staggerDirection: 0 },
  };
};

export const listItem: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
};

// ─── Hover / Tap ────────────────────────────────────────────────────
export const hoverScale = { scale: 1.03, transition: { duration: 0.2 } };
export const tapScale = { scale: 0.97, transition: { duration: 0.1 } };

// ─── Modal / Drawer ─────────────────────────────────────────────────
export const modalVariants: Variants = {
  initial: { opacity: 0, scale: 0.96, y: 24 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] } },
  exit: { opacity: 0, scale: 0.96, y: 24, transition: { duration: 0.2 } },
};

export const backdropVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

