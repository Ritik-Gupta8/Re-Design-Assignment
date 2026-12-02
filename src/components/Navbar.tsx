"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { BRAND_INFO, PRIMARY_NAV, SECONDARY_NAV } from "@/data/brand";
import { CultreBoatEmblem } from "./BrandMarks";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const allNavItems = [...PRIMARY_NAV, ...SECONDARY_NAV];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#f5f2eb]/12 bg-[#16293d]/92 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Maritime emblem + Wordmark */}
          <Link
            href="/design"
            className="group inline-flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896]"
            aria-label={`${BRAND_INFO.name} — Return to Design portfolio`}
          >
            <CultreBoatEmblem />
            <span className="hidden border-l border-[#f5f2eb]/18 pl-3.5 sm:inline-flex sm:flex-col">
              <span className="text-xs font-medium tracking-[0.28em] text-[#f5f2eb] uppercase">
                {BRAND_INFO.name}
              </span>
              <span className="text-[10px] tracking-[0.16em] text-[#f5f2eb]/55 uppercase">
                Creative Studio
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            {allNavItems.map((item, idx) => {
              const isActive =
                item.implemented &&
                (pathname === item.href ||
                  (pathname === "/" && item.href === "/design"));

              const showDivider = idx === PRIMARY_NAV.length;

              return (
                <React.Fragment key={item.label}>
                  {showDivider && (
                    <span
                      className="h-4 w-px bg-[#f5f2eb]/18"
                      aria-hidden="true"
                    />
                  )}
                  {item.implemented ? (
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative py-2 text-xs tracking-[0.24em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896] ${
                        isActive
                          ? "font-medium text-[#f5f2eb]"
                          : "text-[#f5f2eb]/68 hover:text-[#f5f2eb]"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute right-0 bottom-0 left-0 h-px bg-[#d4b896] transition-transform duration-300 ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={item.note}
                      className="group inline-flex items-center gap-1 py-2 text-xs tracking-[0.24em] text-[#f5f2eb]/52 uppercase transition-colors hover:text-[#f5f2eb]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-3 w-3 opacity-55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#f5f2eb]/18 text-[#f5f2eb] transition-colors hover:border-[#f5f2eb]/45 hover:bg-[#f5f2eb]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
