"use client";

import { useState } from "react";

type NewsImageProps = {
  src?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
};

const fallbackImage =
  "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1800&q=90";

function getEditorialImageUrl(src?: string | null) {
  const value = src?.trim();
  if (!value) return fallbackImage;

  if (value.startsWith("https://images.unsplash.com/")) {
    try {
      const url = new URL(value);
      url.searchParams.set("auto", "format");
      url.searchParams.set("fit", "crop");
      url.searchParams.set("w", "1800");
      url.searchParams.set("q", "90");
      return url.toString();
    } catch {
      return value;
    }
  }

  return value;
}

export function NewsImage({
  src,
  alt,
  className = "",
  priority = false,
}: NewsImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={getEditorialImageUrl(src)}
      alt={alt}
      className={`${className} ${loaded ? "image-is-loaded" : "image-is-loading"}`}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
    />
  );
}
