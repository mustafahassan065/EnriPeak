"use client";

import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

/* Shows a neutral grey block instead of a broken image
   if the cover file has not been added yet. */
export default function CoverImage({ src, alt, className = "", priority = false }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div role="img" aria-label={alt} className={`bg-gradient-to-br from-neutral-200 to-neutral-300 ${className}`} />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}