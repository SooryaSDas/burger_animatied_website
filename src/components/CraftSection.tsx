"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CRAFT_PILLARS } from "@/data/burgers";
import { Flame, Compass } from "lucide-react";

export default function CraftSection() {
  return (
    <section
      id="craft"
      className="relative py-28 sm:py-36 bg-[#08080A] text-[#F4F5F7] overflow-hidden border-t border-white/5"
    >
      {/* Drifting Ambient Mist Glow */}
      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 20, 0],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-10 right-0 w-[550px] h-[550px] rounded-full blur-[160px]"
        style={{
          background: "radial-gradient(circle, rgba(220, 225, 235, 0.08) 0%, rgba(245, 158, 11, 0.04) 50%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="space-y-3 max-w-2xl"
          >
            <div className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-[0.3em] text-amber-400">
              <Compass className="w-3.5 h-3.5" />
              <span>THE THREE PILLARS &bull; ANATOMY OF FLAME</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white leading-tight">
              Obsessive Craftsmanship. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 via-neutral-400 to-amber-300">
                Executed Without Compromise.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-xs sm:text-sm text-neutral-400 max-w-md font-light leading-relaxed"
          >
            Every element is engineered for maximum flavor retention. From the
            heat curve of the iron grates to the exact viscosity of our molten
            cheese blend.
          </motion.p>
        </div>

        {/* 3-Card Horizontal Editorial Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CRAFT_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: index * 0.18 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl bg-[#121217] border border-white/10 hover:border-amber-500/40 transition-all duration-500 flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Card Image Header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-90 group-hover:brightness-100"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, #121217 0%, rgba(18, 18, 23, 0.4) 60%, transparent 100%)",
                  }}
                />

                {/* Pillar Index Number Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-xs font-mono font-bold text-amber-400">
                  {pillar.number}
                </div>

                {/* Craft Stat Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[11px] font-mono text-neutral-300">
                  {pillar.stats}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400/90 block">
                    {pillar.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-amber-300 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light pt-1">
                    {pillar.description}
                  </p>
                </div>

                {/* Bottom Detail Accent */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5 font-mono text-[11px]">
                    <Flame className="w-3.5 h-3.5 text-amber-400" /> In-House Process
                  </span>
                  <span className="text-neutral-400 group-hover:text-amber-400 transition-colors font-mono">
                    Standard &bull; 0{index + 1}
                  </span>
                </div>
              </div>

              {/* Subtle ambient border glow on hover */}
              <div className="absolute inset-0 rounded-3xl pointer-events-none border border-amber-500/0 group-hover:border-amber-500/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
