"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Sparkles, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative z-20 py-16 sm:py-24 px-4 sm:px-12 md:px-24 lg:px-32 scroll-mt-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-900 pb-12">
          <div className="flex flex-col gap-3">
            <span className="text-xs tracking-[0.25em] text-purple-400 font-sans font-bold uppercase">
              Who I Am
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase leading-[0.9] font-sans">
              ABOUT ME
            </h2>
          </div>
          <p className="text-zinc-500 text-sm max-w-sm font-sans tracking-wide">
            Unifying technology and creativity to build unforgettable digital products.
          </p>
        </div>

        {/* Section Body Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Emblem Glass Capsule */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[340px] aspect-square rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-8 flex flex-col items-center justify-between overflow-hidden group shadow-2xl"
            >
              {/* Internal abstract radial background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
              
              {/* Hexagonal corner lines */}
              <div className="absolute top-2 inset-x-2 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
              <div className="absolute bottom-2 inset-x-2 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
 
              {/* Logo Frame */}
              <div className="w-40 h-40 rounded-xl bg-zinc-950/80 border border-zinc-800/60 shadow-inner flex items-center justify-center relative group-hover:border-purple-500/30 transition-colors duration-500 my-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt="VP Shield Logo"
                  className="w-28 h-28 object-contain filter drop-shadow-[0_0_15px_rgba(168,85,247,0.15)] group-hover:scale-105 transition-transform duration-500"
                />
              </div>
 
              {/* Info specifications beneath emblem */}
              <div className="w-full flex justify-between items-center text-[9px] font-sans font-semibold text-zinc-500 border-t border-zinc-850 pt-4 tracking-widest uppercase mt-4">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-purple-400" />
                  KARNATAKA, IN
                </span>
                <span>
                  VERIFIED PORTFOLIO
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Copywriting & Stats */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight font-sans">
                BRIDGING CODE AND DIGITAL CREATION
              </h3>
              
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                I&apos;m <strong className="text-white font-semibold">Vishal Prabhu</strong>, a Software Developer and Digital Creator from Karnataka, India. I specialize in building modern websites, interactive user experiences, and creative digital content.
              </p>

              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                My passion lies in combining technology, creativity, and storytelling to create experiences that people remember. Whether writing optimized code architectures or designing custom post-production video visual effects, my goal is to deliver excellence.
              </p>
            </motion.div>

            {/* Quick Details Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="p-5 rounded-xl bg-zinc-900/10 backdrop-blur-sm border border-zinc-800/50 flex items-start gap-4 hover:border-purple-500/20 transition-all duration-300 shadow-[0_0_30px_rgba(168,85,247,0.01)] hover:shadow-[0_0_30px_rgba(168,85,247,0.04)]"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-xs font-sans font-bold tracking-wider text-white uppercase mb-1">
                    Creative Mindset
                  </h4>
                  <p className="text-[11px] text-zinc-500 leading-normal">
                    Fusing visual aesthetics, editing flows, and engineering standards.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="p-5 rounded-xl bg-zinc-900/10 backdrop-blur-sm border border-zinc-800/50 flex items-start gap-4 hover:border-purple-500/20 transition-all duration-300 shadow-[0_0_30px_rgba(168,85,247,0.01)] hover:shadow-[0_0_30px_rgba(168,85,247,0.04)]"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-xs font-sans font-bold tracking-wider text-white uppercase mb-1">
                    Value Centric
                  </h4>
                  <p className="text-[11px] text-zinc-500 leading-normal">
                    Committed to crafting high-performance, memorable projects.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
