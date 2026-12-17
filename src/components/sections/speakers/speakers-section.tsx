import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SpeakerCard } from "@/components/sections/speakers/speaker-card";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { speakers, speakersIntro } from "@/data/speakers";

// `headingAs="h1"` when this is the main content of the Speakers page.
export function SpeakersSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const itemHeading = Heading === "h1" ? "h2" : "h3";
  const ItemHeading = itemHeading;

  return (
    <section id="speakers" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Distinguished guests
            </p>
            <Heading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Invited{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Speakers
              </span>
            </Heading>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
              {speakersIntro}
            </p>
            <Link
              href="/#themes"
              className="btn-bevel btn-ivory group mt-6 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:inline-flex sm:h-9 sm:px-3.5"
            >
              Conference themes
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {speakers.map((speaker, i) => (
            <li key={i}>
              <Reveal delay={(i % 3) * 100} className="h-full">
                <SpeakerCard
                  speaker={speaker}
                  index={i}
                  headingAs={itemHeading}
                />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 sm:mt-12">
          <div className="flex flex-col gap-6 rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] p-6 text-white shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)] sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-brand-light flex items-center gap-3 text-xs font-semibold">
                <span aria-hidden="true" className="bg-brand-light h-px w-6" />
                19 – 21 February 2027
              </p>
              <ItemHeading className="font-display mt-3 text-xl font-semibold text-balance sm:text-2xl">
                Hear them in person at NIT Rourkela
              </ItemHeading>
              <p className="mt-2 text-[15px] leading-7 text-pretty text-white/80">
                Join the keynote and invited lectures over three days of
                discussion on resilient practices in slope stability.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
              <Link
                href="/register"
                className="btn-bevel btn-gold group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                Register
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
              <Link
                href="/dates"
                className="btn-bevel btn-ivory inline-flex h-10 items-center justify-center px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                Important dates
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
