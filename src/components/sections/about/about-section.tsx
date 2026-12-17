import Link from "next/link";
import Image from "next/image";
import { ArrowRight, SquareArrowOutUpRight } from "lucide-react";

import { HeroSlideshow } from "@/components/sections/hero/hero-slideshow";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import {
  aboutContent,
  aboutSlides,
  departmentHighlight,
  institutionContent,
} from "@/data/about";

export function AboutSection() {
  const {
    eyebrow,
    headingPrefix,
    headingHighlight,
    paragraphs,
    primaryAction,
    secondaryAction,
  } = aboutContent;

  return (
    <section id="about" className="scroll-mt-20 pb-20 sm:pb-28">
      {/* About the conference: same grid, type scale and framing as the hero, mirrored */}
      <Container className="max-w-[88rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <Reveal delay={120} className="max-w-xl lg:order-2">
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              {eyebrow}
            </p>

            <h2 className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                {headingPrefix}{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                {headingHighlight}
              </span>
            </h2>

            {paragraphs.map((text, i) => (
              <p
                key={text.slice(0, 40)}
                className={
                  i === 0
                    ? "mt-6 text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]"
                    : "mt-4 text-[15px] leading-7 text-pretty text-stone-600 sm:text-base sm:leading-7"
                }
              >
                {text}
              </p>
            ))}

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link
                href={primaryAction.href}
                className="btn-bevel btn-gold group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                {primaryAction.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
              <Link
                href={secondaryAction.href}
                className="btn-bevel btn-ivory inline-flex h-10 items-center justify-center px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                {secondaryAction.label}
              </Link>
            </div>
          </Reveal>

          <Reveal className="min-w-0 lg:order-1">
            <HeroSlideshow
              slides={aboutSlides}
              priority={false}
              label="Photos from past events"
            />
          </Reveal>
        </div>
      </Container>

      {/* About the host institution: same system, photo back on the right */}
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <Reveal className="max-w-xl min-w-0">
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              {institutionContent.eyebrow}
            </p>

            <h2 className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                {institutionContent.headingPrefix}{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                {institutionContent.headingHighlight}
              </span>
            </h2>

            {institutionContent.paragraphs.map((paragraph, i) => (
              <p
                key={paragraph.slice(0, 40)}
                className={
                  i === 0
                    ? "mt-6 text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]"
                    : "mt-4 text-[15px] leading-7 text-pretty text-stone-600 sm:text-base sm:leading-7"
                }
              >
                {paragraph}
              </p>
            ))}

            <dl className="mt-7 grid grid-cols-3 border-y border-stone-900/10">
              {institutionContent.facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={
                    i === 0
                      ? "flex min-w-0 flex-col py-4 pr-3"
                      : "flex min-w-0 flex-col border-l border-stone-900/10 py-4 pr-3 pl-4 sm:pl-6"
                  }
                >
                  <dt className="order-2 mt-1 text-xs leading-snug text-stone-500">
                    {fact.label}
                  </dt>
                  <dd className="font-display text-primary text-2xl font-semibold tabular-nums sm:text-[1.75rem]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={institutionContent.action.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bevel btn-ivory mt-7 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:inline-flex sm:h-9 sm:px-3.5"
            >
              {institutionContent.action.label}
              <SquareArrowOutUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <figure className="relative isolate">
              <div
                aria-hidden="true"
                className="border-brand-light/55 pointer-events-none absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-md border sm:translate-x-3 sm:translate-y-3"
              />
              <div className="border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] p-1.5 shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-20px_rgb(60_30_20/0.5)] sm:p-2">
                <div className="relative aspect-4/3 overflow-hidden rounded-md bg-stone-200">
                  <Image
                    src={institutionContent.image.src}
                    alt={institutionContent.image.alt}
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-black/10 ring-inset"
                  />
                </div>
                <figcaption className="px-1.5 pt-2.5 pb-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="text-xs font-medium text-stone-700">
                      {institutionContent.name}
                      <span className="font-normal text-stone-500">
                        {" "}
                        · {institutionContent.nameCaption}
                      </span>
                    </p>
                    <p className="text-primary text-xs font-semibold tabular-nums">
                      Est. {institutionContent.established}
                    </p>
                  </div>
                  {institutionContent.image.credit && (
                    <p className="mt-1 text-[10px] leading-tight text-stone-500">
                      {institutionContent.image.credit}
                    </p>
                  )}
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </div>

        {/* Organising department */}
        <Reveal delay={100} className="mt-16 sm:mt-24">
          <div className="relative isolate">
            <div
              aria-hidden="true"
              className="border-brand-light/55 pointer-events-none absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-md border sm:translate-x-3 sm:translate-y-3"
            />
            <div className="relative overflow-hidden rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] px-6 py-8 shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)] sm:px-10 sm:py-10">
              {/* Faint contour lines, echoing the page background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[repeating-radial-gradient(ellipse_at_100%_0%,transparent_0,transparent_28px,var(--brand-light)_29px,transparent_30px)] [mask-image:linear-gradient(to_left,black,transparent_55%)] opacity-[0.12]"
              />
              <div className="relative flex flex-col items-start gap-7 md:flex-row md:items-center md:justify-between md:gap-12">
                <div className="max-w-3xl">
                  <p className="text-brand-light flex items-center gap-3 text-[13px] font-semibold">
                    <span
                      aria-hidden="true"
                      className="bg-brand-light h-px w-8"
                    />
                    Organised by
                  </p>
                  <h3 className="font-display mt-3 text-2xl leading-tight font-semibold tracking-[-0.01em] text-balance text-white sm:text-[1.875rem]">
                    {departmentHighlight.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-pretty text-white/80">
                    {departmentHighlight.description}
                  </p>
                </div>
                <a
                  href={departmentHighlight.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bevel btn-gold flex h-10 w-full shrink-0 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:w-auto sm:px-3.5"
                >
                  {departmentHighlight.action.label}
                  <SquareArrowOutUpRight
                    aria-hidden="true"
                    className="size-3.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
