"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { images, stats } from "@/lib/content";
import { ease } from "@/lib/motion";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Founder() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const quoteX = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section id="story" ref={ref} className="relative overflow-hidden border-t border-husk bg-obsidian/40 py-28 sm:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="03">Our Story</SectionLabel>
          <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[32px] border border-husk bg-gradient-to-b from-[#2A2119] via-obsidian to-espresso">
            {/* warm backlight behind the cut-out portrait */}
            <div aria-hidden className="absolute left-1/2 top-[18%] h-[70%] w-[90%] -translate-x-1/2 rounded-full bg-gold/20 blur-[80px]" />
            <motion.div style={{ y: imgY }} className="absolute inset-x-0 -bottom-[4%] top-[4%]">
              <Image
                src={images.founder}
                alt="Rahel Minda, founder and general manager of Jenfel Trading, at her desk"
                fill
                sizes="(max-width:1024px) 100vw, 40vw"
                className="origin-[62%_100%] scale-[1.25] object-contain object-bottom"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/10 to-transparent" />
            <div className="glass-strong absolute bottom-5 left-5 right-5 rounded-2xl p-5">
              <p className="eyebrow">Founder & General Manager</p>
              <p className="display mt-1 text-3xl">
                Rahel <em className="text-amber">Minda</em>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="font-serif text-3xl leading-snug text-parchment sm:text-4xl">
              In <em className="text-amber">August 2022</em>, Rahel Minda founded Jenfel Trading with one conviction: the families who
              grow Ethiopia’s finest crops deserve a direct line to the buyers who prize them.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl leading-relaxed text-oat">
              Jenfel works hand in hand with cooperatives across Ethiopia’s coffee belt and grain highlands — grading, cupping and
              documenting every lot at source, then managing export logistics through Djibouti so roasters and processors receive
              exactly what they sampled.
            </p>
          </Reveal>

          <dl className="mt-14 grid grid-cols-2 border-l border-t border-husk sm:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1, ease }}
                className="border-b border-r border-husk p-5 sm:p-6"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="display text-4xl text-parchment sm:text-5xl">
                  {s.text ? <em className="text-amber">{s.text}</em> : <Counter to={s.value} from={s.value > 1000 ? 1990 : 0} suffix={s.suffix} />}
                </dd>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-parchment">{s.label}</p>
                <p className="mt-1 text-xs text-oat">{s.note}</p>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>

      {/* Pull quote */}
      <div className="relative mt-28 sm:mt-40">
        <motion.blockquote style={{ x: quoteX }} className="container-x">
          <span aria-hidden className="display block text-[120px] leading-none text-gold/60 sm:text-[180px]">
            “
          </span>
          <p className="display -mt-10 max-w-5xl text-4xl sm:-mt-16 sm:text-6xl lg:text-7xl">
            Eliminating <em className="font-normal text-oat line-through decoration-gold/70 decoration-2">exploitative middlemen</em> and
            empowering <em className="font-normal text-amber">smallholder farmers</em> directly.
          </p>
          <footer className="eyebrow mt-8">— Jenfel Trading founding principle</footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
