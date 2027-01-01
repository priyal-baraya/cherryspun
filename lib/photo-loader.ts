"use client";

/** Asks the brand's own photo server for the size we need. Shopify resizes by width. */
export default function photoLoader({ src, width }: { src: string; width: number }) {
  if (!URL.canParse(src)) return src;
  const url = new URL(src);
  url.searchParams.set("width", String(width));
  return url.href;
}
