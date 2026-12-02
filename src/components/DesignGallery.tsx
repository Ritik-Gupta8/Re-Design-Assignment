"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ImageOff, Maximize2 } from "lucide-react";
import {
  DESIGN_DISCIPLINES,
  DESIGN_PORTFOLIO,
  type DesignDiscipline,
  type DesignWork,
} from "@/data/designPortfolio";
import { ImageLightbox, type LightboxSlide } from "./ImageLightbox";

interface GalleryCardProps {
  work: DesignWork;
  index: number;
  isUnfiltered: boolean;
  onOpen: (index: number) => void;
}

function GalleryCard({ work, index, isUnfiltered, onOpen }: GalleryCardProps) {
  const [hasError, setHasError] = useState(false);

  const spanClasses = isUnfiltered
    ? `${work.tabletSpanClass} ${work.desktopSpanClass}`
    : "md:col-span-1 lg:col-span-4";

  const aspectClasses = isUnfiltered ? work.aspectClass : "aspect-[4/3]";

  return (
    <article className={`group min-w-0 ${spanClasses}`}>
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open ${work.title} (${work.discipline}) in fullscreen lightbox`}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896] focus-visible:ring-offset-4 focus-visible:ring-offset-[#1c334a]"
      >
        {/* Fixed aspect container eliminates layout shift (CLS = 0) */}
        <div
          className={`relative block w-full overflow-hidden border border-[#f5f2eb]/14 bg-[#15273a] ${aspectClasses}`}
        >
          {/* Shimmer sits behind the image so cached or lazy-loaded images are never hidden */}
          {!hasError && (
            <div
              className="skeleton-shimmer pointer-events-none absolute inset-0 z-0"
              aria-hidden="true"
            />
          )}

          {hasError ? (
            <div className="absolute inset-0 z-[1] flex flex-col items-center justify-center gap-2 bg-[#15273a] px-4 text-center">
              <ImageOff className="h-6 w-6 text-[#f5f2eb]/45" aria-hidden="true" />
              <span className="text-xs tracking-wide text-[#f5f2eb]/65">
                {work.title}
              </span>
            </div>
          ) : (
            <Image
              src={work.src}
              alt={work.alt}
              fill
              sizes={
                isUnfiltered && work.desktopSpanClass.includes("col-span-8")
                  ? "(max-width: 767px) 94vw, (max-width: 1023px) 92vw, 66vw"
                  : isUnfiltered && work.tabletSpanClass.includes("col-span-2")
                    ? "(max-width: 767px) 94vw, (max-width: 1023px) 92vw, 55vw"
                    : "(max-width: 767px) 94vw, (max-width: 1023px) 46vw, 35vw"
              }
              priority={index < 2}
              loading="eager"
              onError={() => setHasError(true)}
              className="z-[1] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}

          {/* Restrained hover scrim + expand indicator */}
          <div
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#101f2e]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute top-3.5 right-3.5 z-10 inline-flex h-9 w-9 items-center justify-center border border-[#f5f2eb]/30 bg-[#15273a]/75 text-[#f5f2eb] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
            aria-hidden="true"
          >
            <Maximize2 className="h-4 w-4" />
          </div>

          <div
            className="pointer-events-none absolute right-4 bottom-4 left-4 z-10 hidden items-end justify-between gap-4 opacity-0 transition-all duration-300 group-hover:opacity-100 sm:flex"
            aria-hidden="true"
          >
            <span className="text-[11px] tracking-[0.22em] text-[#d4b896] uppercase">
              {work.deliverables}
            </span>
            <span className="text-[11px] tracking-[0.2em] text-[#f5f2eb]/85 uppercase">
              View Study
            </span>
          </div>
        </div>

        {/* Clean editorial caption below image for immediate scannability */}
        <div className="mt-3.5 flex w-full items-baseline justify-between gap-4 border-b border-[#f5f2eb]/10 pb-3.5">
          <div className="min-w-0">
            <h3 className="font-serif text-xl font-normal tracking-wide text-[#f5f2eb] transition-colors group-hover:text-[#d4b896] sm:text-2xl">
              {work.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#f5f2eb]/62">
              {work.caption}
            </p>
          </div>
          <span className="shrink-0 text-[10px] tracking-[0.22em] text-[#f5f2eb]/55 uppercase">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </button>
    </article>
  );
}

export function DesignGallery() {
  const [selectedDiscipline, setSelectedDiscipline] =
    useState<DesignDiscipline>("All Work");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleWorks = useMemo(() => {
    if (selectedDiscipline === "All Work") return DESIGN_PORTFOLIO;
    return DESIGN_PORTFOLIO.filter(
      (item) => item.discipline === selectedDiscipline
    );
  }, [selectedDiscipline]);

  const slides: LightboxSlide[] = useMemo(
    () =>
      visibleWorks.map((work) => ({
        id: work.id,
        src: work.src,
        alt: work.alt,
        title: work.title,
        eyebrow: `${work.discipline} · ${work.deliverables}`,
        caption: work.caption,
        disclaimer:
          "Curated editorial visual study for the Cultre Boat Design page redesign.",
      })),
    [visibleWorks]
  );

  const isUnfiltered = selectedDiscipline === "All Work";

  return (
    <>
      {/* Discipline Filter Controls */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-y border-[#f5f2eb]/12 py-4 sm:flex-row sm:items-center lg:mb-12">
        <div
          role="group"
          aria-label="Filter design work by discipline"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0"
        >
          {DESIGN_DISCIPLINES.map((discipline) => {
            const active = selectedDiscipline === discipline;
            return (
              <button
                key={discipline}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedDiscipline(discipline)}
                className={`min-h-[40px] shrink-0 rounded-full border px-4 py-1.5 text-[11px] tracking-[0.2em] uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896] ${
                  active
                    ? "border-[#f5f2eb] bg-[#f5f2eb] font-medium text-[#15273a]"
                    : "border-[#f5f2eb]/22 bg-transparent text-[#f5f2eb]/75 hover:border-[#f5f2eb]/55 hover:text-[#f5f2eb]"
                }`}
              >
                {discipline}
              </button>
            );
          })}
        </div>

        <p className="shrink-0 text-[11px] tracking-[0.2em] text-[#f5f2eb]/55 uppercase">
          Showing {visibleWorks.length}{" "}
          {visibleWorks.length === 1 ? "study" : "studies"}
        </p>
      </div>

      {/* Asymmetric Editorial Grid */}
      <div
        key={selectedDiscipline}
        className="editorial-fade-in grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12"
      >
        {visibleWorks.map((work, idx) => (
          <GalleryCard
            key={work.id}
            work={work}
            index={idx}
            isUnfiltered={isUnfiltered}
            onOpen={(index) => setLightboxIndex(index)}
          />
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <ImageLightbox
        slides={slides}
        initialIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  );
}
