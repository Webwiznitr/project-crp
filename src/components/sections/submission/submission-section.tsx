import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Download,
  SquareArrowOutUpRight,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { importantDates } from "@/data/dates";
import {
  submissionFormUrl,
  submissionGuidelines,
  submissionIntro,
  submissionSteps,
  submissionTemplateUrl,
} from "@/data/submission";

// Google Forms shows a clean, frameless version when `embedded=true` is set.
function toEmbedUrl(url: string) {
  const embed = new URL(url);
  embed.searchParams.set("embedded", "true");
  return embed.toString();
}

// Deadlines that matter to authors (everything before registration).
const authorDates = importantDates.filter(
  (d) => !/registration|^conference$/i.test(d.title)
);

const ivory =
  "border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)]";

const graphPaper =
  "absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]";

// An abstract on its way in: a manuscript sheet with a slope figure on it.
function ManuscriptFigure() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-40 sm:w-44">
      <div className="border-brand-light/55 absolute inset-0 translate-x-3 translate-y-3 rounded-md border" />
      <div className="border-primary/15 absolute inset-0 -rotate-6 rounded-md border bg-[#f7f0e3]" />
      <div className="border-primary/15 relative overflow-hidden rounded-md border bg-white shadow-[0_18px_30px_-18px_rgb(60_20_20/0.55)]">
        <div className="h-1.5 bg-linear-to-r from-[#8f2231] to-[#6f1521]" />
        <div className="px-4 pt-4 pb-5">
          <p className="font-display text-primary text-center text-[10px] font-semibold">
            Extended Abstract
          </p>
          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-stone-900/15" />
          <svg
            viewBox="0 0 120 64"
            className="border-primary/10 bg-sand text-primary mt-3 w-full rounded border"
          >
            <path
              d="M0 20h38l48 30h34v14H0Z"
              fill="currentColor"
              fillOpacity="0.07"
            />
            <path
              d="M0 20h38l48 30h34"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <path
              d="M24 20C24 49 56 59 86 50"
              fill="none"
              className="stroke-brand-light"
              strokeWidth="1.25"
              strokeDasharray="3 2.5"
            />
          </svg>
          <div className="mt-3 space-y-1.5">
            <div className="h-1 rounded-full bg-stone-900/10" />
            <div className="h-1 rounded-full bg-stone-900/10" />
            <div className="h-1 w-4/5 rounded-full bg-stone-900/10" />
            <div className="h-1 rounded-full bg-stone-900/10" />
            <div className="h-1 w-3/5 rounded-full bg-stone-900/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function SubmissionSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const SubHeading = Heading === "h1" ? "h2" : "h3";
  const StepHeading = Heading === "h1" ? "h3" : "h4";

  return (
    <section id="submission" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Call for papers
            </p>
            <Heading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Extended Abstract{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Submission
              </span>
            </Heading>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
              {submissionIntro}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href="#submission-form"
                className="btn-bevel btn-gold group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                Go to the form
                <ArrowDown
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none"
                />
              </a>
              <Link
                href="/#themes"
                className="btn-bevel btn-ivory group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                Conference themes
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Steps */}
        <ol className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3 lg:gap-5">
          {submissionSteps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 100} className="h-full">
                <div className="group relative isolate h-full">
                  <div
                    aria-hidden="true"
                    className="border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                  <div className={`${ivory} flex h-full flex-col p-5 sm:p-6`}>
                    <div className="flex items-center gap-3">
                      <span className="font-display flex size-10 items-center justify-center rounded-md border border-[#5a101a] bg-linear-to-b from-[#9c2a39] to-[#7c1826] text-sm font-semibold text-white tabular-nums shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden="true"
                        className="from-brand-light/70 h-px flex-1 bg-linear-to-r to-transparent"
                      />
                      <span className="text-xs font-medium text-stone-500">
                        Step {i + 1} of {submissionSteps.length}
                      </span>
                    </div>
                    <StepHeading className="font-display mt-5 text-lg leading-snug font-semibold text-balance text-stone-900 sm:text-xl">
                      {step.title}
                    </StepHeading>
                    <p className="mt-2 text-[15px] leading-7 text-pretty text-stone-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid items-start gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Sidebar: deadlines + guidelines, in view while the form scrolls */}
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
            <Reveal>
              <div className="rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] p-5 text-white shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)] sm:p-6">
                <p className="text-brand-light flex items-center gap-3 text-xs font-semibold">
                  <span
                    aria-hidden="true"
                    className="bg-brand-light h-px w-6"
                  />
                  For authors
                </p>
                <SubHeading className="font-display mt-3 text-xl font-semibold">
                  Key deadlines
                </SubHeading>
                <ol className="mt-3 divide-y divide-white/12">
                  {authorDates.map((d) => (
                    <li key={d.title} className="py-3.5">
                      <p className="font-display text-brand-light text-[17px] font-semibold tabular-nums">
                        <time dateTime={d.date}>{d.label}</time>
                      </p>
                      <p className="mt-0.5 text-sm leading-6 text-white/80">
                        {d.title}
                      </p>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/dates"
                  className="btn-bevel btn-gold group mt-3 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9"
                >
                  All important dates
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className={`${ivory} p-5 sm:p-6`}>
                <p className="text-primary flex items-center gap-3 text-xs font-semibold">
                  <span
                    aria-hidden="true"
                    className="bg-brand-light h-px w-6"
                  />
                  Before you submit
                </p>
                <SubHeading className="font-display mt-3 text-xl font-semibold text-stone-900">
                  Guidelines
                </SubHeading>
                <ul className="mt-3 divide-y divide-stone-900/10">
                  {submissionGuidelines.map((g) => (
                    <li
                      key={g}
                      className="flex gap-3 py-3.5 text-sm leading-6 text-pretty text-stone-600"
                    >
                      <span
                        aria-hidden="true"
                        className="bg-brand-light mt-2.5 size-1.5 shrink-0 rounded-full"
                      />
                      {g}
                    </li>
                  ))}
                </ul>
                {submissionTemplateUrl ? (
                  <a
                    href={submissionTemplateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-bevel btn-maroon mt-3 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9"
                  >
                    <Download aria-hidden="true" className="size-3.5" />
                    Download template
                  </a>
                ) : (
                  <p className="border-primary/20 mt-3 flex min-h-10 items-center justify-center gap-2 rounded-md border border-dashed px-4 text-[13px] font-medium text-stone-500">
                    <Download aria-hidden="true" className="size-3.5" />
                    Template coming soon
                  </p>
                )}
              </div>
            </Reveal>
          </div>

          {/* Google Form */}
          <Reveal
            id="submission-form"
            delay={120}
            className="min-w-0 scroll-mt-24 lg:col-span-8"
          >
            <div className={`${ivory} p-1.5 sm:p-2`}>
              <div className="flex flex-wrap items-center justify-between gap-3 px-3 pt-2.5 pb-4 sm:px-4 sm:pt-3">
                <SubHeading className="font-display text-xl font-semibold text-stone-900">
                  Submission form
                </SubHeading>
                {submissionFormUrl && (
                  <a
                    href={submissionFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-bevel btn-ivory inline-flex h-9 items-center gap-1.5 px-3.5 text-[13px] font-semibold"
                  >
                    Open in a new tab
                    <SquareArrowOutUpRight
                      aria-hidden="true"
                      className="size-3.5"
                    />
                  </a>
                )}
              </div>

              {submissionFormUrl ? (
                <iframe
                  src={toEmbedUrl(submissionFormUrl)}
                  title="Abstract submission form"
                  loading="lazy"
                  className="border-primary/10 block h-[1200px] w-full rounded-md border bg-white"
                >
                  Loading…
                </iframe>
              ) : (
                <div className="border-primary/10 bg-sand relative flex min-h-[32rem] flex-col items-center justify-center overflow-hidden rounded-md border px-6 py-14 text-center [--grid:rgb(139_30_45/0.055)] lg:min-h-[40rem]">
                  <div aria-hidden="true" className={graphPaper} />
                  <div className="relative">
                    <ManuscriptFigure />
                    <p className="font-display mt-10 text-2xl font-semibold text-balance text-stone-900">
                      The submission form opens soon
                    </p>
                    <p className="mx-auto mt-3 max-w-md text-[15px] leading-7 text-pretty text-stone-600 sm:text-base sm:leading-7">
                      The online form will appear here once submissions open.
                      Meanwhile, prepare your abstract using the guidelines.
                    </p>
                    <Link
                      href="/contact"
                      className="btn-bevel btn-ivory mt-6 inline-flex h-10 items-center justify-center px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
                    >
                      Have a question? Contact us
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
