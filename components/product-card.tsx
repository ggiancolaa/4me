"use client";

import { useEffect, useState } from "react";

const PLACEHOLDER = "/garment.svg";

export function ProductCard({
  line,
  url,
  image,
  detail,
  selected,
  fill,
}: {
  line: string;
  url?: string;
  image?: string;
  detail?: string;
  selected?: boolean;
  fill?: boolean;
}) {
  const [src, setSrc] = useState(image || "");

  useEffect(() => {
    if (image || !url) return;
    let cancel = false;
    fetch(`/api/product-image?url=${encodeURIComponent(url)}`)
      .then((response) => response.json())
      .then((data: { image?: unknown }) => {
        if (!cancel && typeof data.image === "string" && data.image) {
          setSrc(data.image);
        }
      })
      .catch(() => {});
    return () => {
      cancel = true;
    };
  }, [image, url]);

  return (
    <figure
      className={`mx-auto w-full max-w-xs overflow-hidden rounded-3xl border bg-white/80 ${
        selected ? "border-ink" : "border-line"
      } ${fill ? "flex h-full max-w-none flex-col" : ""}`}
    >
      <div className={`bg-[#e7e0d6] ${fill ? "min-h-0 flex-1" : "aspect-[4/5]"}`}>
        <img
          src={src || PLACEHOLDER}
          alt=""
          className="h-full w-full object-cover"
          onError={() => {
            if (src) setSrc("");
          }}
        />
      </div>
      <figcaption className="px-4 py-3">
        <p className="text-[0.98rem] leading-snug text-ink">{line}</p>
        {detail ? <p className="mt-1 text-sm text-stone">{detail}</p> : null}
      </figcaption>
    </figure>
  );
}
