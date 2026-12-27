"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProjectImage({
  src,
  alt,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-neutral-300 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 ${className}`}
    >
      {failed ? (
        <div className="flex size-full items-center justify-center font-mono text-xs text-neutral-500">
          Screenshot coming soon
        </div>
      ) : (
        <Image
          // A missing file can fail before React attaches onError, so check on mount too
          ref={(img) => {
            if (img && img.complete && img.naturalWidth === 0) setFailed(true);
          }}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover object-top"
        />
      )}
    </div>
  );
}