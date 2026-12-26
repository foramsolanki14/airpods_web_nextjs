"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { AUDIO_MODES, type AudioMode } from "@/data/product";
import { cn } from "@/lib/utils";

function ModeVisualizer({ intensity }: { intensity: AudioMode["waveIntensity"] }) {
  const ringConfig: Record<
    AudioMode["waveIntensity"],
    { color: string; duration: number; count: number }
  > = {
    calm: { color: "border-zinc-900/20", duration: 4, count: 2 },
    adaptive: { color: "border-[#0071e3]/40", duration: 2.6, count: 3 },
    open: { color: "border-emerald-500/40", duration: 2.1, count: 4 },
    voice: { color: "border-indigo-500/40", duration: 1.8, count: 3 },
  };

  const cfg = ringConfig[intensity];

  return (
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
      {Array.from({ length: cfg.count }).map((_, i) => (
        <motion.span
          key={`${intensity}-${i}`}
          initial={{ scale: 0.45, opacity: 0.8 }}
          animate={{ scale: 1.45, opacity: 0 }}
          transition={{
            duration: cfg.duration,
            delay: (cfg.duration / cfg.count) * i,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className={cn(
            "absolute h-44 w-44 rounded-full border-2",
            cfg.color
          )}
        />
      ))}

      <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#1d1d1f] text-white shadow-2xl">
        <span className="text-[11px] font-medium uppercase tracking-widest text-zinc-400">
          Mode
        </span>
        <span className="mt-1 text-center text-xs font-semibold">
          {intensity === "calm"
            ? "Quiet"
            : intensity === "adaptive"
              ? "Adaptive"
              : intensity === "open"
                ? "Open"
                : "Voice"}
        </span>
      </div>
    </div>
  );
}

export function AudioModesSection() {
  const [selectedId, setSelectedId] = useState(AUDIO_MODES[0].id);
  const currentMode =
    AUDIO_MODES.find((mode) => mode.id === selectedId) ?? AUDIO_MODES[0];

  return (
    <section className="w-full bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Intelligent Listening
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-5xl">
            Tuned to every moment.
          </h2>
        </Reveal>

        {/* Spring-animated segmented mode tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 rounded-full border border-black/8 bg-[#f5f5f7] p-1.5 sm:mx-auto sm:w-fit">
          {AUDIO_MODES.map((mode) => {
            const active = mode.id === selectedId;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setSelectedId(mode.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  active ? "text-white" : "text-zinc-700 hover:text-zinc-950"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="audio-mode-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1d1d1f]"
                  />
                ) : null}
                <span className="relative z-10">{mode.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid items-center gap-10 rounded-[2rem] border border-black/6 bg-[#f5f5f7] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMode.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0071e3] shadow-sm">
                  {currentMode.suppression}
                </span>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-4xl">
                  {currentMode.headline}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-7 text-zinc-600">
                  {currentMode.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center lg:col-span-6">
            <ModeVisualizer intensity={currentMode.waveIntensity} />
          </div>
        </div>
      </div>
    </section>
  );
}
