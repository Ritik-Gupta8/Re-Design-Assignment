import React from "react";

interface MarkProps {
  className?: string;
}

/**
 * Cultre Boat's signature maritime three-symbol emblem observed in the
 * original site header and preloader: Anchor, Floating Bubbles, and Lighthouse.
 */
export function AnchorMark({ className = "h-5 w-5" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="6.5" r="2.2" />
      <path d="M14 8.7V23" />
      <path d="M9.5 12H18.5" />
      <path d="M5.5 16.5C5.5 20.6 9.3 23.2 14 23.2C18.7 23.2 22.5 20.6 22.5 16.5" />
      <path d="M4.5 17.5L5.5 15.8L7.2 17" />
      <path d="M23.5 17.5L22.5 15.8L20.8 17" />
    </svg>
  );
}

export function BubblesMark({ className = "h-5 w-5" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="5.2" />
      <circle cx="7.2" cy="8.5" r="2.1" />
      <circle cx="20.4" cy="19.6" r="1.7" />
    </svg>
  );
}

export function LighthouseMark({ className = "h-5 w-5" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11.5 9.5H16.5L18 23.5H10L11.5 9.5Z" />
      <path d="M10.5 9.5H17.5" />
      <path d="M12 5.5H16V9.5H12V5.5Z" />
      <path d="M11 5.5L14 3L17 5.5" />
      <path d="M10.8 14.5H17.2" />
      <path d="M10.3 19H17.7" />
      <path d="M8.5 23.5H19.5" />
      <path d="M7 7.5L9.2 7.5" />
      <path d="M18.8 7.5L21 7.5" />
    </svg>
  );
}

export function CultreBoatEmblem({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[#f5f2eb] ${className}`}>
      <AnchorMark className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <BubblesMark className="h-5 w-5 transition-transform duration-300 group-hover:scale-105" />
      <LighthouseMark className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </span>
  );
}
