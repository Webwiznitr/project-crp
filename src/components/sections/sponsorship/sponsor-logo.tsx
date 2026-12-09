import Image from "next/image";
import { Building2 } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Sponsor } from "@/types/sponsors";

// A sponsor's logo inside a soft card; a blank slot while the logo is missing.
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
  const content = sponsor.logo ? (
    <Image
      src={sponsor.logo}
      alt={sponsor.name}
      fill
      sizes="256px"
      className="object-contain p-6 grayscale-[30%] transition duration-300 group-hover:grayscale-0"
    />
  ) : (
    <div className="flex flex-col items-center gap-2 text-gray-300">
      <Building2 className="size-9" strokeWidth={1.25} />
      <span className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase">
        Logo coming soon
      </span>
    </div>
  );

  const cardClass = cn(
    "group hover:border-brand-light/60 relative flex h-32 w-64 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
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
