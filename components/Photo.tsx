"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { src: string; fallback?: string; alt: string; className?: string; sizes?: string; priority?: boolean };

/* Cover image. Tries `src` first (e.g. local /portfolio photo), falls back to `fallback` on error. */
export function Photo({ src, fallback, alt, className = "", sizes = "(min-width:1024px) 50vw, 100vw", priority = false }: Props) {
  const [current, setCurrent] = useState(src);
  return (
    <Image
      src={current}
      alt={alt}
      fill
      unoptimized
      priority={priority}
      sizes={sizes}
      onError={() => fallback && current !== fallback && setCurrent(fallback)}
      className={`object-cover ${className}`}
    />
  );
}
