"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SPECIAL_BURGERS, MenuItem } from "@/data/burgers";
import { useCart } from "@/context/CartContext";
import { Flame, Star, Plus, Check, Sparkles } from "lucide-react";

export default function SpecialBurgers() {
  const { addItem, openCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAdd = (burger: MenuItem) => {
    addItem(burger, 1);
    setAddedId(burger.id);
    setTimeout(() => {
      setAddedId(null);
    }, 1800);
  };

  return (
    <section
      id="specials"
      className="relative py-28 sm:py-36 bg-obsidian text-fog-white overflow-hidden border-t border-white/5"
    >
      {/* Drifting Ambient Fog Light Layer */}
      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, -25, 0],
          opacity: [0.06, 0.12, 0.06],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-1/3 -right-20 w-162.5 h-162.5 rounded-full blur-[160px]"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.08) 0%, rgba(220, 225, 235, 0.04) 50%, transparent 70%)",
        }}
      />
      <motion.div
        animate={{
          x: [0, -25, 0],
          y: [0, 20, 0],
          opacity: [0.04, 0.09, 0.04],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-10 left-10 w-125 h-125 rounded-full blur-[170px]"
        style={{
          background:
            "radial-gradient(circle, rgba(220, 225, 235, 0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/3 border border-white/10 text-xs text-amber-400 font-mono tracking-widest uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>SIGNATURE CREATIONS &bull; 6 HOUSE SPECIALS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.9,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white leading-tight"
          >
            One Signature Experience{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-amber-400 to-amber-500"></span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.9,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-sm sm:text-base text-neutral-400 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Discover six distinctive flavor creations, bringing together rich
            cheese fondues, perfectly flame-seared ingredients, and signature
            slow-cooked glazes.
          </motion.p>
        </div>

        {/* 3-Column Dark Glassmorphic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECIAL_BURGERS.map((burger, index) => {
            const isJustAdded = addedId === burger.id;

            return (
              <motion.div
                key={burger.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -8,
                  transition: { type: "spring", stiffness: 240, damping: 24 },
                }}
                className="group relative rounded-3xl bg-charcoal border border-white/10 hover:border-amber-500/40 transition-all duration-500 flex flex-col overflow-hidden shadow-[0_10px_35px_-10px_rgba(0,0,0,0.8)]"
              >
                {/* Burger Card Image with Scale Micro-Interaction */}
                <div className="relative aspect-4/3 w-full overflow-hidden bg-black/60">
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={burger.image}
                      alt={burger.name}
                      fill
                      className="object-cover brightness-95 group-hover:brightness-105 transition-all duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </motion.div>

                  {/* Gradient Shadow Overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, #141418 0%, rgba(20, 20, 24, 0.4) 50%, transparent 100%)",
                    }}
                  />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex items-center space-x-2">
                    {burger.badge && (
                      <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[11px] font-mono font-medium text-amber-300">
                        {burger.badge}
                      </span>
                    )}
                  </div>

                  {/* Price Tag Floating Inset */}
                  <div className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-amber-500 text-black font-mono font-bold text-xs tracking-wider shadow-lg">
                    ₹{burger.price}
                  </div>

                  {/* Prep Time Inset */}
                  <div className="absolute bottom-3 left-4 flex items-center space-x-1.5 text-[11px] font-mono text-neutral-400 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/5">
                    <Flame className="w-3 h-3 text-amber-400" />
                    <span>{burger.prepTime}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    {/* Rating & Category */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                        {burger.category} burger
                      </span>
                      <div className="flex items-center space-x-1 text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="font-mono font-bold text-white text-xs">
                          {burger.rating.toFixed(1)}
                        </span>
                        <span className="text-neutral-500 text-[11px]">
                          ({burger.reviewsCount})
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-amber-300 transition-colors">
                      {burger.name}
                    </h3>

                    {/* Exact User Requested Description */}
                    <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                      {burger.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {burger.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white/4 border border-white/5 text-[10px] text-neutral-400 font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Area */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">
                        House Price
                      </span>
                      <span className="text-lg font-bold font-mono text-amber-400">
                        ₹{burger.price}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAdd(burger)}
                      className={`px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-2 cursor-pointer ${
                        isJustAdded
                          ? "bg-emerald-500 text-black border border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                          : "bg-white/5 hover:bg-amber-500 hover:text-black text-white border border-white/15 hover:border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.15)]"
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>Add to Order</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Subtle ambient fog border glow */}
                <div className="absolute inset-0 rounded-3xl pointer-events-none border border-amber-500/0 group-hover:border-amber-500/25 transition-colors duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
