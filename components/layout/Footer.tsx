import Link from "next/link";
import { MAIN_NAV_LINKS, SITE_CONFIG } from "@/constants/navigation";

export function Footer() {
  return (
    <footer className="border-t border-black/8 bg-[#f5f5f7] text-[#1d1d1f]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-tight">{SITE_CONFIG.name}</p>
          <p className="mt-1 text-xs text-zinc-500">
            Sound that moves with you. Experience premium wireless audio, designed for everyday life.          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          {MAIN_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-zinc-600 transition-colors hover:text-[#1d1d1f]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
