"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { TECH_BADGES } from "@/data/product";

export function ScrollProductReveal() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.84, 1.06, 0.94]);
  const imageY = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const glowOpacity = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.2, 0.75, 0.25]);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-black py-24 text-white sm:py-32"
    >
      {/* Ambient radial glow */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#0071e3]/35 via-cyan-400/20 to-white/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400">
            Audio Performance
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Sound that bends around you.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            Powered by the Apple H2 chip and a custom high-excursion driver,
            AirPods Pro 3 deliver crisp highs, deep rich bass, and 4× more noise
            cancellation than the original AirPods Pro.
          </p>
        </Reveal>

        {/* Scroll-linked floating product showcase */}
        <div className="my-14 flex items-center justify-center sm:my-20">
          <motion.div
            style={{ scale: imageScale, y: imageY }}
            className="relative aspect-[990/624] w-full max-w-[780px] overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#f3f3f5] to-[#e9e9ec] shadow-[0_40px_120px_-20px_rgba(0,113,227,0.35)]"
          >
            <Image
              src="/images/airpods-pro-3-hero.jpg"
              alt="AirPods Pro 3 acoustic architecture"
              fill
              sizes="(max-width: 1024px) 100vw, 780px"
              className="object-contain p-4"
            />
          </motion.div>
        </div>

        {/* Staggered specs strip */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_BADGES.map((badge, index) => (
            <Reveal
              key={badge.value}
              delay={index * 0.08}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-7 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-white/8"
            >
              <p className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-4xl font-semibold tracking-tight text-transparent">
                {badge.value}
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
                {badge.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
