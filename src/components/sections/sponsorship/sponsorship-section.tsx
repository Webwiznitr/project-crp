import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { SponsorLogo } from "@/components/sections/sponsorship/sponsor-logo";
import { SponsorMarquee } from "@/components/sections/sponsorship/sponsor-marquee";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/config/site";
import {
  sponsorCallToAction,
  sponsors,
  sponsorsIntro,
  technicalPartner,
} from "@/data/sponsors";

const sponsorMailto = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(`Sponsorship – ${siteConfig.shortName} ${siteConfig.year}`)}`;

const graphPaper =
  "absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]";

export function SponsorshipSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const SubHeading = Heading === "h1" ? "h2" : "h3";

  return (
    <section id="sponsorship" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Partners &amp; collaborators
            </p>
            <Heading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Our{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Sponsors
              </span>
            </Heading>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
              {sponsorsIntro}
            </p>
            <a
              href={sponsorMailto}
              className="btn-bevel btn-gold group mt-6 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:inline-flex sm:h-9 sm:px-3.5"
            >
              Become a sponsor
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>
        </Reveal>

        {/* Sponsor logos */}
        <Reveal className="mt-12 sm:mt-14">
          <div className="border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] p-1.5 shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)] sm:p-2">
            <div className="border-primary/10 bg-sand relative overflow-hidden rounded-md border py-6 [--grid:rgb(139_30_45/0.055)] sm:py-10">
              <div aria-hidden="true" className={graphPaper} />
              <div className="relative">
                <SponsorMarquee sponsors={sponsors} />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Technical partner */}
        <div className="mt-20 grid items-center gap-10 sm:mt-28 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <Reveal className="max-w-xl">
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              In collaboration with
            </p>
            <SubHeading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Our{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Technical Partner
              </span>
            </SubHeading>
          </Reveal>

          <Reveal delay={100} className="pr-3 pb-3">
            <div className="relative isolate">
              <div
                aria-hidden="true"
                className="border-brand-light/55 absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-md border sm:translate-x-3 sm:translate-y-3"
              />
              <div className="border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] p-1.5 shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)] sm:p-2">
                <div className="border-primary/10 bg-sand relative flex justify-center overflow-hidden rounded-md border px-5 py-10 [--grid:rgb(139_30_45/0.055)] sm:py-16">
                  <div aria-hidden="true" className={graphPaper} />
                  <SponsorLogo
                    sponsor={technicalPartner}
                    className="h-44 w-full max-w-sm"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Invitation to sponsor */}
        <Reveal className="mt-20 sm:mt-28">
          <div className="flex flex-col gap-6 rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] p-6 text-white shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)] sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-brand-light flex items-center gap-3 text-xs font-semibold">
                <span aria-hidden="true" className="bg-brand-light h-px w-6" />
                Partner with us
              </p>
              <SubHeading className="font-display mt-3 text-xl font-semibold text-balance sm:text-2xl">
                {sponsorCallToAction.title}
              </SubHeading>
              <p className="mt-2 text-[15px] leading-7 text-pretty text-white/80">
                {sponsorCallToAction.description}
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
              <a
                href={sponsorMailto}
                className="btn-bevel btn-gold inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                <Mail aria-hidden="true" className="size-3.5" />
                {sponsorCallToAction.label}
              </a>
              <Link
                href="/contact"
                className="btn-bevel btn-ivory inline-flex h-10 items-center justify-center px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                Contact page
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
