"use client";

import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { originChapters } from "@/lib/content";
import { ease } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitWords } from "@/components/ui/SplitWords";

/** Sticky scrollytelling: pinned imagery on the left cross-fades as each narrative card centres. */
export function Origin() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start center", "end center"] });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const chapter = originChapters[active];

  return (
    <section id="origin" className="relative py-28 sm:py-40">
      <div className="container-x">
        <SectionLabel index="01">Origin</SectionLabel>
        <h2 className="display mt-6 max-w-4xl text-5xl sm:text-7xl lg:text-8xl">
          <SplitWords text="Birthplace" inView />{" "}
          <SplitWords text="of coffee." inView delay={0.15} wordClassName="italic font-normal text-amber" />
        </h2>
        <p className="mt-6 max-w-xl text-oat">
          Arabica was born in the forests of south-western Ethiopia. Every lot we export carries the terroir, method and ceremony of
          that origin.
        </p>

        <div className="mt-20 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Pinned visual */}
          <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]">
            <div className="relative h-[60vh] overflow-hidden rounded-[32px] border border-husk lg:h-full">
              <AnimatePresence initial={false}>
                <motion.div
                  key={chapter.image}
                  initial={{ opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 1.2, ease }}
                  className="absolute inset-0"
                >
                  <Image src={chapter.image} alt={chapter.title} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/10 to-espresso/30" />

              <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
                <span className="glass rounded-full px-3 py-1.5 font-mono text-[11px] tracking-widest">
                  {chapter.n} / 0{originChapters.length}
                </span>
                <div className="flex gap-1.5">
                  {originChapters.map((c, i) => (
                    <span
                      key={c.n}
                      className={`h-1 rounded-full transition-all duration-700 ${i === active ? "w-8 bg-gold" : "w-3 bg-parchment/30"}`}
                    />
                  ))}
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={chapter.n}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <p className="eyebrow text-amber">{chapter.kicker}</p>
                    <p className="display mt-2 text-3xl sm:text-4xl">{chapter.caption}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Narrative */}
          <div ref={listRef} className="relative pl-8 lg:py-[20vh]">
            <div className="absolute bottom-0 left-0 top-0 w-px bg-husk">
              <motion.div style={{ height: bar }} className="w-px bg-gradient-to-b from-gold to-amber" />
            </div>
            <div className="space-y-6 lg:space-y-[24vh]">
              {originChapters.map((c, i) => (
                <ChapterCard key={c.n} chapter={c} active={i === active} onActive={() => setActive(i)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChapterCard({
  chapter,
  active,
  onActive,
}: {
  chapter: (typeof originChapters)[number];
  active: boolean;
  onActive: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const centred = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (centred) onActive();
  }, [centred, onActive]);

  return (
    <motion.article
      ref={ref}
      animate={{ opacity: active ? 1 : 0.3, x: active ? 0 : -6 }}
      transition={{ duration: 0.6, ease }}
      className={`relative rounded-[28px] border p-8 transition-colors duration-700 sm:p-10 ${
        active ? "border-gold/40 bg-obsidian" : "border-husk bg-obsidian/40"
      }`}
    >
      <span
        className={`absolute -left-[37px] top-10 h-3 w-3 rounded-full border-2 transition-colors duration-500 ${
          active ? "border-gold bg-gold" : "border-husk bg-espresso"
        }`}
      />
      <p className="font-mono text-xs text-gold">{chapter.n}</p>
      <h3 className="display mt-4 text-4xl sm:text-5xl">{chapter.title}</h3>
      <p className="mt-2 font-serif text-xl italic text-amber/90">{chapter.kicker}</p>
      <p className="mt-6 max-w-md leading-relaxed text-oat">{chapter.body}</p>
    </motion.article>
  );
}
