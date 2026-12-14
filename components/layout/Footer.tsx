import { Mail, MapPin, Phone } from "lucide-react";
import { contact, nav } from "@/lib/content";
import { Emblem } from "@/components/ui/Emblem";

export function Footer() {
  return (
    <footer className="relative border-t border-husk bg-espresso pt-20">
      <div className="container-x grid gap-12 pb-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <Emblem className="h-12 w-12" />
            <div>
              <p className="font-serif text-xl font-semibold tracking-[0.14em]">JENFEL</p>
              <p className="text-[10px] font-semibold tracking-[0.42em] text-oat">TRADING PLC</p>
            </div>
          </div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-oat">
            Ambassadors of Ethiopian excellence — traceable green coffee, teff and oilseeds from smallholder farms to the world.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-5 flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold" /> Head office
          </p>
          <address className="space-y-1 text-sm not-italic leading-relaxed text-parchment/90">
            {contact.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-5 flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-gold" /> Write
          </p>
          <ul className="space-y-2 text-sm">
            {contact.emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="link-underline text-parchment/90 transition hover:text-amber">
                  {e}
                </a>
              </li>
            ))}
          </ul>
          <p className="eyebrow mb-4 mt-8 flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-gold" /> Call
          </p>
          <ul className="space-y-2 text-sm">
            {contact.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, "")}`} className="tabular-nums text-parchment/90 transition hover:text-amber">
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="eyebrow mb-5">Explore</p>
          <ul className="space-y-2 text-sm">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-parchment/90 transition hover:text-amber">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="overflow-hidden border-t border-husk">
        <p
          aria-hidden
          className="display select-none whitespace-nowrap py-4 text-center text-[15vw] leading-[0.85] text-transparent [-webkit-text-stroke:1px_#2E2924]"
        >
          Jenfel <em>Trading</em>
        </p>
      </div>
      <div className="container-x flex flex-col items-center justify-between gap-2 border-t border-husk py-6 text-xs text-oat sm:flex-row">
        <span>© {new Date().getFullYear()} Jenfel Trading PLC. All rights reserved.</span>
        <span>Addis Ababa · Ethiopia</span>
      </div>
    </footer>
  );
}
