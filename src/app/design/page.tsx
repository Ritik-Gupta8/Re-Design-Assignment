import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DESIGN_PILLARS } from "@/data/designPortfolio";
import { DesignGallery } from "@/components/DesignGallery";

export const metadata: Metadata = {
  title: "Design — Decoding Branding",
  description:
    "Brand identity design, tone of voice, and campaign art direction by Cultre Boat.",
};

export default function DesignPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16 lg:pb-28">
      {/* Editorial Hero Header preserving Cultre Boat's original Design hierarchy */}
      <section aria-labelledby="design-page-heading" className="pb-12 lg:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.32em] text-[#d4b896] uppercase">
              Decoding Branding
            </p>
            <h1
              id="design-page-heading"
              className="mt-3 font-serif text-5xl leading-[0.95] font-light tracking-[0.06em] text-[#f5f2eb] uppercase sm:text-7xl lg:text-8xl"
            >
              Design
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-xl text-sm leading-relaxed text-[#f5f2eb]/78 sm:text-base">
              Visual systems, tactile identity worlds, and campaign art
              direction built for fashion houses, fine jewellery labels,
              botanical beauty brands, and hospitality spaces.
            </p>
            <p className="mt-3 text-[11px] tracking-[0.16em] text-[#f5f2eb]/48">
              Visual studies below are curated editorial demonstrations honoring
              Cultre Boat&apos;s Design language without attributing unverified
              client assets.
            </p>
          </div>
        </div>

        {/* Core Pillars preserved from the original Design page */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-[#f5f2eb]/12 bg-[#f5f2eb]/12 sm:grid-cols-3">
          {DESIGN_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="bg-[#1c334a] p-5 sm:p-6 lg:p-7"
            >
              <span className="text-[10px] tracking-[0.26em] text-[#d4b896] uppercase">
                0{idx + 1}
              </span>
              <h2 className="mt-2 font-serif text-xl font-normal tracking-wide text-[#f5f2eb] sm:text-2xl">
                {pillar.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#f5f2eb]/65">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Asymmetric Editorial Gallery + Lightbox */}
      <section aria-label="Design editorial gallery">
        <DesignGallery />
      </section>

      {/* Seamless cross-link to Page Two: Social */}
      <section className="mt-20 border-t border-[#f5f2eb]/14 pt-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] tracking-[0.28em] text-[#d4b896] uppercase">
              Next Section
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light tracking-wide text-[#f5f2eb] sm:text-4xl">
              Explore the Social Client Directory
            </h2>
          </div>
          <Link
            href="/social"
            className="group inline-flex min-h-[48px] items-center gap-3 border border-[#f5f2eb]/35 px-6 py-3 text-xs tracking-[0.24em] text-[#f5f2eb] uppercase transition-colors hover:border-[#f5f2eb] hover:bg-[#f5f2eb] hover:text-[#15273a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896]"
          >
            <span>View Social</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
