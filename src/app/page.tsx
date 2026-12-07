import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import KitchenDay from "@/components/sections/KitchenDay";
import MenuSection from "@/components/sections/MenuSection";
import FilmBand from "@/components/sections/FilmBand";
import Photos from "@/components/sections/Photos";
import Reserve from "@/components/sections/Reserve";

export default function HomePage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Intro />
        <KitchenDay />
        <MenuSection />
        <FilmBand />
        <Photos />
        <Reserve />
      </main>
      <Footer />
    </>
  );
}
