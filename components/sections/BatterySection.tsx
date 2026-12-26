"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { BATTERY_SPECS } from "@/data/product";

export function BatterySection() {
  return (
    <section className="w-full bg-[#dedcdc] py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto aspect-[9/16] max-h-[520px] w-full max-w-xs overflow-hidden rounded-[2rem] border border-black/10 bg-[#d1d1d1] shadow-2xl">
            <Image
              src="/images/airpods-hero.jpg"
              alt="AirPods Pro MagSafe Charging Case"
              fill
              sizes="(max-width: 1024px) 80vw, 320px"
              className="animate-float-slow object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600">
              Power &amp; Case
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-5xl">
              Built to last through every playlist.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-700">
              The MagSafe Charging Case (USB-C) brings Precision Finding with the
              U2 chip, a built-in speaker, lanyard loop, and IP57 durability.
            </p>
          </Reveal>

          <div className="mt-10 space-y-6">
            {BATTERY_SPECS.map((spec, idx) => (
              <Reveal key={spec.label} delay={idx * 0.08}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-[#1d1d1f]">
                    {spec.label}
                  </span>
                  <span className="text-lg font-semibold text-[#0071e3]">
                    {spec.value}
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: spec.percent / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full origin-left rounded-full bg-gradient-to-r from-[#1d1d1f] to-[#0071e3]"
                  />
                </div>
                <p className="mt-1.5 text-xs text-zinc-600">{spec.detail}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#0071e3] px-6 text-sm font-medium text-white transition-transform hover:scale-[1.03] hover:bg-[#0077ed]"
            >
              Order Now — ₹27,900
            </Link>
            <Link
              href="/gallery"
              className="inline-flex h-11 items-center justify-center rounded-full border border-black/15 bg-white px-6 text-sm font-medium text-[#1d1d1f] transition-colors hover:bg-zinc-100"
            >
              View Gallery
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
