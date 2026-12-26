import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Designed for sound. Made for life. Discover our story, philosophy, and mission at AirPods Studio.",
};

const PHILOSOPHY = [
  {
    number: "01",
    title: "Simplicity",
    description: "Technology that works naturally and effortlessly.",
  },
  {
    number: "02",
    title: "Innovation",
    description: "Pushing the boundaries of wireless audio.",
  },
  {
    number: "03",
    title: "Design",
    description: "Every detail has a purpose.",
  },
  {
    number: "04",
    title: "Experience",
    description: "Sound that connects with your everyday life.",
  },
];

const SPECIAL_FEATURES = [
  {
    title: "Active Noise Cancellation",
    description: "Focus on what matters with immersive listening.",
    tag: "Silence",
  },
  {
    title: "Spatial Audio",
    description: "Experience sound from a new dimension.",
    tag: "360° Sound",
  },
  {
    title: "Effortless Connectivity",
    description: "Seamless connection across your devices.",
    tag: "Instant Sync",
  },
  {
    title: "All-Day Comfort",
    description: "Designed to fit naturally into your lifestyle.",
    tag: "Ergonomic Fit",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="w-full bg-[#f5f5f7] py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0071e3]">
              About Us
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-[#1d1d1f] sm:text-6xl">
              Designed for sound.
              <br />
              Made for life.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              At AirPods, we believe sound is more than just what you hear —
              it&apos;s how you experience the world. Our vision is to bring
              people closer to their music, conversations, and everyday moments
              through innovative audio technology.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative aspect-[990/624] w-full overflow-hidden rounded-[2rem] border border-black/6 bg-[#f3f3f5] shadow-lg">
              <Image
                src="/images/airpods-pro-3.jpg"
                alt="AirPods Pro 3"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-contain p-4"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="w-full bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto aspect-[9/16] max-h-[480px] w-full max-w-xs overflow-hidden rounded-[2rem] border border-black/8 bg-[#d1d1d1] shadow-xl">
              <Image
                src="/images/airpods-hero.jpg"
                alt="AirPods Pro charging case and earbuds"
                fill
                sizes="(max-width: 1024px) 80vw, 320px"
                className="animate-float-slow object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-5xl">
              Effortless by design.
            </h2>
            <p className="mt-6 text-base leading-8 text-zinc-700 sm:text-lg">
              We believe great technology should feel effortless. From the first
              moment you put on your AirPods, every detail is designed to
              deliver a seamless listening experience.
            </p>
            <p className="mt-4 text-base leading-8 text-zinc-600 sm:text-lg">
              Combining advanced audio engineering, intelligent features, and a
              minimal design philosophy, AirPods transform the way you listen,
              communicate, and connect.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="w-full bg-black py-20 text-white sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Our Philosophy
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Simplicity. Innovation. Experience.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.08}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-white/8"
              >
                <span className="text-xs font-semibold tracking-widest text-[#2997ff]">
                  {item.number}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes AirPods Special? */}
      <section className="w-full bg-[#f5f5f7] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
              Crafted Features
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-5xl">
              What Makes AirPods Special?
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {SPECIAL_FEATURES.map((feature, idx) => (
              <Reveal
                key={feature.title}
                delay={idx * 0.07}
                className="rounded-3xl border border-black/6 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="inline-block rounded-full bg-[#f5f5f7] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0071e3]">
                  {feature.tag}
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#1d1d1f]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-zinc-600">
                  {feature.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="w-full bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0071e3]">
              Our Mission
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#1d1d1f] sm:text-5xl">
              To make every listening moment extraordinary through thoughtful
              design, innovative technology, and exceptional sound experiences.
            </h2>
          </Reveal>
        </div>
      </section>

      {/* Experience the Difference CTA */}
      <section className="w-full bg-[#dedcdc] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-600">
              Experience the Difference
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-5xl">
              A world of sound.
              <br />A whole new perspective.
            </h2>
            <p className="mt-4 text-base font-medium text-zinc-700 sm:text-lg">
              Discover a better way to listen.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/gallery"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#0071e3] px-7 text-sm font-medium text-white transition-transform hover:scale-[1.03] hover:bg-[#0077ed]"
              >
                Explore Gallery
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full border border-black/15 bg-white px-7 text-sm font-medium text-[#1d1d1f] transition-colors hover:bg-zinc-100"
              >
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
