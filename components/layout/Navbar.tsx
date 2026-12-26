"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MAIN_NAV_LINKS, SITE_CONFIG } from "@/constants/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 border-b border-black/8 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[#1d1d1f]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-current"
          >
            <circle cx="8" cy="9" r="4" />
            <rect x="6.5" y="11" width="3" height="9" rx="1.5" />
            <circle cx="16" cy="9" r="4" />
            <rect x="14.5" y="11" width="3" height="9" rx="1.5" />
          </svg>
          <span>{SITE_CONFIG.name}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {MAIN_NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors",
                  isActive
                    ? "text-white"
                    : "text-zinc-700 hover:text-zinc-950"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1d1d1f]"
                  />
                ) : null}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="rounded-full bg-[#0071e3] px-4 py-1 text-xs font-medium text-white transition-colors hover:bg-[#0077ed]"
          >
            Buy
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-sm text-zinc-900 md:hidden"
        >
          <span className="sr-only">Menu</span>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#1d1d1f] via-[#0071e3] to-[#1d1d1f]"
      />

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-black/8 bg-white/95 px-6 py-3 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {MAIN_NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#1d1d1f] text-white"
                        : "text-zinc-700 hover:bg-black/5"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
