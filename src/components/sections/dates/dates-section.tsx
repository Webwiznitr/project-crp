import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { DatesTimeline } from "@/components/sections/dates/dates-timeline";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { importantDates } from "@/data/dates";

export function DatesSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Card titles sit one level below the section heading.
  const itemHeading = Heading === "h1" ? "h2" : "h3";

  return (
    <section id="dates" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Stays in view beside the timeline on desktop */}
          <div className="lg:col-span-5">
            <Reveal className="max-w-xl lg:sticky lg:top-32">
              <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
                <span aria-hidden="true" className="bg-brand-light h-px w-8" />
                Mark your calendar
              </p>
              <Heading className="font-display mt-5 text-balance text-stone-900">
                <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                  Important{" "}
                </span>
                <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                  Dates
                </span>
              </Heading>

              <p className="mt-6 text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
                Key deadlines for authors and participants.
              </p>
              <p className="mt-3 text-[15px] leading-7 text-stone-600 sm:text-base sm:leading-7">
                All dates are in Indian Standard Time.
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <Link
                  href="/submission"
                  className="btn-bevel btn-gold group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
                >
                  Submit an Abstract
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
                <Link
                  href="/register"
                  className="btn-bevel btn-ivory inline-flex h-10 items-center justify-center px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
                >
                  Register
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <DatesTimeline items={importantDates} headingAs={itemHeading} />
          </div>
        </div>
      </Container>
    </section>
  );
}
