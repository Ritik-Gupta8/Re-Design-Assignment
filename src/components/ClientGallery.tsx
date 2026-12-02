"use client";

import React, { useMemo } from "react";
import type { SocialClient } from "@/data/socialClients";
import { ImageLightbox, type LightboxSlide } from "./ImageLightbox";

interface ClientGalleryProps {
  client: SocialClient | null;
  onClose: () => void;
}

export function ClientGallery({ client, onClose }: ClientGalleryProps) {
  const slides: LightboxSlide[] = useMemo(() => {
    if (!client) return [];
    const categoryLabel = client.categories.join(" · ");
    return client.slides.map((slide, idx) => ({
      id: slide.id,
      src: slide.src,
      alt: `${client.name} — ${slide.alt}`,
      title: client.name,
      eyebrow: `${categoryLabel} · ${client.sectorNote}`,
      caption: slide.caption,
      disclaimer: `Verified Cultre Boat client (${client.verifiedSource}). Representative sector imagery shown (${idx + 1}/${client.slides.length}) — original client campaign assets unavailable offline.`,
    }));
  }, [client]);

  return (
    <ImageLightbox
      slides={slides}
      initialIndex={0}
      isOpen={client !== null}
      onClose={onClose}
      headerTitle={client ? `${client.categories.join(" / ")} · Client Gallery` : undefined}
    />
  );
}
