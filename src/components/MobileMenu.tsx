"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import {
  BRAND_INFO,
  PRIMARY_NAV,
  SECONDARY_NAV,
  SOCIAL_CHANNELS,
} from "@/data/brand";
import { CultreBoatEmblem } from "./BrandMarks";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#15273a] px-6 py-5 text-[#f5f2eb] md:hidden"
    >
      {/* Top row echoing original Cultre Boat overlay header */}
      <div className="flex h-12 items-center justify-between">
        <Link
          href="/design"
          onClick={onClose}
          className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896]"
          aria-label="Cultre Boat — Design"
        >
          <CultreBoatEmblem />
        </Link>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center border border-[#f5f2eb]/20 text-[#f5f2eb] transition-colors hover:border-[#f5f2eb]/50 hover:bg-[#f5f2eb]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896]"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Centered primary and secondary links */}
      <nav
        aria-label="Mobile menu"
        className="flex flex-col items-center justify-center gap-8 py-8 text-center"
      >
        <div className="flex flex-col items-center gap-5">
          {PRIMARY_NAV.map((item) => {
            const isActive =
              item.implemented &&
              (pathname === item.href ||
                (pathname === "/" && item.href === "/design"));

            if (item.implemented) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={`font-serif text-3xl tracking-[0.22em] uppercase transition-colors ${
                    isActive
                      ? "text-[#f5f2eb] underline decoration-[#d4b896] decoration-1 underline-offset-8"
                      : "text-[#f5f2eb]/75 hover:text-[#f5f2eb]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                title={item.note}
                className="group inline-flex items-center gap-2 font-serif text-3xl tracking-[0.22em] text-[#f5f2eb]/50 uppercase transition-colors hover:text-[#f5f2eb]/85"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            );
          })}
        </div>

        <div className="h-px w-12 bg-[#f5f2eb]/15" aria-hidden="true" />

        <div className="flex flex-col items-center gap-3.5">
          {SECONDARY_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              title={item.note}
              className="group inline-flex items-center gap-1.5 text-sm tracking-[0.26em] text-[#f5f2eb]/65 uppercase transition-colors hover:text-[#f5f2eb]"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          ))}
        </div>

        <p className="max-w-xs text-[11px] leading-relaxed tracking-wider text-[#f5f2eb]/45">
          Design &amp; Social are redesigned in this showcase. PR, About, and
          Contact link to the original Cultre Boat site.
        </p>
      </nav>

      {/* Bottom social bar matching original menu */}
      <div className="flex flex-col items-center gap-3 border-t border-[#f5f2eb]/12 pt-5">
        <div className="flex flex-wrap items-center justify-center gap-6">
          {SOCIAL_CHANNELS.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] tracking-[0.24em] text-[#f5f2eb]/65 uppercase transition-colors hover:text-[#f5f2eb]"
            >
              {channel.label}
            </a>
          ))}
        </div>
        <p className="text-[11px] tracking-[0.18em] text-[#f5f2eb]/40 uppercase">
          {BRAND_INFO.location}
        </p>
      </div>
    </div>
  );
}
