import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Globe,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";

import { ContactForm } from "@/components/sections/contact/contact-form";
import { Container } from "@/components/shared/container";
import { CopyButton } from "@/components/shared/copy-button";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/config/site";
import { contactIntro, contactPersons } from "@/data/contact";
import { cn } from "@/lib/utils";

const { contact } = siteConfig;

interface ContactChannel {
  label: string;
  icon: LucideIcon;
  lines: string[];
  href: string;
  copy?: string;
}

const channels: ContactChannel[] = [
  {
    label: "Email",
    icon: Mail,
    lines: [contact.email],
    href: `mailto:${contact.email}`,
    copy: contact.email,
  },
  // Shown only once a phone number is published.
  ...(contact.phone
    ? [
        {
          label: "Phone",
          icon: Phone,
          lines: [contact.phone],
          href: `tel:${contact.phone.replace(/\s/g, "")}`,
          copy: contact.phone,
        },
      ]
    : []),
  {
    label: "Website",
    icon: Globe,
    lines: [contact.website],
    href: `https://${contact.website}`,
  },
  {
    label: "Address",
    icon: MapPin,
    lines: contact.address,
    href: "/venue",
  },
];

const quickLinks = [
  { label: "Venue & travel", href: "/venue" },
  { label: "Registration", href: "/register" },
  { label: "Call for papers", href: "/#themes" },
];

const ivory =
  "border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)]";

// The gold line from the photo frames, sliding out on hover (parent needs group + isolate).
const hoverLine =
  "border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none";

const initials = (name: string) =>
  name
    .replace(/^(Prof|Dr)\.?\s+/, "")
    .split(/\s+/)
    .filter((_, i, words) => i === 0 || i === words.length - 1)
    .map((word) => word[0])
    .join("");

export function ContactSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const GroupHeading = Heading === "h1" ? "h2" : "h3";
  const CardHeading = Heading === "h1" ? "h3" : "h4";

  return (
    <section id="contact" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Get in touch
            </p>
            <Heading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Contact{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                The Organising Team
              </span>
            </Heading>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
              {contactIntro}
            </p>
            <a
              href="#contact-form"
              className="btn-bevel btn-gold group mt-6 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:inline-flex sm:h-9 sm:px-3.5"
            >
              Write to us
              <ArrowDown
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:mt-14 sm:gap-5 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-7">
            {/* Contact channels */}
            <ul className="grid items-stretch gap-4 sm:grid-cols-2 sm:gap-5">
              {channels.map(({ label, icon: Icon, lines, href, copy }, i) => {
                const external = href.startsWith("http");
                const wide = i === 0;
                return (
                  <li
                    key={label}
                    className={cn(
                      "min-w-0",
                      wide
                        ? "sm:col-span-2"
                        : // A lone tile on the last row takes the full width.
                          i === channels.length - 1 &&
                            channels.length % 2 === 0 &&
                            "sm:col-span-2"
                    )}
                  >
                    <Reveal delay={i * 90} className="h-full">
                      <div className="group relative isolate h-full">
                        <div aria-hidden="true" className={hoverLine} />
                        <article
                          className={cn(
                            ivory,
                            "flex h-full flex-col p-1.5 sm:p-2"
                          )}
                        >
                          <div className="border-primary/10 bg-sand relative flex items-center justify-between overflow-hidden rounded-md border px-4 py-4 [--grid:rgb(139_30_45/0.055)]">
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]"
                            />
                            <span className="relative flex size-11 items-center justify-center rounded-md border border-[#5a101a] bg-linear-to-b from-[#9c2a39] to-[#7c1826] text-white shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12)]">
                              <Icon
                                aria-hidden="true"
                                className="size-5"
                                strokeWidth={1.75}
                              />
                            </span>
                            {copy && (
                              <CopyButton
                                value={copy}
                                label={label}
                                className="relative size-9"
                              />
                            )}
                          </div>
                          <div className="min-w-0 px-3 pt-4 pb-3 sm:px-4">
                            <CardHeading className="text-primary text-xs font-semibold">
                              {label}
                            </CardHeading>
                            <a
                              href={href}
                              {...(external && {
                                target: "_blank",
                                rel: "noopener noreferrer",
                              })}
                              className={cn(
                                "font-display hover:text-primary mt-1 block leading-snug font-semibold wrap-anywhere text-stone-900 transition-colors",
                                wide ? "text-lg sm:text-2xl" : "text-[17px]"
                              )}
                            >
                              {lines.map((line) => (
                                <span key={line} className="block">
                                  {line}
                                </span>
                              ))}
                            </a>
                          </div>
                        </article>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>

            {/* Contact persons */}
            <Reveal className="flex-1">
              <div className={cn(ivory, "h-full p-5 sm:p-7")}>
                <p className="text-primary flex items-center gap-3 text-xs font-semibold">
                  <span
                    aria-hidden="true"
                    className="bg-brand-light h-px w-6"
                  />
                  Organising committee
                </p>
                <GroupHeading className="font-display mt-3 text-xl font-semibold text-stone-900 sm:text-2xl">
                  Contact persons
                </GroupHeading>
                <ul className="mt-3 divide-y divide-stone-900/10">
                  {contactPersons.map(
                    ({ name, role, affiliation, email, phone }) => (
                      <li
                        key={name}
                        className="flex items-center gap-3.5 py-3.5 last:pb-0"
                      >
                        <span
                          aria-hidden="true"
                          className="border-brand-light/60 bg-sand font-display text-primary flex size-11 shrink-0 items-center justify-center rounded-full border text-sm font-semibold"
                        >
                          {initials(name)}
                        </span>
                        <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          <div>
                            <p className="font-display text-[17px] leading-snug font-semibold text-stone-900">
                              {name}
                            </p>
                            <p className="mt-0.5 text-xs text-stone-500">
                              <span className="text-primary font-semibold">
                                {role}
                              </span>
                              {affiliation && ` · ${affiliation}`}
                            </p>
                          </div>
                          {(email || phone) && (
                            <div className="flex min-w-0 flex-col text-[13px] sm:items-end">
                              {email && (
                                <a
                                  href={`mailto:${email}`}
                                  className="text-primary wrap-anywhere hover:underline"
                                >
                                  {email}
                                </a>
                              )}
                              {phone && (
                                <a
                                  href={`tel:${phone.replace(/\s/g, "")}`}
                                  className="text-stone-600 hover:underline"
                                >
                                  {phone}
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Write to us */}
          <Reveal
            id="contact-form"
            delay={120}
            className="min-w-0 scroll-mt-24 lg:col-span-5"
          >
            <div className="h-full rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] p-5 text-white shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)] sm:p-8">
              {/* Stays in view while the taller column beside it scrolls */}
              <div className="lg:sticky lg:top-28">
                <p className="text-brand-light flex items-center gap-3 text-xs font-semibold">
                  <span
                    aria-hidden="true"
                    className="bg-brand-light h-px w-6"
                  />
                  Send a message
                </p>
                <GroupHeading className="font-display mt-3 text-2xl font-semibold sm:text-[1.75rem]">
                  Write to us
                </GroupHeading>
                <p className="mt-2 text-[15px] leading-7 text-pretty text-white/80">
                  Send us a quick note and the organising team will get back to
                  you.
                </p>
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Quick links */}
        <Reveal className="mt-4 sm:mt-5">
          <nav
            aria-label="Helpful pages"
            className={cn(
              ivory,
              "flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
            )}
          >
            <p className="font-display text-lg font-semibold text-stone-900">
              Looking for something else?
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              {quickLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="btn-bevel btn-ivory group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
                >
                  {label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
              ))}
            </div>
          </nav>
        </Reveal>
      </Container>
    </section>
  );
}
