"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";

export interface LightboxSlide {
  id: string;
  src: string;
  alt: string;
  title: string;
  eyebrow?: string;
  caption?: string;
  disclaimer?: string;
}

interface ImageLightboxProps {
  slides: LightboxSlide[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
  headerTitle?: string;
}

function LightboxDialog({
  slides,
  initialIndex,
  onClose,
  headerTitle,
}: Omit<ImageLightboxProps, "isOpen">) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [errorMap, setErrorMap] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const total = slides.length;
  const activeSlide = slides[currentIndex] ?? slides[0];

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        goPrev();
      } else if (event.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [onClose, goPrev, goNext]);

  if (!activeSlide) return null;

  const isLoaded = Boolean(loadedMap[activeSlide.id]);
  const hasError = Boolean(errorMap[activeSlide.id]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle ?? activeSlide.title}
      className="fixed inset-0 z-50 flex flex-col overscroll-contain bg-[#0d1926]/96 text-[#f5f2eb] backdrop-blur-md"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex shrink-0 items-center justify-between gap-4 border-b border-[#f5f2eb]/10 px-4 py-3.5 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate text-[11px] tracking-[0.24em] text-[#d4b896] uppercase">
            {headerTitle ?? activeSlide.eyebrow ?? "Editorial Preview"}
          </p>
          <h2 className="truncate font-serif text-lg font-normal tracking-wide text-[#f5f2eb] sm:text-2xl">
            {activeSlide.title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <span className="hidden text-xs tracking-[0.22em] text-[#f5f2eb]/60 sm:inline">
            {currentIndex + 1} / {total}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#f5f2eb]/20 text-[#f5f2eb] transition-colors hover:border-[#f5f2eb]/55 hover:bg-[#f5f2eb]/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div
        className="relative flex flex-1 touch-pan-y items-center justify-center overflow-hidden px-3 py-4 sm:px-14 sm:py-6"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-2 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#f5f2eb]/20 bg-[#15273a]/80 text-[#f5f2eb] backdrop-blur-sm transition-colors hover:border-[#f5f2eb]/60 hover:bg-[#1c334a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896] sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="relative flex h-full w-full max-w-5xl items-center justify-center">
          {/* Shimmer behind image only while loading */}
          {!isLoaded && !hasError && (
            <div
              className="skeleton-shimmer pointer-events-none absolute inset-4 z-0"
              aria-hidden="true"
            />
          )}

          {hasError ? (
            <div className="relative z-[1] flex flex-col items-center justify-center gap-3 border border-[#f5f2eb]/15 bg-[#15273a] px-8 py-12 text-center">
              <ImageOff className="h-8 w-8 text-[#f5f2eb]/45" aria-hidden="true" />
              <p className="text-sm tracking-wide text-[#f5f2eb]/75">
                Unable to load this visual frame.
              </p>
            </div>
          ) : (
            <div className="relative z-[1] h-full max-h-[68vh] w-full sm:max-h-[72vh]">
              <Image
                key={activeSlide.id}
                src={activeSlide.src}
                alt={activeSlide.alt}
                fill
                sizes="(max-width: 768px) 95vw, 80vw"
                className="object-contain"
                onLoad={() =>
                  setLoadedMap((prev) => ({ ...prev, [activeSlide.id]: true }))
                }
                onError={() =>
                  setErrorMap((prev) => ({ ...prev, [activeSlide.id]: true }))
                }
                priority
              />
            </div>
          )}
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-2 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#f5f2eb]/20 bg-[#15273a]/80 text-[#f5f2eb] backdrop-blur-sm transition-colors hover:border-[#f5f2eb]/60 hover:bg-[#1c334a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896] sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Bottom Caption + Thumbnails */}
      <div
        className="shrink-0 border-t border-[#f5f2eb]/10 bg-[#101f2e]/90 px-4 py-3.5 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            {activeSlide.caption && (
              <p className="text-xs leading-relaxed text-[#f5f2eb]/80 sm:text-sm">
                {activeSlide.caption}
              </p>
            )}
            {activeSlide.disclaimer && (
              <p className="mt-0.5 text-[11px] tracking-wide text-[#f5f2eb]/48">
                {activeSlide.disclaimer}
              </p>
            )}
          </div>

          <span className="text-xs tracking-[0.2em] text-[#f5f2eb]/60 sm:hidden">
            {currentIndex + 1} / {total}
          </span>
        </div>

        {total > 1 && (
          <div className="no-scrollbar mx-auto mt-3 flex max-w-5xl items-center gap-2 overflow-x-auto pb-1">
            {slides.map((slide, index) => {
              const selected = index === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`View slide ${index + 1}: ${slide.title}`}
                  aria-current={selected ? "true" : undefined}
                  className={`relative h-12 w-16 shrink-0 overflow-hidden border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896] ${
                    selected
                      ? "border-[#d4b896] opacity-100"
                      : "border-[#f5f2eb]/18 opacity-50 hover:opacity-85"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function ImageLightbox({
  isOpen,
  slides,
  initialIndex,
  onClose,
  headerTitle,
}: ImageLightboxProps) {
  if (!isOpen || slides.length === 0) return null;

  return (
    <LightboxDialog
      key={`${initialIndex}-${slides[0]?.id ?? "empty"}`}
      slides={slides}
      initialIndex={initialIndex}
      onClose={onClose}
      headerTitle={headerTitle}
    />
  );
}
