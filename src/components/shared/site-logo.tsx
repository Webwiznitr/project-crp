import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface SiteLogoProps {
  className?: string;
  // Use "light" on dark backgrounds (e.g. the footer).
  tone?: "dark" | "light";
  // "compact": icon + name + conference title (navbar). "full": stacked, with a
  // gold rule above the title (footer).
  variant?: "compact" | "full";
}

const tagline = "Geotechnical · Transportation · Mining Applications";

// Logo lockup: slope icon, "CRP SLOPE" with a maroon-to-gold "2027",
// a gold rule, the conference title and the letter-spaced tagline.
export function SiteLogo({
  className,
  tone = "dark",
  variant = "compact",
}: SiteLogoProps) {
  const full = variant === "full";
  const light = tone === "light";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.shortName} ${siteConfig.year} home`}
      className={cn(
        "flex",
        full ? "flex-col items-start gap-4" : "items-center gap-3",
        className
      )}
    >
      <Image
        src="/images/logo-mark.svg"
        alt=""
        width={64}
        height={64}
        unoptimized
        loading="eager"
        className={cn(
          "shrink-0 rounded-[22%] shadow-md",
          full ? "size-16" : "size-11"
        )}
      />
      <span className="flex min-w-0 flex-col">
        <span
          className={cn(
            "leading-none font-bold tracking-tight whitespace-nowrap",
            full ? "text-3xl" : "text-xl sm:text-2xl",
            light ? "text-white" : "text-brand-hover on-hero:text-white"
          )}
        >
          {siteConfig.shortName}{" "}
          <span className="from-brand-bright to-brand-light bg-linear-to-r bg-clip-text text-transparent">
            {siteConfig.year}
          </span>
        </span>

        <span
          aria-hidden="true"
          className={cn(
            "bg-brand-light rounded-full",
            full ? "mt-2 h-0.5 w-12" : "mt-1 hidden h-px w-10 sm:block"
          )}
        />

        <span
          className={cn(
            "font-medium",
            full
              ? "mt-2 text-sm leading-snug"
              : "mt-1 hidden text-[0.5rem] leading-none whitespace-nowrap sm:block",
            light ? "text-gray-200" : "text-brand-hover on-hero:text-white/90"
          )}
        >
          {siteConfig.title}
        </span>

        <span
          className={cn(
            "font-semibold uppercase",
            full
              ? "mt-1.5 text-[0.6rem] leading-relaxed tracking-[0.2em]"
              : "mt-1 hidden text-[0.4rem] leading-none tracking-[0.15em] whitespace-nowrap sm:block",
            light ? "text-brand-light" : "text-ochre on-hero:text-brand-soft"
          )}
        >
          {tagline}
        </span>
      </span>
    </Link>
  );
}
