"use client";

import React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function DynamicNavbar() {
  // Magnetic interaction variables
  const navX = useMotionValue(0);
  const navY = useMotionValue(0);
  const springX = useSpring(navX, { stiffness: 120, damping: 18 });
  const springY = useSpring(navY, { stiffness: 120, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = (e.clientX - centerX) * 0.12;
    const distanceY = (e.clientY - centerY) * 0.12;

    navX.set(distanceX);
    navY.set(distanceY);
  };

  const handleMouseLeave = () => {
    navX.set(0);
    navY.set(0);
  };

  return (
    <div className="fixed top-6 left-0 right-0 mx-auto z-[1005] flex justify-center pointer-events-none px-4 md:px-0">
      <motion.header
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          x: springX,
          y: springY,
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-center md:justify-start gap-3 md:gap-5 h-10 md:h-12 px-4 md:px-6 bg-[rgba(20,20,22,0.85)] backdrop-blur-xl border border-[rgba(255,255,255,0.15)] rounded-full shadow-[0_16px_36px_rgba(0,0,0,0.5)] transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(168,85,247,0.18)] select-none pointer-events-auto w-max"
      >
        {/* Logo and Branding (Always visible) */}
        <a href="#" className="flex items-center gap-1.5 md:gap-2.5 shrink-0 pl-0.5 md:pl-1 group/logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="VP Logo"
            className="w-4 h-4 md:w-5 md:h-5 object-contain rounded border border-white/10 group-hover/logo:border-purple-500/50 transition-all duration-300"
          />
          <span className="font-sans text-[9px] md:text-[11px] font-bold tracking-[0.12em] md:tracking-[0.2em] text-white/90 group-hover/logo:text-purple-400 transition-colors uppercase">
            VP DIGITAL
          </span>
          {/* Pulsing Status Dot */}
          <span className="relative flex h-1 w-1 md:h-1.5 md:w-1.5 ml-0.5 md:ml-1 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1 w-1 md:h-1.5 md:w-1.5 bg-purple-500"></span>
          </span>
        </a>

        {/* Divider */}
        <div className="h-4 w-[1px] bg-white/10 shrink-0" />

        {/* Navigation Links */}
        <nav className="flex items-center gap-3.5 md:gap-6 text-[9px] md:text-[10px] font-sans font-semibold tracking-wider md:tracking-widest text-zinc-400 uppercase">
          <a href="#services" className="hover:text-white transition-colors cursor-pointer py-1">
            Services
          </a>
          <a href="#videos" className="hover:text-white transition-colors cursor-pointer py-1">
            Edits
          </a>
          <a href="#about" className="hover:text-white transition-colors cursor-pointer py-1">
            About
          </a>
          <a 
            href="#contact" 
            className="px-2 md:px-3 py-1 md:py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 hover:text-white hover:border-purple-500/40 hover:bg-purple-500/20 transition-all duration-300 shadow-[0_0_10px_rgba(168,85,247,0.1)] hover:shadow-[0_0_15px_rgba(168,85,247,0.25)] cursor-pointer animate-[pulse_3s_infinite_alternate] md:px-3 md:py-1.5"
          >
            Contact
          </a>
        </nav>
      </motion.header>
    </div>
  );
}
