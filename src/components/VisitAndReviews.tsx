"use client";

import React from "react";
import { motion } from "framer-motion";
import { REVIEWS } from "@/data/burgers";
import { Star, MapPin, Clock, Phone, Sparkles, Navigation } from "lucide-react";

export default function VisitAndReviews() {
  const hours = [
    { day: "Monday – Thursday", time: "11:30 AM – 10:30 PM" },
    { day: "Friday & Saturday", time: "11:30 AM – Midnight" },
    { day: "Sunday", time: "12:00 PM – 10:00 PM" },
  ];

  return (
    <section
      id="visit"
      className="relative py-28 sm:py-36 bg-[#08080A] text-[#F4F5F7] overflow-hidden border-t border-white/5"
    >
      {/* Drifting Fog Light Ambient Glow */}
      <motion.div
        animate={{
          x: [0, 25, 0],
          y: [0, -20, 0],
          opacity: [0.06, 0.12, 0.06],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-1/4 -right-20 w-[600px] h-[600px] rounded-full blur-[170px]"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.06) 0%, rgba(220, 225, 235, 0.05) 50%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        {/* Customer Quotes & Press Reviews Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-xs text-amber-400 font-mono tracking-widest uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>CRITIC DISPATCHES &bull; GUEST IMPRESSIONS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white leading-tight"
          >
            Praise for the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
              Flame &amp; Dunk.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed"
          >
            What food critics, executive chefs, and burger purists say about our
            open-hearth sears and cheese submersion rituals.
          </motion.p>
        </div>

        {/* 3-Column Dark Quote Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="p-8 rounded-3xl bg-[#121217] border border-white/10 hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-xl"
            >
              <div className="space-y-4">
                {/* 5-Star Rating */}
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-neutral-300 leading-relaxed font-light italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              {/* Reviewer Meta */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white font-display">
                    {review.name}
                  </h4>
                  <p className="text-xs text-neutral-400 font-sans">
                    {review.role}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono text-amber-400">
                  {review.burgerLoved}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Flagship Kitchen Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85 }}
          className="rounded-3xl bg-gradient-to-br from-[#15151D] to-[#0F0F14] border border-white/10 p-8 sm:p-12 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Ambient Glow Inset */}
          <div
            className="pointer-events-none absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[140px]"
            style={{
              background:
                "radial-gradient(circle, rgba(245, 158, 11, 0.08) 0%, transparent 70%)",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left: Flagship Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 text-xs font-mono text-amber-400 uppercase tracking-widest">
                <MapPin className="w-4 h-4" />
                <span>FLAGSHIP HEARTH &bull; DOWNTOWN DISTRICT</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-bold font-display text-white leading-tight">
                Dine at the Hearth or <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-amber-300">
                  Order Direct to Your Door.
                </span>
              </h3>

              <p className="text-sm text-neutral-300 leading-relaxed font-light max-w-xl">
                Experience the theatrical open-flame kitchen in person with
                bar-seating fronting the 850°F charcoal hearth, or enjoy
                direct delivery packed in thermal steam-vented vessels.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start space-x-3 text-xs text-neutral-300">
                  <Navigation className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Location</span>
                    <span>442 Obsidian Way, Hearth Alley</span>
                    <span className="text-neutral-500 block">Downtown Arts Quarter</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-xs text-neutral-300">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Kitchen Direct</span>
                    <span className="font-mono text-amber-400">+1 (800) 555-SEAR</span>
                    <span className="text-neutral-500 block">Carryout &amp; Catering</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Flagship Hours Schedule */}
            <div className="lg:col-span-5 bg-[#0C0C10] border border-white/10 rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center space-x-2 text-white font-display font-semibold text-sm">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Kitchen Fire Hours</span>
                </div>
                <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Grills Live
                </span>
              </div>

              <div className="space-y-3.5">
                {hours.map((item) => (
                  <div
                    key={item.day}
                    className="flex justify-between items-center text-xs"
                  >
                    <span className="text-neutral-400">{item.day}</span>
                    <span className="text-white font-mono font-medium">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/5 text-[11px] text-neutral-500 font-mono">
                * Late night cheese-dunks served until closing every weekend.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
