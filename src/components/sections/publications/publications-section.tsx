import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PublicationCover } from "@/components/sections/publications/publication-cover";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { publicationOutlets, publicationsStatement } from "@/data/publications";

export function PublicationsSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Card titles sit one level below the section heading.
  const CardHeading = Heading === "h1" ? "h2" : "h3";

  return (
    <section id="publications" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Publications
            </p>
            <Heading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Conference{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Publications
              </span>
            </Heading>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            {/* Statement, with the publication outlets emphasised */}
            <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
              {publicationsStatement.before}{" "}
              {publicationOutlets.map((outlet, i) => (
                <Fragment key={outlet.title}>
                  {i > 0 &&
                    (i === publicationOutlets.length - 1 ? " or " : ", ")}
                  <strong className="text-primary font-semibold">
                    {outlet.mention}
                  </strong>
                </Fragment>
              ))}
              {publicationsStatement.after}
            </p>
            <Link
              href="/dates"
              className="btn-bevel btn-ivory group mt-6 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:inline-flex sm:h-9 sm:px-3.5"
            >
              View Important Dates
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3 md:gap-5">
          {publicationOutlets.map((outlet, i) => {
            const card = (
              <article className="border-primary/20 flex h-full flex-col rounded-md border bg-linear-to-b from-white to-[#f7f0e3] p-1.5 shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)] sm:p-2">
                {/* The book, standing on the same graph paper as the theme drawings */}
                <div className="border-primary/10 bg-sand relative flex items-center justify-center overflow-hidden rounded-md border py-9 [--grid:rgb(139_30_45/0.055)]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]"
                  />
                  <PublicationCover outlet={outlet} />
                </div>

                <div className="flex flex-1 flex-col px-3 pt-5 pb-4 sm:px-4">
                  <p className="text-primary text-xs font-semibold tabular-nums">
                    Publication {String(i + 1).padStart(2, "0")}
                  </p>
                  <CardHeading className="font-display mt-2 text-xl leading-snug font-semibold text-stone-900">
                    {outlet.title}
                  </CardHeading>
                  <p className="mt-3 flex items-center gap-3 text-[13px] text-stone-600">
                    <span
                      aria-hidden="true"
                      className="bg-brand-light h-px w-3 shrink-0"
                    />
                    {outlet.badge}
                  </p>
                </div>
              </article>
            );

            return (
              <li key={outlet.title} className="min-w-0">
                <Reveal delay={i * 90} className="h-full">
                  <div className="group relative isolate h-full">
                    {/* The gold line from the photo frames slides out on hover */}
                    <div
                      aria-hidden="true"
                      className="border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none"
                    />
                    {outlet.href ? (
                      <a
                        href={outlet.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-visible:ring-primary/50 block h-full rounded-md outline-none focus-visible:ring-2"
                      >
                        {card}
                      </a>
                    ) : (
                      card
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
