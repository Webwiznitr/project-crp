"use client";

import { useSyncExternalStore } from "react";
import { CalendarDays } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import type { ImportantDate } from "@/types/dates";

type Status = { label: string; tone: "open" | "soon" | "done" | "upcoming" };

const toneClass: Record<Status["tone"], string> = {
  open: "bg-moss/10 text-moss ring-moss/25",
  soon: "bg-brand-light/15 text-brand-hover ring-brand-light/40",
  upcoming: "bg-primary/8 text-primary ring-primary/20",
  done: "bg-gray-100 text-gray-500 ring-gray-200",
};

const DAY_MS = 24 * 60 * 60 * 1000;
const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);

function getStatus(item: ImportantDate, today: string): Status {
  const end = item.endDate ?? item.date;
  switch (item.kind) {
    case "deadline":
      if (today > item.date) return { label: "Closed", tone: "done" };
      if (daysBetween(today, item.date) <= 14)
        return { label: "Closing soon", tone: "soon" };
      return { label: "Open", tone: "open" };
    case "announcement":
      return today >= item.date
        ? { label: "Announced", tone: "done" }
        : { label: "Upcoming", tone: "upcoming" };
    case "event":
      if (today < item.date) return { label: "Upcoming", tone: "upcoming" };
      if (today <= end) return { label: "Ongoing", tone: "open" };
      return { label: "Completed", tone: "done" };
  }
}

// Today's date in Indian Standard Time as YYYY-MM-DD. Only known in the browser,
// so on the server (static prerender) it is null and badges appear after load.
const istToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(
    new Date()
  );
const noopSubscribe = () => () => {};

export function DatesTimeline({ items }: { items: ImportantDate[] }) {
  const today = useSyncExternalStore(noopSubscribe, istToday, () => null);
  // The next date still ahead (or in progress) gets highlighted.
  const nextIndex = today
    ? items.findIndex((item) => (item.endDate ?? item.date) >= today)
    : -1;

  return (
    <div className="relative mx-auto max-w-5xl">
      {/* Timeline line, drawn downwards when it scrolls into view */}
      <Reveal
        from="grow"
        aria-hidden="true"
        className="from-primary via-brand-light to-primary/20 absolute top-2 bottom-2 left-4 w-0.5 origin-top bg-linear-to-b duration-[1800ms] md:left-1/2 md:-translate-x-1/2"
      />

      <ol className="space-y-8 md:space-y-4">
        {items.map((item, i) => {
          const status = today ? getStatus(item, today) : null;
          const isNext = i === nextIndex;
          const onLeft = i % 2 === 0;

          return (
            <li
              key={item.title}
              className="relative grid grid-cols-[2rem_1fr] items-center gap-5 md:grid-cols-[1fr_3rem_1fr] md:gap-6"
            >
              {/* Dot on the line */}
              <Reveal
                from="zoom"
                delay={200 + i * 180}
                className="col-start-1 row-start-1 flex justify-center md:col-start-2"
              >
                <span className="relative flex size-4">
                  {isNext && (
                    <span className="bg-brand-light absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden" />
                  )}
                  <span
                    className={cn(
                      "relative inline-flex size-4 rounded-full ring-4",
                      isNext
                        ? "bg-brand-light ring-brand-light/30"
                        : "bg-primary ring-sand"
                    )}
                  />
                </span>
              </Reveal>

              {/* Card: alternates left/right on desktop, always right on mobile */}
              <Reveal
                from={onLeft ? "left" : "right"}
                delay={300 + i * 180}
                className={cn(
                  "col-start-2 row-start-1",
                  onLeft ? "md:col-start-1" : "md:col-start-3"
                )}
              >
                <article
                  className={cn(
                    "group relative rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6",
                    isNext
                      ? "border-brand-light/60 ring-brand-light/20 shadow-md ring-4"
                      : "border-gray-200",
                    onLeft && "md:text-right"
                  )}
                >
                  <div
                    className={cn(
                      "text-primary flex items-center gap-2 text-sm font-medium tracking-wide",
                      onLeft && "md:flex-row-reverse"
                    )}
                  >
                    <CalendarDays className="size-4" />
                    {item.label}
                  </div>
                  <h3 className="mt-2 text-lg leading-snug font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <div
                    className={cn(
                      "mt-3 flex min-h-6 flex-wrap items-center gap-2",
                      onLeft && "md:justify-end"
                    )}
                  >
                    {status && (
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-xs font-medium ring-1",
                          toneClass[status.tone]
                        )}
                      >
                        {status.label}
                      </span>
                    )}
                    {isNext && (
                      <span className="from-primary to-brand-hover rounded-full bg-linear-to-r px-2.5 py-0.5 text-xs font-medium text-white">
                        Up next
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
