import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  BRAND_INFO,
  PRIMARY_NAV,
  SECONDARY_NAV,
  SOCIAL_CHANNELS,
} from "@/data/brand";
import { CultreBoatEmblem } from "./BrandMarks";

export function Footer() {
  return (
    <footer className="border-t border-[#f5f2eb]/12 bg-[#15273a] text-[#f5f2eb]">
      <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link
              href="/design"
              className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896]"
            >
              <CultreBoatEmblem />
              <span className="text-xs font-medium tracking-[0.28em] uppercase">
                {BRAND_INFO.name}
              </span>
            </Link>
            <p className="mt-5 max-w-sm font-serif text-xl leading-relaxed font-light text-[#f5f2eb]/85">
              Everybody loves a good story, and we love to build them.
            </p>
            <p className="mt-3 text-xs leading-relaxed tracking-wide text-[#f5f2eb]/55">
              {BRAND_INFO.address}
            </p>
          </div>

          {/* Redesigned & Original Navigation */}
          <div className="md:col-span-4">
            <h2 className="text-[11px] font-medium tracking-[0.26em] text-[#d4b896] uppercase">
              Sections
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {[...PRIMARY_NAV, ...SECONDARY_NAV].map((item) => (
                <li key={item.label}>
                  {item.implemented ? (
                    <Link
                      href={item.href}
                      className="text-xs tracking-[0.2em] text-[#f5f2eb]/80 uppercase transition-colors hover:text-[#f5f2eb]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={item.note}
                      className="inline-flex items-center gap-1 text-xs tracking-[0.2em] text-[#f5f2eb]/48 uppercase transition-colors hover:text-[#f5f2eb]/80"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h2 className="text-[11px] font-medium tracking-[0.26em] text-[#d4b896] uppercase">
              Connect
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-xs tracking-[0.14em] text-[#f5f2eb]/80 transition-colors hover:text-[#f5f2eb]"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.originalSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs tracking-[0.14em] text-[#f5f2eb]/65 transition-colors hover:text-[#f5f2eb]"
                >
                  <span>cultreboat.com</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li className="mt-2 flex flex-wrap gap-4">
                {SOCIAL_CHANNELS.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] tracking-[0.2em] text-[#f5f2eb]/55 uppercase transition-colors hover:text-[#f5f2eb]"
                  >
                    {channel.label}
                  </a>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#f5f2eb]/10 pt-6 text-[11px] tracking-[0.16em] text-[#f5f2eb]/45 sm:flex-row sm:items-center">
          <p>
            Cultre Boat &middot; Design &amp; Social Redesign Assignment
          </p>
          <p>
            PR, About &amp; Contact link to the original Cultre Boat website.
          </p>
        </div>
      </div>
    </footer>
  );
}
