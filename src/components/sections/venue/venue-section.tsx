import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Navigation,
  SquareArrowOutUpRight,
} from "lucide-react";

import { HeroSlideshow } from "@/components/sections/hero/hero-slideshow";
import {
  AttractionDrawing,
  RouteDrawing,
} from "@/components/sections/venue/venue-figures";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import {
  attractions,
  commuteOptions,
  travelRoutes,
  venueGallery,
  venueGalleryCredit,
  venueInfo,
  venueIntro,
  venueMapUrls,
} from "@/data/venue";

// Bars use a square-root scale so short and long trips both stay readable.
const maxDistance = Math.max(...travelRoutes.map((r) => r.distanceKm));
const barWidth = (km: number) => `${Math.sqrt(km / maxDistance) * 100}%`;

const ivory =
  "border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)]";

const graphPaper =
  "absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]";

// The gold line from the photo frames, sliding out on hover (parent needs group + isolate).
const hoverLine =
  "border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none";

const maroon =
  "rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] text-white shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)]";

type TileSize = "large" | "wide" | "small";

// Bento placement: one column on phones, two from sm, four from xl.
const tileSpan: Record<TileSize, string> = {
  large: "sm:col-span-2 xl:row-span-2",
  wide: "sm:col-span-2",
  small: "",
};

// One bento tile: a drawing on graph paper and the text. Wide tiles put them side by side.
function BentoTile({
  size,
  delay,
  media,
  children,
}: {
  size: TileSize;
  delay: number;
  media: React.ReactNode;
  children: React.ReactNode;
}) {
  const large = size === "large";
  return (
    <li className={tileSpan[size]}>
      <Reveal delay={delay} className="h-full">
        <div className="group relative isolate h-full">
          <div aria-hidden="true" className={hoverLine} />
          <article
            className={cn(
              large ? maroon : ivory,
              "flex h-full flex-col p-1.5 sm:p-2",
              size === "wide" && "sm:flex-row"
            )}
          >
            <div
              className={cn(
                "relative flex items-center justify-center overflow-hidden rounded-md border",
                large
                  ? "min-h-56 flex-1 border-white/10 bg-black/15 text-white/80 [--grid:rgb(255_255_255/0.055)]"
                  : "border-primary/10 bg-sand text-primary [--grid:rgb(139_30_45/0.055)]",
                size === "small" && "h-40 flex-1",
                size === "wide" &&
                  "h-40 sm:h-auto sm:min-h-48 sm:w-[44%] sm:shrink-0"
              )}
            >
              <div aria-hidden="true" className={graphPaper} />
              {media}
            </div>
            <div
              className={cn(
                "flex flex-col px-3 pt-4 pb-3 sm:px-4",
                size === "wide" &&
                  "sm:flex-1 sm:justify-center sm:px-6 sm:py-4",
                large && "sm:px-5 sm:pt-6 sm:pb-4"
              )}
            >
              {children}
            </div>
          </article>
        </div>
      </Reveal>
    </li>
  );
}

const drawingMotion =
  "transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

// Tile sizes by position, matching the order of the data.
const routeSizes: TileSize[] = ["large", "wide", "small", "small"];
const attractionSizes: TileSize[] = [
  "large",
  "wide",
  "small",
  "small",
  "wide",
  "wide",
];

function GroupHeader({
  as: Heading,
  eyebrow,
  lead,
  title,
  description,
}: {
  as: "h2" | "h3";
  eyebrow: string;
  lead: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
      <div>
        <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
          <span aria-hidden="true" className="bg-brand-light h-px w-8" />
          {eyebrow}
        </p>
        <Heading className="font-display mt-5 text-balance text-stone-900">
          <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
            {lead}{" "}
          </span>
          <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
            {title}
          </span>
        </Heading>
      </div>
      {description && (
        <p className="max-w-xl text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7] lg:justify-self-end">
          {description}
        </p>
      )}
    </Reveal>
  );
}

export function VenueSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Group titles sit one level below the section heading, card titles below those.
  const GroupHeading = Heading === "h1" ? "h2" : "h3";
  const CardHeading = Heading === "h1" ? "h3" : "h4";

  return (
    <section id="venue" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Discover Rourkela
            </p>
            <Heading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                About the{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Venue
              </span>
            </Heading>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
              {venueIntro}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href={venueMapUrls.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-bevel btn-gold inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                <Navigation aria-hidden="true" className="size-3.5" />
                Get directions
              </a>
              <Link
                href="/accommodation"
                className="btn-bevel btn-ivory group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
              >
                Accommodation
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Campus photos + map */}
        <div className="mt-12 grid gap-8 sm:mt-14 lg:grid-cols-12 lg:items-start">
          <Reveal className="min-w-0 pr-2 sm:pr-3 lg:col-span-7">
            <HeroSlideshow
              slides={venueGallery}
              label="Photos of the NIT Rourkela campus"
              priority={false}
            />
            {venueGallery.length > 0 && (
              <p className="mt-5 text-[11px] leading-snug text-stone-500">
                <a
                  href={venueGalleryCredit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {venueGalleryCredit.text}
                </a>
              </p>
            )}
          </Reveal>

          <Reveal delay={120} className="min-w-0 lg:col-span-5">
            <div className={`${ivory} p-1.5 sm:p-2`}>
              <div className="border-primary/10 relative h-64 overflow-hidden rounded-md border bg-stone-100 sm:h-72">
                <iframe
                  src={venueMapUrls.embed}
                  title={`Map showing ${venueInfo.name}, ${venueInfo.institute}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                />
              </div>
              <div className="px-3 pt-5 pb-3 sm:px-4">
                <p className="text-primary flex items-center gap-2 text-xs font-semibold">
                  <MapPin aria-hidden="true" className="size-3.5" />
                  Conference venue
                </p>
                <GroupHeading className="font-display mt-2 text-xl leading-snug font-semibold text-balance text-stone-900">
                  {venueInfo.name}
                </GroupHeading>
                <address className="mt-2 text-sm leading-6 text-stone-600 not-italic">
                  {venueInfo.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <p className="mt-4 border-t border-stone-900/10 pt-4 text-sm leading-6 text-pretty text-stone-600">
                  {venueInfo.description}
                </p>
                <a
                  href={venueMapUrls.open}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bevel btn-maroon mt-5 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9"
                >
                  Open in Google Maps
                  <SquareArrowOutUpRight
                    aria-hidden="true"
                    className="size-3.5"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* How to reach */}
        <div className="mt-20 sm:mt-28">
          <GroupHeader
            as={GroupHeading}
            eyebrow="Getting here"
            lead="How to"
            title="Reach the Campus"
            description="By train to Rourkela Junction, or by air through Rourkela, Jharsuguda or Ranchi. Distances and travel times are approximate."
          />

          <ul className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
            {travelRoutes.map(
              (
                {
                  mode,
                  title,
                  code,
                  icon: Icon,
                  description,
                  distanceKm,
                  travelTime,
                },
                i
              ) => {
                const size = routeSizes[i] ?? "small";
                const large = size === "large";
                return (
                  <BentoTile
                    key={code}
                    size={size}
                    delay={i * 90}
                    media={
                      <>
                        <RouteDrawing
                          rail={mode === "By Rail"}
                          className={cn(
                            "relative h-auto w-[88%]",
                            large
                              ? "max-w-md translate-y-6"
                              : "max-w-60 translate-y-4",
                            drawingMotion
                          )}
                        />
                        <span
                          className={cn(
                            "font-display absolute top-3 left-4 font-semibold tracking-wide",
                            large
                              ? "text-brand-light text-5xl sm:text-6xl"
                              : "text-primary text-2xl"
                          )}
                        >
                          {code}
                        </span>
                        {large && (
                          <span className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-md border border-[#8a6a1c] bg-linear-to-b from-[#efd18a] to-[#d4ab4e] text-[#2b1d04]">
                            <Icon
                              aria-hidden="true"
                              className="size-5"
                              strokeWidth={1.75}
                            />
                          </span>
                        )}
                      </>
                    }
                  >
                    <p
                      className={cn(
                        "flex items-center gap-2 text-xs font-semibold",
                        large ? "text-brand-light" : "text-primary"
                      )}
                    >
                      {!large && (
                        <Icon
                          aria-hidden="true"
                          className="size-4"
                          strokeWidth={1.75}
                        />
                      )}
                      {mode}
                    </p>
                    <CardHeading
                      className={cn(
                        "font-display mt-1 leading-snug font-semibold",
                        large
                          ? "text-2xl text-white sm:text-[1.75rem]"
                          : "text-xl text-stone-900"
                      )}
                    >
                      {title}
                    </CardHeading>
                    <p
                      className={cn(
                        "mt-2 text-sm leading-6 text-pretty",
                        large ? "max-w-md text-white/75" : "text-stone-600"
                      )}
                    >
                      {description}
                    </p>

                    <div
                      className={cn(
                        "mt-4 border-t pt-4",
                        large ? "border-white/12" : "border-stone-900/10"
                      )}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                        <span
                          className={cn(
                            "font-display font-semibold whitespace-nowrap tabular-nums",
                            large
                              ? "text-3xl text-white"
                              : "text-2xl text-stone-900"
                          )}
                        >
                          ~{distanceKm}
                          <span className="ml-1 font-sans text-xs font-medium opacity-65">
                            km
                          </span>
                        </span>
                        <span
                          className={cn(
                            "text-xs whitespace-nowrap",
                            large ? "text-white/70" : "text-stone-500"
                          )}
                        >
                          {travelTime}
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className={cn(
                          "mt-2.5 h-1 overflow-hidden rounded-full",
                          large ? "bg-white/15" : "bg-stone-900/10"
                        )}
                      >
                        <div
                          className={cn(
                            "h-full rounded-full",
                            large
                              ? "bg-brand-light"
                              : "from-primary to-brand-light bg-linear-to-r"
                          )}
                          style={{ width: barWidth(distanceKm) }}
                        />
                      </div>
                    </div>
                  </BentoTile>
                );
              }
            )}
          </ul>
        </div>

        {/* Around Rourkela */}
        <div className="mt-20 sm:mt-28">
          <GroupHeader
            as={GroupHeading}
            eyebrow="While you are here"
            lead="Around"
            title="Rourkela"
          />

          <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
            {attractions.map(
              ({ name, category, icon: Icon, figure, description }, i) => {
                const size = attractionSizes[i] ?? "small";
                const large = size === "large";
                return (
                  <BentoTile
                    key={name}
                    size={size}
                    delay={(i % 3) * 90}
                    media={
                      <AttractionDrawing
                        figure={figure}
                        className={cn(
                          "relative h-auto",
                          large && "w-[88%] max-w-md",
                          size === "wide" && "h-[88%] w-auto max-w-[90%]",
                          size === "small" && "h-[88%] w-auto max-w-[90%]",
                          drawingMotion
                        )}
                      />
                    }
                  >
                    <p
                      className={cn(
                        "flex items-center gap-2 text-xs font-semibold",
                        large ? "text-brand-light" : "text-primary"
                      )}
                    >
                      <Icon
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={1.75}
                      />
                      {category}
                    </p>
                    <CardHeading
                      className={cn(
                        "font-display mt-2 leading-snug font-semibold text-balance",
                        large
                          ? "text-2xl text-white sm:text-[1.75rem]"
                          : "text-lg text-stone-900 sm:text-xl"
                      )}
                    >
                      {name}
                    </CardHeading>
                    <p
                      className={cn(
                        "mt-2 text-sm leading-6 text-pretty",
                        large ? "max-w-md text-white/75" : "text-stone-600"
                      )}
                    >
                      {description}
                    </p>
                  </BentoTile>
                );
              }
            )}
          </ul>
        </div>

        {/* Good to know */}
        <Reveal className="mt-20 sm:mt-28">
          <div className="rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] p-6 text-white shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)] sm:p-8 lg:p-10">
            <p className="text-brand-light flex items-center gap-3 text-xs font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-6" />
              Plan your visit
            </p>
            <GroupHeading className="font-display mt-3 text-2xl font-semibold sm:text-[1.75rem]">
              Good to know
            </GroupHeading>
            <ul className="mt-7 grid gap-x-8 gap-y-7 border-t border-white/12 pt-7 sm:grid-cols-2 xl:grid-cols-4">
              {commuteOptions.map(({ title, icon: Icon, description }) => (
                <li key={title}>
                  <span className="text-brand-light flex size-10 items-center justify-center rounded-md border border-white/10 bg-black/15">
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.75}
                    />
                  </span>
                  <CardHeading className="font-display mt-4 text-lg font-semibold">
                    {title}
                  </CardHeading>
                  <p className="mt-1.5 text-sm leading-6 text-pretty text-white/75">
                    {description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
