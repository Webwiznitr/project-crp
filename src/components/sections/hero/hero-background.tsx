import Image from "next/image";

import { heroImage } from "@/data/hero";

// Full-bleed photo behind the hero. Preloaded, since it is the first thing
// visitors see; it settles in from a slight zoom (skipped for reduced motion).
export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-30 overflow-hidden bg-black"
    >
      <Image
        src={heroImage.src}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="motion-safe:animate-hero-zoom object-cover object-[center_70%] opacity-70"
      />
    </div>
  );
}
