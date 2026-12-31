"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { Globe, Clapperboard, MessageCircle, ChevronDown } from "lucide-react";
import { waLink } from "@/lib/site";

const TOTAL_FRAMES = 136;
const frameSrc = (i: number) =>
  `/sequence/frame_${String(i).padStart(3, "0")}_delay-0.059s.webp`;

export default function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const pausedRef = useRef(false);
  const [loaded, setLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const textOpacity = useTransform(scrollYProgress, [0, 0.45, 0.7], [1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.7], [0, -60]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  const draw = (index: number) => {
    if (pausedRef.current) return;
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr; canvas.height = h * dpr;
    }
    const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
    const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
    ctx.drawImage(img, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
  };

  useEffect(() => {
    let count = 0;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = frameSrc(i);
      img.onload = img.onerror = () => {
        count++;
        setLoaded(count);
        if (i === 0) draw(0);
      };
      imagesRef.current[i] = img;
    }
    const onResize = () => draw(Math.floor(scrollYProgress.get() * (TOTAL_FRAMES - 1)));
    window.addEventListener("resize", onResize);
    const pause = () => { pausedRef.current = true; };
    const resume = () => { pausedRef.current = false; };
    window.addEventListener("vp:lightbox-open", pause);
    window.addEventListener("vp:lightbox-close", resume);
    return () => { window.removeEventListener("resize", onResize);
      window.removeEventListener("vp:lightbox-open", pause);
      window.removeEventListener("vp:lightbox-close", resume); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    requestAnimationFrame(() =>
      draw(Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(v * TOTAL_FRAMES))))
    );
  });

  const pct = Math.round((loaded / TOTAL_FRAMES) * 100);

  return (
    <div ref={wrapRef} className="relative h-[220vh] bg-[#0b0b10]">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden md:h-screen">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-transparent to-black/40" />
        <div className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-black/85 via-black/45 to-transparent md:hidden" />

        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-24 sm:px-12 lg:px-10 text-center sm:pb-28"
        >
          <p className="mb-4 max-w-[19rem] rounded-full border border-white/25 bg-black/55 px-4 py-2 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-purple-100 backdrop-blur sm:mb-3 sm:max-w-none sm:bg-black/40 sm:py-1.5 sm:text-sm sm:tracking-[0.2em] sm:text-purple-200">
            Websites + Video Editing · Working online, everywhere
          </p>
          <h1 className="text-[3.4rem] font-black uppercase leading-[0.95] tracking-tight text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.65)] sm:text-7xl sm:[text-shadow:none] lg:text-8xl">
            Vishal Prabhu
          </h1>
          <p className="mt-5 max-w-[21rem] text-[15px] leading-relaxed text-zinc-100 [text-shadow:0_1px_12px_rgba(0,0,0,0.8)] sm:mt-4 sm:max-w-xl sm:text-lg sm:text-zinc-200 sm:[text-shadow:none]">
            I build websites that bring customers — and edit reels that stop the scroll.
            Pick what you need:
          </p>

          {/* Two clear doors */}
          <div className="mt-6 grid w-full max-w-xl grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:mt-7">
            <a href="#websites"
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-purple-600 px-3 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-600/40 transition hover:bg-purple-500 sm:px-3 sm:py-4 lg:text-base">
              <Globe className="h-5 w-5" /> Need a Website
            </a>
            <a href="#editing"
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-purple-600 px-3 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-600/40 transition hover:bg-purple-500 sm:px-3 sm:py-4 lg:text-base">
              <Clapperboard className="h-5 w-5 shrink-0" /> Need Video Editing
            </a>
          </div>
          <a href={waLink("Hi Vishal! I saw your VP Digital website and I want to discuss a project.")}
            target="_blank" rel="noopener noreferrer"
            className="mt-3 hidden items-center gap-2 rounded-full bg-[#25D366] md:inline-flex px-6 py-3 text-sm font-bold text-zinc-900 shadow-lg transition hover:brightness-110">
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
          </a>
        </motion.div>

        <motion.div style={{ opacity: hintOpacity }}
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/70 md:flex">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em]">Scroll</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </motion.div>

        {pct < 100 && (
          <div className="absolute bottom-5 left-4 z-10 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-medium text-zinc-300 backdrop-blur md:bottom-5 md:left-8">
            Loading animation… {pct}%
          </div>
        )}
      </div>
    </div>
  );
}
