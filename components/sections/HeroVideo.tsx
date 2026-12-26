"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";

export function HeroVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.45]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -56]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-3.5rem)] w-full flex-col justify-end overflow-hidden bg-black"
    >
      {/* Full-screen 4K widescreen background video with scroll parallax */}
      <motion.div
        style={{ scale: videoScale, opacity: videoOpacity }}
        className="pointer-events-none absolute inset-0"
      >
        <video
          ref={videoRef}
          src="/videos/airpods.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-label="AirPods Pro 3 video showcase"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Subtle gradient overlay for crisp white typography */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15" />

      {/* Top-right Pause / Play control */}
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause video" : "Play video"}
        className="absolute top-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-black/65 sm:top-8 sm:right-8"
      >
        {isPlaying ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="ml-0.5 h-4 w-4 fill-current"
          >
            <path d="M6 4l15 8-15 8V4z" />
          </svg>
        )}
      </motion.button>

      {/* Bottom animated overlay content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pt-32 pb-12 sm:flex-row sm:items-end sm:justify-between sm:px-12 sm:pb-14"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg font-semibold tracking-tight text-white/95 sm:text-2xl"
          >
            AirPods Pro 3
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1 text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[60px]"
          >
            The world&apos;s best in-ear
            <br />
            Active Noise Cancellation.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-sm font-medium text-white/85 sm:text-base"
          >
            Up to 2x more than AirPods Pro 2. Built for pure immersion.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex w-fit items-center gap-4 rounded-full border border-white/20 bg-white/88 py-2 pr-2 pl-5 shadow-xl backdrop-blur-md"
        >
          <span className="text-sm font-medium text-zinc-900">₹27,900.00*</span>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#0071e3] px-5 py-2 text-sm font-medium text-white transition-all hover:scale-[1.03] hover:bg-[#0077ed] active:scale-[0.98]"
          >
            Buy
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
