"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  variant?: "gold" | "glass" | "ghost";
  ariaLabel?: string;
};

const variants = {
  gold: "bg-gold text-espresso shadow-glow hover:bg-amber",
  glass: "glass text-parchment hover:border-gold/50 hover:bg-white/[0.07]",
  ghost: "text-parchment",
};

/** Button that leans toward the cursor; text inside drifts a little further for depth. */
export function MagneticButton({ children, className, strength = 0.35, onClick, href, variant = "gold", ariaLabel }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 15, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 150, damping: 15, mass: 0.2 });
  const ix = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const iy = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });

  const move = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
    ix.set(dx * strength * 0.35);
    iy.set(dy * strength * 0.35);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
    ix.set(0);
    iy.set(0);
  };

  const cls = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300",
    variants[variant],
    className
  );
  const inner = (
    <motion.span style={{ x: ix, y: iy }} className="relative z-10 inline-flex items-center gap-2">
      {children}
    </motion.span>
  );

  return (
    <motion.div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ x: sx, y: sy }} className="inline-block">
      {href ? (
        <a href={href} className={cls} aria-label={ariaLabel}>
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
