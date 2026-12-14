import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PreorderDrawer } from "@/components/layout/PreorderDrawer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Origin } from "@/components/sections/Origin";
import { Products } from "@/components/sections/Products";
import { Founder } from "@/components/sections/Founder";
import { Sustainability } from "@/components/sections/Sustainability";
import { ExportDesk } from "@/components/sections/ExportDesk";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <Marquee />
        <Origin />
        <Products />
        <Founder />
        <Sustainability />
        <ExportDesk />
      </main>
      <Footer />
      <PreorderDrawer />
    </>
  );
}
