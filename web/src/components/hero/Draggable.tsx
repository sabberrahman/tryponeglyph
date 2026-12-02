"use client";

import type { CSSProperties, ReactNode, RefObject } from "react";
import { motion, useReducedMotion } from "motion/react";
import { react } from "@/lib/mascot";

/** heyclicky-style desktop object: pops in, floats idly, and can be thrown around inside the hero. */
export function Draggable({
  children,
  style,
  rotate = 0,
  delay = 0,
  constraintsRef,
  caption,
  reactKey,
}: {
  children: ReactNode;
  style: CSSProperties;
  rotate?: number;
  delay?: number;
  constraintsRef: RefObject<HTMLElement | null>;
  caption?: string;
  /** what moody should react to when this is dropped (e.g. "polaroid") */
  reactKey?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="pointer-events-auto absolute cursor-grab touch-none select-none active:cursor-grabbing"
      style={style}
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.16}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
      initial={reduce ? false : { opacity: 0, scale: 0.82, rotate: rotate - 6, y: 18 }}
      animate={{ opacity: 1, scale: 1, rotate, y: 0 }}
      transition={{ type: "spring", stiffness: 170, damping: 17, delay }}
      whileHover={{ scale: 1.025 }}
      whileDrag={{ scale: 1.06, rotate: 0, zIndex: 60 }}
      onDragEnd={() => reactKey && react(reactKey)}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5.5 + (delay * 7) % 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 + delay }}
      >
        {children}
        {caption && <div className="-mt-1 whitespace-nowrap text-center font-hand text-[22px] leading-none text-green">{caption}</div>}
      </motion.div>
    </motion.div>
  );
}
