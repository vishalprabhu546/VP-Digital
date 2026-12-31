"use client";

import { Globe, Clapperboard, MessageCircle, ChevronDown } from "lucide-react";
import { waLink } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden bg-[#0b0b10] sm:h-[100dvh] sm:min-h-[640px] md:h-screen md:min-h-0">
      <h1 className="sr-only">Prabhu Pixels — Vishal Prabhu, Websites &amp; Video Editing</h1>
      {/* Single hero image for mobile, tablet and laptop; wider screens crop wider */}
      <img src="/hero/hero-chatgpt-mobile-full.webp" alt="" aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover brightness-[0.72] blur-xl md:hidden" />
      <picture>
        <source media="(max-width: 767px)" srcSet="/hero/hero-chatgpt-mobile-full.webp" />
        <img
          src="/hero/hero-chatgpt.webp"
          alt="Vishal Prabhu — Prabhu Pixels, websites and video editing"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_50%] sm:object-contain sm:object-[50%_10%] md:object-cover md:object-[50%_42%] lg:object-[50%_55%]"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/35" />
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-black/70 via-black/25 to-transparent sm:h-[42%] sm:from-black/85 sm:via-black/35" />

      <div className="absolute inset-x-0 top-[4.75rem] z-20 flex justify-center px-6 sm:top-20 md:top-24">
        <p className="max-w-[19rem] rounded-full border border-white/25 bg-black/55 px-4 py-2 text-center text-[11px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-purple-100 backdrop-blur sm:max-w-none sm:bg-black/45 sm:py-1.5 sm:text-sm sm:tracking-[0.2em] sm:text-purple-200">
          Websites + Video Editing · Working online, everywhere
        </p>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-8 text-center sm:px-12 sm:pb-28 lg:px-10">
        <p className="max-w-[22rem] text-sm leading-snug text-zinc-100 [text-shadow:0_1px_12px_rgba(0,0,0,0.85)] sm:max-w-xl sm:text-lg sm:leading-relaxed">
          I build websites that bring customers — and edit reels that stop the scroll.
          Pick what you need:
        </p>
        <div className="mt-4 grid w-full max-w-[13.5rem] sm:mt-6 grid-cols-1 gap-3 min-[480px]:max-w-xl min-[480px]:grid-cols-2 sm:mt-7">
          <a href="#websites" className="flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-purple-600 px-3 py-3 text-sm font-bold text-white shadow-lg shadow-purple-600/40 transition hover:bg-purple-500 sm:py-4 lg:text-base">
            <Globe className="h-5 w-5" /> Need a Website
          </a>
          <a href="#editing" className="flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-purple-600 px-3 py-3 text-sm font-bold text-white shadow-lg shadow-purple-600/40 transition hover:bg-purple-500 sm:py-4 lg:text-base">
            <Clapperboard className="h-5 w-5 shrink-0" /> Need Video Editing
          </a>
        </div>
        <a href={waLink("Hi Vishal! I saw your Prabhu Pixels website and I want to discuss a project.")}
          target="_blank" rel="noopener noreferrer"
          className="mt-3 hidden items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-zinc-900 shadow-lg transition hover:brightness-110 md:inline-flex">
          <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
        </a>
      </div>

      <div className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/70 lg:flex">
        <span className="text-[11px] font-semibold uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </div>
    </section>
  );
}
