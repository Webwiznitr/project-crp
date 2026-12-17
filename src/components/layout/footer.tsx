import Link from "next/link";
import {
  ArrowUp,
  Globe2,
  Mail,
  MapPin,
  Phone,
  SquareArrowOutUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { footerLinkGroups } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { venueInfo, venueMapUrls } from "@/data/venue";
import { cn } from "@/lib/utils";

const headingClass =
  "font-display flex items-center gap-3 text-[17px] font-semibold text-white before:h-px before:w-6 before:bg-brand-light";

// The ivory mount and offset gold line used for photos across the site.
const mountClass =
  "rounded-md border border-primary/20 bg-linear-to-b from-white to-[#f7f0e3] p-1.5 shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_18px_36px_-20px_rgb(0_0_0/0.7)]";
const goldLine = (
  <div
    aria-hidden="true"
    className="border-brand-light/55 pointer-events-none absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-md border"
  />
);

interface ContactItem {
  label: string;
  icon: LucideIcon;
  value: React.ReactNode;
}

export function Footer() {
  const { contact, organizer, partnerSociety } = siteConfig;
  const linkClass = "transition-colors duration-150 ease-out";

  const contactItems: ContactItem[] = [
    {
      label: "Address",
      icon: MapPin,
      value: (
        <address className="not-italic">
          {contact.address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      ),
    },
    {
      label: "Email",
      icon: Mail,
      value: (
        <a
          href={`mailto:${contact.email}`}
          className={cn(linkClass, "hover:text-brand-light break-all")}
        >
          {contact.email}
        </a>
      ),
    },
    ...(contact.phone
      ? [
          {
            label: "Phone",
            icon: Phone,
            value: (
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className={cn(linkClass, "hover:text-brand-light")}
              >
                {contact.phone}
              </a>
            ),
          },
        ]
      : []),
    {
      label: "Website",
      icon: Globe2,
      value: <span className="break-all">{contact.website}</span>,
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-linear-to-b from-[#5e111c] to-[#3d0a11] text-white/70">
      {/* Gold hairline along the top edge */}
      <div
        aria-hidden="true"
        className="via-brand-light h-px bg-linear-to-r from-transparent to-transparent"
      />
      {/* Faint contour lines, echoing the page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[repeating-radial-gradient(ellipse_at_100%_0%,transparent_0,transparent_28px,var(--brand-light)_29px,transparent_30px)] [mask-image:linear-gradient(to_bottom_left,black,transparent_60%)] opacity-[0.09]"
      />

      <Container className="max-w-[88rem] px-5 pt-16 pb-8 sm:px-8 sm:pt-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* Brand */}
          <div className="md:col-span-2 lg:col-span-4">
            <div className="relative isolate w-fit">
              {goldLine}
              <div className={mountClass}>
                <SiteLogo variant="full" className="py-1.5" />
              </div>
            </div>

            <p className="font-display mt-7 text-xl leading-snug font-semibold text-white">
              {organizer.department}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed">
              {organizer.institute}
            </p>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/55">
              In association with the {partnerSociety.chapter},{" "}
              {partnerSociety.name}
            </p>
          </div>

          {/* Link groups */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-4">
            {footerLinkGroups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className={headingClass}>{group.title}</h2>
                <ul className="mt-4 text-sm">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          linkClass,
                          "hover:text-brand-light flex min-h-9 items-center"
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Location map */}
          <div className="lg:col-span-4">
            <h2 className={headingClass}>Find us</h2>
            <div className="relative isolate mt-5">
              {goldLine}
              <div className={mountClass}>
                <div className="relative h-48 overflow-hidden rounded-md bg-stone-200">
                  <iframe
                    src={venueMapUrls.embed}
                    title={`Map showing ${venueInfo.name}, ${venueInfo.institute}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 size-full border-0"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 pt-1.5 pb-0.5 pl-1.5">
                  <p className="min-w-0 truncate text-xs font-medium text-stone-600">
                    {siteConfig.venue}, Odisha
                  </p>
                  <a
                    href={venueMapUrls.open}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-bevel btn-ivory flex h-8 shrink-0 items-center gap-1.5 px-2.5 text-xs font-semibold"
                  >
                    Open in Maps
                    <SquareArrowOutUpRight
                      aria-hidden="true"
                      className="size-3.5"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact row, mirroring the facts row under the hero */}
        <dl
          className={cn(
            "mt-14 grid border-y border-white/10",
            contactItems.length > 3
              ? "sm:grid-cols-2 lg:grid-cols-4"
              : "md:grid-cols-3"
          )}
        >
          {contactItems.map(({ label, icon: Icon, value }) => (
            <div
              key={label}
              className="flex min-w-0 items-start gap-3 border-white/10 py-5 not-first:border-t md:not-first:border-t-0 md:not-first:border-l md:not-first:pl-6 md:not-last:pr-6"
            >
              <Icon
                aria-hidden="true"
                className="text-brand-light mt-0.5 size-4 shrink-0"
              />
              <div className="min-w-0">
                <dt className="text-xs text-white/50">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-white/90">
                  {value}
                </dd>
              </div>
            </div>
          ))}
        </dl>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col-reverse items-center justify-between gap-4 text-xs text-white/50 sm:flex-row">
          <p className="text-center text-balance sm:text-left">
            &copy; {siteConfig.year} {siteConfig.shortName} ·{" "}
            {organizer.institute}. All rights reserved.
          </p>
          <a
            href="#"
            className="btn-bevel btn-gold group flex h-9 shrink-0 items-center gap-1.5 px-3.5 text-[13px] font-semibold"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}
