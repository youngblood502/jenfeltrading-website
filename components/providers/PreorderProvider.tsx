"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useLenis } from "./SmoothScroll";

type Ctx = { open: boolean; product?: string; openPreorder: (product?: string) => void; close: () => void };

const PreorderContext = createContext<Ctx | null>(null);

export function usePreorder() {
  const ctx = useContext(PreorderContext);
  if (!ctx) throw new Error("usePreorder must be used inside <PreorderProvider>");
  return ctx;
}

export function PreorderProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState<string>();
  const lenis = useLenis();

  const openPreorder = useCallback((p?: string) => {
    setProduct(p);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  // Freeze page scroll while the drawer is open.
  useEffect(() => {
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [open, lenis]);

  return (
    <PreorderContext.Provider value={{ open, product, openPreorder, close }}>{children}</PreorderContext.Provider>
  );
}
