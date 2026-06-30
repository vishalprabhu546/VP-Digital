"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { Code, Monitor, Video, Sparkles } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "01",
    title: "WEB DEVELOPMENT",
    description: "Modern responsive websites and web applications engineered for speed, search optimization, and seamless usability.",
    icon: <Code className="w-6 h-6 text-purple-400" />,
    tags: ["React / Next.js", "Node.js", "API Integrations"],
  },
  {
    id: "02",
    title: "FRONTEND DEVELOPMENT",
    description: "Interactive interfaces built with modern technologies, utilizing fluid animations, state management, and semantic structures.",
    icon: <Monitor className="w-6 h-6 text-purple-400" />,
    tags: ["Tailwind CSS", "Framer Motion", "UI Architecture"],
  },
  {
    id: "03",
    title: "VIDEO EDITING",
    description: "Professional video editing and visual storytelling for brands, businesses, and creators, optimized for engagement and narrative flow.",
    icon: <Video className="w-6 h-6 text-purple-400" />,
    tags: ["CapCut", "Video Editing", "Visual Storytelling"],
  },
  {
    id: "04",
    title: "CREATIVE DIGITAL SOLUTIONS",
    description: "Holistic experiences combining visual design, interactive code, and clean layouts to help brands stand out.",
    icon: <Sparkles className="w-6 h-6 text-purple-400" />,
    tags: ["Digital Branding", "Creative Coding", "Interactive Design"],
  },
];

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  // Motion values to track normalized mouse position (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for 3D tilt rotations
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), { stiffness: 100, damping: 15 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), { stiffness: 100, damping: 15 });

  // Spotlight reflection coordinates springs
  const spotlightX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const spotlightY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  
  // Spotlight template strings
  const spotlightBg = useMotionTemplate`radial-gradient(circle 280px at ${spotlightX}px ${spotlightY}px, rgba(255, 255, 255, 0.05), transparent 75%)`;
  const borderBg = useMotionTemplate`radial-gradient(circle 180px at ${spotlightX}px ${spotlightY}px, rgba(168, 85, 247, 0.25), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relativeX = (e.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (e.clientY - rect.top) / rect.height - 0.5;
    
    mouseX.set(relativeX);
    mouseY.set(relativeY);
    
    spotlightX.set(e.clientX - rect.left);
    spotlightY.set(e.clientY - rect.top);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spotlightX.set(e.clientX - rect.left);
    spotlightY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    spotlightX.set(-300);
    spotlightY.set(-300);
  };

  // Position spotlight outside of the card bounds initially
  useEffect(() => {
    spotlightX.set(-300);
    spotlightY.set(-300);
  }, [spotlightX, spotlightY]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        // Constant Floating Idle Animation (very slow floating panel motion)
        animate={{
          y: [0, -7, 0],
        }}
        transition={{
          y: {
            repeat: Infinity,
            duration: 6.5,
            ease: "easeInOut",
            delay: index * 0.45,
          }
        }}
        className="group relative rounded-2xl p-6 sm:p-8 bg-[rgba(10,10,12,0.45)] backdrop-blur-xl border border-white/[0.06] hover:border-purple-500/30 transition-all duration-300 ease-out overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.02)] hover:shadow-[0_30px_60px_rgba(168,85,247,0.15),inset_0_0_15px_rgba(168,85,247,0.18)] cursor-pointer"
      >
        {/* Soft holographic back-glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.06),transparent_70%)] rounded-2xl pointer-events-none z-0 blur-xl animate-[pulse_5s_infinite_alternate]" />

        {/* Light Reflection Spotlight that follows the cursor */}
        <motion.div 
          style={{ background: spotlightBg }} 
          className="absolute inset-0 pointer-events-none z-0" 
        />

        {/* Continuous slow horizontal shimmer light sweep */}
        <motion.div
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 12,
            ease: "linear",
          }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent pointer-events-none -skew-x-12 z-0"
        />

        {/* Spotlight border accent glow */}
        <motion.div 
          style={{ background: borderBg }} 
          className="absolute inset-0 border border-transparent rounded-2xl pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Tech Corner Markings */}
        <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-zinc-700/40 group-hover:border-purple-500/80 rounded-tl-lg transition-colors duration-500 z-10" />
        <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-zinc-700/40 group-hover:border-purple-500/80 rounded-tr-lg transition-colors duration-500 z-10" />
        <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-zinc-700/40 group-hover:border-purple-500/80 rounded-bl-lg transition-colors duration-500 z-10" />
        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-zinc-700/40 group-hover:border-purple-500/80 rounded-br-lg transition-colors duration-500 z-10" />

        {/* Ambient background glows */}
        <div className="absolute -right-20 -top-20 w-44 h-44 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/12 transition-colors duration-700 pointer-events-none z-0" />
        <div className="absolute -left-20 -bottom-20 w-44 h-44 bg-blue-500/0 rounded-full blur-3xl group-hover:bg-blue-500/5 transition-colors duration-700 pointer-events-none z-0" />

        {/* Breathing glow border loop (continuous idle pulse) */}
        <div className="absolute inset-0 border border-white/5 rounded-2xl group-hover:border-transparent transition-colors duration-500 pointer-events-none z-10 animate-[pulse_4s_infinite]" />

        <div className="relative z-10" style={{ transform: "translateZ(35px)" }}>
          <div className="flex items-center justify-between mb-6">
            {/* Icon Frame with pulsing glow background & permanent soft glow border */}
            <div className="w-12 h-12 rounded-xl bg-zinc-950/80 border border-purple-500/15 shadow-[0_0_15px_rgba(168,85,247,0.1)] flex items-center justify-center relative overflow-hidden transition-all duration-500 group-hover:border-purple-500/50 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]">
              <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/10 group-hover:animate-pulse transition-colors duration-500 pointer-events-none" />
              <span className="relative z-10 transition-transform duration-500 group-hover:scale-110">
                {service.icon}
              </span>
            </div>
            {/* Glowing ID Label */}
            <span className="font-sans text-purple-400/40 drop-shadow-[0_0_4px_rgba(168,85,247,0.25)] group-hover:text-purple-400 group-hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.8)] transition-all duration-500 text-sm font-bold">
              {service.id}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase font-sans mb-3 transition-colors duration-500 group-hover:text-purple-100">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md transition-colors duration-500 group-hover:text-zinc-300">
            {service.description}
          </p>
        </div>

        {/* Tags block */}
        <div className="flex flex-wrap gap-2 mt-8 relative z-10" style={{ transform: "translateZ(25px)" }}>
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-[9px] font-sans font-semibold tracking-wider text-purple-300/50 bg-purple-950/10 border border-purple-500/10 group-hover:text-purple-300 group-hover:border-purple-500/30 group-hover:bg-purple-950/20 transition-all duration-500 uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative z-20 py-16 sm:py-24 px-4 sm:px-12 md:px-24 lg:px-32 scroll-mt-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-900 pb-12">
          <div className="flex flex-col gap-3">
            <span className="text-xs tracking-[0.25em] text-purple-400 font-sans font-bold uppercase">
              What I Offer
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase leading-[0.9] font-sans">
              FREELANCE <br className="hidden sm:inline" />
              SERVICES
            </h2>
          </div>
          <p className="text-zinc-500 text-sm max-w-sm font-sans tracking-wide">
            Delivering value through high-performance development, responsive frontend interfaces, and professional video editing.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
