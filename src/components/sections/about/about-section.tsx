import Link from "next/link";
import Image from "next/image";
import { ArrowRight, SquareArrowOutUpRight } from "lucide-react";

import { ZoomCarousel } from "@/components/shared/zoom-carousel";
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
    <section id="about" className="py-20 sm:py-28">
      <Container className="max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal from="left">
            <p className="text-primary flex items-center gap-3 text-sm font-medium tracking-[0.25em] uppercase">
              <span className="bg-brand-light h-px w-10" />
              {eyebrow}
            </p>
            <h2 className="mt-4 text-4xl leading-tight font-light tracking-tight text-gray-800 sm:text-5xl">
              {headingPrefix}{" "}
              <span className="from-primary via-primary to-brand-light block bg-linear-to-r bg-clip-text pb-1 font-semibold text-transparent sm:text-6xl">
                {headingHighlight}
              </span>
            </h2>
            <span
              aria-hidden="true"
              className="from-primary to-brand-light mt-5 block h-1 w-24 rounded-full bg-linear-to-r"
            />

            {paragraphs.map((text, i) => (
              <p
                key={text.slice(0, 40)}
                className={`${i === 0 ? "mt-8" : "mt-4"} text-base leading-[1.85] text-gray-600 sm:text-justify sm:text-[1.05rem] lg:text-left xl:text-justify`}
              >
                {text}
              </p>
            ))}

            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link
                href={primaryAction.href}
                className="border-primary text-primary hover:bg-primary rounded-lg border-2 px-6 py-3 font-medium transition-colors hover:text-white"
              >
                {primaryAction.label}
              </Link>
              <Link
                href={secondaryAction.href}
                className="hover:text-primary group inline-flex items-center gap-2 font-medium text-gray-700 transition-colors"
              >
                {secondaryAction.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal from="right" delay={200}>
            <ZoomCarousel slides={aboutSlides} />
          </Reveal>
        </div>

        {/* About the Institution: heading, then a photo card beside the text and key facts */}
        <Reveal className="mt-24">
          <p className="text-primary flex items-center gap-3 text-sm font-medium tracking-[0.25em] uppercase">
            <span className="bg-brand-light h-px w-10" />
            {institutionContent.eyebrow}
          </p>
          <h3 className="mt-4 text-4xl leading-tight font-light tracking-tight text-gray-800 sm:text-5xl">
            {institutionContent.headingPrefix}{" "}
            <span className="from-primary via-primary to-brand-light bg-linear-to-r bg-clip-text pb-1 font-semibold text-transparent">
              {institutionContent.headingHighlight}
            </span>
          </h3>
          <span
            aria-hidden="true"
            className="from-primary to-brand-light mt-5 block h-1 w-24 rounded-full bg-linear-to-r"
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Photo card: stretches to the height of the text beside it */}
          <Reveal from="left" className="min-w-0 lg:col-span-5">
            <figure className="relative lg:h-full">
              <span
                aria-hidden="true"
                className="border-brand-light/60 absolute -inset-3 -z-10 hidden rounded-[1.75rem] border sm:block"
              />
              <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-gray-200 shadow-2xl lg:aspect-auto lg:h-full lg:min-h-96">
                <Image
                  src={institutionContent.image.src}
                  alt={institutionContent.image.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-center"
                />
                {/* Shade so the name stays readable on the photo */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"
                />
                <span className="bg-brand-light text-rock absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold tracking-[0.15em] uppercase shadow-md">
                  Est. {institutionContent.established}
                </span>
                {institutionContent.image.credit && (
                  <span className="absolute top-4 right-4 max-w-[55%] text-right text-[0.6rem] leading-tight text-white/70 [text-shadow:0_1px_2px_rgb(0_0_0/0.6)]">
                    {institutionContent.image.credit}
                  </span>
                )}
                <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    {institutionContent.name}
                  </p>
                  <p className="mt-2 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#F5DEC6] uppercase sm:text-sm">
                    <span
                      aria-hidden="true"
                      className="bg-brand-light h-px w-8"
                    />
                    {institutionContent.nameCaption}
                  </p>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          {/* Text, key facts and link */}
          <Reveal from="right" delay={150} className="min-w-0 lg:col-span-7">
            {institutionContent.paragraphs.map((text, i) => (
              <p
                key={text.slice(0, 40)}
                className={
                  i === 0
                    ? "text-lg leading-relaxed font-medium text-gray-800 sm:text-xl"
                    : "mt-5 text-base leading-[1.8] text-gray-600 sm:text-[1.05rem]"
                }
              >
                {text}
              </p>
            ))}

            <dl className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
              {institutionContent.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="min-w-0 rounded-2xl border border-gray-200 bg-white px-2 py-4 text-center shadow-sm sm:px-4 sm:py-5"
                >
                  <dt className="sr-only">{fact.label}</dt>
                  <dd className="from-primary to-brand-light bg-linear-to-r bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
                    {fact.value}
                  </dd>
                  <dd
                    aria-hidden="true"
                    className="mt-1 text-[0.65rem] leading-snug font-medium text-gray-500 uppercase sm:text-xs sm:tracking-wide"
                  >
                    {fact.label}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={institutionContent.action.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-primary text-primary hover:bg-primary mt-8 inline-flex items-center gap-2 rounded-lg border-2 px-6 py-3 font-medium transition-colors hover:text-white"
            >
              {institutionContent.action.label}
              <SquareArrowOutUpRight className="size-4" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={100} className="mt-20">
          <div className="from-primary to-brand-hover flex flex-col items-start justify-between gap-6 rounded-2xl bg-linear-to-r p-6 shadow-xl sm:p-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="text-brand-light text-2xl font-semibold tracking-tight">
                {departmentHighlight.name}
              </h3>
              <p className="mt-3 leading-relaxed text-white/90">
                {departmentHighlight.description}
              </p>
            </div>
            <a
              href={departmentHighlight.action.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-light text-rock hover:bg-brand-soft shrink-0 rounded-lg px-6 py-3 text-sm font-semibold tracking-[0.12em] uppercase shadow-md transition-colors"
            >
              {departmentHighlight.action.label}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
