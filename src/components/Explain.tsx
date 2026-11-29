"use client";

import React, { useEffect, useRef, useCallback, useState } from "react";

// ⚠️ Set this to the real number of files in /public/images/explain/
const TOTAL_FRAMES = 238;
// Animation finishes at this fraction of the scroll track; the rest holds on the last frame
const ANIMATION_END_PROGRESS = 0.7;
// Frame files: ezgif-frame-001.png ...
const getFrameUrl = (idx: number) =>
  `/images/explain/ezgif-frame-${String(idx).padStart(3, "0")}.png`;

export default function Explain() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(1); // current frame lives in a ref -> no React re-render on scroll

  // Real aspect ratio (width / height) of the frames. The canvas box uses it,
  // so the WHOLE image (including the side labels) is always visible on any screen.
  const [ratio, setRatio] = useState(0.8);

  const isReady = (img?: HTMLImageElement) =>
    !!img && img.complete && img.naturalWidth > 0;

  // Closest loaded frame so there is never a blank/flicker while frames stream in
  const getLoadedImage = useCallback((target: number) => {
    const imgs = imagesRef.current;
    if (isReady(imgs[target - 1])) return imgs[target - 1];
    for (let i = target - 2; i >= 0; i--) if (isReady(imgs[i])) return imgs[i];
    for (let i = target; i < TOTAL_FRAMES; i++)
      if (isReady(imgs[i])) return imgs[i];
    return null;
  }, []);

  const drawFrame = useCallback(
    (frameNum: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      const img = getLoadedImage(frameNum);
      if (!img) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Base colour
      ctx.fillStyle = "#0A0A0C";
      ctx.fillRect(0, 0, width, height);

      // "Contain" fit -> never crops the labels on narrow screens
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = width / height;
      let renderW: number, renderH: number, offsetX: number, offsetY: number;

      if (canvasRatio > imgRatio) {
        renderH = height;
        renderW = height * imgRatio;
        offsetX = (width - renderW) / 2;
        offsetY = 0;
      } else {
        renderW = width;
        renderH = width / imgRatio;
        offsetX = 0;
        offsetY = (height - renderH) / 2;
      }
      ctx.drawImage(img, offsetX, offsetY, renderW, renderH);

      // Bottom fade into next section
      const gh = Math.min(100, height * 0.18);
      const grad = ctx.createLinearGradient(0, height - gh, 0, height);
      grad.addColorStop(0, "rgba(10,10,12,0)");
      grad.addColorStop(1, "rgba(10,10,12,0.9)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, height - gh, width, gh);

      ctx.restore();
    },
    [getLoadedImage],
  );

  // Scroll progress -> frame number
  const updateScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const distance = el.offsetHeight - window.innerHeight;
    if (distance <= 0) return;

    const progress = Math.min(1, Math.max(0, -rect.top / distance));
    const normalized = Math.min(1, progress / ANIMATION_END_PROGRESS);
    const target = Math.min(
      TOTAL_FRAMES,
      Math.max(1, Math.round(normalized * (TOTAL_FRAMES - 1)) + 1),
    );

    if (target !== frameRef.current) {
      frameRef.current = target;
      drawFrame(target);
    }
  }, [drawFrame]);

  // Preload frames
  useEffect(() => {
    let cancelled = false;
    const images: HTMLImageElement[] = [];
    imagesRef.current = images;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      // attach handler BEFORE src so cached images never miss onload
      img.onload = () => {
        if (cancelled) return;
        if (i === 1 && img.naturalWidth && img.naturalHeight) {
          setRatio(img.naturalWidth / img.naturalHeight);
        }
        // redraw when the frame we currently need (or frame 1) arrives
        if (i === 1 || i === frameRef.current) drawFrame(frameRef.current);
      };
      img.src = getFrameUrl(i);
      images[i - 1] = img;
    }
    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // Box size changed (ratio known / orientation change) -> redraw
  useEffect(() => {
    const raf = requestAnimationFrame(() => drawFrame(frameRef.current));
    return () => cancelAnimationFrame(raf);
  }, [ratio, drawFrame]);

  // Scroll + resize listeners
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateScroll);
    };
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        updateScroll();
        drawFrame(frameRef.current);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize);
    updateScroll();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [updateScroll, drawFrame]);

  return (
    <section
      ref={containerRef}
      id="explain"
      className="relative w-full bg-obsidian text-fog-white z-10 h-[250vh] md:h-[400vh]"
    >
      {/*
        Sticky stage = exactly one screen tall, content centered both ways.
        pt-* reserves room for the fixed navbar so the visual is centered
        in the space BELOW it.
      */}
      <div className="sticky top-0 h-[100vh] h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-obsidian pt-16 pb-4 sm:pt-20 md:pt-24 md:pb-8">
        {/*
          Canvas box: keeps the frame's real aspect ratio and is the largest size
          that fits BOTH the screen width and the available height.
          Works on phones, tablets, laptops and large monitors.
        */}
        <div
          className="relative"
          style={
            {
              "--ratio": ratio,
              aspectRatio: "var(--ratio)",
              width:
                "min(94vw, 64rem, calc((100dvh - 7rem) * var(--ratio)))",
            } as React.CSSProperties
          }
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block"
          />
        </div>
      </div>
    </section>
  );
}


// "use client";

// import React, { useEffect, useRef, useCallback } from "react";

// // ⚠️ Set this to the real number of files in /public/images/explain/
// const TOTAL_FRAMES = 238;
// // Animation finishes at this fraction of the scroll track; the rest holds on the last frame
// const ANIMATION_END_PROGRESS = 0.7;
// // Frame files: ezgif-frame-001.png ... (note: .png, not .jpg)
// const getFrameUrl = (idx: number) =>
//   `/images/explain/ezgif-frame-${String(idx).padStart(3, "0")}.png`;

// export default function Explain() {
//   const containerRef = useRef<HTMLElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const imagesRef = useRef<HTMLImageElement[]>([]);
//   const frameRef = useRef(1); // current frame lives in a ref -> no React re-render on scroll

//   const isReady = (img?: HTMLImageElement) =>
//     !!img && img.complete && img.naturalWidth > 0;

//   // Closest loaded frame so there is never a blank/flicker while frames stream in
//   const getLoadedImage = useCallback((target: number) => {
//     const imgs = imagesRef.current;
//     if (isReady(imgs[target - 1])) return imgs[target - 1];
//     for (let i = target - 2; i >= 0; i--) if (isReady(imgs[i])) return imgs[i];
//     for (let i = target; i < TOTAL_FRAMES; i++)
//       if (isReady(imgs[i])) return imgs[i];
//     return null;
//   }, []);

//   const drawFrame = useCallback(
//     (frameNum: number) => {
//       const canvas = canvasRef.current;
//       const ctx = canvas?.getContext("2d");
//       if (!canvas || !ctx) return;

//       const img = getLoadedImage(frameNum);
//       if (!img) return;

//       const dpr = window.devicePixelRatio || 1;
//       const width = canvas.clientWidth;
//       const height = canvas.clientHeight;

//       if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
//         canvas.width = width * dpr;
//         canvas.height = height * dpr;
//       }

//       ctx.save();
//       ctx.scale(dpr, dpr);

//       // Base colour
//       ctx.fillStyle = "#0A0A0C";
//       ctx.fillRect(0, 0, width, height);

//       // "Cover" fit
//       const imgRatio = img.naturalWidth / img.naturalHeight;
//       const canvasRatio = width / height;
//       let renderW: number, renderH: number, offsetX: number, offsetY: number;

//       if (canvasRatio > imgRatio) {
//         renderW = width;
//         renderH = width / imgRatio;
//         offsetX = 0;
//         offsetY = (height - renderH) / 2;
//       } else {
//         renderH = height;
//         renderW = height * imgRatio;
//         offsetX = (width - renderW) / 2;
//         offsetY = 0;
//       }
//       ctx.drawImage(img, offsetX, offsetY, renderW, renderH);

//       // Bottom fade into next section
//       const gh = Math.min(100, height * 0.18);
//       const grad = ctx.createLinearGradient(0, height - gh, 0, height);
//       grad.addColorStop(0, "rgba(10,10,12,0)");
//       grad.addColorStop(1, "rgba(10,10,12,0.9)");
//       ctx.fillStyle = grad;
//       ctx.fillRect(0, height - gh, width, gh);

//       ctx.restore();
//     },
//     [getLoadedImage],
//   );

//   // Scroll progress -> frame number
//   const updateScroll = useCallback(() => {
//     const el = containerRef.current;
//     if (!el) return;
//     const rect = el.getBoundingClientRect();
//     const distance = el.offsetHeight - window.innerHeight;
//     if (distance <= 0) return;

//     const progress = Math.min(1, Math.max(0, -rect.top / distance));
//     const normalized = Math.min(1, progress / ANIMATION_END_PROGRESS);
//     const target = Math.min(
//       TOTAL_FRAMES,
//       Math.max(1, Math.round(normalized * (TOTAL_FRAMES - 1)) + 1),
//     );

//     if (target !== frameRef.current) {
//       frameRef.current = target;
//       drawFrame(target);
//     }
//   }, [drawFrame]);

//   // Preload frames
//   useEffect(() => {
//     let cancelled = false;
//     const images: HTMLImageElement[] = [];
//     imagesRef.current = images;

//     for (let i = 1; i <= TOTAL_FRAMES; i++) {
//       const img = new Image();
//       img.src = getFrameUrl(i);
//       images[i - 1] = img;
//       img.onload = () => {
//         if (cancelled) return;
//         // redraw when the frame we currently need (or frame 1) arrives
//         if (i === 1 || i === frameRef.current) drawFrame(frameRef.current);
//       };
//     }
//     return () => {
//       cancelled = true;
//     };
//   }, [drawFrame]);

//   // Scroll + resize listeners
//   useEffect(() => {
//     let raf = 0;
//     const onScroll = () => {
//       cancelAnimationFrame(raf);
//       raf = requestAnimationFrame(updateScroll);
//     };
//     const onResize = () => {
//       cancelAnimationFrame(raf);
//       raf = requestAnimationFrame(() => {
//         updateScroll();
//         drawFrame(frameRef.current);
//       });
//     };

//     window.addEventListener("scroll", onScroll, { passive: true });
//     window.addEventListener("resize", onResize, { passive: true });
//     updateScroll();

//     return () => {
//       cancelAnimationFrame(raf);
//       window.removeEventListener("scroll", onScroll);
//       window.removeEventListener("resize", onResize);
//     };
//   }, [updateScroll, drawFrame]);

//   return (
//   <section
//     ref={containerRef}
//     id="explain"
//     className="relative w-full bg-obsidian text-fog-white z-10 h-[250vh] md:h-[400vh]"
//   >
//     {/* pt-* = space at the top, no bottom padding (pb-0) */}
//     <div className="sticky top-0 h-auto w-full flex flex-col items-center justify-end overflow-hidden bg-obsidian pt-3 sm:pt-28 pb-0">
//       {/* Smaller canvas box. Resize with the w-* and h-* classes */}
//       <div className="relative w-[88vw] sm:w-[72vw] md:w-[60vw] lg:w-[50vw] max-w-4xl h-[55vh] sm:h-[60vh] md:h-[65vh]">
//         <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
//       </div>
//     </div>
//   </section>
// );
// }
