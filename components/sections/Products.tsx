"use client";

import { AnimatePresence, LayoutGroup, motion, useMotionTemplate, useMotionValue } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { forwardRef, useState, type MouseEvent } from "react";
import { categories, products, type Category, type Product } from "@/lib/content";
import { ease, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitWords } from "@/components/ui/SplitWords";
import { usePreorder } from "@/components/providers/PreorderProvider";

const sizeClass: Record<Product["size"], string> = {
  lg: "md:col-span-4 md:row-span-2 min-h-[460px]",
  wide: "md:col-span-6 min-h-[300px]",
  sm: "md:col-span-2 min-h-[340px]",
};

const preorderName: Record<string, string> = {
  coffee: "Specialty Coffee",
  "coffee-commercial": "Commercial Arabica",
  teff: "Teff",
  oilseeds: "Sesame & Niger Seed",
};

export function Products() {
  const [cat, setCat] = useState<Category>("all");
  const [open, setOpen] = useState<string | null>(null);
  const shown = products.filter((p) => cat === "all" || p.category === cat);

  return (
    <section id="products" className="relative border-t border-husk py-28 sm:py-40">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="02">Catalogue</SectionLabel>
            <h2 className="display mt-6 text-5xl sm:text-7xl">
              <SplitWords text="From highland" inView />
              <br />
              <SplitWords text="to harbour." inView delay={0.1} wordClassName="italic font-normal text-amber" />
            </h2>
          </div>

          <LayoutGroup id="filters">
            <div role="tablist" className="glass flex max-w-full gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]">
              {categories.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={cat === c.id}
                  onClick={() => {
                    setCat(c.id);
                    setOpen(null);
                  }}
                  className={cn(
                    "relative shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5",
                    cat === c.id ? "text-espresso" : "text-oat hover:text-parchment"
                  )}
                >
                  {cat === c.id && <motion.span layoutId="tab-pill" transition={spring} className="absolute inset-0 rounded-full bg-gold" />}
                  <span className="relative">{c.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <motion.div layout className="mt-14 grid auto-rows-auto gap-4 md:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

type CardProps = { product: Product; open: boolean; onToggle: () => void };

// forwardRef is required: AnimatePresence "popLayout" measures its direct children via ref.
const ProductCard = forwardRef<HTMLElement, CardProps>(function ProductCard({ product: p, open, onToggle }, ref) {
  const { openPreorder } = usePreorder();
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(245,176,65,.55), transparent 45%)`;
  const glow = useMotionTemplate`radial-gradient(600px circle at ${mx}px ${my}px, rgba(217,155,38,.08), transparent 40%)`;

  const move = (e: MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <motion.article
      ref={ref}
      layout
      layoutId={`product-${p.id}`}
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={spring}
      onMouseMove={move}
      onMouseLeave={() => {
        mx.set(-400);
        my.set(-400);
      }}
      className={cn("group relative rounded-[28px] p-px", sizeClass[p.size], open && "md:row-span-2")}
    >
      {/* cursor-following spotlight border */}
      <motion.div aria-hidden className="absolute inset-0 rounded-[28px] bg-husk" />
      <motion.div aria-hidden style={{ background: spotlight }} className="absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className={cn("relative flex h-full flex-col overflow-hidden rounded-[27px] bg-obsidian", p.size === "wide" && "md:flex-row")}>
        <div
          className={cn(
            "relative overflow-hidden",
            p.size === "lg" ? "h-64 md:h-auto md:flex-1" : p.size === "wide" ? "h-44 md:h-auto md:w-1/2 md:shrink-0" : "h-44"
          )}
        >
          <Image
            src={p.image}
            alt={`${p.title} ${p.italic}`}
            fill
            sizes="(max-width:768px) 100vw, 50vw"
            className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
          />
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent",
              p.size === "wide" && "md:bg-gradient-to-l"
            )}
          />
          <span className="glass absolute left-5 top-5 rounded-full px-3 py-1.5 font-mono text-[11px] tracking-widest">{p.index}/</span>
        </div>
        <motion.div aria-hidden style={{ background: glow }} className="pointer-events-none absolute inset-0" />

        <div className={cn("relative flex flex-col gap-4 p-6 sm:p-7", p.size === "wide" && "md:flex-1 md:justify-center md:p-10")}>
          <div className="flex items-start justify-between gap-4">
            <h3 className="display text-3xl sm:text-4xl">
              {p.title} <em className="font-normal text-amber">{p.italic}</em>
            </h3>
            <button
              onClick={onToggle}
              aria-expanded={open}
              aria-label={open ? "Hide specifications" : "Show specifications"}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-husk transition hover:border-gold hover:text-gold"
            >
              <motion.span animate={{ rotate: open ? 45 : 0 }} transition={spring}>
                <Plus className="h-4 w-4" />
              </motion.span>
            </button>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-oat">{p.blurb}</p>
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full border border-husk px-3 py-1 text-[11px] text-oat">
                {t}
              </span>
            ))}
          </div>

          {/* expandable spec drawer */}
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="specs"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease }}
                className="overflow-hidden"
              >
                <dl className="mt-2 divide-y divide-husk border-y border-husk">
                  {p.specs.map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i + 0.1 }}
                      className="flex justify-between gap-4 py-2.5 text-sm"
                    >
                      <dt className="text-oat">{s.label}</dt>
                      <dd className="text-right text-parchment">{s.value}</dd>
                    </motion.div>
                  ))}
                </dl>
                <button
                  onClick={() => openPreorder(preorderName[p.id])}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-amber"
                >
                  Request a sample <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
});
