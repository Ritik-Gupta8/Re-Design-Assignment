import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SocialDirectory } from "@/components/SocialDirectory";

export const metadata: Metadata = {
  title: "Social — Client Directory",
  description:
    "Explore Cultre Boat's social media & digital storytelling client roster across Fashion, Accessories, Lifestyle, Beauty, Food, Decor/Home, and Creators.",
};

export default function SocialPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16 lg:pb-28">
      {/* Editorial Page Header */}
      <section aria-labelledby="social-page-heading" className="pb-8 lg:pb-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.32em] text-[#d4b896] uppercase">
              Digital Storytelling &amp; Content
            </p>
            <h1
              id="social-page-heading"
              className="mt-3 font-serif text-5xl leading-[0.95] font-light tracking-[0.06em] text-[#f5f2eb] uppercase sm:text-7xl lg:text-8xl"
            >
              Social
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-xl text-sm leading-relaxed text-[#f5f2eb]/78 sm:text-base">
              Content strategy, visual curation, and community storytelling
              across couture houses, fine jewellery, beauty labels, dining
              spaces, and creators. Select a category to filter or click any
              client to inspect its gallery.
            </p>
            <p className="mt-3 text-[11px] tracking-[0.14em] text-[#f5f2eb]/48">
              Client names reflect verified Cultre Boat accounts; modal frames
              use representative sector imagery in place of inaccessible live
              CDN assets.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Client Directory */}
      <section aria-label="Cultre Boat Social Client Directory">
        <SocialDirectory />
      </section>

      {/* Cross-link back to Design */}
      <section className="mt-20 border-t border-[#f5f2eb]/14 pt-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] tracking-[0.28em] text-[#d4b896] uppercase">
              Previous Section
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light tracking-wide text-[#f5f2eb] sm:text-4xl">
              Return to the Design Portfolio
            </h2>
          </div>
          <Link
            href="/design"
            className="group inline-flex min-h-[48px] items-center gap-3 border border-[#f5f2eb]/35 px-6 py-3 text-xs tracking-[0.24em] text-[#f5f2eb] uppercase transition-colors hover:border-[#f5f2eb] hover:bg-[#f5f2eb] hover:text-[#15273a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>View Design</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
