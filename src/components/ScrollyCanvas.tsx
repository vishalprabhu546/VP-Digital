"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, MotionValue } from "framer-motion";

const TOTAL_FRAMES = 136;

interface ScrollyCanvasProps {
  scrollYProgress: MotionValue<number>;
}

export default function ScrollyCanvas({ scrollYProgress }: ScrollyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const [loadedCount, setLoadedCount] = useState(0);
  const [preloaded, setPreloaded] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);

  // Calculate percentage loaded
  const progressPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  // Preload all 136 WebP frames
  useEffect(() => {
    let active = true;
    let count = 0;
    const loadedImages: HTMLImageElement[] = [];

    const preloadImages = async () => {
      const promises = Array.from({ length: TOTAL_FRAMES }).map((_, i) => {
        return new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          const frameNum = String(i).padStart(3, "0");
          img.src = `/sequence/frame_${frameNum}_delay-0.059s.webp`;

          img.onload = () => {
            if (!active) return;
            count++;
            setLoadedCount(count);
            resolve(img);
          };

          img.onerror = () => {
            if (!active) return;
            // Gracefully resolve on error to prevent loader lock
            count++;
            setLoadedCount(count);
            resolve(img);
          };

          loadedImages.push(img);
        });
      });

      await Promise.all(promises);

      if (active) {
        imagesRef.current = loadedImages;
        setPreloaded(true);
        // Fade out loader slightly after preloading finishes
        setTimeout(() => {
          setLoaderVisible(false);
        }, 800);
      }
    };

    preloadImages();

    return () => {
      active = false;
    };
  }, []);

  // Frame renderer
  const renderCanvas = useCallback((progressVal: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !preloaded) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Map scroll progress (0 to 1) to frame index (0 to 135)
    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(progressVal * TOTAL_FRAMES))
    );

    const image = imagesRef.current[frameIndex];
    if (!image || !image.complete) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Apply Cover logic
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = image.naturalWidth || image.width;
    const imgHeight = image.naturalHeight || image.height;

    const scaleX = canvasWidth / imgWidth;
    const scaleY = canvasHeight / imgHeight;
    const scale = Math.max(scaleX, scaleY);

    const x = (canvasWidth - imgWidth * scale) / 2;
    const y = (canvasHeight - imgHeight * scale) / 2;

    ctx.drawImage(image, x, y, imgWidth * scale, imgHeight * scale);
  }, [preloaded]);

  // Listen to scroll progression using Framer Motion
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    requestAnimationFrame(() => {
      renderCanvas(latest);
    });
  });

  // Handle canvas resize with Retina support
  useEffect(() => {
    if (!preloaded) return;

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      // Immediately render the current frame on resize
      renderCanvas(scrollYProgress.get());
    };

    // Initialize and bind
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [preloaded, scrollYProgress, renderCanvas]);

  return (
    <>
      {/* Loader Overlay */}
      {loaderVisible && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08080a] transition-opacity duration-1000 ${
            preloaded ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="flex flex-col items-center gap-6 max-w-xs w-full px-6">
            <div className="flex flex-col gap-2 w-full text-center">
              <span className="text-xs tracking-[0.2em] text-zinc-500 uppercase font-mono">
                System Initializing
              </span>
              <span className="text-4xl font-extrabold tracking-tighter text-white font-mono">
                {progressPercent}%
              </span>
            </div>
            {/* Minimalist Progress Bar */}
            <div className="h-[2px] w-full bg-zinc-900 overflow-hidden relative rounded-full">
              <div
                className="h-full bg-purple-500 transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Sticky Canvas Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden select-none">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          style={{ opacity: preloaded ? 1 : 0 }}
        />
        {/* Dark Vignette Overlay for cinematic look */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#08080a] via-transparent to-[#08080a]/50" />
      </div>
    </>
  );
}
