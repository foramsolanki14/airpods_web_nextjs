import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { GALLERY_ITEMS } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore our curated AirPods Pro 3 collection gallery.",
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
      <Reveal>
        <PageHeader
          eyebrow="Gallery"
          title="Product Collection"
          description="Explore AirPods Pro 3 highlights, studio shots, and acoustic technologies."
        />
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_ITEMS.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.06}>
            <article className="group h-full overflow-hidden rounded-3xl border border-black/6 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div
                className={`relative flex h-64 items-end overflow-hidden bg-gradient-to-br ${item.accent} p-5`}
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : null}
                <span className="relative z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-900 shadow-sm backdrop-blur">
                  {item.category}
                </span>
              </div>
              <div className="p-6">
                <h2 className="text-base font-semibold text-[#1d1d1f]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-zinc-600">
                  {item.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
