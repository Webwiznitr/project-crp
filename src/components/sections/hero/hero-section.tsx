import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { HeroMarquee } from "@/components/sections/hero/hero-marquee";
import { HeroSlideshow } from "@/components/sections/hero/hero-slideshow";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";
import { heroActions, heroImage } from "@/data/hero";
import { keyDates } from "@/lib/seo";
import { cn } from "@/lib/utils";

interface HeroFact {
  label: string;
  value: string;
  accent?: boolean;
}

const deadline = keyDates.abstractDeadline?.label;

const facts: HeroFact[] = [
  { label: "Dates", value: siteConfig.dates },
  { label: "Venue", value: siteConfig.venue },
  { label: "Format", value: siteConfig.mode },
  ...(deadline
    ? [{ label: "Abstracts due", value: deadline, accent: true }]
    : []),
];

// "National Conference on" is set as a smaller lead-in above the topic.
const splitAt = siteConfig.title.indexOf(" on ");
const titleLead = splitAt >= 0 ? siteConfig.title.slice(0, splitAt + 3) : "";
const titleMain =
  splitAt >= 0 ? siteConfig.title.slice(splitAt + 4) : siteConfig.title;

const buttonBase =
  "btn-bevel group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5";

const buttonVariant = {
  primary: "btn-gold",
  secondary: "btn-ivory",
};

// Staggered entrance, 50ms between elements.
const rise = (step: number) => ({ animationDelay: `${step * 50}ms` });
const enterClass = "animate-hero-in motion-reduce:animate-none";

export function HeroSection() {
  return (
    <section className="flex min-h-svh flex-col text-stone-900">
      <Container className="flex w-full max-w-[88rem] flex-1 flex-col px-5 pt-24 sm:px-8 lg:px-12">
        <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-2 lg:gap-12 lg:py-10 xl:gap-16">
          {/* Copy */}
          <div className="max-w-xl">
            <p
              style={rise(0)}
              className={cn(
                enterClass,
                "flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]"
              )}
            >
              <span className="text-primary font-semibold">
                {siteConfig.shortName} {siteConfig.year}
              </span>
              <span aria-hidden="true" className="bg-brand-light h-3.5 w-px" />
              <span className="text-stone-600">
                {siteConfig.organizer.department}
              </span>
            </p>

            <h1
              style={rise(1)}
              className={cn(enterClass, "font-display mt-5 text-balance")}
            >
              {titleLead && (
                <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                  {titleLead}{" "}
                </span>
              )}
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                {titleMain}
              </span>
            </h1>

            <p
              style={rise(2)}
              className={cn(
                enterClass,
                "mt-5 text-lg leading-snug font-medium text-balance text-stone-800 sm:text-[1.1875rem]"
              )}
            >
              {siteConfig.subtitle}
            </p>

            <p
              style={rise(3)}
              className={cn(
                enterClass,
                "mt-3 max-w-[34rem] text-[15px] leading-7 text-pretty text-stone-600 sm:text-base sm:leading-7"
              )}
            >
              {siteConfig.description}
            </p>

            <div
              style={rise(4)}
              className={cn(
                enterClass,
                "mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap"
              )}
            >
              {heroActions.map((action, idx) => {
                const isPrimary = idx === 0;
                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    className={cn(
                      buttonBase,
                      buttonVariant[isPrimary ? "primary" : "secondary"]
                    )}
                  >
                    {action.live && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-emerald-600"
                      />
                    )}
                    {action.label}
                    {isPrimary && (
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Photography. Width is also capped by viewport height so it fits short laptops. */}
          <div style={rise(2)} className={enterClass}>
            <HeroSlideshow
              slides={[heroImage]}
              className="w-full lg:ml-auto lg:max-w-[max(26rem,calc((100svh-19rem)*1.5))]"
            />
            {/* Photo credit (required by the photo's licence) */}
            <p className="mt-4 text-right text-[11px] sm:mt-5">
              <a
                href={heroImage.creditHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary text-stone-500 transition-colors"
              >
                {heroImage.credit}
              </a>
            </p>
          </div>
        </div>

        {/* Key facts */}
        <dl
          style={rise(5)}
          className={cn(
            enterClass,
            "grid grid-cols-2 border-t border-stone-900/10 lg:grid-cols-4"
          )}
        >
          {facts.map(({ label, value, accent }, i) => (
            <div
              key={label}
              className={cn(
                "py-4 lg:py-5",
                i % 2 === 1 && "border-l border-stone-900/10 pl-5",
                i > 1 && "border-t border-stone-900/10 lg:border-t-0",
                i > 0 && "lg:border-l lg:border-stone-900/10 lg:pl-6"
              )}
            >
              <dt className="text-xs text-stone-500">{label}</dt>
              <dd
                className={cn(
                  "mt-1 text-sm font-semibold tabular-nums sm:text-[15px]",
                  accent ? "text-primary" : "text-stone-900"
                )}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      <HeroMarquee />
    </section>
  );
}
