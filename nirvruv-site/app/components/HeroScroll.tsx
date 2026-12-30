"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const handleLoadedMetadata = () => {
      setDuration(videoEl.duration);
    };
    if (videoEl.readyState >= 1) {
      handleLoadedMetadata();
    }
    videoEl.addEventListener("loadedmetadata", handleLoadedMetadata);
    return () => {
      videoEl.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, []);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      if (videoRef.current && duration > 0) {
        requestAnimationFrame(() => {
          if (videoRef.current) {
            videoRef.current.currentTime = latest * duration;
          }
        });
      }
    });
  }, [scrollYProgress, duration]);

  const textOpacity = useTransform(scrollYProgress, [0.05, 0.4], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.05, 0.4], [40, 0]);

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const videoOpacity = useTransform(scrollYProgress, [0.7, 1], [0.5, 0]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-[280vh] bg-[#080A0F]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        <motion.div
          style={{ scale: videoScale, opacity: videoOpacity }}
          className="absolute inset-0 w-full h-full -z-10"
        >
          <video
            ref={videoRef}
            src="https://cdn.pixabay.com/video/2021/08/04/83863-584758782_large.mp4"
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#080A0F]/65" />
        </motion.div>

        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end"
        >
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#22C3E6] mb-6">
              NIRAI / Growth Systems
            </p>
            <h1 className="text-[clamp(2.85rem,6.4vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#EDF1F5]">
              Where Brands
              <br />
              Become Infrastructure.
            </h1>
            <p className="mt-8 font-mono text-xs text-[#6C7889] uppercase tracking-[0.16em]">
              Founded 2023 / Built on execution / Engineered for scale
            </p>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <p className="text-base leading-relaxed text-[#9AA6B6]">
              Nirai is a strategic marketing and AI systems firm designed for
              businesses that intend to grow with precision.
            </p>

            <div className="flex flex-wrap items-center gap-7">
              <Link
                href="/services"
                className="inline-flex items-center gap-3 rounded-[2px] bg-[#E5944E] text-[#080A0F] px-7 py-3.5 text-sm font-medium hover:bg-[#F0A35E] transition-colors"
              >
                <span>Services</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                </svg>
              </Link>

              <Link
                href="/automations"
                className="inline-flex items-center gap-2 text-sm text-[#9AA6B6] hover:text-[#EDF1F5] transition-colors"
              >
                <span>Automations</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                </svg>
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="absolute bottom-8 left-6 md:left-12 flex items-center gap-3 pointer-events-none"
        >
          <div className="w-6 h-px bg-[#6C7889]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8D97A3]">
            Scroll to explore
          </span>
        </motion.div>
      </div>
    </div>
  );
}
