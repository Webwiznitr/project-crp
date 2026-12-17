import Image from "next/image";

import { ThemeFigure } from "@/components/sections/themes/theme-figure";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { PublicationOutlet } from "@/types/publications";

const tones = {
  maroon:
    "bg-linear-to-b from-[#8f2231] to-[#651320] text-white [--cover-muted:rgb(255_255_255/0.7)] [--cover-accent:var(--brand-light)]",
  ink: "bg-linear-to-b from-[#34302d] to-[#1d1a18] text-white [--cover-muted:rgb(255_255_255/0.65)] [--cover-accent:var(--brand-light)]",
  ivory:
    "bg-linear-to-b from-[#fffdf8] to-[#efe4cd] text-primary [--cover-muted:rgb(110_30_40/0.7)] [--cover-accent:var(--ochre)]",
};

// A standing book: the real cover image when available, otherwise a designed
// placeholder built from the conference details and one of the theme drawings.
// It turns slightly when the surrounding `group` is hovered.
export function PublicationCover({ outlet }: { outlet: PublicationOutlet }) {
  return (
    <div className="relative w-40 [transform:perspective(900px)_rotateY(-8deg)] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:[transform:perspective(900px)_rotateY(-20deg)] motion-reduce:transition-none sm:w-44">
      {/* Page edges showing on the open side */}
      <span
        aria-hidden="true"
        className="absolute inset-y-1 -right-1.5 w-3 rounded-r-[2px] border border-stone-900/10 bg-[repeating-linear-gradient(90deg,#fffdf8_0,#fffdf8_2px,#e7ddca_2px,#e7ddca_3px)]"
      />

      <div className="relative aspect-3/4 overflow-hidden rounded-md shadow-[0_1px_2px_rgb(40_15_15/0.2),0_18px_28px_-14px_rgb(40_15_15/0.6)]">
        {outlet.cover ? (
          <Image
            src={outlet.cover}
            alt={`${outlet.title} cover`}
            fill
            sizes="176px"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className={cn(
              "flex size-full flex-col py-4 pr-3.5 pl-7 text-left",
              tones[outlet.tone]
            )}
          >
            <span className="text-[9px] font-semibold tracking-wide text-(--cover-accent)">
              {siteConfig.shortName} {siteConfig.year}
            </span>
            <span className="mt-4 text-[10px] text-(--cover-muted)">
              {outlet.coverKicker}
            </span>
            <span className="font-display mt-1 text-[13px] leading-snug font-semibold">
              {siteConfig.title}
            </span>
            <span className="mt-2.5 h-px w-7 bg-(--cover-accent)" />

            <ThemeFigure
              name={outlet.figure}
              className="my-auto h-auto w-full opacity-80"
            />

            <span className="text-[8px] leading-relaxed text-(--cover-muted)">
              {siteConfig.venue}, India
              <br />
              Cover coming soon
            </span>
          </div>
        )}

        {/* Spine and hinge shading */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-linear-to-r from-black/30 via-black/10 to-black/25"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-4 w-px bg-white/25"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-black/10 ring-inset"
        />
      </div>
    </div>
  );
}
