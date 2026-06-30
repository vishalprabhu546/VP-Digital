"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  // Landing Screen: Center Aligned (Fully visible on load, fades out by 15% scroll)
  const opacityLanding = useTransform(scrollYProgress, (v) => {
    if (v <= 0.10) return 1;
    if (v >= 0.15) return 0;
    return 1 - (v - 0.10) / 0.05;
  });
  const yLanding = useTransform(scrollYProgress, (v) => {
    if (v <= 0) return 0;
    if (v >= 0.15) return -50;
    return (v / 0.15) * -50;
  });

  // Section 01: INTRODUCTION (Left Aligned, range 18% - 38%)
  const opacity1 = useTransform(scrollYProgress, (v) => {
    if (v < 0.18 || v > 0.38) return 0;
    if (v >= 0.23 && v <= 0.33) return 1;
    if (v >= 0.18 && v < 0.23) return (v - 0.18) / 0.05;
    return 1 - (v - 0.33) / 0.05;
  });
  const y1 = useTransform(scrollYProgress, (v) => {
    if (v <= 0.18) return 50;
    if (v >= 0.38) return -50;
    return 50 - ((v - 0.18) / 0.20) * 100;
  });

  // Section 02: DEVELOPMENT (Right Aligned, range 40% - 60%)
  const opacity2 = useTransform(scrollYProgress, (v) => {
    if (v < 0.40 || v > 0.60) return 0;
    if (v >= 0.45 && v <= 0.55) return 1;
    if (v >= 0.40 && v < 0.45) return (v - 0.40) / 0.05;
    return 1 - (v - 0.55) / 0.05;
  });
  const y2 = useTransform(scrollYProgress, (v) => {
    if (v <= 0.40) return 50;
    if (v >= 0.60) return -50;
    return 50 - ((v - 0.40) / 0.20) * 100;
  });

  // Section 03: CREATIVITY (Left Aligned, range 62% - 82%)
  const opacity3 = useTransform(scrollYProgress, (v) => {
    if (v < 0.62 || v > 0.82) return 0;
    if (v >= 0.67 && v <= 0.77) return 1;
    if (v >= 0.62 && v < 0.67) return (v - 0.62) / 0.05;
    return 1 - (v - 0.77) / 0.05;
  });
  const y3 = useTransform(scrollYProgress, (v) => {
    if (v <= 0.62) return 50;
    if (v >= 0.82) return -50;
    return 50 - ((v - 0.62) / 0.20) * 100;
  });

  // Section 04: FREELANCE SERVICES (Right Aligned, range 84% - 100%)
  const opacity4 = useTransform(scrollYProgress, (v) => {
    if (v < 0.84 || v > 1.0) return 0;
    if (v >= 0.89 && v <= 0.96) return 1;
    if (v >= 0.84 && v < 0.89) return (v - 0.84) / 0.05;
    return 1 - (v - 0.96) / 0.04;
  });
  const y4 = useTransform(scrollYProgress, (v) => {
    if (v <= 0.84) return 50;
    if (v >= 1.0) return -50;
    return 50 - ((v - 0.84) / 0.16) * 100;
  });

  // Scroll Indicator Opacity (Fades out when scroll starts)
  const scrollIndicatorOpacity = useTransform(scrollYProgress, (v) => {
    if (v <= 0) return 1;
    if (v >= 0.05) return 0;
    return 1 - v / 0.05;
  });

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between">
      {/* Landing Screen: Center Aligned */}
      <motion.div
        style={{ opacity: opacityLanding, y: yLanding }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 xs:px-6"
      >
        <span className="text-[9px] xs:text-xs tracking-[0.18em] xs:tracking-[0.25em] text-purple-400 font-sans font-semibold mb-3 xs:mb-4 uppercase text-center max-w-xs xs:max-w-none">
          Software Developer & Creative Technologist
        </span>
        <h1 className="text-3xl xs:text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white uppercase max-w-5xl leading-[0.9] font-sans">
          VISHAL&nbsp;&nbsp;PRABHU
        </h1>
        <p className="mt-4 xs:mt-6 text-[11px] xs:text-xs sm:text-sm text-zinc-400 font-sans tracking-wide max-w-[280px] xs:max-w-md sm:max-w-lg">
          Building modern web experiences, interactive interfaces, and creative digital solutions.
        </p>
      </motion.div>

      {/* Section 01: Left Aligned */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute left-4 xs:left-6 sm:left-12 md:left-24 lg:left-32 bottom-[18vh] md:bottom-[25vh] max-w-[280px] xs:max-w-md sm:max-w-lg px-2"
      >
        <span className="text-[10px] xs:text-xs tracking-[0.15em] xs:tracking-[0.2em] text-purple-400 font-sans font-bold mb-2 xs:mb-3 block uppercase">
          01. INTRODUCTION
        </span>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase leading-[1.0] font-sans">
          I CREATE DIGITAL EXPERIENCES.
        </h2>
        <p className="mt-3 xs:mt-4 text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-xs sm:max-w-sm font-sans">
          Building responsive websites, interactive interfaces, and visually engaging products that leave a lasting impression.
        </p>
      </motion.div>

      {/* Section 02: Right Aligned */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute right-4 xs:right-6 sm:right-12 md:right-24 lg:right-32 bottom-[18vh] md:bottom-[25vh] max-w-[280px] xs:max-w-md sm:max-w-lg text-right px-2"
      >
        <span className="text-[10px] xs:text-xs tracking-[0.15em] xs:tracking-[0.2em] text-purple-400 font-sans font-bold mb-2 xs:mb-3 block uppercase">
          02. DEVELOPMENT
        </span>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase leading-[1.0] font-sans">
          MODERN WEB DEVELOPMENT.
        </h2>
        <p className="mt-3 xs:mt-4 text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-xs sm:max-w-sm ml-auto font-sans">
          Creating fast, scalable, and visually refined web experiences using modern technologies and best practices.
        </p>
      </motion.div>

      {/* Section 03: Left Aligned */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute left-4 xs:left-6 sm:left-12 md:left-24 lg:left-32 bottom-[18vh] md:bottom-[25vh] max-w-[280px] xs:max-w-md sm:max-w-lg px-2"
      >
        <span className="text-[10px] xs:text-xs tracking-[0.15em] xs:tracking-[0.2em] text-purple-400 font-sans font-bold mb-2 xs:mb-3 block uppercase">
          03. VISUAL STORYTELLING
        </span>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase leading-[1.0] font-sans">
          DESIGN. EDITS. STORYTELLING.
        </h2>
        <p className="mt-3 xs:mt-4 text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-xs sm:max-w-sm font-sans">
          Combining development, visual design, video editing, and creative thinking to produce meaningful digital experiences.
        </p>
      </motion.div>

      {/* Section 04: Right Aligned */}
      <motion.div
        style={{ opacity: opacity4, y: y4 }}
        className="absolute right-4 xs:right-6 sm:right-12 md:right-24 lg:right-32 bottom-[18vh] md:bottom-[25vh] max-w-[280px] xs:max-w-md sm:max-w-lg text-right px-2"
      >
        <span className="text-[10px] xs:text-xs tracking-[0.15em] xs:tracking-[0.2em] text-purple-400 font-sans font-bold mb-2 xs:mb-3 block uppercase">
          04. SERVICES
        </span>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase leading-[1.0] font-sans">
          AVAILABLE FOR PROJECTS.
        </h2>
        <p className="mt-3 xs:mt-4 text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-xs sm:max-w-sm ml-auto font-sans">
          Helping businesses, creators, and brands build a stronger digital presence through development and creative content.
        </p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity: scrollIndicatorOpacity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none select-none"
      >
        <span className="text-[10px] tracking-[0.25em] font-sans font-semibold text-white/50 uppercase">
          SCROLL TO EXPLORE
        </span>
        <div className="w-[20px] h-[32px] border border-white/30 rounded-full flex justify-center p-1">
          <motion.div
            animate={{
              y: [0, 10, 0],
              opacity: [1, 0.4, 1]
            }}
            transition={{
              repeat: Infinity,
              duration: 1.8,
              ease: "easeInOut"
            }}
            className="w-[2px] h-[6px] bg-white rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
}
