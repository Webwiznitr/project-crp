import Image from "next/image";
import { Building2 } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Sponsor } from "@/types/sponsors";

// A sponsor's logo on a mounted white plate; a blank slot while the logo is missing.
export function SponsorLogo({
  sponsor,
  className,
  decorative = false,
}: {
  sponsor: Sponsor;
  className?: string;
  // Visual-only copy (e.g. the marquee's duplicate): kept out of the tab order.
  decorative?: boolean;
}) {
  const content = (
    <div className="border-primary/10 relative flex size-full items-center justify-center overflow-hidden rounded-md border bg-white">
      {sponsor.logo ? (
        <Image
          src={sponsor.logo}
          alt={sponsor.name}
          fill
          sizes="(min-width: 640px) 400px, 256px"
          className="object-contain p-5 grayscale-[30%] transition-[filter] duration-300 group-hover:grayscale-0 motion-reduce:transition-none"
        />
      ) : (
        <div className="flex flex-col items-center gap-2.5">
          <span className="border-primary/15 bg-sand text-primary/40 flex size-11 items-center justify-center rounded-md border">
            <Building2
              aria-hidden="true"
              className="size-5"
              strokeWidth={1.5}
            />
          </span>
          <span className="text-xs font-medium text-stone-500">
            Logo coming soon
          </span>
        </div>
      )}
    </div>
  );

  const cardClass = cn(
    "group border-primary/20 relative block h-32 w-60 shrink-0 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] p-1.5 shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_14px_28px_-22px_rgb(60_30_20/0.45)] transition-[border-color] duration-300 hover:border-brand-light/70 motion-reduce:transition-none",
    className
  );

  return sponsor.href ? (
    <a
      href={sponsor.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={sponsor.name}
      tabIndex={decorative ? -1 : undefined}
      className={cardClass}
    >
      {content}
    </a>
  ) : (
    <div className={cardClass}>{content}</div>
  );
}
