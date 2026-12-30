"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

// Helper function to generate a consistent pseudo-random number based on a seed
// This prevents hydration mismatches between server and client in Next.js
const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

export default function DissectingLogo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Grid configuration
  const rows = 8;
  const cols = 8;
  const pieces = Array.from({ length: rows * cols });

  // Main text animations
  const textOpacity = useTransform(scrollYProgress, [0.3, 0.7], [0, 1]);
  const textScale = useTransform(scrollYProgress, [0.3, 0.7], [0.8, 1]);

  return (
    <div ref={containerRef} className="relative h-[300vh] z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center perspective-[2000px]">
        
        {/* Background text that reveals as logo dissects */}
        <motion.div 
          style={{ 
            opacity: textOpacity,
            scale: textScale
          }} 
          className="absolute inset-0 flex flex-col items-center justify-center z-0 px-6 sm:px-12 text-center"
        >
          <div className="text-xs sm:text-base uppercase tracking-[0.4em] text-blue-400 font-semibold mb-4 sm:mb-6">
            NIRAI
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-2xl">
            Where Brands Become <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              Infrastructure
            </span>
          </h1>
          
          <div className="mt-6 text-zinc-300 text-xs sm:text-lg font-medium drop-shadow-md">
            Founded in 2023 &nbsp;•&nbsp; Built on execution &nbsp;•&nbsp; Engineered for scale
          </div>

          <p className="mt-4 sm:mt-8 text-zinc-400 leading-relaxed text-xs sm:text-lg max-w-2xl mx-auto hidden sm:block">
            Nirai is a strategic marketing and AI systems firm designed for businesses that intend to grow with precision.
          </p>
          
          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-6 pointer-events-auto">
            <Link href="/services">
              <button className="rounded-full bg-white text-black px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold shadow-xl transition-transform hover:scale-105">
                Services
              </button>
            </Link>
            <Link href="/automations">
              <button className="rounded-full border border-zinc-600 px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-white bg-black/40 backdrop-blur-md hover:border-zinc-300 transition-transform hover:scale-105">
                Automations
              </button>
            </Link>
          </div>
        </motion.div>

        {/* The Dissecting Logo */}
        <div className="relative w-[min(88vw,70vh)] max-w-[720px] aspect-square z-10 pointer-events-none shadow-[0_0_100px_rgba(0,0,0,0.5)]">
          {pieces.map((_, i) => {
            const row = Math.floor(i / cols);
            const col = i % cols;
            
            // Calculate center offsets for explosion effect
            const centerOffsetX = (col - (cols - 1) / 2) * 150;
            const centerOffsetY = (row - (rows - 1) / 2) * 150;
            
            // Use pseudo-randomness for consistent hydration
            const seed = i + 1;
            const randomZ = (pseudoRandom(seed) - 0.5) * 1500;
            const randomRotX = (pseudoRandom(seed + 1) - 0.5) * 360;
            const randomRotY = (pseudoRandom(seed + 2) - 0.5) * 360;
            const randomSpeedX = 1 + pseudoRandom(seed + 3) * 3;
            const randomSpeedY = 1 + pseudoRandom(seed + 4) * 3;
            
            // Transform logic tied to scroll progress
            const x = useTransform(scrollYProgress, [0, 0.8], [0, centerOffsetX * randomSpeedX]);
            const y = useTransform(scrollYProgress, [0, 0.8], [0, centerOffsetY * randomSpeedY]);
            const z = useTransform(scrollYProgress, [0, 0.8], [0, randomZ]);
            const rotateX = useTransform(scrollYProgress, [0, 0.8], [0, randomRotX]);
            const rotateY = useTransform(scrollYProgress, [0, 0.8], [0, randomRotY]);
            const opacity = useTransform(scrollYProgress, [0.6, 1], [1, 0]);

            return (
              <motion.div
                key={i}
                style={{
                  position: "absolute",
                  top: `${(row / rows) * 100}%`,
                  left: `${(col / cols) * 100}%`,
                  width: `${100 / cols}%`,
                  height: `${100 / rows}%`,
                  backgroundImage: "url(/hero-logo.jpg)",
                  backgroundSize: `${cols * 100}% ${rows * 100}%`,
                  backgroundPosition: `${(col / (cols - 1)) * 100}% ${(row / (rows - 1)) * 100}%`,
                  x,
                  y,
                  z,
                  rotateX,
                  rotateY,
                  opacity,
                  transformStyle: "preserve-3d",
                }}
                // Add a subtle border to hide minor gaps between slices
                className="border border-white/5"
              />
            );
          })}
        </div>

        {/* Scroll indicator */}
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none"
        >
          <span className="text-xs uppercase tracking-widest text-zinc-400 font-medium drop-shadow-lg">Scroll down</span>
          <div className="w-px h-8 bg-gradient-to-b from-zinc-400 to-transparent" />
        </motion.div>

      </div>
    </div>
  );
}
