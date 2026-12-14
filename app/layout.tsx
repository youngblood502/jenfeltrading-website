import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display/wght.css";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { PreorderProvider } from "@/components/providers/PreorderProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://jenfeltrading.com"),
  title: "Jenfel Trading PLC — Ambassadors of Ethiopian Excellence",
  description:
    "Exporting premium traceable Ethiopian green coffee, gluten-free teff, and organic oilseeds directly from smallholder farms to the world.",
  openGraph: {
    title: "Jenfel Trading PLC",
    description: "Traceable Ethiopian green coffee, teff and oilseeds — direct from smallholder farms.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0E0C0A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <PreorderProvider>{children}</PreorderProvider>
        </SmoothScroll>
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
