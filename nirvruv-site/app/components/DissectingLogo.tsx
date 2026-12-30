"use client";

import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

interface DissectingTileProps {
  index: number;
  rows: number;
  cols: number;
  scrollYProgress: MotionValue<number>;
}

function DissectingTile({
  index,
  rows,
  cols,
  scrollYProgress,
}: DissectingTileProps) {
  const row = Math.floor(index / cols);
  const col = index % cols;

  const centerOffsetX = (col - (cols - 1) / 2) * 150;
  const centerOffsetY = (row - (rows - 1) / 2) * 150;

  const seed = index + 1;
  const randomZ = (pseudoRandom(seed) - 0.5) * 1500;
  const randomRotX = (pseudoRandom(seed + 1) - 0.5) * 360;
  const randomRotY = (pseudoRandom(seed + 2) - 0.5) * 360;
  const randomSpeedX = 1 + pseudoRandom(seed + 3) * 3;
  const randomSpeedY = 1 + pseudoRandom(seed + 4) * 3;

  const x = useTransform(
    scrollYProgress,
    [0, 0.8],
    [0, centerOffsetX * randomSpeedX]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.8],
    [0, centerOffsetY * randomSpeedY]
  );
  const z = useTransform(scrollYProgress, [0, 0.8], [0, randomZ]);
  const rotateX = useTransform(scrollYProgress, [0, 0.8], [0, randomRotX]);
  const rotateY = useTransform(scrollYProgress, [0, 0.8], [0, randomRotY]);
  const opacity = useTransform(scrollYProgress, [0.6, 1], [1, 0]);

  return (
    <motion.div
      style={{
        position: "absolute",
        top: `${(row / rows) * 100}%`,
        left: `${(col / cols) * 100}%`,
        width: `${100 / cols}%`,
        height: `${100 / rows}%`,
        backgroundImage: "url(/hero-logo.jpg?v=3)",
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
    />
  );
}

export default function DissectingLogo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const rows = 8;
  const cols = 8;
  const pieces = Array.from({ length: rows * cols }, (_, index) => index);

  const textOpacity = useTransform(scrollYProgress, [0.3, 0.7], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.3, 0.7], [28, 0]);
  const logoBackdropOpacity = useTransform(scrollYProgress, [0.4, 0.85], [1, 0]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-[280vh] z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center perspective-[2000px]">
        {/* Pure black studio backdrop behind initial logo so edges dissolve smoothly */}
        <motion.div
          style={{ opacity: logoBackdropOpacity }}
          className="absolute inset-0 bg-black pointer-events-none z-0"
          aria-hidden="true"
        />

        {/* Editorial hero copy revealed as logo dissects */}
        <motion.div
          style={{
            opacity: textOpacity,
            y: textY,
          }}
          className="relative z-0 w-full max-w-[1280px] mx-auto px-6 md:px-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-8 text-left">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#22C3E6] mb-6">
                NIRAI / Growth Systems
              </p>
              <h1 className="text-[clamp(2.85rem,6.4vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#EDF1F5]">
                Where Brands
                <br />
                Become Infrastructure.
              </h1>
              <p className="mt-8 font-mono text-xs sm:text-sm text-[#6C7889] tracking-[0.12em] uppercase">
                Founded 2023 &nbsp;/&nbsp; Execution &nbsp;/&nbsp; Precision Scale
              </p>
            </div>

            <div className="lg:col-span-4 text-left space-y-8">
              <p className="text-base sm:text-lg leading-relaxed text-[#9AA6B6] font-normal">
                Nirai is a strategic marketing and AI systems firm built for
                businesses that treat growth as engineered architecture—not
                temporary spikes.
              </p>

              <div className="flex flex-wrap items-center gap-7 pointer-events-auto">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-3 rounded-[2px] bg-[#E5944E] text-[#080A0F] px-7 py-3.5 text-sm font-medium transition-colors hover:bg-[#F0A35E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5944E]"
                >
                  <span>Explore services</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="square"
                    />
                  </svg>
                </Link>

                <Link
                  href="/automations"
                  className="inline-flex items-center gap-2 text-sm font-normal text-[#9AA6B6] hover:text-[#EDF1F5] transition-colors"
                >
                  <span>View automations</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="square"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dissecting Logo */}
        <div
          className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="relative w-[min(88vw,70vh)] max-w-[700px] aspect-square"
            style={{ transformStyle: "preserve-3d" }}
          >
            {pieces.map((index) => (
              <DissectingTile
                key={index}
                index={index}
                rows={rows}
                cols={cols}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>

        {/* Left-anchored scroll indicator */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="absolute bottom-8 left-6 md:left-12 flex items-center gap-3 z-20 pointer-events-none"
        >
          <div className="w-6 h-px bg-[#6C7889]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8D97A3]">
            Scroll to dissect
          </span>
        </motion.div>
      </div>
    </div>
  );
}
