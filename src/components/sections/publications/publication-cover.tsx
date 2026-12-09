import Image from "next/image";

import { siteConfig } from "@/config/site";
import type { PublicationOutlet } from "@/types/publications";

// Book cover: the real cover image when available, otherwise a designed
// placeholder in the site's colours built from the conference details.
export function PublicationCover({ outlet }: { outlet: PublicationOutlet }) {
  if (outlet.cover) {
    return (
      <div className="relative aspect-3/4 w-full overflow-hidden rounded-md shadow-lg">
        <Image
          src={outlet.cover}
          alt={`${outlet.title} cover`}
          fill
          sizes="256px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="from-brand-hover via-primary to-brand-deep relative isolate flex aspect-3/4 w-full flex-col justify-between overflow-hidden rounded-md bg-linear-to-br py-5 pr-4 pl-9 text-left text-white shadow-lg"
    >
      {/* Book spine */}
      <span className="absolute inset-y-0 left-0 w-5 bg-black/25" />
      <span className="absolute inset-y-0 left-5 w-px bg-white/20" />
      {/* Contour-line texture */}
      <span className="absolute inset-0 -z-10 bg-[repeating-radial-gradient(ellipse_at_100%_100%,transparent_0,transparent_18px,white_19px,transparent_20px)] opacity-10" />

      {/* Top: series line */}
      <span className="text-brand-soft text-[0.6rem] font-medium tracking-[0.2em] uppercase">
        {siteConfig.shortName} {siteConfig.year}
      </span>

      {/* Middle: title block */}
      <span className="flex flex-col">
        <span className="text-[0.7rem] font-light tracking-wide text-white/80">
          {outlet.coverKicker}
        </span>
        <span className="mt-1 text-[0.95rem] leading-snug font-medium">
          {siteConfig.title}
        </span>
        <span className="bg-brand-light mt-3 h-0.5 w-8" />
        <span className="mt-2.5 text-[0.65rem] leading-relaxed text-white/75">
          {siteConfig.dates}
          <br />
          {siteConfig.venue}, India
        </span>
      </span>

      {/* Bottom: placeholder note */}
      <span className="text-[0.55rem] tracking-[0.2em] text-white/50 uppercase">
        Cover coming soon
      </span>
    </div>
  );
}
