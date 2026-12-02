"use client";

import React from "react";
import {
  SOCIAL_CATEGORIES,
  type SocialCategory,
} from "@/data/socialClients";

interface CategoryFiltersProps {
  activeCategory: SocialCategory;
  onSelectCategory: (category: SocialCategory) => void;
  counts: Record<SocialCategory, number>;
}

export function CategoryFilters({
  activeCategory,
  onSelectCategory,
  counts,
}: CategoryFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter clients by category"
      className="flex flex-wrap items-center gap-2 sm:gap-2.5"
    >
      {SOCIAL_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        const count = counts[category] ?? 0;

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category)}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-[11px] tracking-[0.2em] uppercase transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b896] sm:px-5 ${
              isActive
                ? "border-[#f5f2eb] bg-[#f5f2eb] font-medium text-[#15273a] shadow-sm"
                : "border-[#f5f2eb]/24 bg-[#1c334a]/50 text-[#f5f2eb]/78 hover:border-[#f5f2eb]/60 hover:text-[#f5f2eb]"
            }`}
          >
            <span>{category}</span>
            <span
              className={`text-[10px] tracking-normal ${
                isActive ? "text-[#15273a]/70" : "text-[#f5f2eb]/45"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
