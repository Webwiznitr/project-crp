import Link from "next/link";
import { ArrowRight, Info, MapPin } from "lucide-react";

import { Container } from "@/components/shared/container";
import { DrawIn } from "@/components/shared/draw-in";
import { Reveal } from "@/components/shared/reveal";
import {
  accommodationIntro,
  accommodationNote,
  accommodationOptions,
} from "@/data/accommodation";
import { cn } from "@/lib/utils";
import type { AccommodationOption } from "@/types/accommodation";

const TBA = "To be announced";

const ivory =
  "border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)]";

const maroon =
  "rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] text-white shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)]";

const gold = "stroke-brand-light";

const drawings = {
  campus: (
    <>
      <path d="M10 148h300" />
      {/* Guest house */}
      <path d="M78 148V64h164v84" fill="currentColor" fillOpacity="0.07" />
      <path d="M66 64h188L160 24Z" />
      <circle cx="160" cy="48" r="7" className={gold} />
      <path d="M98 82h24v20H98ZM148 82h24v20h-24ZM198 82h24v20h-24ZM98 114h24v20H98ZM198 114h24v20h-24Z" />
      <path d="M146 148v-28a14 14 0 0 1 28 0v28" className={gold} />
      {/* Trees */}
      <path d="M38 148v-32M38 120c-26 0-26-48 0-48s26 48 0 48M282 148v-32M282 120c-26 0-26-48 0-48s26 48 0 48" />
      <path d="M270 28a15 15 0 1 1 0 .1" className={gold} />
    </>
  ),
  city: (
    <>
      <path d="M10 148h300" />
      <path d="M30 148V86h54v62M236 148V72h54v76" strokeOpacity="0.55" />
      <path d="M106 148V28h108v120" fill="currentColor" fillOpacity="0.07" />
      <path d="M126 28V14h68v14" className={gold} />
      <path d="M126 48h16v16h-16ZM152 48h16v16h-16ZM178 48h16v16h-16ZM126 78h16v16h-16ZM152 78h16v16h-16ZM178 78h16v16h-16Z" />
      <path d="M136 148v-32h48v32M160 116v32M124 116h72" className={gold} />
      <path
        d="M46 102h20M46 120h20M252 90h22M252 108h22M252 126h22"
        strokeOpacity="0.55"
      />
    </>
  ),
};

function OptionTile({
  option,
  featured,
  headingAs: Heading,
}: {
  option: AccommodationOption;
  featured: boolean;
  headingAs: "h2" | "h3";
}) {
  const { title, tag, location, icon: Icon, description, details } = option;

  return (
    <div className="group relative isolate h-full">
      <div
        aria-hidden="true"
        className="border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none"
      />

      <article
        className={cn(
          featured ? maroon : ivory,
          "flex h-full flex-col p-1.5 sm:p-2"
        )}
      >
        <div
          className={cn(
            "relative flex min-h-48 flex-1 items-end justify-center overflow-hidden rounded-md border px-6 pt-14 sm:min-h-60",
            featured
              ? "border-white/10 bg-black/15 text-white/80 [--grid:rgb(255_255_255/0.055)]"
              : "border-primary/10 bg-sand text-primary [--grid:rgb(139_30_45/0.055)]"
          )}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]"
          />
          <span
            className={cn(
              "absolute top-3 left-3 rounded-md border px-2.5 py-1 text-xs font-semibold",
              featured
                ? "border-[#8a6a1c] bg-linear-to-b from-[#efd18a] to-[#d4ab4e] text-[#2b1d04]"
                : "border-[#5a101a] bg-linear-to-b from-[#9c2a39] to-[#7c1826] text-white"
            )}
          >
            {tag}
          </span>
          <DrawIn>
            <svg
              aria-hidden="true"
              viewBox="0 0 320 156"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="relative mb-4 h-auto w-full max-w-sm origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            >
              {featured ? drawings.campus : drawings.city}
            </svg>
          </DrawIn>
        </div>

        <div className="px-3 pt-5 pb-3 sm:px-5 sm:pt-6 sm:pb-4">
          <p
            className={cn(
              "flex items-center gap-2 text-xs font-semibold",
              featured ? "text-brand-light" : "text-primary"
            )}
          >
            <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
            {location}
          </p>
          <Heading
            className={cn(
              "font-display mt-2 text-2xl leading-snug font-semibold text-balance",
              featured ? "text-white sm:text-[1.75rem]" : "text-stone-900"
            )}
          >
            {title}
          </Heading>
          <p
            className={cn(
              "mt-2 text-[15px] leading-7 text-pretty lg:min-h-14",
              featured ? "text-white/80" : "text-stone-600"
            )}
          >
            {description}
          </p>

          <dl
            className={cn(
              "mt-5 divide-y border-t text-sm",
              featured
                ? "divide-white/12 border-white/12"
                : "divide-stone-900/10 border-stone-900/10"
            )}
          >
            {details.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <dt className={featured ? "text-white/65" : "text-stone-500"}>
                  {label}
                </dt>
                <dd
                  className={cn(
                    "text-right font-medium",
                    featured
                      ? value
                        ? "text-white"
                        : "text-brand-light"
                      : value
                        ? "text-stone-900"
                        : "text-primary"
                  )}
                >
                  {value ?? TBA}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </div>
  );
}

export function AccommodationSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const CardHeading = Heading === "h1" ? "h2" : "h3";

  return (
    <section id="accommodation" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Plan your stay
            </p>
            <Heading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Delegate{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Accommodation
              </span>
            </Heading>
          </div>

          <p className="max-w-xl text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7] lg:justify-self-end">
            {accommodationIntro}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:mt-14 sm:gap-5 lg:grid-cols-12">
          {accommodationOptions.map((option, i) => (
            <li
              key={option.title}
              className={i === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <Reveal delay={i * 100} className="h-full">
                <OptionTile
                  option={option}
                  featured={i === 0}
                  headingAs={CardHeading}
                />
              </Reveal>
            </li>
          ))}

          <li className="lg:col-span-12">
            <Reveal className="h-full">
              <div
                className={cn(
                  ivory,
                  "flex flex-col gap-6 p-5 sm:p-7 xl:flex-row xl:items-center xl:justify-between"
                )}
              >
                <div className="flex max-w-3xl gap-4">
                  <span className="border-primary/15 bg-sand text-primary flex size-11 shrink-0 items-center justify-center rounded-md border">
                    <Info
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.75}
                    />
                  </span>
                  <div>
                    <CardHeading className="font-display text-lg font-semibold text-stone-900 sm:text-xl">
                      Please note
                    </CardHeading>
                    <p className="mt-1 text-[15px] leading-7 text-pretty text-stone-600">
                      {accommodationNote}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
                  <Link
                    href="/contact"
                    className="btn-bevel btn-gold group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
                  >
                    Ask about accommodation
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </Link>
                  <Link
                    href="/venue"
                    className="btn-bevel btn-ivory inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
                  >
                    <MapPin aria-hidden="true" className="size-3.5" />
                    How to reach the venue
                  </Link>
                </div>
              </div>
            </Reveal>
          </li>
        </ul>
      </Container>
    </section>
  );
}
