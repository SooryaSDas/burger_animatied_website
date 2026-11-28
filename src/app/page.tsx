import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CircularFoodShowcase from "@/components/CircularFoodShowcase";
import AboutSection from "@/components/AboutSection";
import SpecialBurgers from "@/components/SpecialBurgers";
import TomatoBurgerFeature from "@/components/TomatoBurgerFeature";
import ChefSpotlight from "@/components/ChefSpotlight";
import Footer from "@/components/Footer";
import Explain from "@/components/Explain";
import BuildYourBurger from "@/components/BuildYourBurger";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-obsidian text-fog-white overflow-x-clip selection:bg-amber-500/30">
      {/* Sticky Dark Glassmorphic Header */}
      <Navbar />

      <Hero />
      <CircularFoodShowcase />
      <TomatoBurgerFeature />
      <SpecialBurgers />
      <Explain />
      <AboutSection />
      <ChefSpotlight />
      <BuildYourBurger />
      <Footer />
    </main>
  );
}
