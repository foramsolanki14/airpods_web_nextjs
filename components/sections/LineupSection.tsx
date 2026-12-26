"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import {
  PRODUCT_FILTERS,
  PRODUCT_LINEUP,
  type ProductCategory,
  type ProductItem,
} from "@/data/product";
import { cn } from "@/lib/utils";

export function LineupSection() {
  const [filter, setFilter] = useState<ProductCategory>("all");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const visibleProducts =
    filter === "all"
      ? PRODUCT_LINEUP
      : PRODUCT_LINEUP.filter((item) => item.category === filter);

  return (
    <section id="lineup" className="w-full bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Complete Lineup
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-5xl">
              Which AirPods or EarPods
              <br className="hidden sm:block" /> are right for you?
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-zinc-600">
            Explore AirPods Pro 3, AirPods 4 Pro – Active Noise Cancellation,
            AirPods Pro 2, AirPods 4, AirPods Max, and EarPods (Lightning
            Connector).
          </p>
        </Reveal>

        {/* Animated category filters */}
        <div className="mt-10 flex flex-wrap gap-2 rounded-full border border-black/8 bg-[#f5f5f7] p-1.5 sm:w-fit">
          {PRODUCT_FILTERS.map((tab) => {
            const active = tab.id === filter;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  active ? "text-white" : "text-zinc-700 hover:text-zinc-950"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="lineup-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1d1d1f]"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Product cards grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/8 bg-[#f5f5f7] shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div
                  className={cn(
                    "relative h-64 w-full overflow-hidden",
                    item.surfaceClass
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={cn(
                      "absolute top-4 left-4 z-10 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur",
                      item.dark
                        ? "bg-white/15 text-white"
                        : "bg-white/85 text-zinc-900"
                    )}
                  >
                    {item.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-[#1d1d1f]">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-sm font-semibold text-[#0071e3]">
                      {item.price}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-medium text-zinc-500">
                    {item.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-zinc-700">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700">
                      {item.connection}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700">
                      {item.battery}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700">
                      {item.resistance}
                    </span>
                  </div>

                  <div className="mt-auto flex items-center gap-3 pt-6">
                    <Link
                      href="/contact"
                      className="inline-flex h-9 items-center justify-center rounded-full bg-[#0071e3] px-4 text-xs font-medium text-white transition-colors hover:bg-[#0077ed]"
                    >
                      Buy
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className="inline-flex h-9 items-center justify-center rounded-full border border-black/15 bg-white px-4 text-xs font-medium text-[#1d1d1f] transition-colors hover:bg-zinc-100"
                    >
                      Full Specs
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full description & specs modal */}
      <AnimatePresence>
        {selectedProduct ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-modal-title"
              className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <div
                className={cn(
                  "relative h-56 w-full",
                  selectedProduct.surfaceClass
                )}
              >
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  sizes="512px"
                  className="object-contain p-4"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close specifications"
                  className={cn(
                    "absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm backdrop-blur transition-colors",
                    selectedProduct.dark
                      ? "bg-white/20 text-white hover:bg-white/30"
                      : "bg-black/15 text-zinc-900 hover:bg-black/25"
                  )}
                >
                  ✕
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                      {selectedProduct.badge}
                    </p>
                    <h3
                      id="product-modal-title"
                      className="mt-1 text-2xl font-semibold tracking-tight text-[#1d1d1f]"
                    >
                      {selectedProduct.name}
                    </h3>
                  </div>
                  <span className="shrink-0 text-lg font-semibold text-[#1d1d1f]">
                    {selectedProduct.price}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {selectedProduct.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-black/8 pt-5">
                  {selectedProduct.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-zinc-800"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071e3]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="h-10 rounded-full border border-black/15 px-5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
                  >
                    Close
                  </button>
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center justify-center rounded-full bg-[#0071e3] px-5 text-xs font-medium text-white transition-colors hover:bg-[#0077ed]"
                  >
                    Order Inquiry
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
