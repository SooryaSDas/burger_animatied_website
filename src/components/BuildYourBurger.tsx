"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Minus, RotateCcw, ShoppingBag, Sparkles, Undo2 } from "lucide-react";
import Image from "next/image";

/* -------------------------------------------------------------------------- */
/*  Data: edit names, prices and limits here                                  */
/* -------------------------------------------------------------------------- */

type IngredientId =
  | "beef"
  | "chicken"
  | "mushroom"
  | "tomato"
  | "pickles"
  | "onion"
  | "lettuce"
  | "cheese";

interface Ingredient {
  id: IngredientId;
  name: string;
  price: number;
  group: "patty" | "topping";
  /** negative margin so layers overlap like a real stack (px) */
  overlap: number;
  /** width of the layer relative to the buns (%) */
  width: number;
}

const BASE_PRICE = 20; // price of the two buns
const MAX_LAYERS = 10; // keeps the stack inside the screen

const INGREDIENTS: Ingredient[] = [
  { id: "beef", name: "Beef patty", price: 180, group: "patty", overlap: -12, width: 98 },
  { id: "chicken", name: "Chicken patty", price: 150, group: "patty", overlap: -12, width: 98 },
  { id: "mushroom", name: "Mushroom patty", price: 130, group: "patty", overlap: -12, width: 98 },
  { id: "cheese", name: "Cheese", price: 30, group: "topping", overlap: -6, width: 104 },
  { id: "tomato", name: "Tomato", price: 20, group: "topping", overlap: -4, width: 95 },
  { id: "pickles", name: "Pickles", price: 20, group: "topping", overlap: -4, width: 90 },
  { id: "onion", name: "Onion", price: 15, group: "topping", overlap: -4, width: 92 },
  { id: "lettuce", name: "Lettuce", price: 15, group: "topping", overlap: -6, width: 106 },
];

const IMG = "/images/contents";

const ART: Record<IngredientId | "top" | "bottom", { src: string; h: number }> = {
  top:      { src: `${IMG}/bun-top.png`,    h: 600 },
  bottom:   { src: `${IMG}/bun-bottoms.png`, h: 300 },
  beef:     { src: `${IMG}/beef.png`,       h: 260 },
  chicken:  { src: `${IMG}/chicken.png`,    h: 260 },
  mushroom: { src: `${IMG}/mushroom.png`,   h: 260 },
  cheese:   { src: `${IMG}/cheese.png`,     h: 200 },
  lettuce:  { src: `${IMG}/lettuce.png`,    h: 220 },
  tomato:   { src: `${IMG}/tomato.png`,     h: 120 },
  onion:    { src: `${IMG}/onion.png`,      h: 120 },
  pickles:  { src: `${IMG}/pickles.png`,    h: 120 },
};

const BY_ID = Object.fromEntries(
  INGREDIENTS.map((i) => [i.id, i]),
) as Record<IngredientId, Ingredient>;

interface Layer {
  uid: number;
  kind: IngredientId;
}

const money = (n: number) => `₹${n.toFixed(2)}`;

function LayerArt({ kind }: { kind: IngredientId | "top" | "bottom" }) {
  const { src, h } = ART[kind];
  return (
    <Image
      src={src}
      alt=""
      width={1200}
      height={h}
      draggable={false}
      priority={kind === "top" || kind === "bottom"}
      className="block h-auto w-full select-none"
    />
  );
}

function AnimatedPrice({
  value,
  reduceMotion,
  className,
}: {
  value: number;
  reduceMotion: boolean;
  className?: string;
}) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => money(v));
  useEffect(() => {
    if (reduceMotion) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, { duration: 0.45, ease: "easeOut" });
    return () => controls.stop();
  }, [value, reduceMotion, mv]);
  return <motion.span className={className}>{text}</motion.span>;
}

function IngredientCard({
  item,
  count,
  full,
  onAdd,
  onRemove,
}: {
  item: Ingredient;
  count: number;
  full: boolean;
  onAdd: () => void;
  onRemove: () => void;
}) {
  return (
    // min-w-0 lets the card shrink inside the grid instead of overflowing
    <div className="relative min-w-0">
      <button
        type="button"
        onClick={onAdd}
        disabled={full}
        aria-label={`Add ${item.name}, ${money(item.price)}`}
        className="flex w-full flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/3 px-2 pb-3 pt-6 text-center transition hover:border-amber-400/50 hover:bg-white/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 sm:gap-2 sm:px-3"
      >
        <div className="flex h-10 w-14 items-center justify-center sm:h-12 sm:w-20">
          <LayerArt kind={item.id} />
        </div>
        <span className="text-xs font-semibold leading-tight text-white sm:text-sm">
          {item.name}
        </span>
        <span className="font-mono text-[11px] text-amber-400 sm:text-xs">
          +{money(item.price)}
        </span>
      </button>

      {count > 0 && (
        <>
          <span className="pointer-events-none absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-amber-400 px-1 text-xs font-bold text-neutral-900">
            {count}
          </span>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove one ${item.name}`}
            className="absolute left-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <Minus className="h-3 w-3" />
          </button>
        </>
      )}
    </div>
  );
}

export default function BuildYourBurger({
  onAddToCart,
}: {
  onAddToCart?: (order: { layers: IngredientId[]; total: number }) => void;
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const [layers, setLayers] = useState<Layer[]>([]);
  const [delta, setDelta] = useState<{ id: number; amount: number } | null>(
    null,
  );
  const uid = useRef(0);
  const deltaTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => () => clearTimeout(deltaTimer.current), []);

  const total = useMemo(
    () => BASE_PRICE + layers.reduce((sum, l) => sum + BY_ID[l.kind].price, 0),
    [layers],
  );
  const counts = useMemo(() => {
    const c: Partial<Record<IngredientId, number>> = {};
    layers.forEach((l) => (c[l.kind] = (c[l.kind] ?? 0) + 1));
    return c;
  }, [layers]);
  const full = layers.length >= MAX_LAYERS;

  // Shows a small "+₹30.00" / "-₹30.00" next to the price for a moment.
  const flash = useCallback((amount: number) => {
    uid.current += 1;
    setDelta({ id: uid.current, amount });
    clearTimeout(deltaTimer.current);
    deltaTimer.current = setTimeout(() => setDelta(null), 900);
  }, []);

  const add = (kind: IngredientId) => {
    if (full) return;
    uid.current += 1;
    setLayers((prev) => [...prev, { uid: uid.current, kind }]);
    flash(BY_ID[kind].price);
  };

  const removeKind = (kind: IngredientId) => {
    const index = layers.map((l) => l.kind).lastIndexOf(kind);
    if (index === -1) return;
    setLayers((prev) => prev.filter((_, i) => i !== index));
    flash(-BY_ID[kind].price);
  };

  const undo = () => {
    const last = layers[layers.length - 1];
    if (!last) return;
    setLayers((prev) => prev.slice(0, -1));
    flash(-BY_ID[last.kind].price);
  };

  const clear = () => {
    if (!layers.length) return;
    flash(-(total - BASE_PRICE));
    setLayers([]);
  };

  // Newest layer sits right under the top bun.
  const stack = [...layers].reverse();
  const summary = INGREDIENTS.filter((i) => counts[i.id]).map(
    (i) => `${counts[i.id]}× ${i.name}`,
  );

  const layerTransition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 220, damping: 22, mass: 0.7 };

  return (
    <section
      id="build"
      aria-label="Build your own burger"
      className="relative isolate overflow-hidden bg-[#050505] px-4 py-20 text-white sm:px-5 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 72% 45%, rgba(245,158,11,0.12) 0%, rgba(5,5,5,0) 75%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400 sm:text-xs sm:tracking-[0.28em]">
            <Sparkles className="h-2.5 w-2.5" />
            Build your own
          </span>
          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.98] tracking-tight sm:mt-7 sm:text-5xl lg:text-6xl">
            Stack it <span className="text-amber-400">your way.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-neutral-400 sm:text-base">
            Tap an ingredient to drop it on your burger. Add as many patties as
            you like (up to {MAX_LAYERS} layers).
          </p>
        </div>

        {/* grid-cols-1 + min-w-0 on children: stops wide content from stretching the layout on phones */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          {/* LEFT: ingredients */}
          <div className="order-2 min-w-0 lg:order-1">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400">
              Patties
            </h3>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
              {INGREDIENTS.filter((i) => i.group === "patty").map((item) => (
                <IngredientCard
                  key={item.id}
                  item={item}
                  count={counts[item.id] ?? 0}
                  full={full}
                  onAdd={() => add(item.id)}
                  onRemove={() => removeKind(item.id)}
                />
              ))}
            </div>

            <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400">
              Toppings
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              {INGREDIENTS.filter((i) => i.group === "topping").map((item) => (
                <IngredientCard
                  key={item.id}
                  item={item}
                  count={counts[item.id] ?? 0}
                  full={full}
                  onAdd={() => add(item.id)}
                  onRemove={() => removeKind(item.id)}
                />
              ))}
            </div>

            {/* Total + actions */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/3 p-4 sm:p-5">
              <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400">
                    Total
                  </p>
                  <AnimatedPrice
                    value={total}
                    reduceMotion={reduceMotion}
                    className="font-display text-3xl font-extrabold tabular-nums text-white sm:text-4xl"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={undo}
                    disabled={!layers.length}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-neutral-300 transition hover:bg-white/10 disabled:opacity-30"
                  >
                    <Undo2 className="h-3.5 w-3.5" /> Undo
                  </button>
                  <button
                    type="button"
                    onClick={clear}
                    disabled={!layers.length}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-neutral-300 transition hover:bg-white/10 disabled:opacity-30"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Clear
                  </button>
                </div>
              </div>

              <p
                className="mt-3 min-h-5 text-xs text-neutral-400"
                aria-live="polite"
              >
                {summary.length
                  ? summary.join(" · ")
                  : `Two buns: ${money(BASE_PRICE)}. Add your first ingredient.`}
                {full && (
                  <span className="ml-1 text-amber-400">Stack is full.</span>
                )}
              </p>

              <button
                type="button"
                onClick={() =>
                  onAddToCart?.({ layers: layers.map((l) => l.kind), total })
                }
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-neutral-900 shadow-[0_10px_30px_rgba(245,158,11,0.3)] transition hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to cart
              </button>
            </div>
          </div>

          {/* RIGHT: the burger */}
          <div className="relative order-1 mx-auto flex min-h-105 w-full min-w-0 max-w-md justify-center pt-20 lg:order-2 lg:min-h-155">
            {/* Live price, top right of the burger */}
            <div className="absolute right-0 top-0 z-50 text-right">
              <div className="rounded-2xl border border-amber-400/30 bg-neutral-900/80 px-4 py-2.5 backdrop-blur">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-neutral-400">
                  Your burger
                </p>
                <AnimatedPrice
                  value={total}
                  reduceMotion={reduceMotion}
                  className="font-display text-2xl font-extrabold tabular-nums text-amber-400 sm:text-3xl"
                />
              </div>
              <div className="relative h-6">
                <AnimatePresence>
                  {delta && (
                    <motion.span
                      key={delta.id}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 2 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.25 }}
                      className={`absolute right-1 top-1 font-mono text-sm font-bold ${
                        delta.amount >= 0 ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {delta.amount >= 0 ? "+" : "-"}
                      {money(Math.abs(delta.amount))}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="relative flex w-[clamp(230px,70vw,360px)] max-w-full flex-col items-center self-start lg:mt-10">
              <div className="relative z-60 w-full">
                <LayerArt kind="top" />
              </div>

              {/* middle layers */}
              <div className="flex w-full flex-col items-center">
                <AnimatePresence initial={false} mode="popLayout">
                  {stack.map((layer, i) => {
                    const meta = BY_ID[layer.kind];
                    return (
                      <motion.div
                        key={layer.uid}
                        layout="position"
                        initial={
                          reduceMotion
                            ? false
                            : { opacity: 0, y: -140, scale: 0.9 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          reduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: 90, scale: 0.9 }
                        }
                        transition={layerTransition}
                        className="relative"
                        style={{
                          width: `${meta.width}%`,
                          marginTop: meta.overlap,
                          zIndex: 50 - i,
                        }}
                      >
                        <LayerArt kind={layer.kind} />
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {layers.length === 0 && (
                <div className="my-2 flex h-16 w-[88%] items-center justify-center rounded-xl border border-dashed border-white/15 text-xs text-neutral-500">
                  Add ingredients here
                </div>
              )}

              <motion.div
                layout="position"
                transition={layerTransition}
                className="relative -mt-1 w-full"
              >
                <LayerArt kind="bottom" />
              </motion.div>

              <div
                aria-hidden="true"
                className="mt-4 h-4 w-4/5 rounded-full bg-black/60 blur-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// "use client";

// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//   AnimatePresence,
//   animate,
//   motion,
//   useMotionValue,
//   useReducedMotion,
//   useTransform,
// } from "framer-motion";
// import { Minus, RotateCcw, ShoppingBag, Sparkles, Undo2 } from "lucide-react";
// import Image from "next/image";

// /* -------------------------------------------------------------------------- */
// /*  Data: edit names, prices and limits here                                  */
// /* -------------------------------------------------------------------------- */

// type IngredientId =
//   | "beef"
//   | "chicken"
//   | "mushroom"
//   | "tomato"
//   | "pickles"
//   | "onion"
//   | "lettuce"
//   | "cheese";

// interface Ingredient {
//   id: IngredientId;
//   name: string;
//   price: number;
//   group: "patty" | "topping";
//   /** negative margin so layers overlap like a real stack (px) */
//   overlap: number;
//   /** width of the layer relative to the buns (%) */
//   width: number;
// }

// const BASE_PRICE = 20; // price of the two buns
// const MAX_LAYERS = 10; // keeps the stack inside the screen

// const INGREDIENTS: Ingredient[] = [
//   { id: "beef", name: "Beef patty", price: 180, group: "patty", overlap: -12, width: 98 },
//   { id: "chicken", name: "Chicken patty", price: 150, group: "patty", overlap: -12, width: 98 },
//   { id: "mushroom", name: "Mushroom patty", price: 130, group: "patty", overlap: -12, width: 98 },
//   { id: "cheese", name: "Cheese", price: 30, group: "topping", overlap: -6, width: 104 },
//   { id: "tomato", name: "Tomato", price: 20, group: "topping", overlap: -4, width: 95 },
//   { id: "pickles", name: "Pickles", price: 20, group: "topping", overlap: -4, width: 90 },
//   { id: "onion", name: "Onion", price: 15, group: "topping", overlap: -4, width: 92 },
//   { id: "lettuce", name: "Lettuce", price: 15, group: "topping", overlap: -6, width: 106 },
// ];

// const IMG = "/images/contents";

// const ART: Record<IngredientId | "top" | "bottom", { src: string; h: number }> = {
//   top:      { src: `${IMG}/bun-top.png`,    h: 600 },
//   bottom:   { src: `${IMG}/bun-bottoms.png`, h: 300 },
//   beef:     { src: `${IMG}/beef.png`,       h: 260 },
//   chicken:  { src: `${IMG}/chicken.png`,    h: 260 },
//   mushroom: { src: `${IMG}/mushroom.png`,   h: 260 },
//   cheese:   { src: `${IMG}/cheese.png`,     h: 200 },
//   lettuce:  { src: `${IMG}/lettuce.png`,    h: 220 },
//   tomato:   { src: `${IMG}/tomato.png`,     h: 120 },
//   onion:    { src: `${IMG}/onion.png`,      h: 120 },
//   pickles:  { src: `${IMG}/pickles.png`,    h: 120 },
// };

// const BY_ID = Object.fromEntries(
//   INGREDIENTS.map((i) => [i.id, i]),
// ) as Record<IngredientId, Ingredient>;

// interface Layer {
//   uid: number;
//   kind: IngredientId;
// }

// const money = (n: number) => `₹${n.toFixed(2)}`;

// function LayerArt({ kind }: { kind: IngredientId | "top" | "bottom" }) {
//   const { src, h } = ART[kind];
//   return (
//     <Image
//       src={src}
//       alt=""
//       width={1200}
//       height={h}
//       draggable={false}
//       priority={kind === "top" || kind === "bottom"}
//       className="block h-auto w-full select-none"
//     />
//   );
// }

// function AnimatedPrice({
//   value,
//   reduceMotion,
//   className,
// }: {
//   value: number;
//   reduceMotion: boolean;
//   className?: string;
// }) {
//   const mv = useMotionValue(value);
//   const text = useTransform(mv, (v) => money(v));
//   useEffect(() => {
//     if (reduceMotion) {
//       mv.set(value);
//       return;
//     }
//     const controls = animate(mv, value, { duration: 0.45, ease: "easeOut" });
//     return () => controls.stop();
//   }, [value, reduceMotion, mv]);
//   return <motion.span className={className}>{text}</motion.span>;
// }

// function IngredientCard({
//   item,
//   count,
//   full,
//   onAdd,
//   onRemove,
// }: {
//   item: Ingredient;
//   count: number;
//   full: boolean;
//   onAdd: () => void;
//   onRemove: () => void;
// }) {
//   return (
//     <div className="relative">
//       <button
//         type="button"
//         onClick={onAdd}
//         disabled={full}
//         aria-label={`Add ₹{item.name}, ${money(item.price)}`}
//         className="flex w-full flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/3 px-3 pb-3 pt-6 text-center transition hover:border-amber-400/50 hover:bg-white/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
//       >
//         <div className="flex h-12 w-20 items-center justify-center">
//           <LayerArt kind={item.id} />
//         </div>
//         <span className="text-sm font-semibold text-white">{item.name}</span>
//         <span className="font-mono text-xs text-amber-400">
//           +{money(item.price)}
//         </span>
//       </button>

//       {count > 0 && (
//         <>
//           <span className="pointer-events-none absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-amber-400 px-1 text-xs font-bold text-neutral-900">
//             {count}
//           </span>
//           <button
//             type="button"
//             onClick={onRemove}
//             aria-label={`Remove one ${item.name}`}
//             className="absolute left-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-amber-400"
//           >
//             <Minus className="h-3 w-3" />
//           </button>
//         </>
//       )}
//     </div>
//   );
// }

// export default function BuildYourBurger({
//   onAddToCart,
// }: {
//   onAddToCart?: (order: { layers: IngredientId[]; total: number }) => void;
// }) {
//   const reduceMotion = Boolean(useReducedMotion());
//   const [layers, setLayers] = useState<Layer[]>([]);
//   const [delta, setDelta] = useState<{ id: number; amount: number } | null>(
//     null,
//   );
//   const uid = useRef(0);
//   const deltaTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
//     undefined,
//   );

//   useEffect(() => () => clearTimeout(deltaTimer.current), []);

//   const total = useMemo(
//     () => BASE_PRICE + layers.reduce((sum, l) => sum + BY_ID[l.kind].price, 0),
//     [layers],
//   );
//   const counts = useMemo(() => {
//     const c: Partial<Record<IngredientId, number>> = {};
//     layers.forEach((l) => (c[l.kind] = (c[l.kind] ?? 0) + 1));
//     return c;
//   }, [layers]);
//   const full = layers.length >= MAX_LAYERS;

//   // Shows a small "+$4.50" / "-$0.50" next to the price for a moment.
//   const flash = useCallback((amount: number) => {
//     uid.current += 1;
//     setDelta({ id: uid.current, amount });
//     clearTimeout(deltaTimer.current);
//     deltaTimer.current = setTimeout(() => setDelta(null), 900);
//   }, []);

//   const add = (kind: IngredientId) => {
//     if (full) return;
//     uid.current += 1;
//     setLayers((prev) => [...prev, { uid: uid.current, kind }]);
//     flash(BY_ID[kind].price);
//   };

//   const removeKind = (kind: IngredientId) => {
//     const index = layers.map((l) => l.kind).lastIndexOf(kind);
//     if (index === -1) return;
//     setLayers((prev) => prev.filter((_, i) => i !== index));
//     flash(-BY_ID[kind].price);
//   };

//   const undo = () => {
//     const last = layers[layers.length - 1];
//     if (!last) return;
//     setLayers((prev) => prev.slice(0, -1));
//     flash(-BY_ID[last.kind].price);
//   };

//   const clear = () => {
//     if (!layers.length) return;
//     flash(-(total - BASE_PRICE));
//     setLayers([]);
//   };

//   // Newest layer sits right under the top bun.
//   const stack = [...layers].reverse();
//   const summary = INGREDIENTS.filter((i) => counts[i.id]).map(
//     (i) => `${counts[i.id]}× ${i.name}`,
//   );

//   const layerTransition = reduceMotion
//     ? { duration: 0 }
//     : { type: "spring" as const, stiffness: 220, damping: 22, mass: 0.7 };

//   return (
//     <section
//       id="build"
//       aria-label="Build your own burger"
//       className="relative isolate overflow-hidden bg-[#050505] px-5 py-20 text-white sm:py-28"
//     >
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0"
//         style={{
//           background:
//             "radial-gradient(ellipse 50% 45% at 72% 45%, rgba(245,158,11,0.12) 0%, rgba(5,5,5,0) 75%)",
//         }}
//       />

//       <div className="relative mx-auto max-w-6xl">
//         <div className="mx-auto max-w-3xl text-center">
//           <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400 sm:text-xs sm:tracking-[0.28em]">
//             <Sparkles className="h-2.5 w-2.5" />
//             Build your own
//           </span>
//           <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.98] tracking-tight sm:mt-7 sm:text-5xl lg:text-6xl">
//             Stack it <span className="text-amber-400">your way.</span>
//           </h2>
//           <p className="mx-auto mt-4 max-w-xl text-sm text-neutral-400 sm:text-base">
//             Tap an ingredient to drop it on your burger. Add as many patties as
//             you like (up to {MAX_LAYERS} layers).
//           </p>
//         </div>

//         <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-16">
//           {/* LEFT: ingredients */}
//           <div className="order-2 lg:order-1">
//             <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400">
//               Patties
//             </h3>
//             <div className="mt-3 grid grid-cols-3 gap-3">
//               {INGREDIENTS.filter((i) => i.group === "patty").map((item) => (
//                 <IngredientCard
//                   key={item.id}
//                   item={item}
//                   count={counts[item.id] ?? 0}
//                   full={full}
//                   onAdd={() => add(item.id)}
//                   onRemove={() => removeKind(item.id)}
//                 />
//               ))}
//             </div>

//             <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400">
//               Toppings
//             </h3>
//             <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
//               {INGREDIENTS.filter((i) => i.group === "topping").map((item) => (
//                 <IngredientCard
//                   key={item.id}
//                   item={item}
//                   count={counts[item.id] ?? 0}
//                   full={full}
//                   onAdd={() => add(item.id)}
//                   onRemove={() => removeKind(item.id)}
//                 />
//               ))}
//             </div>

//             {/* Total + actions */}
//             <div className="mt-8 rounded-2xl border border-white/10 bg-white/3 p-5">
//               <div className="flex items-end justify-between gap-4">
//                 <div>
//                   <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400">
//                     Total
//                   </p>
//                   <AnimatedPrice
//                     value={total}
//                     reduceMotion={reduceMotion}
//                     className="font-display text-4xl font-extrabold tabular-nums text-white"
//                   />
//                 </div>
//                 <div className="flex gap-2">
//                   <button
//                     type="button"
//                     onClick={undo}
//                     disabled={!layers.length}
//                     className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-neutral-300 transition hover:bg-white/10 disabled:opacity-30"
//                   >
//                     <Undo2 className="h-3.5 w-3.5" /> Undo
//                   </button>
//                   <button
//                     type="button"
//                     onClick={clear}
//                     disabled={!layers.length}
//                     className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-neutral-300 transition hover:bg-white/10 disabled:opacity-30"
//                   >
//                     <RotateCcw className="h-3.5 w-3.5" /> Clear
//                   </button>
//                 </div>
//               </div>

//               <p
//                 className="mt-3 min-h-5 text-xs text-neutral-400"
//                 aria-live="polite"
//               >
//                 {summary.length
//                   ? summary.join(" · ")
//                   : `Two buns: ${money(BASE_PRICE)}. Add your first ingredient.`}
//                 {full && (
//                   <span className="ml-1 text-amber-400">Stack is full.</span>
//                 )}
//               </p>

//               <button
//                 type="button"
//                 onClick={() =>
//                   onAddToCart?.({ layers: layers.map((l) => l.kind), total })
//                 }
//                 className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-neutral-900 shadow-[0_10px_30px_rgba(245,158,11,0.3)] transition hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
//               >
//                 <ShoppingBag className="h-4 w-4" />
//                 Add to cart
//               </button>
//             </div>
//           </div>

//           {/* RIGHT: the burger */}
//           <div className="relative order-1 mx-auto flex min-h-105 w-full max-w-md justify-center pt-20 lg:order-2 lg:min-h-155">
//             {/* Live price, top right of the burger */}
//             <div className="absolute right-0 top-0 z-50 text-right">
//               <div className="rounded-2xl border border-amber-400/30 bg-neutral-900/80 px-4 py-2.5 backdrop-blur">
//                 <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-neutral-400">
//                   Your burger
//                 </p>
//                 <AnimatedPrice
//                   value={total}
//                   reduceMotion={reduceMotion}
//                   className="font-display text-2xl font-extrabold tabular-nums text-amber-400 sm:text-3xl"
//                 />
//               </div>
//               <div className="relative h-6">
//                 <AnimatePresence>
//                   {delta && (
//                     <motion.span
//                       key={delta.id}
//                       initial={{ opacity: 0, y: -6 }}
//                       animate={{ opacity: 1, y: 2 }}
//                       exit={{ opacity: 0, y: 10 }}
//                       transition={{ duration: 0.25 }}
//                       className={`absolute right-1 top-1 font-mono text-sm font-bold ${
//                         delta.amount >= 0 ? "text-emerald-400" : "text-red-400"
//                       }`}
//                     >
//                       {delta.amount >= 0 ? "+" : "-"}
//                       {money(Math.abs(delta.amount))}
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </div>
//             </div>

//             <div className="relative flex w-[clamp(230px,70vw,360px)] flex-col items-center self-start lg:mt-10">
//               <div className="relative z-60 w-full">
//                 <LayerArt kind="top" />
//               </div>

//               {/* middle layers */}
//               <div className="flex w-full flex-col items-center">
//                 <AnimatePresence initial={false} mode="popLayout">
//                   {stack.map((layer, i) => {
//                     const meta = BY_ID[layer.kind];
//                     return (
//                       <motion.div
//                         key={layer.uid}
//                         layout="position"
//                         initial={
//                           reduceMotion
//                             ? false
//                             : { opacity: 0, y: -140, scale: 0.9 }
//                         }
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={
//                           reduceMotion
//                             ? { opacity: 0 }
//                             : { opacity: 0, x: 90, scale: 0.9 }
//                         }
//                         transition={layerTransition}
//                         className="relative"
//                         style={{
//                           width: `${meta.width}%`,
//                           marginTop: meta.overlap,
//                           zIndex: 50 - i,
//                         }}
//                       >
//                         <LayerArt kind={layer.kind} />
//                       </motion.div>
//                     );
//                   })}
//                 </AnimatePresence>
//               </div>

//               {layers.length === 0 && (
//                 <div className="my-2 flex h-16 w-[88%] items-center justify-center rounded-xl border border-dashed border-white/15 text-xs text-neutral-500">
//                   Add ingredients here
//                 </div>
//               )}

//               <motion.div
//                 layout="position"
//                 transition={layerTransition}
//                 className="relative -mt-1 w-full"
//               >
//                 <LayerArt kind="bottom" />
//               </motion.div>

//               <div
//                 aria-hidden="true"
//                 className="mt-4 h-4 w-4/5 rounded-full bg-black/60 blur-xl"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
