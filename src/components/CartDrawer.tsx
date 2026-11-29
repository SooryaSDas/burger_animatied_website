"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import {
  FREE_DELIVERY_ABOVE,
  formatPrice,
  toNumber,
} from "@/lib/pricing";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Flame,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    totalCount,
    subtotal,
    deliveryFee,
    total,
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_ABOVE - subtotal);
  const deliveryProgress = Math.min(100, (subtotal / FREE_DELIVERY_ABOVE) * 100);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderConfirmed(true);
      setTimeout(() => {
        clearCart();
        setOrderConfirmed(false);
        closeCart();
      }, 3500);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#121216] border-l border-white/10 shadow-2xl flex flex-col overflow-hidden text-[#F4F5F7]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#0A0A0C]/60 backdrop-blur-sm">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Flame className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-base tracking-wide font-display text-white">
                    Kitchen Order Slip
                  </h3>
                  <p className="text-xs text-neutral-400">
                    {totalCount} {totalCount === 1 ? "item" : "items"} selected
                  </p>
                </div>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Delivery Incentive Progress */}
            {items.length > 0 && !orderConfirmed && (
              <div className="px-6 py-3 bg-[#17171E] border-b border-white/5">
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-neutral-400">
                    {remainingForFreeDelivery > 0 ? (
                      <>
                        Add{" "}
                        <span className="text-amber-400 font-medium">
                          {formatPrice(remainingForFreeDelivery)}
                        </span>{" "}
                        for free flame-sear delivery
                      </>
                    ) : (
                      <span className="text-emerald-400 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Free delivery unlocked!
                      </span>
                    )}
                  </span>
                  <span className="text-neutral-500 font-mono text-[11px]">
                    {formatPrice(subtotal)} / {formatPrice(FREE_DELIVERY_ABOVE)}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${deliveryProgress}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full"
                  />
                </div>
              </div>
            )}

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {orderConfirmed ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </motion.div>
                  <h4 className="text-xl font-bold font-display text-white">
                    Order Fired to the Grills!
                  </h4>
                  <p className="text-sm text-neutral-400 max-w-xs">
                    Your burgers and sides have been routed to the open flame.
                    Thermal packaging ensures molten heat on arrival.
                  </p>
                  <div className="p-3 bg-neutral-900/80 rounded-lg border border-white/5 text-xs text-amber-400/90 font-mono">
                    Slip #BK-{Math.floor(100000 + Math.random() * 900000)}
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-neutral-500">
                    <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white font-display">
                      Your order slip is empty
                    </h4>
                    <p className="text-xs text-neutral-400 mt-1 max-w-xs">
                      Explore our 6 signature burgers, hand-cut fries, and warm
                      molten cheese bowls to build your feast.
                    </p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="mt-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-amber-400 border border-amber-500/30 hover:bg-amber-500/10 transition-colors"
                  >
                    View Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map(({ item, quantity }) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center gap-3.5 p-3 rounded-xl bg-[#181820]/80 border border-white/5 hover:border-white/10 transition-colors"
                    >
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-black">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-semibold text-white truncate font-display">
                            {item.name}
                          </h4>
                          <span className="text-sm font-semibold text-amber-400 ml-2 font-mono">
                            {formatPrice(toNumber(item.price) * quantity)}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-400 capitalize">
                          {item.category === "sides" ? "Artisanal Side" : `${item.category} burger`}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-1.5 bg-[#0D0D11] rounded-md border border-white/10 p-0.5">
                            <button
                              onClick={() => updateQuantity(item.id, quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center rounded text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-mono font-medium px-1.5 text-white">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center rounded text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-neutral-500 hover:text-red-400 p-1 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {items.length > 0 && !orderConfirmed && (
              <div className="p-6 border-t border-white/10 bg-[#0A0A0C]/90 backdrop-blur-md space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-neutral-400">
                    <span>Subtotal</span>
                    <span className="text-white font-mono font-medium">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Flame-Courier Delivery</span>
                    <span className="font-mono font-medium">
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-400">Free</span>
                      ) : (
                        formatPrice(deliveryFee)
                      )}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex justify-between text-sm font-semibold">
                    <span className="text-white font-display">Total Slip</span>
                    <span className="text-amber-400 font-mono text-base">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_25px_rgba(245,158,11,0.25)] flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                >
                  {isCheckingOut ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Firin&apos; Up Grill...</span>
                    </div>
                  ) : (
                    <>
                      <span>Proceed to Sear &amp; Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center space-x-2 text-[11px] text-neutral-500 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Sealed in thermal steam-vented craft containers</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}


// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import { motion, AnimatePresence } from "framer-motion";
// import { useCart } from "@/context/CartContext";
// import {
//   X,
//   Plus,
//   Minus,
//   Trash2,
//   ShoppingBag,
//   Flame,
//   CheckCircle2,
//   ArrowRight,
//   ShieldCheck,
// } from "lucide-react";

// export default function CartDrawer() {
//   const {
//     items,
//     isOpen,
//     closeCart,
//     updateQuantity,
//     removeItem,
//     clearCart,
//     totalCount,
//     subtotal,
//     deliveryFee,
//     total,
//   } = useCart();

//   const [isCheckingOut, setIsCheckingOut] = useState(false);
//   const [orderConfirmed, setOrderConfirmed] = useState(false);

//   const freeDeliveryThreshold = 40;
//   const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
//   const deliveryProgress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

//   const handleCheckout = () => {
//     setIsCheckingOut(true);
//     setTimeout(() => {
//       setIsCheckingOut(false);
//       setOrderConfirmed(true);
//       setTimeout(() => {
//         clearCart();
//         setOrderConfirmed(false);
//         closeCart();
//       }, 3500);
//     }, 1500);
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <>
//           {/* Backdrop */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             onClick={closeCart}
//             className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
//           />

//           {/* Slide-over Drawer */}
//           <motion.div
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "100%" }}
//             transition={{ type: "spring", damping: 28, stiffness: 260 }}
//             className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#121216] border-l border-white/10 shadow-2xl flex flex-col overflow-hidden text-[#F4F5F7]"
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#0A0A0C]/60 backdrop-blur-sm">
//               <div className="flex items-center space-x-3">
//                 <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
//                   <Flame className="w-4 h-4" />
//                 </div>
//                 <div>
//                   <h3 className="font-semibold text-base tracking-wide font-display text-white">
//                     Kitchen Order Slip
//                   </h3>
//                   <p className="text-xs text-neutral-400">
//                     {totalCount} {totalCount === 1 ? "item" : "items"} selected
//                   </p>
//                 </div>
//               </div>
//               <button
//                 onClick={closeCart}
//                 className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
//                 aria-label="Close cart"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             {/* Delivery Incentive Progress */}
//             {items.length > 0 && !orderConfirmed && (
//               <div className="px-6 py-3 bg-[#17171E] border-b border-white/5">
//                 <div className="flex justify-between items-center text-xs mb-1.5">
//                   <span className="text-neutral-400">
//                     {remainingForFreeDelivery > 0 ? (
//                       <>
//                         Add{" "}
//                         <span className="text-amber-400 font-medium">
//                           ${remainingForFreeDelivery.toFixed(2)}
//                         </span>{" "}
//                         for free flame-sear delivery
//                       </>
//                     ) : (
//                       <span className="text-emerald-400 font-medium flex items-center gap-1">
//                         <CheckCircle2 className="w-3.5 h-3.5" /> Free delivery unlocked!
//                       </span>
//                     )}
//                   </span>
//                   <span className="text-neutral-500 font-mono text-[11px]">
//                     ${subtotal.toFixed(2)} / ${freeDeliveryThreshold}.00
//                   </span>
//                 </div>
//                 <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
//                   <motion.div
//                     initial={{ width: 0 }}
//                     animate={{ width: `${deliveryProgress}%` }}
//                     transition={{ duration: 0.5 }}
//                     className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full"
//                   />
//                 </div>
//               </div>
//             )}

//             {/* Content Area */}
//             <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
//               {orderConfirmed ? (
//                 <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
//                   <motion.div
//                     initial={{ scale: 0, rotate: -45 }}
//                     animate={{ scale: 1, rotate: 0 }}
//                     transition={{ type: "spring", damping: 15 }}
//                     className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center"
//                   >
//                     <CheckCircle2 className="w-8 h-8" />
//                   </motion.div>
//                   <h4 className="text-xl font-bold font-display text-white">
//                     Order Fired to the Grills!
//                   </h4>
//                   <p className="text-sm text-neutral-400 max-w-xs">
//                     Your burgers and sides have been routed to the open flame.
//                     Thermal packaging ensures molten heat on arrival.
//                   </p>
//                   <div className="p-3 bg-neutral-900/80 rounded-lg border border-white/5 text-xs text-amber-400/90 font-mono">
//                     Slip #BK-{Math.floor(100000 + Math.random() * 900000)}
//                   </div>
//                 </div>
//               ) : items.length === 0 ? (
//                 <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
//                   <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-neutral-500">
//                     <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
//                   </div>
//                   <div>
//                     <h4 className="text-base font-semibold text-white font-display">
//                       Your order slip is empty
//                     </h4>
//                     <p className="text-xs text-neutral-400 mt-1 max-w-xs">
//                       Explore our 6 signature burgers, hand-cut fries, and warm
//                       molten cheese bowls to build your feast.
//                     </p>
//                   </div>
//                   <button
//                     onClick={closeCart}
//                     className="mt-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-amber-400 border border-amber-500/30 hover:bg-amber-500/10 transition-colors"
//                   >
//                     View Menu
//                   </button>
//                 </div>
//               ) : (
//                 <div className="space-y-3">
//                   {items.map(({ item, quantity }) => (
//                     <motion.div
//                       key={item.id}
//                       layout
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, x: -20 }}
//                       className="flex items-center gap-3.5 p-3 rounded-xl bg-[#181820]/80 border border-white/5 hover:border-white/10 transition-colors"
//                     >
//                       <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-black">
//                         <Image
//                           src={item.image}
//                           alt={item.name}
//                           fill
//                           className="object-cover"
//                           sizes="64px"
//                         />
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <div className="flex justify-between items-start">
//                           <h4 className="text-sm font-semibold text-white truncate font-display">
//                             {item.name}
//                           </h4>
//                           <span className="text-sm font-semibold text-amber-400 ml-2 font-mono">
//                             ${(item.price * quantity).toFixed(2)}
//                           </span>
//                         </div>
//                         <p className="text-[11px] text-neutral-400 capitalize">
//                           {item.category === "sides" ? "Artisanal Side" : `${item.category} burger`}
//                         </p>
//                         <div className="flex items-center justify-between mt-2">
//                           <div className="flex items-center space-x-1.5 bg-[#0D0D11] rounded-md border border-white/10 p-0.5">
//                             <button
//                               onClick={() => updateQuantity(item.id, quantity - 1)}
//                               className="w-6 h-6 flex items-center justify-center rounded text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
//                               aria-label="Decrease quantity"
//                             >
//                               <Minus className="w-3 h-3" />
//                             </button>
//                             <span className="text-xs font-mono font-medium px-1.5 text-white">
//                               {quantity}
//                             </span>
//                             <button
//                               onClick={() => updateQuantity(item.id, quantity + 1)}
//                               className="w-6 h-6 flex items-center justify-center rounded text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
//                               aria-label="Increase quantity"
//                             >
//                               <Plus className="w-3 h-3" />
//                             </button>
//                           </div>
//                           <button
//                             onClick={() => removeItem(item.id)}
//                             className="text-neutral-500 hover:text-red-400 p-1 transition-colors"
//                             aria-label="Remove item"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Footer Summary & Checkout */}
//             {items.length > 0 && !orderConfirmed && (
//               <div className="p-6 border-t border-white/10 bg-[#0A0A0C]/90 backdrop-blur-md space-y-4">
//                 <div className="space-y-2 text-xs">
//                   <div className="flex justify-between text-neutral-400">
//                     <span>Subtotal</span>
//                     <span className="text-white font-mono font-medium">
//                       ${subtotal.toFixed(2)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between text-neutral-400">
//                     <span>Flame-Courier Delivery</span>
//                     <span className="font-mono font-medium">
//                       {deliveryFee === 0 ? (
//                         <span className="text-emerald-400">Free</span>
//                       ) : (
//                         `$${deliveryFee.toFixed(2)}`
//                       )}
//                     </span>
//                   </div>
//                   <div className="pt-2 border-t border-white/10 flex justify-between text-sm font-semibold">
//                     <span className="text-white font-display">Total Slip</span>
//                     <span className="text-amber-400 font-mono text-base">
//                       ${total.toFixed(2)}
//                     </span>
//                   </div>
//                 </div>

//                 <button
//                   onClick={handleCheckout}
//                   disabled={isCheckingOut}
//                   className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_25px_rgba(245,158,11,0.25)] flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
//                 >
//                   {isCheckingOut ? (
//                     <div className="flex items-center space-x-2">
//                       <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
//                       <span>Firin&apos; Up Grill...</span>
//                     </div>
//                   ) : (
//                     <>
//                       <span>Proceed to Sear &amp; Order</span>
//                       <ArrowRight className="w-4 h-4" />
//                     </>
//                   )}
//                 </button>

//                 <div className="flex items-center justify-center space-x-2 text-[11px] text-neutral-500 pt-1">
//                   <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" />
//                   <span>Sealed in thermal steam-vented craft containers</span>
//                 </div>
//               </div>
//             )}
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   );
// }
