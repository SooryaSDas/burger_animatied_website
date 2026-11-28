"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ALL_MENU_ITEMS, MenuItem } from "@/data/burgers";
import { useCart } from "@/context/CartContext";
import {
  Flame,
  Star,
  Plus,
  Check,
  Search,
  SlidersHorizontal,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

type CategoryFilter = "all" | "chicken" | "lamb" | "sides";

export default function ShopMenu() {
  const { addItem, openCart, totalCount } = useCart();
  const [activeTab, setActiveTab] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  const tabs: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: "All Creations" },
    { id: "chicken", label: "Chicken Burgers" },
    { id: "lamb", label: "Artisanal Lamb" },
    { id: "sides", label: "Sides & Sauces" },
  ];

  const filteredItems = ALL_MENU_ITEMS.filter((item) => {
    const matchesCategory =
      activeTab === "all" ? true : item.category === activeTab;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const handleAdd = (item: MenuItem) => {
    addItem(item, 1);
    setAddedItemId(item.id);
    setTimeout(() => {
      setAddedItemId(null);
    }, 1800);
  };

  return (
    <section
      id="shop"
      className="relative py-28 sm:py-36 bg-[#0A0A0C] text-[#F4F5F7] overflow-hidden border-t border-white/5"
    >
      <div id="menu" className="absolute -top-12 left-0 w-1 h-1 pointer-events-none" />

      {/* Atmospheric Fog Drift Glow */}
      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 25, 0],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-1/4 -left-32 w-[650px] h-[650px] rounded-full blur-[170px]"
        style={{
          background:
            "radial-gradient(circle, rgba(220, 225, 235, 0.08) 0%, rgba(245, 158, 11, 0.04) 50%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75 }}
            className="space-y-3 max-w-2xl"
          >
            <div className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-[0.3em] text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE COMPLETE KITCHEN REPERTOIRE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white leading-tight">
              Shop The{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-amber-400">
                Full Menu.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-lg font-light leading-relaxed">
              Curate your meal with signature cheese-dunk burgers, artisanal
              sides, and small-batch dipping sauces crafted daily.
            </p>
          </motion.div>

          {/* Quick Floating Cart Review Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="flex items-center space-x-3"
          >
            <button
              onClick={openCart}
              className="px-5 py-3 rounded-2xl bg-[#141418] hover:bg-[#1A1A22] border border-white/10 hover:border-amber-500/40 text-neutral-200 hover:text-white transition-all flex items-center space-x-3 shadow-lg group cursor-pointer"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                {totalCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                )}
              </div>
              <div className="text-left text-xs">
                <span className="block font-semibold text-white font-display">
                  View Order Slip
                </span>
                <span className="text-neutral-400 font-mono text-[11px]">
                  {totalCount} {totalCount === 1 ? "item" : "items"} in slip
                </span>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Filter Bar: Category Tabs with Framer Motion layoutId Underline + Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-2 rounded-2xl bg-[#121217] border border-white/10 mb-12 shadow-xl"
        >
          {/* Animated Category Tabs */}
          <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto p-1 scrollbar-none">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                    isActive ? "text-black" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-300 rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input Filter */}
          <div className="relative px-2 lg:px-0 lg:pr-2 lg:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients, sauces..."
              className="w-full bg-[#1A1A22] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400/50 transition-colors"
            />
          </div>
        </motion.div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="popLayout">
          {filteredItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center text-neutral-500 space-y-2"
            >
              <SlidersHorizontal className="w-8 h-8 mx-auto stroke-[1.5]" />
              <p className="text-sm font-medium text-neutral-400">
                No menu items match your search &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveTab("all");
                }}
                className="text-xs text-amber-400 underline underline-offset-4 cursor-pointer"
              >
                Reset filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredItems.map((item) => {
                const isJustAdded = addedItemId === item.id;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                    whileHover={{ y: -6 }}
                    className="group rounded-2xl bg-[#141418] border border-white/10 hover:border-amber-500/30 transition-all duration-300 flex flex-col overflow-hidden shadow-lg"
                  >
                    {/* Item Image */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-black/50">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500 brightness-95"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(to top, #141418 0%, rgba(20, 20, 24, 0.2) 60%, transparent 100%)",
                        }}
                      />

                      {/* Badge */}
                      {item.badge && (
                        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-amber-300">
                          {item.badge}
                        </div>
                      )}

                      {/* Price Badge */}
                      <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 font-mono font-bold text-xs text-amber-400">
                        ${item.price.toFixed(2)}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-neutral-400">
                          <span className="font-mono uppercase tracking-wider">
                            {item.category === "sides" ? "Artisanal Side" : `${item.category} burger`}
                          </span>
                          <div className="flex items-center space-x-1 text-amber-400">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="font-mono text-white text-[11px]">
                              {item.rating.toFixed(1)}
                            </span>
                          </div>
                        </div>

                        <h4 className="text-base font-bold font-display text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                          {item.name}
                        </h4>

                        <p className="text-xs text-neutral-400 font-light line-clamp-3 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Bottom Button */}
                      <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                        <span className="text-sm font-bold font-mono text-amber-400">
                          ${item.price.toFixed(2)}
                        </span>

                        <button
                          onClick={() => handleAdd(item)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center space-x-1.5 cursor-pointer ${
                            isJustAdded
                              ? "bg-emerald-500 text-black border border-emerald-400"
                              : "bg-white/5 hover:bg-amber-400 hover:text-black text-neutral-200 border border-white/10"
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3 h-3 stroke-[2.5]" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3 stroke-[2.5]" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
