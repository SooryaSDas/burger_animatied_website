"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

const TOTAL_FRAMES = 238;
// Finish the 238-frame animation at 70% of the scroll track so the remaining 30% holds/waits on the finished hero burger
const ANIMATION_END_PROGRESS = 0.70;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [currentFrame, setCurrentFrame] = useState(1);
  const [loadedCount, setLoadedCount] = useState(0);

  // Cache array for 238 Image objects
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Robust, high-precision scroll tracking that works on all screen resolutions
  const updateScrollProgress = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const totalScrollableDistance =
      containerRef.current.offsetHeight - window.innerHeight;

    if (totalScrollableDistance <= 0) return;

    // How far we have scrolled into the hero container:
    // rect.top is 0 when at top of hero, and -totalScrollableDistance when at bottom of hero
    const currentScroll = -rect.top;
    const progress = Math.min(
      1,
      Math.max(0, currentScroll / totalScrollableDistance)
    );

    // Map progress to frame number
    if (progress <= ANIMATION_END_PROGRESS) {
      const normalized = progress / ANIMATION_END_PROGRESS;
      const target = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.round(normalized * (TOTAL_FRAMES - 1)) + 1)
      );
      setCurrentFrame(target);
    } else {
      // Hold firmly on final frame during the waiting buffer
      setCurrentFrame(TOTAL_FRAMES);
    }
  }, []);

  // Listen to native scroll and resize events
  useEffect(() => {
    let animationFrameId: number;

    const onScroll = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(updateScrollProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Initial check
    updateScrollProgress();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateScrollProgress]);

  // Preload frames with high-speed JPG priority
  useEffect(() => {
    let isCancelled = false;
    const images: HTMLImageElement[] = [];

    const getFrameUrl = (idx: number) => {
      const padded = String(idx).padStart(3, "0");
      // Use optimized JPG sequence for instant loading and 60fps performance
      return `/images/herosection/ezgif-frame-${padded}.jpg`;
    };

    // Load Frame 1 immediately
    const firstImg = new Image();
    firstImg.src = getFrameUrl(1);
    firstImg.onload = () => {
      if (isCancelled) return;
      images[0] = firstImg;
      setLoadedCount(1);
      drawFrame(1);
    };

    // Load remaining frames
    for (let i = 2; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        if (isCancelled) return;
        images[i - 1] = img;
        setLoadedCount((prev) => prev + 1);
      };
    }

    imagesRef.current = images;

    return () => {
      isCancelled = true;
    };
  }, []);

  // Find closest available loaded image to guarantee flicker-free rendering
  const getLoadedImage = (targetIndex: number): HTMLImageElement | null => {
    const direct = imagesRef.current[targetIndex - 1];
    if (direct && direct.complete && direct.naturalWidth > 0) {
      return direct;
    }
    // Search backward
    for (let i = targetIndex - 2; i >= 0; i--) {
      const prev = imagesRef.current[i];
      if (prev && prev.complete && prev.naturalWidth > 0) {
        return prev;
      }
    }
    // Search forward
    for (let i = targetIndex; i < TOTAL_FRAMES; i++) {
      const next = imagesRef.current[i];
      if (next && next.complete && next.naturalWidth > 0) {
        return next;
      }
    }
    return imagesRef.current[0] || null;
  };

  // Full-width, high-DPI canvas drawing with maximum animation focus
  const drawFrame = (frameNum: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = getLoadedImage(frameNum);
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Deep obsidian base
    ctx.fillStyle = "#0A0A0C";
    ctx.fillRect(0, 0, width, height);

    // 2. Full-width cover fit (1280x720 16:9 widescreen)
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let renderW: number;
    let renderH: number;
    let offsetX: number;
    let offsetY: number;

    if (canvasRatio > imgRatio) {
      // Screen is wider than 16:9
      renderW = width;
      renderH = width / imgRatio;
      offsetX = 0;
      offsetY = (height - renderH) / 2;
    } else {
      // Screen is standard 16:9, laptop, or taller
      renderH = height;
      renderW = height * imgRatio;
      offsetX = (width - renderW) / 2;
      offsetY = 0;
    }

    // Render burger animation with maximum brightness and clarity
    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);

    // 3. Subtle bottom gradient to blend seamlessly into next section
    const botGradientHeight = Math.min(100, height * 0.18);
    const botGradient = ctx.createLinearGradient(
      0,
      height - botGradientHeight,
      0,
      height
    );
    botGradient.addColorStop(0, "rgba(10, 10, 12, 0)");
    botGradient.addColorStop(1, "rgba(10, 10, 12, 0.9)");
    ctx.fillStyle = botGradient;
    ctx.fillRect(0, height - botGradientHeight, width, botGradientHeight);

    ctx.restore();
  };

  useEffect(() => {
    drawFrame(currentFrame);
  }, [currentFrame, loadedCount]);

  useEffect(() => {
    const handleResize = () => drawFrame(currentFrame);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentFrame]);

  return (
    <section
      ref={containerRef}
      id="home"
      style={{ height: "550vh" }}
      className="relative w-full bg-obsidian text-fog-white z-10"
    >
      {/* Sticky Full-Viewport Stage: Remains pinned to top: 0 throughout the entire 550vh */}
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden bg-obsidian z-10">
        {/* Full-Width Background Canvas (Hero Animation Focus) */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* LEFT SIDE: Pure, Simple Floating Text (Zero Glassmorphism, Zero Cards) */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-16 xl:px-20 pointer-events-none">
          <div className="max-w-lg text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white uppercase leading-[1.05] drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)]">
              The taste of <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-amber-400 to-amber-500">
                perfect burger.
              </span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
