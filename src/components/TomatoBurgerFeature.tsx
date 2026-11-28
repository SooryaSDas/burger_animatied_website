"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const tomatoSlices = [
  { className: "left-[-4%] top-[5%] w-36 sm:w-60", duration: 17, delay: -2 },
  { className: "left-[18%] top-[24%] w-28 sm:w-44", duration: 21, delay: -7 },
  { className: "right-[-5%] top-[25%] w-40 sm:w-64", duration: 19, delay: -11 },
  { className: "right-[17%] top-[3%] w-28 sm:w-44", duration: 23, delay: -4 },
  { className: "left-[2%] bottom-[9%] w-36 sm:w-56", duration: 20, delay: -13 },
  { className: "right-[2%] bottom-[7%] w-36 sm:w-60", duration: 18, delay: -5 },
  { className: "left-[40%] top-[51%] w-28 sm:w-40", duration: 22, delay: -9 },
  { className: "right-[39%] bottom-[12%] w-28 sm:w-40", duration: 24, delay: -16 },
];

export default function TomatoBurgerFeature() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-black px-4 py-20 text-white sm:py-28 lg:pt-32">
      {/* Soft warm light keeps the floating ingredients visible on black. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] h-112 w-176 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-600/10 blur-[120px]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {tomatoSlices.map((slice, index) => (
          <motion.div
            key={slice.className}
            className={`absolute ${slice.className} mix-blend-screen opacity-75 sm:opacity-85`}
            animate={reduceMotion ? undefined : {
              y: [0, index % 2 === 0 ? -42 : 38, 0],
              x: [0, index % 2 === 0 ? 28 : -30, 0],
              rotate: [index % 2 === 0 ? -16 : 14, index % 2 === 0 ? 18 : -20, index % 2 === 0 ? -16 : 14],
              scale: [0.92, 1.08, 0.92],
            }}
            transition={{
              duration: slice.duration,
              delay: slice.delay,
              repeat: Infinity,
              ease: [0.45, 0, 0.55, 1],
            }}
          >
            <div className="relative aspect-4/3 w-full overflow-hidden">
              <Image
                src="/images/showcase/1.jpg"
                alt=""
                width={512}
                height={512}
                sizes="(max-width: 640px) 112px, 176px"
                className="absolute left-0 top-0 h-full w-full max-w-none"
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-6xl text-center"
        >
          <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.38em] text-amber-300 sm:text-xs">
            Made fresh. Served hot.
          </p>
          <h2 className="mx-auto w-full max-w-full text-center font-display text-[clamp(1.5rem,5vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.055em] wrap-anywhere">
            <span className="mx-auto block">FRESH. HOT.</span>
            <span className="mx-auto block text-amber-400">UNFORGETTABLE.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
            Big, flame-seared flavor, stacked fresh and made for the first bite.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-6 w-full max-w-5xl sm:mt-8"
        >
          <Image
            src="/images/burgers/3burgers.png"
            alt="Three freshly stacked signature burgers"
            width={1365}
            height={910}
            sizes="(max-width: 768px) 100vw, 1024px"
            className="relative z-10 h-auto w-full drop-shadow-[0_28px_45px_rgba(0,0,0,0.55)]"
            priority={false}
          />
        </motion.div>

        <motion.a
          href="#menu"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          className="relative z-10 mt-2 inline-flex items-center justify-center rounded-full bg-amber-400 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-black transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
        >
          Explore the menu
        </motion.a>
      </div>
    </section>
  );
}
