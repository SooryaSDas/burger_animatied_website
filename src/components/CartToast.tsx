"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { Check, ShoppingBag, ArrowRight } from "lucide-react";

export default function CartToast() {
  const { notificationMessage, openCart, totalCount } = useCart();

  return (
    <AnimatePresence>
      {notificationMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#141418]/95 backdrop-blur-xl border border-amber-500/40 shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(245,158,11,0.2)] text-white">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white font-display">
                  {notificationMessage}
                </p>
                <p className="text-[10px] text-neutral-400">
                  {totalCount} {totalCount === 1 ? "item" : "items"} in kitchen slip
                </p>
              </div>
            </div>

            <button
              onClick={openCart}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-[11px] font-semibold tracking-wider uppercase transition-colors flex items-center space-x-1 shrink-0 cursor-pointer shadow-sm"
            >
              <span>Slip</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
