"use client";

import React, { useRef } from "react";
import { useScroll } from "framer-motion";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Services from "@/components/Services";
import Videos from "@/components/Videos";
import About from "@/components/About";
import Contact from "@/components/Contact";
import DynamicNavbar from "@/components/DynamicNavbar";
import CosmicBackground from "@/components/CosmicBackground";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Set up the shared scroll tracking container (500vh scroll height)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="relative bg-[#08080a] min-h-screen text-[#f5f5f7] select-none font-sans">
      {/* Floating Dynamic Island Navigation */}
      <DynamicNavbar />

      {/* Hero Canvas Scrollytelling Section */}
      <div ref={containerRef} className="relative h-[500vh] w-full">
        <ScrollyCanvas scrollYProgress={scrollYProgress} />
        <Overlay scrollYProgress={scrollYProgress} />
      </div>

      {/* Cosmic Space Environment Wrapper starting from Services onwards */}
      <div className="relative overflow-hidden bg-[#08080a] z-20">
        <CosmicBackground />
        
        <div className="relative z-10">
          {/* Services Grid Section */}
          <div id="work" className="scroll-mt-24" />
          <Services />

          {/* Future Video Showcase Section */}
          <Videos />

          {/* About Section */}
          <About />

          {/* Contact Section */}
          <Contact />

          {/* Simple Premium Footer */}
          <footer className="relative py-12 px-4 sm:px-12 md:px-24 lg:px-32 border-t border-zinc-900/50 z-20 text-zinc-500 font-sans text-[11px] tracking-wider bg-transparent">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex flex-col gap-2 text-center md:text-left">
                <span className="text-white tracking-widest uppercase text-xs font-bold">
                  Vishal Prabhu
                </span>
                <span>Software Development & Creative Technology.</span>
              </div>

              <div className="flex gap-8 justify-center">
                <a href="https://www.instagram.com/__vishalprabhu546__/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors uppercase font-medium">
                  Instagram
                </a>
                <a href="https://www.linkedin.com/in/gvishalvprabhu/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors uppercase font-medium">
                  LinkedIn
                </a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=vishalprabhu58@gmail.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors uppercase font-medium">
                  Email
                </a>
              </div>

              <div className="text-center md:text-right font-medium">
                <span>© 2026. All rights reserved. Built with Next.js.</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
