import Link from "next/link";
import { AudioModesSection } from "@/components/sections/AudioModesSection";
import { BatterySection } from "@/components/sections/BatterySection";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { LineupSection } from "@/components/sections/LineupSection";
import { ScrollProductReveal } from "@/components/sections/ScrollProductReveal";
import { Reveal } from "@/components/ui/Reveal";

const QUICK_LINKS = [
  {
    eyebrow: "Story",
    title: "About Us",
    description: "Learn about our brand mission, craft, and audio philosophy.",
    href: "/about",
  },
  {
    eyebrow: "Showcase",
    title: "Gallery",
    description: "Explore curated product highlights and studio collections.",
    href: "/gallery",
  },
  {
    eyebrow: "Support",
    title: "Contact Us",
    description: "Get in touch for support, orders, or partnership inquiries.",
    href: "/contact",
  },
];

export function HeroSection() {
  return (
    <>
      <HeroVideo />
      <HighlightsSection />
      <ScrollProductReveal />
      <AudioModesSection />
      <LineupSection />
      <BatterySection />

      {/* Explore More Bento */}
      <section className="w-full bg-[#f5f5f7] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Explore More
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-4xl">
              Discover AirPods Studio.
            </h2>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-3">
            {QUICK_LINKS.map((item, idx) => (
              <Reveal key={item.href} delay={idx * 0.08}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-black/6 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-[#1d1d1f]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-[#0071e3] transition-transform group-hover:translate-x-1">
                    Learn more &rarr;
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
