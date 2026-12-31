export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/m5c-logo-noBg.svg"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      className="m5c-brand-mark"
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        flexShrink: 0,
      }}
    />
  );
}

export function BrandLogo({
  size = 40,
  invert = false,
}: {
  size?: number;
  invert?: boolean;
}) {
  return (
    <span className={`m5c-brand-logo${invert ? " is-invert" : ""}`}>
      <BrandMark size={size} />
      <span className="m5c-brand-text">
        <b>M5 Continent</b>
        <small>Logistics Solution Pvt Ltd</small>
      </span>
    </span>
  );
}
