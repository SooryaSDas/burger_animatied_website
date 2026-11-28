import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CircularFoodShowcase from "@/components/CircularFoodShowcase";
import AboutSection from "@/components/AboutSection";
import CraftSection from "@/components/CraftSection";
import SpecialBurgers from "@/components/SpecialBurgers";
import TomatoBurgerFeature from "@/components/TomatoBurgerFeature";
import ChefSpotlight from "@/components/ChefSpotlight";
import ShopMenu from "@/components/ShopMenu";
import VisitAndReviews from "@/components/VisitAndReviews";
import Footer from "@/components/Footer";
import Explain from "@/components/Explain";
import BuildYourBurger from "@/components/BuildYourBurger";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-obsidian text-fog-white overflow-x-clip selection:bg-amber-500/30">
      {/* Sticky Dark Glassmorphic Header */}
      <Navbar />

      {/* 1. Static Hero (#home) — Strictly Static Server Component, Zero Animations, Zero Buttons */}
      <Hero />

      {/* 1b. Scroll-driven circular showcase of the six house specials */}
      <CircularFoodShowcase />

     

      {/* 2. About Us (#about) — Cinematic Scroll-Revealed Story & Heritage */}
      <TomatoBurgerFeature />
       <SpecialBurgers />


       {/* 2. About Us (#about) — Cinematic Scroll-Revealed Story & Heritage */}
      <Explain/>

      {/* 3. The Craft / Three Pillars (#craft) — 3-Card Editorial Showcase */}
      {/* <CraftSection /> */}

      {/* 4. Special Burgers (#specials) — 6 Signature Burgers Staggered Grid */}
      
      {/* 4b. Fresh, hot burger feature with drifting tomato accents */}
      <AboutSection />

      {/* 5. Chef Spotlight — Full-Bleed Moody Cinematic Feature Banner */}
      <ChefSpotlight />

      {/* 6. Shop & Full Menu (#shop & #menu) — Interactive Category Tabs & Full Repertoire */}
      {/* <ShopMenu /> */}
<BuildYourBurger/>
      {/* 7. Atmosphere & Guest Impressions (#visit) — Quotes + Flagship Kitchen Hours */}
      {/* <VisitAndReviews /> */}

      {/* 8. Minimal Dark Footer */}
      <Footer />
    </main>
  );
}
