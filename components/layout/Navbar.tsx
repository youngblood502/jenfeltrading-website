"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { nav } from "@/lib/content";
import { spring } from "@/lib/motion";
import { Emblem } from "@/components/ui/Emblem";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePreorder } from "@/components/providers/PreorderProvider";

export function Navbar() {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const { openPreorder } = usePreorder();

  // Compress after the first screen-fold; tuck away when scrolling down fast, return on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setCompact(y > 60);
    setHidden(y > 600 && y - prev > 6);
    if (y < prev - 4) setHidden(false);
  });
  const progress = useTransform(scrollY, (v) => {
    if (typeof document === "undefined") return 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? v / max : 0;
  });

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4"
        animate={{ y: hidden ? -110 : 0 }}
        transition={spring}
      >
        <motion.nav
          transition={spring}
          className="relative flex items-center justify-between gap-4 overflow-hidden rounded-full border border-white/10 bg-espresso/55 backdrop-blur-2xl"
          animate={{
            width: compact ? "min(100%, 920px)" : "min(100%, 1240px)",
            paddingTop: compact ? 6 : 10,
            paddingBottom: compact ? 6 : 10,
            paddingLeft: compact ? 10 : 14,
            paddingRight: compact ? 6 : 10,
            boxShadow: compact ? "0 20px 50px -20px rgba(0,0,0,.9)" : "0 0 0 rgba(0,0,0,0)",
          }}
        >
          <a href="#top" className="flex items-center gap-3" aria-label="Jenfel Trading — home">
            <Emblem className={compact ? "h-8 w-8 transition-all" : "h-10 w-10 transition-all"} />
            <span className="leading-none">
              <span className="block font-serif text-[17px] font-semibold tracking-[0.14em]">JENFEL</span>
              <span className="block text-[9px] font-semibold tracking-[0.42em] text-oat">TRADING PLC</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative rounded-full px-4 py-2 text-[13px] font-medium text-oat transition-colors hover:text-parchment"
                >
                  {l.label}
                  <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <MagneticButton onClick={() => openPreorder()} className={compact ? "px-5 py-2.5" : ""}>
                Pre-Order Crop <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </MagneticButton>
            </div>
            <button
              onClick={() => setMenu(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>

          {/* scroll progress hairline */}
          <motion.span
            style={{ scaleX: progress }}
            className="absolute inset-x-6 bottom-0 h-px origin-left bg-gradient-to-r from-transparent via-gold to-transparent"
          />
        </motion.nav>
      </motion.header>

      {/* Mobile kinetic bottom sheet */}
      <AnimatePresence>
        {menu && (
          <>
            <motion.div
              className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenu(false)}
            />
            <motion.div
              className="glass-strong fixed inset-x-2 bottom-2 z-[71] rounded-[28px] p-6 pb-8 md:hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "110%" }}
              transition={spring}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, i) => i.offset.y > 90 && setMenu(false)}
            >
              <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-husk" />
              <div className="mb-4 flex items-center justify-between">
                <span className="eyebrow">Navigate</span>
                <button onClick={() => setMenu(false)} aria-label="Close menu" className="grid h-9 w-9 place-items-center rounded-full border border-husk">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="divide-y divide-husk">
                {nav.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...spring, delay: 0.05 * i + 0.1 }}
                  >
                    <a href={l.href} onClick={() => setMenu(false)} className="flex items-baseline justify-between py-4">
                      <span className="display text-4xl">{l.label}</span>
                      <span className="text-xs text-gold">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <button
                onClick={() => {
                  setMenu(false);
                  openPreorder();
                }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-4 font-semibold text-espresso"
              >
                Pre-Order Crop <ArrowUpRight className="h-4 w-4" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
