import { SitePhoto } from "./site-photo";

export function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <SitePhoto
        name="hero-cargo-plane-sunset"
        alt=""
        decorative
        priority
        sizes="100vw"
        className="hero-bg-photo"
      />
    </div>
  );
}
