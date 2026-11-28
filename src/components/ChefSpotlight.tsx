"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Droplet, Sparkles, ShieldAlert } from "lucide-react";

export default function ChefSpotlight() {
  return (
    <section className="relative py-28 sm:py-36 bg-[#060608] text-[#F4F5F7] overflow-hidden border-t border-b border-white/5">
      {/* Background Visual with Dramatic Dark Fog & Lighting */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1800&q=85"
          alt="Dark atmospheric kitchen hearth and smoke"
          fill
          className="object-cover object-center brightness-[0.22] contrast-125"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at center, rgba(10,10,12,0.6) 0%, rgba(6,6,8,0.96) 80%)",
          }}
        />
      </div>

      {/* Atmospheric Fog Lights Drifting */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] rounded-full blur-[180px]"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, rgba(220, 225, 235, 0.06) 45%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-mono tracking-[0.3em] uppercase text-amber-400"
          >
            <Droplet className="w-3.5 h-3.5" />
            <span>THE RITUAL OF THE DUNK</span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-6xl font-extrabold font-display tracking-tight text-white leading-tight"
          >
            Where Flame Meets <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
              Molten Gold.
            </span>
          </motion.h2>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-lg text-neutral-300 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Our burgers are halved and submerged directly into copper vats of
            bubbling 3-cheese fondue. The molten blend floods every seam, searing
            the brioche surface while forming an unctuous golden crust.
          </motion.p>

          {/* Interactive Feature Grid / Spec Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 max-w-3xl mx-auto text-left"
          >
            <div className="p-5 rounded-2xl bg-[#141418]/80 backdrop-blur-md border border-white/10 space-y-2">
              <div className="flex items-center space-x-2 text-amber-400">
                <Flame className="w-4 h-4" />
                <span className="text-xs font-mono font-semibold uppercase tracking-wider">
                  850°F Charcoal
                </span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed font-light">
                Extreme surface sear caramelizes natural amino sugars into an
                irresistible savory crust.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141418]/80 backdrop-blur-md border border-white/10 space-y-2">
              <div className="flex items-center space-x-2 text-amber-400">
                <Droplet className="w-4 h-4" />
                <span className="text-xs font-mono font-semibold uppercase tracking-wider">
                  Aged Trio Blend
                </span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed font-light">
                Sharp 18-month Wisconsin cheddar, Swiss Fontina for silky stretch,
                and smoked Dutch Gouda.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141418]/80 backdrop-blur-md border border-white/10 space-y-2">
              <div className="flex items-center space-x-2 text-amber-400">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-mono font-semibold uppercase tracking-wider">
                  Direct Submersion
                </span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed font-light">
                No mere drizzle. Half the burger is baptized so each mouthful
                delivers maximum cheese explosion.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
