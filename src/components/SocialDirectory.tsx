"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Images } from "lucide-react";
import {
  SOCIAL_CATEGORIES,
  SOCIAL_CLIENTS,
  type SocialCategory,
  type SocialClient,
} from "@/data/socialClients";
import { CategoryFilters } from "./CategoryFilters";
import { ClientGallery } from "./ClientGallery";

export function SocialDirectory() {
  const [activeCategory, setActiveCategory] = useState<SocialCategory>("All");
  const [selectedClient, setSelectedClient] = useState<SocialClient | null>(null);

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<SocialCategory, number>;
    for (const cat of SOCIAL_CATEGORIES) {
      if (cat === "All") {
        counts[cat] = SOCIAL_CLIENTS.length;
      } else {
        counts[cat] = SOCIAL_CLIENTS.filter((client) =>
          client.categories.includes(cat)
        ).length;
      }
    }
    return counts;
  }, []);

  const filteredClients = useMemo(() => {
    if (activeCategory === "All") return SOCIAL_CLIENTS;
    return SOCIAL_CLIENTS.filter((client) =>
      client.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <>
      {/* Filter Toolbar — sits cleanly below sticky header with zero overlap */}
      <div className="mb-8 border-y border-[#f5f2eb]/14 py-5 sm:mb-10 lg:mb-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <CategoryFilters
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            counts={categoryCounts}
          />
          <div className="flex items-center justify-between gap-4 text-[11px] tracking-[0.2em] text-[#f5f2eb]/55 uppercase lg:justify-end">
            <span>
              {filteredClients.length}{" "}
              {filteredClients.length === 1 ? "client" : "clients"}
            </span>
            {activeCategory !== "All" && (
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="border-b border-[#d4b896]/60 pb-0.5 text-[#d4b896] transition-colors hover:border-[#f5f2eb] hover:text-[#f5f2eb] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896]"
              >
                Reset to All
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Editorial Client Directory */}
      <div
        key={activeCategory}
        role="tabpanel"
        aria-label={`${activeCategory} clients`}
        className="editorial-fade-in"
      >
        <ul className="divide-y divide-[#f5f2eb]/12 border-b border-[#f5f2eb]/12">
          {filteredClients.map((client, idx) => {
            const previewSlide = client.slides[0];
            return (
              <li key={client.id}>
                <button
                  type="button"
                  onClick={() => setSelectedClient(client)}
                  aria-label={`Open gallery for ${client.name} (${client.categories.join(", ")})`}
                  className="group flex min-h-[74px] w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-200 hover:bg-[#f5f2eb]/[0.03] focus:outline-none focus-visible:bg-[#f5f2eb]/[0.05] focus-visible:ring-2 focus-visible:ring-[#d4b896] sm:px-3 sm:py-5"
                >
                  {/* Left: Index + Client Name + Sector */}
                  <div className="flex min-w-0 items-baseline gap-4 sm:gap-8">
                    <span className="w-6 shrink-0 text-[11px] tracking-[0.18em] text-[#f5f2eb]/40 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <span className="block font-serif text-2xl font-light tracking-[0.06em] text-[#f5f2eb] uppercase transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#d4b896] sm:text-3xl lg:text-4xl">
                        {client.name}
                      </span>
                      <span className="mt-1 block text-xs tracking-wide text-[#f5f2eb]/55 sm:hidden">
                        {client.categories.join(" · ")}
                      </span>
                    </div>
                  </div>

                  {/* Right: Categories + Subtle Thumbnail Preview + Open Indicator */}
                  <div className="flex shrink-0 items-center gap-4 sm:gap-6">
                    <div className="hidden items-center gap-2 sm:flex">
                      {client.categories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full border border-[#f5f2eb]/16 px-3 py-1 text-[10px] tracking-[0.18em] text-[#f5f2eb]/70 uppercase"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    {/* Subtle desktop thumbnail preview */}
                    <div className="relative hidden h-12 w-16 overflow-hidden border border-[#f5f2eb]/15 bg-[#15273a] opacity-65 transition-all duration-300 group-hover:border-[#d4b896]/60 group-hover:opacity-100 md:block">
                      <Image
                        src={previewSlide.src}
                        alt={previewSlide.alt}
                        fill
                        sizes="64px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-[#f5f2eb]/55 uppercase transition-colors group-hover:text-[#f5f2eb]">
                      <Images className="h-4 w-4 sm:hidden" aria-hidden="true" />
                      <span className="hidden sm:inline">
                        {client.slides.length} Frames
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Client Lightbox Modal */}
      <ClientGallery
        client={selectedClient}
        onClose={() => setSelectedClient(null)}
      />
    </>
  );
}
