import {
  ArrowDown,
  ArrowRight,
  Factory,
  FlaskConical,
  GraduationCap,
  Landmark,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { CopyButton } from "@/components/shared/copy-button";
import { Reveal } from "@/components/shared/reveal";
import { importantDates } from "@/data/dates";
import {
  feeCategories,
  paymentDetails,
  registrationFormUrl,
  registrationIntro,
  registrationNotes,
} from "@/data/registration";
import { cn } from "@/lib/utils";

const TBA = "To be announced";

const registrationDeadline = importantDates.find((d) =>
  d.title.toLowerCase().includes("last date of registration")
);

// Icons for the fee cards, in the order of `feeCategories`.
const categoryIcons: LucideIcon[] = [GraduationCap, FlaskConical, Factory];

const ivory =
  "border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)]";

const maroon =
  "rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] text-white shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)]";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-primary flex items-center gap-3 text-xs font-semibold">
      <span aria-hidden="true" className="bg-brand-light h-px w-6" />
      {children}
    </p>
  );
}

export function RegistrationSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Group titles sit one level below the section heading, card titles below those.
  const SubHeading = Heading === "h1" ? "h2" : "h3";
  const CardHeading = Heading === "h1" ? "h3" : "h4";

  return (
    <section id="registration" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Schedule &amp; registration
            </p>
            <Heading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Conference{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Registration &amp; Fees
              </span>
            </Heading>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
              {registrationIntro}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href="#fees"
                className="btn-bevel btn-gold group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                View fees
                <ArrowDown
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none"
                />
              </a>
              <a
                href="#payment"
                className="btn-bevel btn-ivory inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                <Landmark aria-hidden="true" className="size-3.5" />
                Payment details
              </a>
            </div>
          </div>
        </Reveal>

        {/* Fees: one card per category */}
        <div id="fees" className="mt-12 scroll-mt-24 sm:mt-14">
          <SubHeading className="sr-only">Registration fees</SubHeading>
          <ul className="grid gap-4 sm:gap-5 lg:grid-cols-3">
            {feeCategories.map(({ title, igsMember, nonMember }, i) => {
              const Icon = categoryIcons[i] ?? GraduationCap;
              return (
                <li key={title}>
                  <Reveal delay={i * 100} className="h-full">
                    <div className="group relative isolate h-full">
                      <div
                        aria-hidden="true"
                        className="border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none"
                      />
                      <article
                        className={cn(
                          ivory,
                          "flex h-full flex-col p-1.5 sm:p-2"
                        )}
                      >
                        <div
                          className={cn(
                            maroon,
                            "relative flex min-h-36 flex-col justify-between gap-6 overflow-hidden p-4 shadow-none [--grid:rgb(255_255_255/0.055)] sm:p-5"
                          )}
                        >
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]"
                          />
                          <Icon
                            aria-hidden="true"
                            className="absolute -right-4 -bottom-5 size-32 text-white/[0.07] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 motion-reduce:transition-none"
                            strokeWidth={1}
                          />
                          <span className="relative flex size-10 items-center justify-center rounded-md border border-[#8a6a1c] bg-linear-to-b from-[#efd18a] to-[#d4ab4e] text-[#2b1d04]">
                            <Icon
                              aria-hidden="true"
                              className="size-5"
                              strokeWidth={1.75}
                            />
                          </span>
                          <CardHeading className="font-display relative max-w-[16rem] text-xl leading-snug font-semibold text-balance text-white">
                            {title}
                          </CardHeading>
                        </div>

                        <div className="flex flex-1 flex-col px-2 sm:px-3">
                          <table className="w-full">
                            <caption className="sr-only">
                              Registration fees: {title}
                            </caption>
                            <thead>
                              <tr className="border-b border-stone-900/10 text-[11px] text-stone-500">
                                <th
                                  scope="col"
                                  className="py-3 text-left font-medium"
                                >
                                  Membership
                                </th>
                                <th
                                  scope="col"
                                  className="py-3 pl-2 text-right font-medium"
                                >
                                  Offline
                                </th>
                                <th
                                  scope="col"
                                  className="py-3 pl-2 text-right font-medium"
                                >
                                  Online
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-900/10">
                              {(
                                [
                                  ["IGS Member", igsMember],
                                  ["Non-IGS Member", nonMember],
                                ] as const
                              ).map(([membership, fees]) => (
                                <tr key={membership}>
                                  <th
                                    scope="row"
                                    className="py-4 text-left text-[13px] leading-snug font-medium text-stone-600"
                                  >
                                    {membership}
                                  </th>
                                  <td className="font-display py-4 pl-2 text-right text-[17px] font-semibold whitespace-nowrap text-stone-900 tabular-nums">
                                    {fees.offline}
                                  </td>
                                  <td className="font-display text-primary py-4 pl-2 text-right text-[17px] font-semibold whitespace-nowrap tabular-nums">
                                    {fees.online}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </article>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-stone-500">
            Registration fees include GST. IGS = Indian Geotechnical Society.
          </p>
        </div>

        {/* Dates, notes, payment and the call to action */}
        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-5 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <div className={cn(ivory, "h-full p-5 sm:p-7")}>
              <Eyebrow>Mark your calendar</Eyebrow>
              <SubHeading className="font-display mt-3 text-xl font-semibold text-stone-900 sm:text-2xl">
                Important dates
              </SubHeading>
              <table className="mt-3 w-full text-sm">
                <caption className="sr-only">Important dates</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Information</th>
                    <th scope="col">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-900/10">
                  {importantDates.map((d) => (
                    <tr key={d.title}>
                      <th
                        scope="row"
                        className="py-3.5 pr-4 text-left leading-snug font-normal text-stone-600"
                      >
                        {d.title}
                      </th>
                      <td className="font-display text-primary py-3.5 text-right text-[15px] font-semibold tabular-nums sm:whitespace-nowrap">
                        {d.label}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={100} className="min-w-0 lg:col-span-5">
            <div className={cn(ivory, "h-full p-5 sm:p-7")}>
              <Eyebrow>Before you register</Eyebrow>
              <SubHeading className="font-display mt-3 text-xl font-semibold text-stone-900 sm:text-2xl">
                Important notes
              </SubHeading>
              <ul className="mt-3 divide-y divide-stone-900/10">
                {registrationNotes.map((note) => (
                  <li
                    key={note}
                    className="flex gap-3 py-3.5 text-sm leading-6 text-pretty text-stone-600"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-brand-light mt-2.5 size-1.5 shrink-0 rounded-full"
                    />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal id="payment" className="min-w-0 scroll-mt-24 lg:col-span-7">
            <div className={cn(ivory, "h-full p-5 sm:p-7")}>
              <Eyebrow>How to pay</Eyebrow>
              <SubHeading className="font-display mt-3 text-xl font-semibold text-stone-900 sm:text-2xl">
                Payment details
              </SubHeading>
              <dl className="mt-3 divide-y divide-stone-900/10 text-sm">
                {paymentDetails.map(({ label, value, copyable }) => (
                  <div
                    key={label}
                    className="flex min-h-12 items-center justify-between gap-4 py-2"
                  >
                    <dt className="text-stone-500">{label}</dt>
                    <dd className="flex min-w-0 items-center gap-2 text-right">
                      {value ? (
                        <>
                          <span
                            className={cn(
                              "min-w-0 font-medium wrap-anywhere text-stone-900",
                              copyable && "font-mono"
                            )}
                          >
                            {value}
                          </span>
                          {copyable && (
                            <CopyButton
                              value={value}
                              label={label}
                              className="shrink-0"
                            />
                          )}
                        </>
                      ) : (
                        <span className="text-primary font-medium">{TBA}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={100} className="min-w-0 lg:col-span-5">
            <div
              className={cn(
                maroon,
                "relative flex h-full min-h-64 flex-col justify-between gap-8 overflow-hidden p-6 [--grid:rgb(255_255_255/0.055)] sm:p-8"
              )}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]"
              />
              <div className="relative">
                <p className="text-brand-light flex items-center gap-3 text-xs font-semibold">
                  <span
                    aria-hidden="true"
                    className="bg-brand-light h-px w-6"
                  />
                  19 – 21 February 2027
                </p>
                <SubHeading className="font-display mt-3 text-2xl font-semibold sm:text-[1.75rem]">
                  Ready to register?
                </SubHeading>
              </div>

              {registrationDeadline && (
                <div className="relative border-t border-white/12 pt-6">
                  <p className="text-sm text-white/70">
                    Last date of registration
                  </p>
                  <p className="font-display text-brand-light mt-1 text-3xl font-semibold tabular-nums">
                    <time dateTime={registrationDeadline.date}>
                      {registrationDeadline.label}
                    </time>
                  </p>
                </div>
              )}

              {registrationFormUrl ? (
                <a
                  href={registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bevel btn-gold group relative flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold"
                >
                  Register now
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </a>
              ) : (
                <span className="relative flex h-10 cursor-not-allowed items-center justify-center rounded-md border border-dashed border-white/35 px-4 text-[13px] font-semibold text-white/80">
                  Registration opens soon
                </span>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
