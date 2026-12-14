"use client";

import { motion, type MotionValue, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRef, type MouseEvent } from "react";
import { images } from "@/lib/content";
import { ease, spring } from "@/lib/motion";
import { SplitWords } from "@/components/ui/SplitWords";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePreorder } from "@/components/providers/PreorderProvider";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { openPreorder } = usePreorder();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Scroll parallax: the stack drifts at different rates as the hero leaves.
  const yMain = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yBadges = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Pointer parallax across the whole hero.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });
  const deep = useLayer(smx, smy, -14);
  const mid = useLayer(smx, smy, 10);
  const near = useLayer(smx, smy, 24);

  const onMove = (e: MouseEvent) => {
    const { innerWidth: w, innerHeight: h } = window;
    mx.set(e.clientX / w - 0.5);
    my.set(e.clientY / h - 0.5);
  };

  return (
    <section ref={ref} id="top" onMouseMove={onMove} className="relative min-h-[100svh] overflow-hidden pt-28 sm:pt-32">
      {/* ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[140px]" />
        <div className="absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-sage/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(46,41,36,.35)_1px,transparent_1px)] bg-[size:calc(100%/12)_100%] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <motion.div style={{ opacity: fade }} className="container-x relative grid items-center gap-14 pb-24 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="eyebrow glass inline-flex items-center gap-3 rounded-full px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-pulseDot rounded-full bg-gold" />
              <span className="relative h-2 w-2 rounded-full bg-gold" />
            </span>
            Est. 2022 • Addis Ababa, Ethiopia
          </motion.p>

          <h1 className="display mt-8 text-[13vw] sm:text-[11vw] lg:text-[6.6vw] xl:text-[96px]">
            <SplitWords text="Ambassadors of" delay={0.15} className="block" />
            <span className="block">
              <SplitWords text="Ethiopian" delay={0.35} wordClassName="italic font-normal text-amber" />
            </span>
            <span className="block">
              <SplitWords
                text="EXCELLENCE"
                delay={0.5}
                wordClassName="font-sans font-extrabold tracking-[-0.04em] text-[0.82em] bg-gradient-to-r from-parchment via-parchment to-oat bg-clip-text text-transparent"
              />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease }}
            className="mt-8 max-w-xl text-base leading-relaxed text-oat sm:text-lg"
          >
            Exporting premium traceable green coffee, gluten-free teff, and organic oilseeds directly from smallholder farms to the world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton onClick={() => openPreorder("Specialty Coffee")} className="py-4 pl-7 pr-3">
              Pre-Order Coffee
              <span className="grid h-8 w-8 place-items-center rounded-full bg-espresso text-gold transition-all duration-500 group-hover:w-14">
                <ArrowRight className="h-4 w-4" />
              </span>
            </MagneticButton>
            <MagneticButton href="#products" variant="glass" className="px-7 py-4">
              Explore Products
            </MagneticButton>
          </motion.div>
        </div>

        {/* Interactive parallax stack */}
        <div className="relative h-[520px] sm:h-[600px] lg:col-span-5">
          <motion.div style={{ y: yMain }} className="absolute inset-x-6 top-0 bottom-10 sm:inset-x-10">
            <motion.div style={deep} className="absolute inset-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: -3, clipPath: "inset(100% 0 0 0 round 32px)" }}
              animate={{ opacity: 1, scale: 1, rotate: -2, clipPath: "inset(0% 0 0 0 round 32px)" }}
              transition={{ duration: 1.4, delay: 0.3, ease }}
              className="relative h-full overflow-hidden rounded-[32px] border border-white/10 shadow-card"
            >
              <Image
                src={images.heroMain}
                alt="Freshly harvested Ethiopian coffee beans in a jute sack"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-espresso/80" />
              <div className="absolute left-6 right-6 top-20">
                <p className="eyebrow text-parchment/70">Harvest 2026 · Gedeo Zone</p>
                <p className="display mt-2 text-3xl">
                  Yirgacheffe <em className="text-amber">Natural</em>
                </p>
              </div>
            </motion.div>
            </motion.div>
          </motion.div>

          <motion.div style={{ y: yBadges }} className="absolute inset-0">
            <Badge style={mid} className="left-0 top-10" delay={0.9}>
              <span className="text-gold">Grade 1</span> <span className="text-husk">|</span> Natural Process
            </Badge>
            <Badge style={near} className="-right-2 top-[42%] sm:right-0" delay={1.05}>
              Yirgacheffe Specialty • <span className="text-gold">2,100m</span> Altitude
            </Badge>
            <Badge style={mid} className="bottom-24 left-2" delay={1.2} mono>
              LOT #2026-ETH04
            </Badge>
          </motion.div>

          {/* Floating micro-cards */}
          <motion.div style={near} className="absolute -right-2 top-[-8px] w-36 sm:right-2 sm:w-44">
            <MicroCard title="Teff Grains" sub="Ivory · Brown" img={images.heroTeff} delay={1.3} />
          </motion.div>
          <motion.div style={deep} className="absolute bottom-0 right-6 w-36 sm:right-14 sm:w-44">
            <MicroCard title="Oilseeds" sub="Sesame · Niger" img={images.heroOilseeds} delay={1.45} />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#marquee"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-oat/40 pt-2">
          <span className="h-2 w-[3px] animate-wheel rounded-full bg-gold" />
        </span>
        <span className="eyebrow text-[10px]">Scroll to discover</span>
      </motion.a>
    </section>
  );
}

function useLayer(mx: MotionValue<number>, my: MotionValue<number>, depth: number) {
  return { x: useTransform(mx, (v) => v * depth), y: useTransform(my, (v) => v * depth) };
}

function Badge({
  children,
  className,
  delay,
  style,
  mono,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
  style: object;
  mono?: boolean;
}) {
  return (
    <motion.div style={style} className={`absolute ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ ...spring, delay }}
        className={`glass-strong rounded-full px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment shadow-card sm:text-[11px] ${
          mono ? "font-mono tracking-[0.12em]" : ""
        }`}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function MicroCard({ title, sub, img, delay }: { title: string; sub: string; img: string; delay: number }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay }}>
      <TiltCard className="glass-strong rounded-2xl p-2 shadow-card" max={18}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl" style={{ transform: "translateZ(30px)" }}>
          <Image src={img} alt={title} fill sizes="180px" className="object-cover" />
        </div>
        <div className="px-1.5 pb-1 pt-2.5" style={{ transform: "translateZ(40px)" }}>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]">{title}</p>
          <p className="text-[10px] text-oat">{sub}</p>
        </div>
      </TiltCard>
    </motion.div>
  );
}
