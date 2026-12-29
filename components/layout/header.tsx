"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/logo";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Magnetic } from "@/components/motion/magnetic";
import { PRIMARY_NAV } from "@/constants/nav";
import { useScrollState } from "@/hooks/use-scroll-state";

/**
 * Premium sticky navbar (dark-only).
 * - Sticky + backdrop blur that deepens after scroll.
 * - Smooth height "shrink" animation on scroll (80px → compact).
 * - Nav links with a gradient underline that wipes in on hover.
 * - Animated gradient CTA: magnetic pull, sheen sweep, glow bloom.
 * - Responsive: full nav on ≥lg, MobileNav sheet below.
 */
export function Header() {
  const scrolled = useScrollState(24);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-[var(--vn-dur-std)] ease-vn",
        scrolled
          ? "border-b border-border bg-background/70 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
          : "border-b border-border bg-transparent backdrop-blur-0",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[var(--vn-container)] items-center justify-between px-[var(--vn-gutter)] transition-[height] duration-[var(--vn-dur-std)] ease-vn",
          scrolled ? "h-14" : "h-20",
        )}
      >
        {/* Logo shrinks slightly with the bar */}
        <span
          className={cn(
            "origin-left transition-transform duration-[var(--vn-dur-std)] ease-vn",
            scrolled ? "scale-95" : "scale-100",
          )}
        >
          <Logo />
        </span>

        {/* Desktop nav — gradient hover underline */}
        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-8"
          aria-label="Primary"
        >
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-cursor="hover"
              className="group relative py-1 text-[0.9rem] font-medium text-foreground transition-colors duration-[var(--vn-dur-micro)] ease-vn hover:text-heading"
            >
              {item.label}
              <span
                aria-hidden
                className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 rounded-full bg-[image:var(--vn-grad-brand)] transition-transform duration-[var(--vn-dur-std)] ease-vn group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        {/* Animated CTA (desktop) */}
        <div className="hidden lg:flex lg:items-center lg:gap-3">
          <WhatsAppFab compact />
          <Magnetic>
            <Link
              href="/#contact"
              data-cursor="hover"
              className="vn-border-beam group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[image:var(--vn-grad-brand)] px-5 py-2.5 text-[0.9rem] font-medium text-white shadow-[0_10px_30px_-12px_rgba(139,92,246,0.6)] transition-[box-shadow,transform] duration-[var(--vn-dur-std)] ease-vn hover:shadow-[0_18px_45px_-12px_rgba(139,92,246,0.85)]"
            >
              {/* Sheen sweep */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.35)_50%,transparent_75%)] transition-transform duration-700 ease-vn group-hover:translate-x-full"
              />
              <span className="relative">Get in touch</span>
              <ArrowUpRight
                aria-hidden
                className="relative size-4 transition-transform duration-[var(--vn-dur-micro)] ease-vn group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </Link>
          </Magnetic>
        </div>

        {/* Mobile trigger (responsive collapse) */}
        <div className="flex items-center gap-3 lg:hidden">
          <WhatsAppFab compact />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
