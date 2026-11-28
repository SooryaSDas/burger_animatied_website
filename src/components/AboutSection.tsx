"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Award, Sparkles, ChefHat } from "lucide-react";

export default function AboutSection() {
  const stats = [
    { label: "Sear Temperature", value: "850°F", detail: "Hardwood oak coals" },
    { label: "House Reductions", value: "100%", detail: "Simmered daily from scratch" },
    { label: "Signature Dunk", value: "3-Cheese", detail: "Aged Cheddar & Fontina" },
    { label: "Artisanal Brioche", value: "5:00 AM", detail: "French butter baked fresh" },
  ];

  return (
    <section
      id="about"
      className="relative py-28 sm:py-36 bg-[#0A0A0C] text-[#F4F5F7] overflow-hidden border-t border-white/5"
    >
      {/* Drifting Ambient Fog Glow Layer */}
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -15, 0],
          opacity: [0.06, 0.12, 0.06],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full blur-[160px]"
        style={{
          background: "radial-gradient(circle, rgba(220, 225, 235, 0.1) 0%, rgba(245, 158, 11, 0.05) 50%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-xs text-amber-400 font-mono tracking-widest uppercase">
            <Flame className="w-3.5 h-3.5" />
            <span>Story &bull; Philosophy &bull; Heritage</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white">
            Born From Open Embers &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
              Molten Cheese.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-light">
            We rejected the standard conveyor-belt griddle. At Obsidian, every
            patty is hand-coarsened, seasoned with sea salt and cracked
            black pepper, and charred over open hardwood embers.
          </p>
        </motion.div>

        {/* Two-Column Cinematic Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Showcase with Staggered Overlays */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            {/* Primary Visual Container */}
            <div className="relative aspect-4/5 rounded-3xl overflow-hidden  ">
              <Image
                src="/images/showcase/srirachaboomburger.png"
                alt="Artisanal kitchen craftsmanship and flame grilling"
                fill
                className="object-cover brightness-90 contrast-110"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10, 10, 12, 0.95) 0%, rgba(10, 10, 12, 0.2) 50%, transparent 100%)",
                }}
              />

              {/* Inset Badge */}
              <div className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-xs font-mono text-neutral-300 flex items-center space-x-2">
                <ChefHat className="w-3.5 h-3.5 text-amber-400" />
                <span>Scratch Kitchen &bull; Zero Shortcuts</span>
              </div>

              {/* Lower Inset Editorial */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs uppercase tracking-widest text-amber-400 font-mono">
                  THE HERITAGE CUT
                </p>
                <h4 className="text-xl font-bold font-display text-white mt-1">
                  Coarse Grind, Extreme Radiance
                </h4>
                <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                  We blend freshly ground cuts twice a day. Cooked on custom
                  ribbed iron grates where dripping fats ignite aromatic smoke.
                </p>
              </div>
            </div>

            {/* Overlapping Floating Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden sm:flex absolute -bottom-8 -right-8 p-5 rounded-2xl bg-[#17171F]/90 backdrop-blur-xl border border-white/15 shadow-2xl max-w-xs items-center space-x-4"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider font-display">
                  Signature Dunk
                </p>
                <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                  Halved horizontally and baptized in warm bubbling cheese fondue.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Narrative & Craft Stats */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-mono font-semibold">
                THE ESSENCE OF SMOKE
              </span>
              <h3 className="text-2xl sm:text-4xl font-bold font-display text-white leading-tight">
                Not Just a Burger. <br />
                An Unapologetic Ritual.
              </h3>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
                Obsidian began as a covert late-night kitchen experiment: what
                happens when you combine the primal wood-fire methods of an open
                hearth with the decadence of a fondue feast?
              </p>
              {/* <p className="text-neutral-400 text-sm leading-relaxed font-light">
                Our signature chicken fillets are double-dredged in spiced buttermilk,
                fried until golden amber, then submerged into velvety house cheese.
                Our lamb is ground fresh with mountain thyme and glazed with charred
                mirin teriyaki. Every bun is hand-sliced and toasted in clarified
                French butter.
              </p> */}
            </div>

            {/* Key Craft Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * idx }}
                  className="p-4 rounded-xl bg-[#141418] border border-white/5 hover:border-amber-500/20 transition-colors"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold text-white mt-1">
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    {stat.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Editorial Quote Callout */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-white/[0.04] to-transparent border-l-2 border-amber-400 space-y-1">
              <p className="text-xs italic text-neutral-300">
                &ldquo;Fire imparts memory. When extreme heat sears the crust, the
                juices remain locked within until the very first bite.&rdquo;
              </p>
              <span className="text-[10px] text-amber-400/80 uppercase tracking-widest font-mono">
                — Head Pitmaster &amp; Founder
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
