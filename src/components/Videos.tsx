"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";

interface VideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  aspectRatioLabel: string;
  description: string;
  previewUrl: string;
  videoUrl: string;
  previewStartOffset?: number;
}

const VIDEOS_DATA: VideoItem[] = [
  {
    id: "01",
    title: "CINEMATIC MODEL SHOOT",
    category: "MODEL SHOOT / VISUAL STORYTELLING",
    duration: "1:45",
    aspectRatioLabel: "16:9 / 4K UHD",
    description: "Sleek and dynamic model presentation featuring high-fashion aesthetic, synchronized visual beats, and premium color grading.",
    previewUrl: "/videos/preview_01.mp4",
    videoUrl: "/videos/full_01.mp4",
  },
  {
    id: "02",
    title: "DYNAMIC MOTION GRAPHICS",
    category: "MOTION DESIGN / AFTER EFFECTS",
    duration: "1:20",
    aspectRatioLabel: "16:9 / 1080P",
    description: "Energetic advertising video utilizing premium kinetic typography, custom logo animations, and complex motion curves.",
    previewUrl: "/videos/preview_02.mp4",
    videoUrl: "/videos/full_02.mp4",
  },
  {
    id: "03",
    title: "CREATIVE SHOWCASE VIDEO",
    category: "PROMOTIONAL / CREATIVE EDITS",
    duration: "2:15",
    aspectRatioLabel: "16:9 / 1080P",
    description: "Sleek portfolio animation demonstrating fluid video sequences, smooth pacing, and immersive brand presentation.",
    previewUrl: "/videos/preview_03.mp4",
    videoUrl: "/videos/full_03.mp4",
  },
  {
    id: "04",
    title: "CREATIVE PRODUCTION REEL",
    category: "PRODUCTION / CINEMATIC CLIPS",
    duration: "0:19",
    aspectRatioLabel: "16:9 / 720P HD",
    description: "Energetic creative compilation highlights showcasing fluid motion pacing, dynamic edits, and immersive music sync.",
    previewUrl: "/videos/1000291866.mp4",
    videoUrl: "/videos/1000291866.mp4",
    previewStartOffset: 2,
  },
];

function VideoCard({ video, index, onPlay }: { video: VideoItem; index: number; onPlay: (url: string) => void }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (isHovered) {
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.log("Hover play check:", err);
        });
      }
    } else {
      videoEl.pause();
      videoEl.currentTime = video.previewStartOffset || 0;
    }
  }, [isHovered, video.previewStartOffset]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      onClick={() => onPlay(video.videoUrl)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col justify-between cursor-pointer"
    >
      {/* Widescreen Video Frame Container */}
      <div className="relative aspect-video w-full rounded-xl bg-zinc-900/10 backdrop-blur-md border border-zinc-800/80 overflow-hidden flex items-center justify-center group-hover:border-purple-500/30 transition-all duration-500 shadow-[0_0_30px_rgba(168,85,247,0.01)] group-hover:shadow-[0_0_40px_rgba(168,85,247,0.06)]">
        {/* Dot Matrix Grid Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#1c1917_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-20 z-10 pointer-events-none" />
        
        {/* Visual camera crop frame markings */}
        <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-zinc-800 group-hover:border-purple-500/40 transition-colors z-10 pointer-events-none" />
        <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-zinc-800 group-hover:border-purple-500/40 transition-colors z-10 pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-zinc-800 group-hover:border-purple-500/40 transition-colors z-10 pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-zinc-800 group-hover:border-purple-500/40 transition-colors z-10 pointer-events-none" />
        
        {/* Top status bar representing camera UI */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 font-sans font-bold text-[8px] text-zinc-600 tracking-wider z-10 pointer-events-none">
          <span className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${isHovered ? 'bg-red-500 animate-pulse' : 'bg-zinc-700'}`} />
          <span>{isHovered ? 'RECORDING' : 'STANDBY'}</span>
          <span className="text-zinc-850 px-1">|</span>
          <span>{video.aspectRatioLabel}</span>
        </div>

        {/* Background decorative gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-950/10 via-transparent to-transparent opacity-30 group-hover:opacity-60 transition-opacity duration-500 z-0 pointer-events-none" />

        {/* Video Player showing the video itself directly, optimized for native loop */}
        <video
          ref={videoRef}
          src={video.previewUrl}
          loop
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={(e) => {
            if (video.previewStartOffset) {
              e.currentTarget.currentTime = video.previewStartOffset;
            }
          }}
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
        />

        {/* Central Play Button Capsule */}
        <motion.div 
          className="z-10 w-14 h-14 rounded-full bg-zinc-900/90 border border-zinc-800/80 group-hover:border-purple-500/50 flex items-center justify-center shadow-lg group-hover:shadow-purple-500/5 group-hover:bg-purple-950/50 group-hover:text-purple-400 text-zinc-400 transition-all duration-500"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
        >
          <Play className="w-5 h-5 ml-0.5 fill-current" />
        </motion.div>
        
        {/* Overlay Screen Static line on hover */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-white/5 opacity-0 group-hover:opacity-100 group-hover:animate-scanline pointer-events-none z-10" />
      </div>

      {/* Text Info */}
      <div className="mt-5 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-sans font-bold tracking-widest text-purple-400 uppercase">
            {video.category}
          </span>
        </div>
        <h3 className="text-lg font-black text-white tracking-tight group-hover:text-purple-300 transition-colors uppercase font-sans">
          {video.title}
        </h3>
        <p className="text-xs text-zinc-400 leading-relaxed font-sans">
          {video.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Videos() {
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  // Prevent scroll when video modal is open
  useEffect(() => {
    if (activeVideoUrl) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeVideoUrl]);

  return (
    <section id="videos" className="relative z-20 py-16 sm:py-24 px-4 sm:px-12 md:px-24 lg:px-32 scroll-mt-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-900 pb-12">
          <div className="flex flex-col gap-3">
            <span className="text-xs tracking-[0.25em] text-purple-400 font-sans font-bold uppercase">
              Creative Edits
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase leading-[0.9] font-sans">
              VIDEO EDITING <br className="hidden sm:inline" />
              WORK
            </h2>
          </div>
          <p className="text-zinc-500 text-sm max-w-sm font-sans tracking-wide">
            Professional video edits, cinematic storytelling, and engaging visual content for brands and creators.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {VIDEOS_DATA.map((video, index) => (
            <VideoCard key={video.id} video={video} index={index} onPlay={setActiveVideoUrl} />
          ))}

          {/* Empty placeholder cards for the second row */}
          {[1, 2].map((num) => (
            <motion.div
              key={`empty-${num}`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 0.4, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (num + 3) * 0.12 }}
              className="flex flex-col justify-between select-none cursor-default opacity-40 hover:opacity-60 transition-opacity duration-550"
            >
              {/* Widescreen Video Frame Container (Empty/Dashed) */}
              <div className="relative aspect-video w-full rounded-xl bg-zinc-950/10 backdrop-blur-md border border-dashed border-zinc-800/80 overflow-hidden flex flex-col items-center justify-center p-6 gap-2">
                {/* Dot Matrix Grid Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(#1c1917_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
                
                {/* Visual camera crop frame markings */}
                <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-zinc-850 pointer-events-none" />
                <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-zinc-855 pointer-events-none" />
                <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-zinc-850 pointer-events-none" />
                <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-zinc-855 pointer-events-none" />

                <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-zinc-500 uppercase">
                  SLOT 0{num + 4} / VACANT
                </span>
                <span className="text-[9px] font-sans font-medium text-zinc-600 tracking-wider">
                  COMING SOON
                </span>
              </div>

              {/* Text Info */}
              <div className="mt-5 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-sans font-bold tracking-widest text-zinc-600 uppercase">
                    RESERVED
                  </span>
                </div>
                <h3 className="text-lg font-black text-zinc-700 tracking-tight uppercase font-sans">
                  PROJECT IN QUEUE
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                  Next creative production slot reserved for upcoming brand campaign or motion project.
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram Link CTA */}
        <div className="flex flex-col items-center justify-center mt-16 border-t border-zinc-900/50 pt-12 gap-4">
          <p className="text-zinc-500 text-xs sm:text-sm font-sans tracking-[0.15em] uppercase font-semibold text-center">
            Want to see more of my creative cuts?
          </p>
          <motion.a
            href="https://www.instagram.com/__vishalprabhu546__/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative flex items-center gap-3 px-8 py-4 rounded-xl bg-zinc-950/40 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/60 transition-all duration-500 overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.02)] hover:shadow-[0_0_40px_rgba(168,85,247,0.12)] cursor-pointer"
          >
            {/* Subtle internal sliding light flare */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            
            {/* Pulsing glow point in the corner */}
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-purple-500/40 rounded-tr" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-purple-500/40 rounded-bl" />

            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-purple-400 group-hover:text-purple-300 transition-colors duration-300">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span className="text-white font-sans text-xs sm:text-sm font-black tracking-widest uppercase group-hover:text-purple-200 transition-colors duration-300">
              VISIT MY INSTAGRAM FOR MORE EDITS
            </span>
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform duration-300">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </motion.a>
        </div>
      </div>

      {/* Lightbox Modal Overlay for video playback */}
      <AnimatePresence>
        {activeVideoUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 cursor-default"
          >
            {/* Click backdrop to close */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setActiveVideoUrl(null)} />

            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-5xl aspect-video rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.25)] flex items-center justify-center z-10"
            >
              {/* Close Button */}
              <button 
                onClick={() => setActiveVideoUrl(null)}
                className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-zinc-900/80 border border-zinc-800 hover:border-purple-500/50 hover:bg-purple-950/20 text-zinc-400 hover:text-white transition-all duration-300 flex items-center justify-center cursor-pointer shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <video 
                src={activeVideoUrl} 
                controls 
                autoPlay 
                playsInline
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
