"use client";

import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { useRef, type MouseEvent } from "react";
import { images } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePreorder } from "@/components/providers/PreorderProvider";

const regions = [
  { name: "Europe", ports: "Hamburg · Antwerp · Trieste" },
  { name: "Middle East", ports: "Jebel Ali · Jeddah" },
  { name: "Asia", ports: "Busan · Yokohama · Shanghai" },
];

export function ExportDesk() {
  const ref = useRef<HTMLElement>(null);
  const { openPreorder } = usePreorder();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [64, 32]);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const light = useMotionTemplate`radial-gradient(500px circle at ${mx}% ${my}%, rgba(217,155,38,.25), transparent 60%)`;

  const move = (e: MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <section ref={ref} id="contact" className="px-3 pb-24 pt-10 sm:px-6">
      <motion.div
        style={{ scale, borderRadius: radius }}
        onMouseMove={move}
        className="relative mx-auto max-w-[1400px] overflow-hidden border border-husk"
      >
        <Image src={images.exportDesk} alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-espresso via-espresso/85 to-espresso/60" />
        <motion.div aria-hidden style={{ background: light }} className="absolute inset-0" />

        <div className="relative grid gap-12 px-6 py-20 sm:px-12 sm:py-28 lg:grid-cols-12 lg:px-20">
          <div className="lg:col-span-7">
            <p className="eyebrow inline-flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-pulseDot rounded-full bg-sage" />
                <span className="relative h-2 w-2 rounded-full bg-sage" />
              </span>
              Global Export Desk — Open for Inquiries
            </p>
            <h2 className="display mt-6 text-5xl sm:text-7xl lg:text-8xl">
              Taste the lot <br />
              <em className="font-normal text-amber">before you buy.</em>
            </h2>
            <p className="mt-6 max-w-lg text-oat">
              Request pre-shipment samples of current-crop coffee, teff or oilseeds. We ship 300 g green samples worldwide with full
              cooperative traceability and grading reports.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <MagneticButton onClick={() => openPreorder()} className="px-8 py-4">
                Request samples <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="mailto:info@jenfeltrading.com" variant="glass" className="px-8 py-4">
                info@jenfeltrading.com
              </MagneticButton>
            </div>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="eyebrow mb-4 flex items-center gap-2">
              <Globe2 className="h-3.5 w-3.5 text-gold" /> Export footprint · via Djibouti
            </p>
            <ul className="divide-y divide-husk border-y border-husk">
              {regions.map((r, i) => (
                <motion.li
                  key={r.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.7 }}
                  className="group flex items-baseline justify-between gap-4 py-5"
                >
                  <span className="display text-3xl transition-colors group-hover:text-amber">{r.name}</span>
                  <span className="text-right text-xs text-oat">{r.ports}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
