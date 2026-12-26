"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { HIGHLIGHT_SLIDES, type HighlightSlide } from "@/data/product";
import { cn } from "@/lib/utils";

function SlideVisual({ slide }: { slide: HighlightSlide }) {
  if (slide.media === "pro") {
    return (
      <div className="relative h-64 w-full sm:h-full">
        <Image
          src="/images/airpods-pro-3-hero.jpg"
          alt="AirPods Pro 3 Active Noise Cancellation"
          fill
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-contain p-4"
        />
      </div>
    );
  }

  if (slide.media === "case") {
    return (
      <div className="relative h-64 w-full sm:h-full">
        <Image
          src="/images/airpods-hero.jpg"
          alt="AirPods Pro case and redesigned fit"
          fill
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-contain p-4"
        />
      </div>
    );
  }

  if (slide.media === "pulse") {
    return (
      <div className="flex h-64 w-full items-center justify-center sm:h-full">
        <div className="relative flex h-44 w-44 items-center justify-center">
          <motion.span
            animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full bg-rose-500/40"
          />
          <motion.span
            animate={{ scale: [1, 1.32], opacity: [0.65, 0] }}
            transition={{
              duration: 2,
              delay: 0.45,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="absolute inset-0 rounded-full bg-rose-500/35"
          />
          <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-rose-400/40 bg-zinc-900 shadow-2xl">
            <motion.span
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-3xl font-semibold text-rose-400"
            >
              72
            </motion.span>
            <span className="text-[11px] font-medium uppercase tracking-widest text-zinc-400">
              BPM
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (slide.media === "translate") {
    return (
      <div className="flex h-64 w-full flex-col items-center justify-center gap-3 px-6 sm:h-full">
        {[
          { lang: "English", text: "Hello, how are you?", delay: 0 },
          { lang: "Gujarati", text: "નમસ્તે, તમે કેમ છો?", delay: 0.25 },
          { lang: "Hindi", text: "नमस्ते, आप कैसे हैं?", delay: 0.5 },
        ].map((item) => (
          <motion.div
            key={item.lang}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: item.delay, duration: 0.55 }}
            className="flex w-full max-w-sm items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-sky-400">
              {item.lang}
            </span>
            <span className="text-sm font-medium text-white">{item.text}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-64 w-full items-center justify-center gap-2 sm:h-full">
      {[28, 52, 76, 44, 92, 60, 84, 38, 66, 30].map((height, idx) => (
        <motion.span
          key={idx}
          animate={{ scaleY: [0.35, 1, 0.45] }}
          transition={{
            duration: 1.4,
            delay: idx * 0.08,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ height }}
          className="w-2 origin-center rounded-full bg-gradient-to-t from-sky-500 to-cyan-200"
        />
      ))}
    </div>
  );
}

export function HighlightsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const activeSlide = HIGHLIGHT_SLIDES[activeIndex];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HIGHLIGHT_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  function handleSelect(index: number) {
    setActiveIndex(index);
    setAutoPlay(false);
  }

  function handlePrev() {
    setActiveIndex(
      (prev) => (prev - 1 + HIGHLIGHT_SLIDES.length) % HIGHLIGHT_SLIDES.length
    );
    setAutoPlay(false);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % HIGHLIGHT_SLIDES.length);
    setAutoPlay(false);
  }

  return (
    <section className="w-full bg-[#f5f5f7] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Highlights
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-5xl">
              Get the highlights.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-[#1d1d1f] transition-colors hover:bg-zinc-100"
          >
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                autoPlay ? "bg-[#0071e3]" : "bg-zinc-400"
              )}
            />
            {autoPlay ? "Auto-playing" : "Paused"}
          </button>
        </Reveal>

        <div className="relative">
          {/* Left / Right Manual Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous highlight"
            className="absolute top-1/2 left-2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#1d1d1f] shadow-md backdrop-blur transition-all hover:scale-105 hover:bg-white active:scale-95 md:-left-5"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-none stroke-current stroke-[2.2]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next highlight"
            className="absolute top-1/2 right-2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#1d1d1f] shadow-md backdrop-blur transition-all hover:scale-105 hover:bg-white active:scale-95 md:-right-5"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-none stroke-current stroke-[2.2]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className="relative overflow-hidden rounded-[2rem] shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 18, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.99 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "grid min-h-[420px] items-center gap-8 px-14 py-10 sm:p-12 lg:grid-cols-12",
                  activeSlide.theme === "dark"
                    ? "bg-zinc-950 text-white"
                    : "bg-[#f3f3f5] text-[#1d1d1f]"
                )}
              >
                <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                  <div>
                    <span
                      className={cn(
                        "inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider",
                        activeSlide.theme === "dark"
                          ? "bg-white/10 text-zinc-200"
                          : "bg-black/6 text-zinc-700"
                      )}
                    >
                      {activeSlide.tag}
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">
                      {activeSlide.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-4 max-w-lg text-sm leading-6 sm:text-base",
                        activeSlide.theme === "dark"
                          ? "text-zinc-300"
                          : "text-zinc-600"
                      )}
                    >
                      {activeSlide.description}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-semibold tracking-tight sm:text-5xl">
                      {activeSlide.stat}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-medium",
                        activeSlide.theme === "dark"
                          ? "text-zinc-400"
                          : "text-zinc-500"
                      )}
                    >
                      {activeSlide.statLabel}
                    </span>
                  </div>
                </div>

                <div className="h-full min-h-[260px] lg:col-span-6">
                  <SlideVisual slide={activeSlide} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Animated Dot Controls */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-black/6 px-4 py-2.5 backdrop-blur">
            {HIGHLIGHT_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleSelect(index)}
                  aria-label={`View slide ${slide.tag}`}
                  className="relative flex h-3 items-center justify-center"
                >
                  <motion.span
                    animate={{ width: isActive ? 28 : 8 }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className={cn(
                      "block h-2 rounded-full transition-colors",
                      isActive
                        ? "bg-[#1d1d1f]"
                        : "bg-zinc-400 hover:bg-zinc-600"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
