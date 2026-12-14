# Jenfel Trading PLC — marketing site

Next.js 14 (App Router) · Tailwind CSS · Framer Motion · Lenis · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

```
app/                 layout (fonts, providers, grain), page (section order), globals.css, icon.svg
lib/content.ts       ALL copy, product specs, contact details and image URLs
lib/motion.ts        shared springs / easing (stiffness 100, damping 20)
components/
  providers/         SmoothScroll (Lenis + anchor glide), PreorderProvider (drawer state)
  layout/            Navbar (shrinking glass pill + mobile bottom sheet), PreorderDrawer, Footer
  sections/          Hero, Marquee, Origin, Products, Founder, Sustainability, ExportDesk
  ui/                MagneticButton, TiltCard, SplitWords, Reveal, Counter, Emblem, SectionLabel
```

## Before launch

- **Photography:** photos live in `public/images/` and are currently Unsplash stock placeholders. Replace a file and keep its name to swap a photo. [public/images/README.md](public/images/README.md) lists which file appears where and the best shape for each.
- **Inquiry form:** the pre-order drawer has no backend; on submit it opens the visitor's mail app addressed to `info@jenfeltrading.com`. Swap `submit` in `components/layout/PreorderDrawer.tsx` for an API route or form service to capture leads directly.
- Fonts are self-hosted via Fontsource (Playfair Display + Plus Jakarta Sans), so no Google Fonts request is made at build or runtime.
