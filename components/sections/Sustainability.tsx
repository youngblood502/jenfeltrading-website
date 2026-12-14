"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";
import { useState } from "react";
import { sustainability } from "@/lib/content";
import { ease, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitWords } from "@/components/ui/SplitWords";

/** Horizontal accordion: hover (desktop) or tap (mobile) grows a panel and reveals its story. */
export function Sustainability() {
  const [active, setActive] = useState(0);

  return (
    <section id="sustainability" className="relative border-t border-husk py-28 sm:py-40">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionLabel index="04">Sustainability</SectionLabel>
            <h2 className="display mt-6 text-5xl sm:text-7xl">
              <SplitWords text="Trade that" inView />
              <br />
              <SplitWords text="gives back." inView delay={0.1} wordClassName="italic font-normal text-sage" />
            </h2>
          </div>
          <p className="max-w-md text-oat lg:justify-self-end">
            Premium quality only lasts where the people and land behind it are cared for. Three commitments shape every contract we sign.
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-3 lg:h-[560px] lg:flex-row">
          {sustainability.map((s, i) => {
            const on = active === i;
            return (
              <motion.button
                key={s.n}
                type="button"
                layout
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={on}
                transition={spring}
                className={cn(
                  "group relative overflow-hidden rounded-[28px] border text-left transition-colors duration-500",
                  on ? "border-sage/50 lg:flex-[3.2]" : "border-husk lg:flex-1",
                  on ? "min-h-[480px]" : "min-h-[120px]",
                  "lg:min-h-0"
                )}
              >
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(max-width:1024px) 100vw, 60vw"
                  className={cn("object-cover transition-all duration-1000", on ? "scale-100 opacity-70" : "scale-110 opacity-25 grayscale")}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-espresso/10" />

                <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-amber">{s.n}</span>
                    <span
                      className={cn(
                        "h-2.5 w-2.5 rounded-full transition-colors duration-500",
                        on ? "bg-sage shadow-[0_0_20px_4px_rgba(74,124,89,.6)]" : "bg-husk"
                      )}
                    />
                  </div>

                  <div>
                    <motion.h3
                      layout="position"
                      className={cn(
                        "display transition-all duration-500",
                        on ? "text-4xl sm:text-5xl" : "text-2xl lg:origin-bottom-left lg:text-3xl"
                      )}
                    >
                      {s.title}
                    </motion.h3>
                    <p className="mt-2 font-serif italic text-amber/90">{s.short}</p>

                    <AnimatePresence mode="wait">
                      {on && (
                        <motion.div
                          key="body"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2, ease } }}
                          exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        >
                          <p className="mt-5 max-w-lg text-sm leading-relaxed text-parchment/80 sm:text-base">{s.body}</p>
                          <ul className="mt-6 flex flex-wrap gap-2">
                            {s.points.map((p) => (
                              <li key={p} className="glass flex items-center gap-2 rounded-full px-3 py-1.5 text-xs">
                                <Check className="h-3 w-3 text-sage" /> {p}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
