import Link from "next/link";
import { Calendar, Camera, MapPin, MonitorSmartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { HeroMarquee } from "@/components/sections/hero/hero-marquee";
import { HeroSlideshow } from "@/components/sections/hero/hero-slideshow";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";
import { heroActions, heroSlides, photoGalleryHref } from "@/data/hero";
import { cn } from "@/lib/utils";

interface HeroFact {
  label: string;
  value: string;
  icon: LucideIcon;
}

const facts: HeroFact[] = [
  { label: "Date", value: siteConfig.dates, icon: Calendar },
  { label: "Location", value: siteConfig.venue, icon: MapPin },
  { label: "Mode", value: siteConfig.mode, icon: MonitorSmartphone },
];

const actionClass = {
  solid: "border-brand-light/70 bg-primary hover:bg-brand-hover",
  outline: "border-white/60 bg-white/5 hover:bg-white/15",
};

const isExternal = photoGalleryHref.startsWith("http");

export function HeroSection() {
  return (
    // The navbar sits transparently on top of this section (see heroPaths).
    // Hero + scrolling band together fill exactly one screen.
    <section className="flex min-h-svh flex-col">
      <div className="relative isolate flex flex-1 items-center overflow-hidden bg-black">
        <HeroSlideshow slides={heroSlides} />
        {/* Dark overlay so the text stays readable over the photos */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-black/45 lg:bg-linear-to-r lg:from-black/60 lg:via-black/35 lg:to-black/10"
        />

        <Container className="max-w-none pt-24 pb-10 [text-shadow:0_1px_12px_rgb(0_0_0/0.45)] lg:px-6">
          {/* Text uses the left ~75% so the right of the photo stays clear */}
          <div className="lg:max-w-[75%]">
            <h1 className="font-heading text-2xl leading-[1.15] font-medium tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl xl:text-[2.75rem] 2xl:text-5xl">
              {siteConfig.title}{" "}
              <span className="from-brand-bright via-brand-light to-brand-soft bg-linear-to-r bg-clip-text whitespace-nowrap text-transparent drop-shadow-[0_2px_10px_rgb(0_0_0/0.45)] [text-shadow:none]">
                {siteConfig.shortName} {siteConfig.year}
              </span>
            </h1>

            <p className="text-sand/95 mt-4 text-lg font-normal sm:text-xl lg:text-2xl">
              {siteConfig.subtitle}
            </p>

            <p className="text-sand/80 mt-3 text-sm leading-relaxed sm:text-base lg:text-lg">
              {siteConfig.description}
            </p>
          </div>

          <dl className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-0">
            {facts.map(({ label, value, icon: Icon }, i) => (
              <div
                key={label}
                className={cn(
                  "flex items-center gap-3 sm:pr-5",
                  i > 0 && "sm:border-l sm:border-white/25 sm:pl-5"
                )}
              >
                <div className="border-brand-hover/60 bg-brand-deep/75 flex size-10 shrink-0 items-center justify-center rounded-lg border sm:size-11">
                  <Icon className="text-brand-light size-5" />
                </div>
                <div>
                  <dt className="text-brand-soft text-[0.65rem] font-medium tracking-[0.18em] uppercase">
                    {label}
                  </dt>
                  <dd className="text-base font-medium tracking-tight text-white sm:text-lg">
                    {value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {heroActions.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className={cn(
                  "relative rounded-md border px-5 py-2.5 text-center text-sm font-medium text-white transition-colors sm:text-base",
                  actionClass[action.variant]
                )}
              >
                {action.label}
                {action.live && (
                  <span className="border-brand-soft bg-sand text-primary absolute -top-3 -right-2.5 flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wider shadow">
                    <span className="relative flex size-2">
                      <span className="bg-moss absolute inline-flex size-full animate-ping rounded-full opacity-75" />
                      <span className="bg-moss relative inline-flex size-2 rounded-full" />
                    </span>
                    LIVE
                  </span>
                )}
              </Link>
            ))}
          </div>
        </Container>

        {/* Photo gallery tab, pinned to the right edge; blinks and ripples to draw the eye */}
        <a
          href={photoGalleryHref}
          {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
          className="bg-primary hover:bg-brand-hover border-brand-soft/70 animate-blink-wave absolute top-1/2 right-0 hidden -translate-y-1/2 items-center gap-2 rounded-l-xl border-2 border-r-0 py-3 pr-3 pl-3.5 text-sm font-semibold tracking-wide text-white uppercase shadow-lg transition-colors hover:[animation-play-state:paused] motion-reduce:animate-none sm:flex"
        >
          <Camera className="size-4" />
          Photo Gallery
        </a>
      </div>

      <HeroMarquee />
    </section>
  );
}
