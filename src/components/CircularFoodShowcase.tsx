"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Clock, Sparkles, Star, X } from "lucide-react";
import { SPECIAL_BURGERS } from "@/data/burgers";

type Burger = (typeof SPECIAL_BURGERS)[number];

export interface FoodItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt?: string;
  burger: Burger; // full record, used by the detail panel
}

const FOOD_ITEMS: FoodItem[] = SPECIAL_BURGERS.map((burger) => ({
  id: burger.id,
  title: burger.name,
  description: burger.details,
  image: burger.image.replace(/w=\d+/, "w=1200").replace(/q=\d+/, "q=90"),
  alt: `Top-down view of ${burger.name}`,
  burger,
}));

const SCROLL_VH_PER_STEP = 60;
const EASE = [0.22, 1, 0.36, 1] as const;

/* Desktop = md breakpoint (768px), same as the `md:` classes used below. */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

function OrbitDish({
  item,
  slot,
  active,
  detail,
  isDesktop,
  reduceMotion,
  onToggle,
}: {
  item: FoodItem;
  slot: -1 | 0 | 1;
  active: boolean;
  detail: boolean;
  isDesktop: boolean;
  reduceMotion: boolean;
  onToggle?: () => void;
}) {
  const isPreview = slot !== 0;
  const previewOffsetX = `${slot * 38}vw`;
  const previewOffsetY = "48svh";

  // Where the active burger rests while the detail panel is open:
  // desktop -> bigger, pushed to the right; mobile -> smaller, nudged up.
  const detailPose = isDesktop
    ? { x: "24vw", y: "14svh", scale: 1.3 }
    : { x: "0vw", y: "-12svh", scale: 0.8 };

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : active
            ? { opacity: 0, x: "0vw", y: "-3svh", scale: 0.92 }
            : { opacity: 0, x: `${slot * 58}vw`, y: "55svh", scale: 0.5 }
      }
      animate={
        active && detail
          ? { opacity: 1, ...detailPose }
          : {
              opacity: detail ? 0 : 1,
              x: previewOffsetX,
              y: isPreview ? previewOffsetY : "0svh",
              scale: active ? 1 : 0.72,
            }
      }
      whileHover={active && !detail && !reduceMotion ? { scale: 1.04 } : undefined}
      whileTap={active && !reduceMotion ? { scale: 0.97 } : undefined}
      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 20, mass: 0.8 }}
      aria-hidden={!active}
      {...(active
        ? {
            role: "button",
            tabIndex: 0,
            "aria-expanded": detail,
            "aria-label": detail ? `Hide details for ${item.title}` : `View details for ${item.title}`,
            onClick: onToggle,
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onToggle?.();
              }
            },
          }
        : {})}
      className={`absolute left-1/2 top-[42%] aspect-4/3 w-[clamp(220px,27vw,380px)] overflow-hidden rounded-[1.75rem] bg-[#111] shadow-[0_24px_80px_rgba(0,0,0,0.6)] will-change-transform md:top-[31%] ${
        active ? "pointer-events-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400" : ""
      }`}
      style={{ translate: "-50% 0", zIndex: active ? 30 : 10 }}
    >
      <Image
        src={item.image}
        alt={item.alt ?? item.title}
        fill
        quality={90}
        sizes="(max-width: 640px) 220px, (max-width: 1024px) 27vw, 380px"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-linear-to-t from-black/20 via-transparent to-white/4" />
    </motion.div>
  );
}

export default function CircularFoodShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isDesktop = useIsDesktop();
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);
  const itemCount = FOOD_ITEMS.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.22 });
  const linearStepProgress = useTransform(scrollYProgress, [0, 1], [0, itemCount - 1]);
  const smoothStepProgress = useTransform(smoothProgress, [0, 1], [0, itemCount - 1]);
  const orbitProgress = shouldReduceMotion ? linearStepProgress : smoothStepProgress;

  useMotionValueEvent(orbitProgress, "change", (latest) => {
    if (detailOpen) return; // keep the chosen burger while its details are open
    const nextIndex = Math.min(itemCount - 1, Math.max(0, Math.round(latest)));
    setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
  });

  const toggleDetail = useCallback(() => setDetailOpen((v) => !v), []);

  // While details are open: freeze page scroll, and let Escape close them.
  useEffect(() => {
    if (!detailOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDetailOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [detailOpen]);

  useEffect(() => {
  if (!detailOpen) return;
  const close = () => setDetailOpen(false);
  const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();

  // Scrolling (wheel, touch, or arrow/page keys) closes the details
  // and returns to the carousel at the same burger.
  window.addEventListener("wheel", close, { passive: true });
  window.addEventListener("touchmove", close, { passive: true });
  window.addEventListener("keydown", onKey);
  return () => {
    window.removeEventListener("wheel", close);
    window.removeEventListener("touchmove", close);
    window.removeEventListener("keydown", onKey);
  };
}, [detailOpen]);

  const activeItem = FOOD_ITEMS[activeIndex];
  const previousItem = FOOD_ITEMS[(activeIndex - 1 + itemCount) % itemCount];
  const nextItem = FOOD_ITEMS[(activeIndex + 1) % itemCount];
  const sectionHeight = `${100 + Math.max(0, itemCount - 1) * SCROLL_VH_PER_STEP}svh`;

  if (!activeItem || !previousItem || !nextItem) return null;

  const { burger } = activeItem;
  const rise = (i: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: shouldReduceMotion ? 0 : 0.25 + i * 0.07, duration: 0.5, ease: EASE },
  });

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-label="Scroll-driven circular food showcase"
      className="relative isolate overflow-x-clip bg-[#050505] text-white"
      style={{ height: sectionHeight }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 54% 48% at 50% 22%, rgba(245,158,11,0.12) 0%, rgba(5,5,5,0) 78%)",
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-[4%] top-[16%] z-10 aspect-square w-12 sm:left-[7%] sm:w-20"
          animate={shouldReduceMotion ? {} : { y: [0, -8, 0], rotate: [-8, -2, -8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src="/images/showcase/sl.jpg" alt="" fill sizes="(max-width: 640px) 68px, 80px" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute right-[5%] top-[15%] z-10 aspect-120/148 w-10 sm:right-[8%] sm:w-16"
          animate={shouldReduceMotion ? {} : { y: [0, 7, 0], rotate: [18, 25, 18] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src="/images/showcase/cabage2.jpg" alt="" fill sizes="64px" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute right-[12%] top-[21%] z-10 aspect-120/148 w-8 sm:right-[13%] sm:top-[22%] sm:w-12"
          animate={shouldReduceMotion ? {} : { y: [0, -6, 0], rotate: [-28, -20, -28] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <Image src="/images/showcase/cabage2.jpg" alt="" fill sizes="48px" />
        </motion.div>

        <div className="absolute inset-x-5 top-[3%] z-40 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400 sm:text-xs sm:tracking-[0.28em]">
            <Sparkles className="h-2.5 w-2.5" />
            Signature creations &bull; 5 house specials
          </span>
          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:mt-7 sm:text-5xl lg:text-6xl">
            The Signature <span className="text-amber-400">Five.</span>
          </h2>
        </div>

        <div className="pointer-events-none absolute inset-0">
          <OrbitDish key={previousItem.id} item={previousItem} slot={-1} active={false} detail={detailOpen} isDesktop={isDesktop} reduceMotion={shouldReduceMotion} />
          <OrbitDish
            key={activeItem.id}
            item={activeItem}
            slot={0}
            active
            detail={detailOpen}
            isDesktop={isDesktop}
            reduceMotion={shouldReduceMotion}
            onToggle={toggleDetail}
          />
          <OrbitDish key={nextItem.id} item={nextItem} slot={1} active={false} detail={detailOpen} isDesktop={isDesktop} reduceMotion={shouldReduceMotion} />
        </div>

        {/* Bottom area: summary while scrolling, full details once the burger is clicked. */}
        <AnimatePresence mode="wait" initial={false}>
          {!detailOpen ? (
            <motion.div
              key={`summary-${activeItem.id}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" }}
              aria-live="polite"
              className="pointer-events-none absolute inset-x-5 top-[70%] z-40 mx-auto max-w-xl text-center md:top-[72%]"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-amber-400">
                Signature {String(activeIndex + 1).padStart(2, "0")} / {String(itemCount).padStart(2, "0")}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {activeItem.title}
              </h2>
              <p className="mx-auto mt-2 line-clamp-2 max-w-lg text-xs leading-relaxed text-neutral-400 sm:text-sm">
                {activeItem.description}
              </p>
              <p className="mt-3 text-[11px] text-neutral-500">Tap the burger for details</p>
            </motion.div>
          ) : (
            <motion.div
              key={`detail-${activeItem.id}`}
              exit={{ opacity: 0, y: 16, transition: { duration: 0.2 } }}
              className="absolute inset-x-6 top-[50%] z-40 max-h-[46svh] overflow-y-auto md:inset-x-auto md:left-[7%] md:top-[30%] md:max-h-[62svh] md:w-[42%]"
            >
              <motion.div {...rise(0)} className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-400">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {burger.rating}
                  <span className="font-normal text-neutral-400">({burger.reviewsCount} reviews)</span>
                </span>
                {burger.prepTime && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {burger.prepTime}
                  </span>
                )}
                {burger.badge && (
                  <span className="rounded-full bg-amber-400 px-3 py-1 font-bold text-neutral-900">{burger.badge}</span>
                )}
              </motion.div>

              <motion.h3 {...rise(1)} className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {burger.name}
              </motion.h3>

              <motion.p {...rise(2)} className="mt-4 max-w-md text-sm font-semibold leading-snug text-white">
                {burger.description}
              </motion.p>

              <motion.p {...rise(3)} className="mt-2 max-w-md text-xs leading-relaxed text-neutral-400 sm:text-sm">
                {burger.details}
              </motion.p>

              {burger.tags?.length > 0 && (
                <motion.ul {...rise(4)} className="mt-4 flex flex-wrap gap-2">
                  {burger.tags.map((tag: string) => (
                    <li key={tag} className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-neutral-300">
                      {tag}
                    </li>
                  ))}
                </motion.ul>
              )}

              <motion.div {...rise(5)} className="mt-5 flex items-center gap-5">
                <span className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
                  ${burger.price.toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    /* hook up your cart here, e.g. addToCart(burger) */
                  }}
                  className="rounded-lg bg-amber-400 px-6 py-2.5 text-sm font-bold text-neutral-900 shadow-[0_10px_30px_rgba(245,158,11,0.3)] transition hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Buy Now
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {detailOpen && (
            <motion.button
              key="close"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={toggleDetail}
              aria-label="Close details"
              className="absolute right-5 top-5 z-50 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-amber-400 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 sm:right-8 sm:top-8"
            >
              <X className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

//--------------------------------------------------------------------------
// "use client";

// import Image from "next/image";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { createPortal } from "react-dom";
// import {
//   AnimatePresence,
//   motion,
//   useMotionValueEvent,
//   useReducedMotion,
//   useScroll,
//   useSpring,
//   useTransform,
// } from "framer-motion";
// import { Sparkles, Star, Clock, X } from "lucide-react";
// import { SPECIAL_BURGERS } from "@/data/burgers";

// type Burger = (typeof SPECIAL_BURGERS)[number];

// export interface FoodItem {
//   id: string;
//   title: string;
//   description: string;
//   image: string;
//   alt?: string;
//   burger: Burger; // full record, used by the detail view
// }

// const FOOD_ITEMS: FoodItem[] = SPECIAL_BURGERS.map((burger) => ({
//   id: burger.id,
//   title: burger.name,
//   description: burger.details,
//   image: burger.image.replace(/w=\d+/, "w=1200").replace(/q=\d+/, "q=90"),
//   alt: `Top-down view of ${burger.name}`,
//   burger,
// }));

// const SCROLL_VH_PER_STEP = 60;

// /* -------------------------------------------------------------------------- */
// /*  Detail view                                                               */
// /* -------------------------------------------------------------------------- */

// interface Origin {
//   x: number; // click point (viewport px)
//   y: number;
//   radius: number; // radius needed to cover the whole viewport from that point
// }

// function BurgerDetail({
//   item,
//   origin,
//   reduceMotion,
//   onClose,
// }: {
//   item: FoodItem;
//   origin: Origin;
//   reduceMotion: boolean;
//   onClose: () => void;
// }) {
//   const { burger } = item;
//   const closeRef = useRef<HTMLButtonElement>(null);

//   // Lock page scroll, close on Escape, move focus into the dialog.
//   useEffect(() => {
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     closeRef.current?.focus();
//     const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => {
//       document.body.style.overflow = prevOverflow;
//       window.removeEventListener("keydown", onKey);
//     };
//   }, [onClose]);

//   const closed = `circle(0px at ${origin.x}px ${origin.y}px)`;
//   const open = `circle(${origin.radius}px at ${origin.x}px ${origin.y}px)`;

//   // Stagger helper for the left-hand text column.
//   const rise = (i: number) => ({
//     initial: reduceMotion ? false : { opacity: 0, y: 28 },
//     animate: { opacity: 1, y: 0 },
//     transition: { delay: reduceMotion ? 0 : 0.35 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
//   });

//   return (
//     <motion.div
//       role="dialog"
//       aria-modal="true"
//       aria-label={`${item.title} details`}
//       initial={{ clipPath: closed }}
//       animate={{ clipPath: open }}
//       exit={{ clipPath: closed }}
//       transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.76, 0, 0.24, 1] }}
//       className="fixed inset-0 z-[100] overflow-y-auto bg-[#f2f2f0] text-neutral-900"
//     >
//       {/* soft background circle behind the burger, like the reference */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-[18vw] top-1/2 aspect-square w-[70vw] -translate-y-1/2 rounded-full bg-white shadow-[0_0_120px_rgba(0,0,0,0.05)] max-lg:right-1/2 max-lg:top-[28%] max-lg:w-[110vw] max-lg:translate-x-1/2"
//       />

//       <button
//         ref={closeRef}
//         onClick={onClose}
//         aria-label="Close details"
//         className="absolute right-5 top-5 z-20 grid h-11 w-11 place-items-center rounded-full bg-neutral-900 text-white transition hover:bg-amber-400 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:right-8 sm:top-8"
//       >
//         <X className="h-5 w-5" />
//       </button>

//       <div className="relative mx-auto grid min-h-svh max-w-7xl items-center gap-8 px-6 py-20 lg:grid-cols-2 lg:gap-4 lg:px-12">
//         {/* RIGHT column (image) comes first in the DOM on mobile, second on desktop */}
//         <div className="relative order-1 lg:order-2">
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, scale: 0.35, rotate: -70 }}
//             animate={{ opacity: 1, scale: 1, rotate: 0 }}
//             transition={{ delay: reduceMotion ? 0 : 0.25, type: "spring", stiffness: 70, damping: 16, mass: 0.9 }}
//             className="relative mx-auto aspect-square w-[min(78vw,560px)]"
//           >
//             <motion.div
//               animate={reduceMotion ? {} : { y: [0, -14, 0], rotate: [0, 2.5, 0] }}
//               transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
//               className="relative h-full w-full overflow-hidden rounded-full shadow-[0_40px_90px_rgba(0,0,0,0.28)] ring-8 ring-white"
//             >
//               <Image
//                 src={item.image}
//                 alt={item.alt ?? item.title}
//                 fill
//                 priority
//                 quality={90}
//                 sizes="(max-width: 1024px) 78vw, 560px"
//                 className="object-cover"
//               />
//             </motion.div>

//             {burger.badge && (
//               <motion.span
//                 initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 14 }}
//                 className="absolute -left-2 top-6 rotate-[-8deg] rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-neutral-900 shadow-lg sm:left-0 sm:text-sm"
//               >
//                 {burger.badge}
//               </motion.span>
//             )}
//           </motion.div>
//         </div>

//         {/* LEFT column (details) */}
//         <div className="order-2 lg:order-1 lg:pr-10">
//           <motion.h2
//             {...rise(0)}
//             className="font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.9] tracking-tight"
//           >
//             {burger.name}
//           </motion.h2>

//           <motion.div {...rise(1)} className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-600">
//             <span className="inline-flex items-center gap-1.5 font-semibold text-neutral-900">
//               <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
//               {burger.rating}
//               <span className="font-normal text-neutral-500">({burger.reviewsCount} reviews)</span>
//             </span>
//             {burger.prepTime && (
//               <span className="inline-flex items-center gap-1.5">
//                 <Clock className="h-4 w-4" />
//                 {burger.prepTime}
//               </span>
//             )}
//           </motion.div>

//           <motion.p {...rise(2)} className="mt-6 max-w-md text-base font-semibold leading-snug text-neutral-900">
//             {burger.description}
//           </motion.p>

//           <motion.p {...rise(3)} className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
//             {burger.details}
//           </motion.p>

//           {burger.tags?.length > 0 && (
//             <motion.ul {...rise(4)} className="mt-5 flex flex-wrap gap-2">
//               {burger.tags.map((tag: string) => (
//                 <li key={tag} className="rounded-full border border-neutral-300 px-3 py-1 text-xs text-neutral-700">
//                   {tag}
//                 </li>
//               ))}
//             </motion.ul>
//           )}

//           <motion.p {...rise(5)} className="mt-8 font-display text-3xl font-bold tabular-nums">
//             ${burger.price.toFixed(2)}
//           </motion.p>

//           <motion.div {...rise(6)} className="mt-4">
//             <button
//               type="button"
//               onClick={() => {
//                 /* hook up your cart here, e.g. addToCart(burger) */
//               }}
//               className="rounded-lg bg-amber-400 px-7 py-3 text-sm font-bold text-neutral-900 shadow-[0_10px_30px_rgba(245,158,11,0.35)] transition hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
//             >
//               Buy Now
//             </button>
//           </motion.div>
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  Orbit dish                                                                */
// /* -------------------------------------------------------------------------- */

// function OrbitDish({
//   item,
//   slot,
//   active,
//   reduceMotion,
//   onOpen,
// }: {
//   item: FoodItem;
//   slot: -1 | 0 | 1;
//   active: boolean;
//   reduceMotion: boolean;
//   onOpen?: (origin: Origin) => void;
// }) {
//   const isPreview = slot !== 0;
//   const previewOffsetX = `${slot * 38}vw`;
//   const previewOffsetY = "48svh";

//   const open = (el: HTMLElement) => {
//     const r = el.getBoundingClientRect();
//     const x = r.left + r.width / 2;
//     const y = r.top + r.height / 2;
//     const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
//     onOpen?.({ x, y, radius });
//   };

//   return (
//     <motion.div
//       initial={
//         reduceMotion
//           ? false
//           : active
//             ? { opacity: 0, x: "0vw", y: "-3svh", scale: 0.92 }
//             : { opacity: 0, x: `${slot * 58}vw`, y: "55svh", scale: 0.5 }
//       }
//       animate={{
//         opacity: 1,
//         x: previewOffsetX,
//         y: isPreview ? previewOffsetY : "0svh",
//         scale: active ? 1 : 0.72,
//       }}
//       whileHover={active && !reduceMotion ? { scale: 1.04 } : undefined}
//       whileTap={active && !reduceMotion ? { scale: 0.97 } : undefined}
//       transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 24, mass: 0.7 }}
//       aria-hidden={!active}
//       {...(active
//         ? {
//             role: "button",
//             tabIndex: 0,
//             "aria-label": `View details for ${item.title}`,
//             onClick: (e: React.MouseEvent<HTMLDivElement>) => open(e.currentTarget),
//             onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
//               if (e.key === "Enter" || e.key === " ") {
//                 e.preventDefault();
//                 open(e.currentTarget);
//               }
//             },
//           }
//         : {})}
//       className={`absolute left-1/2 top-[42%] aspect-4/3 w-[clamp(220px,27vw,380px)] overflow-hidden rounded-[1.75rem] bg-[#111] shadow-[0_24px_80px_rgba(0,0,0,0.6)] will-change-transform md:top-[31%] ${
//         active ? "pointer-events-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400" : ""
//       }`}
//       style={{ translate: "-50% 0", zIndex: active ? 30 : 10 }}
//     >
//       <Image
//         src={item.image}
//         alt={item.alt ?? item.title}
//         fill
//         quality={90}
//         sizes="(max-width: 640px) 220px, (max-width: 1024px) 27vw, 380px"
//         className="object-cover"
//       />
//       <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-linear-to-t from-black/20 via-transparent to-white/4" />
//     </motion.div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  Section                                                                   */
// /* -------------------------------------------------------------------------- */

// export default function CircularFoodShowcase() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const shouldReduceMotion = Boolean(useReducedMotion());
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [selected, setSelected] = useState<{ item: FoodItem; origin: Origin } | null>(null);
//   const itemCount = FOOD_ITEMS.length;

//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start start", "end end"],
//   });
//   const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.22 });
//   const linearStepProgress = useTransform(scrollYProgress, [0, 1], [0, itemCount - 1]);
//   const smoothStepProgress = useTransform(smoothProgress, [0, 1], [0, itemCount - 1]);
//   const orbitProgress = shouldReduceMotion ? linearStepProgress : smoothStepProgress;

//   useMotionValueEvent(orbitProgress, "change", (latest) => {
//     const nextIndex = Math.min(itemCount - 1, Math.max(0, Math.round(latest)));
//     setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
//   });

//   const closeDetail = useCallback(() => setSelected(null), []);

//   const activeItem = FOOD_ITEMS[activeIndex];
//   const previousItem = FOOD_ITEMS[(activeIndex - 1 + itemCount) % itemCount];
//   const nextItem = FOOD_ITEMS[(activeIndex + 1) % itemCount];
//   const sectionHeight = `${100 + Math.max(0, itemCount - 1) * SCROLL_VH_PER_STEP}svh`;

//   if (!activeItem || !previousItem || !nextItem) return null;

//   return (
//     <>
//       <section
//         ref={sectionRef}
//         id="showcase"
//         aria-label="Scroll-driven circular food showcase"
//         className="relative isolate overflow-x-clip bg-[#050505] text-white"
//         style={{ height: sectionHeight }}
//       >
//         <div className="sticky top-0 h-svh overflow-hidden">
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-0"
//             style={{
//               background:
//                 "radial-gradient(ellipse 54% 48% at 50% 22%, rgba(245,158,11,0.12) 0%, rgba(5,5,5,0) 78%)",
//             }}
//           />

//           <motion.div
//             aria-hidden="true"
//             className="pointer-events-none absolute left-[4%] top-[16%] z-10 aspect-square w-12 sm:left-[7%] sm:w-20"
//             animate={shouldReduceMotion ? {} : { y: [0, -8, 0], rotate: [-8, -2, -8] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <Image src="/images/showcase/sl.jpg" alt="" fill sizes="(max-width: 640px) 68px, 80px" />
//           </motion.div>

//           <motion.div
//             aria-hidden="true"
//             className="pointer-events-none absolute right-[5%] top-[15%] z-10 aspect-120/148 w-10 sm:right-[8%] sm:w-16"
//             animate={shouldReduceMotion ? {} : { y: [0, 7, 0], rotate: [18, 25, 18] }}
//             transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <Image src="/images/showcase/cabage2.jpg" alt="" fill sizes="64px" />
//           </motion.div>

//           <motion.div
//             aria-hidden="true"
//             className="pointer-events-none absolute right-[12%] top-[21%] z-10 aspect-120/148 w-8 sm:right-[13%] sm:top-[22%] sm:w-12"
//             animate={shouldReduceMotion ? {} : { y: [0, -6, 0], rotate: [-28, -20, -28] }}
//             transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
//           >
//             <Image src="/images/showcase/cabage2.jpg" alt="" fill sizes="48px" />
//           </motion.div>

//           <div className="absolute inset-x-5 top-[3%] z-40 mx-auto max-w-4xl text-center">
//             <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400 sm:text-xs sm:tracking-[0.28em]">
//               <Sparkles className="h-2.5 w-2.5" />
//               Signature creations &bull; 5 house specials
//             </span>
//             <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:mt-7 sm:text-5xl lg:text-6xl">
//               The Signature <span className="text-amber-400">Five.</span>
//             </h2>
//           </div>

//           <div className="pointer-events-none absolute inset-0">
//             <OrbitDish key={previousItem.id} item={previousItem} slot={-1} active={false} reduceMotion={shouldReduceMotion} />
//             <OrbitDish
//               key={activeItem.id}
//               item={activeItem}
//               slot={0}
//               active
//               reduceMotion={shouldReduceMotion}
//               onOpen={(origin) => setSelected({ item: activeItem, origin })}
//             />
//             <OrbitDish key={nextItem.id} item={nextItem} slot={1} active={false} reduceMotion={shouldReduceMotion} />
//           </div>

//           <div className="absolute inset-x-5 top-[70%] z-40 mx-auto max-w-xl text-center md:top-[72%]">
//             <AnimatePresence mode="wait" initial={false}>
//               <motion.div
//                 key={activeItem.id}
//                 initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
//                 transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" }}
//                 aria-live="polite"
//               >
//                 <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-amber-400">
//                   Signature {String(activeIndex + 1).padStart(2, "0")} / {String(itemCount).padStart(2, "0")}
//                 </p>
//                 <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
//                   {activeItem.title}
//                 </h2>
//                 <p className="mx-auto mt-2 line-clamp-2 max-w-lg text-xs leading-relaxed text-neutral-400 sm:text-sm">
//                   {activeItem.description}
//                 </p>
//                 <p className="mt-3 text-[11px] text-neutral-500">Tap the burger for details</p>
//               </motion.div>
//             </AnimatePresence>
//           </div>
//         </div>
//       </section>

//       {/* Portal so the overlay escapes the section's stacking context (above your navbar too). */}
//       {typeof document !== "undefined" &&
//         createPortal(
//           <AnimatePresence>
//             {selected && (
//               <BurgerDetail
//                 key={selected.item.id}
//                 item={selected.item}
//                 origin={selected.origin}
//                 reduceMotion={shouldReduceMotion}
//                 onClose={closeDetail}
//               />
//             )}
//           </AnimatePresence>,
//           document.body,
//         )}
//     </>
//   );
// }

//------------------------------------------------------------------------------
// "use client";

// import Image from "next/image";
// import { useRef, useState } from "react";
// import {
//   AnimatePresence,
//   motion,
//   useMotionValueEvent,
//   useReducedMotion,
//   useScroll,
//   useSpring,
//   useTransform,
// } from "framer-motion";
// import { Sparkles } from "lucide-react";
// import { SPECIAL_BURGERS } from "@/data/burgers";

// export interface FoodItem {
//   id: string;
//   title: string;
//   description: string;
//   image: string;
//   alt?: string;
// }

// // Swap or edit this typed array to change the dishes shown in the orbit.
// const FOOD_ITEMS: FoodItem[] = SPECIAL_BURGERS.map((burger) => ({
//   id: burger.id,
//   title: burger.name,
//   description: burger.details,
//   image: burger.image.replace(/w=\d+/, "w=1200").replace(/q=\d+/, "q=90"),
//   alt: `Top-down view of ${burger.name}`,
// }));

// // Each step occupies this much vertical scroll. Adjust this to make the carousel
// // advance more slowly or quickly. The section adds one initial viewport of pin time.
// const SCROLL_VH_PER_STEP = 60;

// function OrbitDish({
//   item,
//   slot,
//   active,
//   reduceMotion,
// }: {
//   item: FoodItem;
//   slot: -1 | 0 | 1;
//   active: boolean;
//   reduceMotion: boolean;
// }) {
//   const isPreview = slot !== 0;

//   // Adjust these offsets to pull previews inward or make the arc shallower/deeper.
//   const previewOffsetX = `${slot * 38}vw`;
//   const previewOffsetY = "48svh";

//   return (
//     <motion.div
//       initial={reduceMotion ? false : active
//         ? { opacity: 0, x: "0vw", y: "-3svh", scale: 0.92 }
//         : { opacity: 0, x: `${slot * 58}vw`, y: "55svh", scale: 0.5 }}
//       animate={{
//         opacity: 1,
//         x: previewOffsetX,
//         y: isPreview ? previewOffsetY : "0svh",
//         scale: active ? 1 : 0.72,
//       }}
//       transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 24, mass: 0.7 }}
//       aria-hidden={!active}
//       className="absolute left-1/2 top-[42%] aspect-4/3 w-[clamp(220px,27vw,380px)] overflow-hidden rounded-[1.75rem] bg-[#111] shadow-[0_24px_80px_rgba(0,0,0,0.6)] will-change-transform md:top-[31%]"
//       style={{
//         translate: "-50% 0",
//         zIndex: active ? 30 : 10,
//       }}
//     >
//       <Image
//         src={item.image}
//         alt={item.alt ?? item.title}
//         fill
//         quality={90}
//         sizes="(max-width: 640px) 220px, (max-width: 1024px) 27vw, 380px"
//         className="object-cover"
//       />
//       <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-linear-to-t from-black/20 via-transparent to-white/4" />
//     </motion.div>
//   );
// }

// export default function CircularFoodShowcase() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const shouldReduceMotion = useReducedMotion();
//   const [activeIndex, setActiveIndex] = useState(0);
//   const itemCount = FOOD_ITEMS.length;

//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start start", "end end"],
//   });
//   const smoothProgress = useSpring(scrollYProgress, {
//     stiffness: 90,
//     damping: 26,
//     mass: 0.22,
//   });
//   const linearStepProgress = useTransform(scrollYProgress, [0, 1], [0, itemCount - 1]);
//   const smoothStepProgress = useTransform(smoothProgress, [0, 1], [0, itemCount - 1]);
//   const orbitProgress = shouldReduceMotion ? linearStepProgress : smoothStepProgress;

//   useMotionValueEvent(orbitProgress, "change", (latest) => {
//     const nextIndex = Math.min(itemCount - 1, Math.max(0, Math.round(latest)));
//     setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
//   });

//   const activeItem = FOOD_ITEMS[activeIndex];
//   const previousItem = FOOD_ITEMS[(activeIndex - 1 + itemCount) % itemCount];
//   const nextItem = FOOD_ITEMS[(activeIndex + 1) % itemCount];
//   const sectionHeight = `${100 + Math.max(0, itemCount - 1) * SCROLL_VH_PER_STEP}svh`;

//   if (!activeItem || !previousItem || !nextItem) return null;

//   return (
//     <section
//       ref={sectionRef}
//       id="showcase"
//       aria-label="Scroll-driven circular food showcase"
//       className="relative isolate overflow-x-clip bg-[#050505] text-white"
//       style={{ height: sectionHeight }}
//     >
//       <div className="sticky top-0 h-svh overflow-hidden">
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0"
//           style={{
//             background:
//               "radial-gradient(ellipse 54% 48% at 50% 22%, rgba(245,158,11,0.12) 0%, rgba(5,5,5,0) 78%)",
//           }}
//         />

//         {/* Original showcase artwork, floating gently in the upper corners. */}
//         <motion.div
//           aria-hidden="true"
//           className="pointer-events-none absolute left-[4%] top-[16%] z-10 aspect-square w-12 sm:left-[7%] sm:w-20"
//           animate={shouldReduceMotion ? {} : { y: [0, -8, 0], rotate: [-8, -2, -8] }}
//           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//         >
//           <Image
//             src="/images/showcase/sl.jpg"
//             alt=""
//             fill
//             sizes="(max-width: 640px) 68px, 80px"
//           />
//         </motion.div>

//         <motion.div
//           aria-hidden="true"
//           className="pointer-events-none absolute right-[5%] top-[15%] z-10 aspect-120/148 w-10 sm:right-[8%] sm:w-16"
//           animate={shouldReduceMotion ? {} : { y: [0, 7, 0], rotate: [18, 25, 18] }}
//           transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
//         >
//           <Image src="/images/showcase/cabage2.jpg" alt="" fill sizes="64px" />
//         </motion.div>

//         <motion.div
//           aria-hidden="true"
//           className="pointer-events-none absolute right-[12%] top-[21%] z-10 aspect-120/148 w-8 sm:right-[13%] sm:top-[22%] sm:w-12"
//           animate={shouldReduceMotion ? {} : { y: [0, -6, 0], rotate: [-28, -20, -28] }}
//           transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
//         >
//           <Image src="/images/showcase/cabage2.jpg" alt="" fill sizes="48px" />
//         </motion.div>

//         <div className="absolute inset-x-5 top-[3%] z-40 mx-auto max-w-4xl text-center">
//           <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400 sm:text-xs sm:tracking-[0.28em]">
//             <Sparkles className="h-2.5 w-2.5" />
//             Signature creations &bull; 5 house specials
//           </span>
//           <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:mt-7 sm:text-5xl lg:text-6xl">
//             The Signature <span className="text-amber-400">Five.</span>
//           </h2>
        
//         </div>

//         <div className="pointer-events-none absolute inset-0">
//           <OrbitDish key={previousItem.id} item={previousItem} slot={-1} active={false} reduceMotion={Boolean(shouldReduceMotion)} />
//           <OrbitDish key={activeItem.id} item={activeItem} slot={0} active reduceMotion={Boolean(shouldReduceMotion)} />
//           <OrbitDish key={nextItem.id} item={nextItem} slot={1} active={false} reduceMotion={Boolean(shouldReduceMotion)} />
//         </div>

//         <div className="absolute inset-x-5 top-[70%] z-40 mx-auto max-w-xl text-center md:top-[72%]">
//           <AnimatePresence mode="wait" initial={false}>
//             <motion.div
//               key={activeItem.id}
//               initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
//               transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" }}
//               aria-live="polite"
//             >
//               <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-amber-400">
//                 Signature {String(activeIndex + 1).padStart(2, "0")} / {String(itemCount).padStart(2, "0")}
//               </p>
//               <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
//                 {activeItem.title}
//               </h2>
//               <p className="mx-auto mt-2 line-clamp-2 max-w-lg text-xs leading-relaxed text-neutral-400 sm:text-sm">
//                 {activeItem.description}
//               </p>
//             </motion.div>
//           </AnimatePresence>

          
//         </div>
//       </div>
//     </section>
//   );
// }
