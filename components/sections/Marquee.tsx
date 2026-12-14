"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";
import { marquee, marqueeAlt } from "@/lib/content";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * Velocity-reactive track: drifts on its own, speeds up with scroll velocity and
 * reverses direction when the reader scrolls back up.
 */
function Track({ children, baseVelocity }: { children: React.ReactNode; baseVelocity: number }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const dir = useRef(1);
  const skew = useTransform(smooth, [-2000, 2000], [6, -6]);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    x.set(x.get() + move);
  });

  const tx = useTransform(x, (v) => `${wrap(-25, 0, v)}%`);

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div style={{ x: tx, skewX: skew }} className="flex flex-nowrap">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex shrink-0 items-center" aria-hidden={i > 0}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  return (
    <section id="marquee" aria-label="What we export" className="relative z-10 -rotate-[1.5deg] py-10">
      <div className="relative z-10 border-y border-gold/40 bg-gold py-4 text-espresso">
        <Track baseVelocity={-3}>
          {marquee.map((m, i) => (
            <span key={m} className="flex items-center">
              {i === 0 && <span className="mx-6 text-2xl">★</span>}
              <span className="display text-3xl uppercase sm:text-5xl">{m}</span>
              <span className="mx-6 text-2xl">{i === marquee.length - 1 ? "★" : "•"}</span>
            </span>
          ))}
        </Track>
      </div>
      <div className="relative mt-2 rotate-[2.5deg] border-y border-husk bg-obsidian py-3">
        <Track baseVelocity={2}>
          {marqueeAlt.map((m) => (
            <span key={m} className="flex items-center">
              <span className="font-serif text-2xl italic text-oat sm:text-3xl">{m}</span>
              <span className="mx-6 h-1.5 w-1.5 rounded-full bg-sage" />
            </span>
          ))}
        </Track>
      </div>
    </section>
  );
}
