import { ArrowRight, CalendarClock, Info, Landmark } from "lucide-react";

import { Container } from "@/components/shared/container";
import { CopyButton } from "@/components/shared/copy-button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { importantDates } from "@/data/dates";
import {
  feeCategories,
  paymentDetails,
  registrationFormUrl,
  registrationIntro,
  registrationNotes,
  registrationSteps,
} from "@/data/registration";
import { cn } from "@/lib/utils";

const TBA = "To be announced";

const earlyBirdDeadline = importantDates.find((d) =>
  d.title.toLowerCase().includes("early bird")
);

export function RegistrationSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Sub-headings sit one level below the section heading.
  const SubHeading = headingAs === "h1" ? "h2" : "h3";

  return (
    <section id="registration" className="pb-20 sm:pb-28">
      <Container className="max-w-6xl">
        <SectionHeading
          eyebrow="Join us"
          title="Conference"
          highlight="Registration"
          description={registrationIntro}
          as={headingAs}
        />

        {/* How to register: three steps joined by a line */}
        <ol className="relative grid gap-8 sm:grid-cols-3 sm:gap-6">
          <span
            aria-hidden="true"
            className="from-primary/30 via-brand-light to-primary/30 absolute top-6 right-[16.6%] left-[16.6%] hidden h-px bg-linear-to-r sm:block"
          />
          {registrationSteps.map((step, i) => (
            <li key={step.title}>
              <Reveal
                from="zoom"
                delay={i * 150}
                className="flex flex-col items-center text-center"
              >
                <span className="bg-primary ring-sand relative flex size-12 items-center justify-center rounded-full text-lg font-semibold text-white shadow-md ring-8">
                  {i + 1}
                </span>
                <span className="mt-4 font-semibold text-gray-900">
                  {step.title}
                </span>
                <span className="mt-1 max-w-56 text-sm leading-relaxed text-gray-600">
                  {step.description}
                </span>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Fee categories */}
        <ul className="mt-16 grid items-stretch gap-6 md:grid-cols-3">
          {feeCategories.map(
            (
              { title, description, icon: Icon, earlyBird, regular, featured },
              i
            ) => (
              <li key={title}>
                <Reveal from="bottom" delay={i * 150} className="h-full">
                  <article
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 text-center transition-all duration-300 hover:-translate-y-1.5",
                      featured
                        ? "from-primary to-brand-hover border-transparent bg-linear-to-br text-white shadow-xl"
                        : "border-gray-200 bg-white shadow-sm hover:shadow-xl"
                    )}
                  >
                    <div
                      className={cn(
                        "mx-auto flex size-14 items-center justify-center rounded-xl transition-colors duration-300",
                        featured
                          ? "text-brand-light bg-white/10"
                          : "bg-primary/8 text-primary group-hover:bg-primary group-hover:text-white"
                      )}
                    >
                      <Icon className="size-7" />
                    </div>
                    <SubHeading
                      className={cn(
                        "mt-5 text-xl font-semibold tracking-tight",
                        !featured && "text-gray-900"
                      )}
                    >
                      {title}
                    </SubHeading>
                    <p
                      className={cn(
                        "mt-2 mb-6 text-sm leading-relaxed",
                        featured ? "text-white/80" : "text-gray-600"
                      )}
                    >
                      {description}
                    </p>

                    <dl
                      className={cn(
                        "mt-auto divide-y rounded-xl text-sm",
                        featured
                          ? "divide-white/15 bg-white/10"
                          : "bg-sand divide-gray-200"
                      )}
                    >
                      {[
                        ["Early bird", earlyBird],
                        ["Regular", regular],
                      ].map(([label, amount]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between px-4 py-3"
                        >
                          <dt
                            className={
                              featured ? "text-white/75" : "text-gray-500"
                            }
                          >
                            {label}
                          </dt>
                          <dd
                            className={cn(
                              amount
                                ? "text-xl font-semibold"
                                : "text-xs font-medium tracking-wide",
                              featured
                                ? "text-brand-light"
                                : amount
                                  ? "text-primary"
                                  : "text-gray-400"
                            )}
                          >
                            {amount ?? TBA}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                </Reveal>
              </li>
            )
          )}
        </ul>

        {/* Notes + payment details */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal from="left" className="h-full">
            <div className="h-full rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-8">
              <SubHeading className="flex items-center gap-3 text-xl font-semibold tracking-tight text-gray-900">
                <span className="bg-primary/8 text-primary flex size-10 items-center justify-center rounded-lg">
                  <Info className="size-5" />
                </span>
                Important Notes
              </SubHeading>
              <ul className="mt-6 space-y-3.5">
                {registrationNotes.map((note) => (
                  <li
                    key={note}
                    className="flex gap-3 text-sm leading-relaxed text-gray-600"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-brand-light mt-2 size-1.5 shrink-0 rounded-full"
                    />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal from="right" delay={150} className="h-full">
            <div className="h-full rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-8">
              <SubHeading className="flex items-center gap-3 text-xl font-semibold tracking-tight text-gray-900">
                <span className="bg-primary/8 text-primary flex size-10 items-center justify-center rounded-lg">
                  <Landmark className="size-5" />
                </span>
                Payment Details
              </SubHeading>
              <dl className="mt-6 divide-y divide-gray-100 text-sm">
                {paymentDetails.map(({ label, value, copyable }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt className="text-gray-500">{label}</dt>
                    <dd className="flex items-center gap-1 text-right">
                      {value ? (
                        <>
                          <span
                            className={cn(
                              "font-medium text-gray-900",
                              copyable && "font-mono"
                            )}
                          >
                            {value}
                          </span>
                          {copyable && (
                            <CopyButton value={value} label={label} />
                          )}
                        </>
                      ) : (
                        <span className="text-xs font-medium tracking-wide text-gray-400">
                          {TBA}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Call to action */}
        <Reveal delay={100} className="mt-16">
          <div className="from-primary to-brand-hover flex flex-col items-start justify-between gap-6 rounded-2xl bg-linear-to-r p-8 shadow-xl sm:p-10 md:flex-row md:items-center">
            <div>
              <SubHeading className="text-brand-light text-2xl font-semibold tracking-tight">
                Ready to register?
              </SubHeading>
              {earlyBirdDeadline && (
                <p className="mt-2 flex items-center gap-2 text-white/90">
                  <CalendarClock className="text-brand-soft size-5" />
                  Early bird registration closes on{" "}
                  <strong className="font-semibold text-white">
                    {earlyBirdDeadline.label}
                  </strong>
                </p>
              )}
            </div>
            {registrationFormUrl ? (
              <a
                href={registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-light text-rock hover:bg-brand-soft group inline-flex shrink-0 items-center gap-2 rounded-lg px-7 py-3.5 font-semibold shadow-md transition-colors"
              >
                Register Now
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
            ) : (
              <span className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 rounded-lg border border-white/30 px-7 py-3.5 font-semibold text-white/80">
                Registration opens soon
              </span>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
