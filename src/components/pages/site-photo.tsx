import type { CSSProperties } from "react";

export type SitePhotoName =
  | "about-delhi-expressway"
  | "air-freight-night-loading"
  | "baggage-student"
  | "business-samples"
  | "customs-document-check"
  | "delivery-abroad"
  | "ecommerce-seller-packing"
  | "export-desk-team"
  | "export-documents-stamp"
  | "fba-pallet"
  | "hero-cargo-plane-sunset"
  | "household-relocation"
  | "hub-weighing-parcels"
  | "jewellery-packing"
  | "pickup-van-loading"
  | "pricing-calculator"
  | "quote-business-owner"
  | "returns-sorting"
  | "sea-freight-container-ship"
  | "support-agent"
  | "tracking-phone";

export function sitePhotoSrc(name: SitePhotoName, width: 800 | 1200 | 1600 = 1200) {
  return `/images/site/${name}-${width}.webp`;
}

export function sitePhotoSrcSet(name: SitePhotoName) {
  return [
    `/images/site/${name}-800.webp 800w`,
    `/images/site/${name}-1200.webp 1200w`,
    `/images/site/${name}-1600.webp 1600w`,
  ].join(", ");
}

interface SitePhotoProps {
  name: SitePhotoName;
  alt: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  decorative?: boolean;
}

export function SitePhoto({
  name,
  alt,
  sizes = "(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 400px",
  className,
  style,
  priority = false,
  decorative = false,
}: SitePhotoProps) {
  return (
    <img
      src={sitePhotoSrc(name, priority ? 1600 : 1200)}
      srcSet={sitePhotoSrcSet(name)}
      sizes={sizes}
      alt={decorative ? "" : alt}
      aria-hidden={decorative || undefined}
      className={className ? `site-photo ${className}` : "site-photo"}
      style={style}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
