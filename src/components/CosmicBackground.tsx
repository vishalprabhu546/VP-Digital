"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();

  // Opacity fade-in transition based on scroll position.
  // Fades from 0 to 1 between scroll positions 1500px and 3200px to blend seamlessly.
  const bgOpacity = useTransform(scrollY, [1500, 3200], [0, 1]);

  // Parallax transforms for CSS-based nebula layers.
  // These translate nebulae on scroll for lightweight GPU-accelerated parallax.
  const nebulaY1 = useTransform(scrollY, [0, 10000], [0, -400]);
  const nebulaY2 = useTransform(scrollY, [0, 10000], [0, -200]);
  const nebulaY3 = useTransform(scrollY, [0, 10000], [0, -600]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;

    // Multi-layered star parameters for depth perception
    const starLayers = [
      {
        stars: Array.from({ length: isMobile ? 35 : 95 }, () => ({
          x: Math.random(),
          y: Math.random(),
          size: Math.random() * 0.5 + 0.3, // small distant stars
          opacity: Math.random() * 0.45 + 0.15,
        })),
        parallax: 0.03,
      },
      {
        stars: Array.from({ length: isMobile ? 20 : 55 }, () => ({
          x: Math.random(),
          y: Math.random(),
          size: Math.random() * 0.8 + 0.5, // mid-ground stars
          opacity: Math.random() * 0.55 + 0.25,
        })),
        parallax: 0.08,
      },
      {
        stars: Array.from({ length: isMobile ? 8 : 18 }, () => ({
          x: Math.random(),
          y: Math.random(),
          size: Math.random() * 1.3 + 0.7, // closer bright stars
          opacity: Math.random() * 0.65 + 0.4,
        })),
        parallax: 0.15,
      },
    ];

    // Generate floating galaxy dust / particles (drifting and scroll reactive)
    const dustParticles = Array.from({ length: isMobile ? 12 : 35 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.8 + 0.8, // 0.8px to 2.6px
      opacity: Math.random() * 0.2 + 0.05, // very subtle
      vx: (Math.random() - 0.5) * 0.03, // extremely slow horizontal drift
      vy: (Math.random() - 0.5) * 0.015, // vertical drift
      depth: Math.random() * 0.06 + 0.02, // parallax depth factor
      color: Math.random() > 0.6 ? "rgba(168, 85, 247, " : "rgba(255, 255, 255, ", // mix of purple and white
    }));

    // Shooting stars array
    let shootingStars: Array<{
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      opacity: number;
      life: number;
      maxLife: number;
      size: number;
    }> = [];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const render = () => {
      // Clear viewport-sized canvas
      ctx.clearRect(0, 0, width, height);

      // Fetch scroll position to apply parallax
      const scrollPos = window.scrollY;

      // Extremely slow horizontal drift time factor for stars
      const timeDrift = Date.now() * 0.0003;

      // Draw Star Layers (Scroll parallax + slow horizontal time drift)
      starLayers.forEach((layer) => {
        layer.stars.forEach((star) => {
          // Slow continuous horizontal movement
          const starX = (star.x * width + timeDrift * layer.parallax * 30) % width;
          const finalX = starX < 0 ? starX + width : starX;

          // Vertical scroll-based parallax
          const starY = (star.y * height - scrollPos * layer.parallax) % height;
          const finalY = starY < 0 ? starY + height : starY;

          ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
          ctx.beginPath();
          ctx.arc(finalX, finalY, star.size, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      // Draw Floating Galaxy Dust
      dustParticles.forEach((p) => {
        // Drift over time
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around boundaries
        if (p.x < 0) p.x = 1.0;
        if (p.x > 1.0) p.x = 0.0;
        if (p.y < 0) p.y = 1.0;
        if (p.y > 1.0) p.y = 0.0;

        // Combine Y drift with scroll parallax
        const dustY = (p.y * height - scrollPos * p.depth) % height;
        const finalY = dustY < 0 ? dustY + height : dustY;
        const finalX = p.x * width;

        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.beginPath();
        ctx.arc(finalX, finalY, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Spawn shooting stars occasionally (max 1 active at a time, lower probability)
      if (shootingStars.length < 1 && Math.random() < 0.0035) {
        shootingStars.push({
          x: Math.random() * width * 0.6 + width * 0.2, // keep centered slightly
          y: Math.random() * height * 0.2, // spawn in the top 20%
          length: Math.random() * 80 + 40,
          speed: Math.random() * 3.5 + 1.5, // slow cinematic speed
          angle: Math.PI / 6 + Math.random() * (Math.PI / 18), // diagonal down-left
          opacity: 0,
          life: 0,
          maxLife: Math.random() * 120 + 80,
          size: Math.random() * 1.1 + 0.5,
        });
      }

      // Draw and animate shooting stars
      shootingStars = shootingStars.filter((star) => {
        const dx = Math.cos(star.angle) * star.speed;
        const dy = Math.sin(star.angle) * star.speed;

        star.x -= dx;
        star.y += dy;
        star.life++;

        // Opacity transition points for soft fade-in/fade-out
        const fadeInEnd = star.maxLife * 0.25;
        const fadeOutStart = star.maxLife * 0.75;

        if (star.life < fadeInEnd) {
          star.opacity = star.life / fadeInEnd;
        } else if (star.life > fadeOutStart) {
          star.opacity = (star.maxLife - star.life) / (star.maxLife - fadeOutStart);
        } else {
          star.opacity = 1.0;
        }

        // Draw trail using gradient from transparent back-end to bright front-end
        const grad = ctx.createLinearGradient(
          star.x + dx * 8,
          star.y - dy * 8,
          star.x,
          star.y
        );
        grad.addColorStop(0, "rgba(168, 85, 247, 0)");
        grad.addColorStop(0.35, `rgba(168, 85, 247, ${star.opacity * 0.3})`);
        grad.addColorStop(0.7, `rgba(59, 130, 246, ${star.opacity * 0.6})`);
        grad.addColorStop(1.0, `rgba(255, 255, 255, ${star.opacity})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = star.size;
        ctx.lineCap = "round";
        if (!isMobile) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(168, 85, 247, 0.4)";
        }

        ctx.beginPath();
        ctx.moveTo(star.x + dx * 8, star.y - dy * 8);
        ctx.lineTo(star.x, star.y);
        ctx.stroke();

        if (!isMobile) {
          ctx.shadowBlur = 0; // reset shadow for other stars
        }

        return star.life < star.maxLife && star.x > -50 && star.y < height + 50;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <motion.div
      style={{ opacity: bgOpacity }}
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-[#08080a]"
    >
      {/* Cinematic Nebula Glow Gradients - Ultra Subtle */}
      <motion.div
        style={{ y: nebulaY1 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(168,85,247,0.06),transparent_50%)]"
      />
      <motion.div
        style={{ y: nebulaY2 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_55%,rgba(59,130,246,0.05),transparent_50%)]"
      />
      <motion.div
        style={{ y: nebulaY3 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_45%_85%,rgba(139,92,246,0.04),transparent_45%)]"
      />

      {/* Viewport-fixed Star Canvas */}
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-screen z-0" />
    </motion.div>
  );
}
