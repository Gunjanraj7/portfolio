"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

/*
 * One staggered reveal, the first time the list scrolls into view.
 * Reduced motion and no-JS are handled in CSS ([data-reveal] is pinned to
 * its final state), so server and client render the same markup.
 */

const list: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.22, ease: "easeOut" } },
};

export function RevealList({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <motion.ul
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
      variants={list}
    >
      {children}
    </motion.ul>
  );
}

export function RevealItem({ children }: { children: ReactNode }) {
  return (
    <motion.li data-reveal variants={item}>
      {children}
    </motion.li>
  );
}
