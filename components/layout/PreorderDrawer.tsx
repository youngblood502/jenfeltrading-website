"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { usePreorder } from "@/components/providers/PreorderProvider";
import { contact } from "@/lib/content";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

const productOptions = ["Specialty Coffee", "Commercial Arabica", "Teff", "Sesame & Niger Seed", "Pulses"];
const volumes = ["Sample only", "1–5 MT", "1 × 20' FCL", "Multiple FCL / season"];

function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const f = () => setM(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return m;
}

/**
 * Sample-inquiry drawer. Slides from the right on desktop; becomes a draggable bottom sheet on mobile.
 * There is no backend: on submit it composes an email to the export desk with the form contents.
 */
export function PreorderDrawer() {
  const { open, close, product } = usePreorder();
  const mobile = useIsMobile();
  const [selected, setSelected] = useState<string[]>([]);
  const [volume, setVolume] = useState(volumes[0]);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    if (!open) return;
    setState("idle");
    setSelected(product ? [product] : []);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, product, close]);

  const toggle = (p: string) => setSelected((s) => (s.includes(p) ? s.filter((x) => x !== p) : [...s, p]));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    const body = [
      `Name: ${f.get("name")}`,
      `Company: ${f.get("company")}`,
      `Email: ${f.get("email")}`,
      `Destination: ${f.get("country")}`,
      `Products: ${selected.join(", ") || "—"}`,
      `Volume: ${volume}`,
      "",
      String(f.get("notes") || ""),
    ].join("\n");
    setTimeout(() => {
      window.location.href = `mailto:${contact.emails[0]}?subject=${encodeURIComponent(
        "Sample / Pre-Order Inquiry — " + (f.get("company") || f.get("name"))
      )}&body=${encodeURIComponent(body)}`;
      setState("sent");
    }, 700);
  };

  const panel = mobile
    ? { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } }
    : { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]" role="dialog" aria-modal aria-label="Pre-order inquiry">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            {...panel}
            transition={spring}
            drag={mobile ? "y" : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_, i) => mobile && i.offset.y > 120 && close()}
            data-lenis-prevent
            className={cn(
              "glass-strong absolute flex flex-col overflow-y-auto",
              mobile
                ? "inset-x-0 bottom-0 max-h-[92vh] rounded-t-[28px]"
                : "inset-y-3 right-3 w-[min(520px,calc(100%-24px))] rounded-[28px]"
            )}
          >
            {mobile && <div className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-husk" />}
            <div className="flex items-start justify-between border-b border-husk p-6 sm:p-8">
              <div>
                <p className="eyebrow mb-3 flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 animate-pulseDot rounded-full bg-sage" />
                    <span className="relative h-2 w-2 rounded-full bg-sage" />
                  </span>
                  2026/27 crop · Booking now
                </p>
                <h2 className="display text-4xl">
                  Request a <em className="text-gold">sample</em>
                </h2>
                <p className="mt-3 max-w-sm text-sm text-oat">
                  Tell us what you roast or process. Our export desk replies within one business day with lot availability and pricing.
                </p>
              </div>
              <button onClick={close} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-husk transition hover:border-gold hover:text-gold">
                <X className="h-4 w-4" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {state === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-1 flex-col items-center justify-center gap-4 p-10 text-center"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-sage/20 text-sage">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="display text-3xl">Your email is ready</h3>
                  <p className="max-w-xs text-sm text-oat">
                    We opened your mail app with the inquiry filled in. If nothing appeared, write to{" "}
                    <a className="text-gold underline" href={`mailto:${contact.emails[0]}`}>
                      {contact.emails[0]}
                    </a>
                    .
                  </p>
                  <button onClick={close} className="mt-2 text-sm text-parchment underline underline-offset-4">
                    Back to site
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} className="flex flex-1 flex-col gap-6 p-6 sm:p-8" exit={{ opacity: 0 }}>
                  <fieldset>
                    <legend className="eyebrow mb-3">Products of interest</legend>
                    <div className="flex flex-wrap gap-2">
                      {productOptions.map((p) => {
                        const on = selected.includes(p);
                        return (
                          <button
                            type="button"
                            key={p}
                            onClick={() => toggle(p)}
                            aria-pressed={on}
                            className={cn(
                              "rounded-full border px-4 py-2 text-xs font-medium transition-all",
                              on ? "border-gold bg-gold/15 text-amber" : "border-husk text-oat hover:border-oat/60"
                            )}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field name="name" label="Full name" required />
                    <Field name="company" label="Company" />
                    <Field name="email" label="Work email" type="email" required />
                    <Field name="country" label="Destination port / country" />
                  </div>

                  <fieldset>
                    <legend className="eyebrow mb-3">Indicative volume</legend>
                    <div className="grid grid-cols-2 gap-2">
                      {volumes.map((v) => (
                        <button
                          type="button"
                          key={v}
                          onClick={() => setVolume(v)}
                          className={cn(
                            "relative rounded-2xl border px-4 py-3 text-left text-sm transition",
                            volume === v ? "border-gold text-parchment" : "border-husk text-oat hover:border-oat/50"
                          )}
                        >
                          {volume === v && (
                            <motion.span layoutId="vol" transition={spring} className="absolute inset-0 rounded-2xl bg-gold/10" />
                          )}
                          <span className="relative">{v}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <label className="block">
                    <span className="eyebrow mb-2 block">Notes</span>
                    <textarea
                      name="notes"
                      rows={3}
                      placeholder="Preferred grade, process, cup profile, shipment window…"
                      className="w-full resize-none rounded-2xl border border-husk bg-transparent px-4 py-3 text-sm placeholder:text-oat/50 focus:border-gold focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="group mt-auto flex items-center justify-center gap-2 rounded-full bg-gold py-4 font-semibold text-espresso shadow-glow transition hover:bg-amber disabled:opacity-70"
                  >
                    {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    Send inquiry
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({ name, label, type = "text", required }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className="group relative block">
      <input
        name={name}
        type={type}
        required={required}
        placeholder=" "
        className="peer w-full rounded-2xl border border-husk bg-transparent px-4 pb-2.5 pt-6 text-sm text-parchment transition focus:border-gold focus:outline-none"
      />
      <span className="pointer-events-none absolute left-4 top-4 text-sm text-oat transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:tracking-widest peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-widest">
        {label}
        {required && " *"}
      </span>
    </label>
  );
}
