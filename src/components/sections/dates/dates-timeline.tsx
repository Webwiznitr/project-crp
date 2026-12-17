"use client";

import { useSyncExternalStore } from "react";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import type { ImportantDate } from "@/types/dates";

type Status = { label: string; tone: "open" | "soon" | "done" | "upcoming" };

const toneClass: Record<Status["tone"], string> = {
  open: "bg-moss/10 text-moss ring-moss/25",
  soon: "bg-brand-light/15 text-brand-hover ring-brand-light/40",
  upcoming: "bg-primary/8 text-primary ring-primary/20",
  done: "bg-stone-900/5 text-stone-500 ring-stone-900/10",
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Parts for the calendar tile, read straight from the ISO strings (no timezone maths).
function tileParts(item: ImportantDate) {
  const [year, month, day] = item.date.split("-");
  const endDay = item.endDate?.split("-")[2];
  return {
    year,
    month: MONTHS[Number(month) - 1],
    day: endDay ? `${day}–${endDay}` : day,
  };
}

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

export function DatesTimeline({
  items,
  headingAs: ItemHeading = "h3",
}: {
  items: ImportantDate[];
  headingAs?: "h2" | "h3";
}) {
  const today = useSyncExternalStore(noopSubscribe, istToday, () => null);
  // The next date still ahead (or in progress) gets highlighted.
  const nextIndex = today
    ? items.findIndex((item) => (item.endDate ?? item.date) >= today)
    : -1;

  return (
    <div className="relative">
      {/* Timeline line, drawn downwards when it scrolls into view */}
      <Reveal
        variant="grow"
        aria-hidden="true"
        className="from-primary via-brand-light to-brand-light/20 absolute top-6 bottom-6 left-[7px] w-px bg-linear-to-b"
      />

      <ol className="space-y-4 sm:space-y-5">
        {items.map((item, i) => {
          const status = today ? getStatus(item, today) : null;
          const isNext = i === nextIndex;
          const passed = today ? (item.endDate ?? item.date) < today : false;
          const { year, month, day } = tileParts(item);

          return (
            <li
              key={item.title}
              className="relative grid grid-cols-[15px_minmax(0,1fr)] items-center gap-3 sm:gap-5"
            >
              {/* Dot on the line: filled once the date has passed */}
              <span aria-hidden="true" className="relative flex size-[15px]">
                {isNext && (
                  <span className="bg-brand-light absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden" />
                )}
                <span
                  className={cn(
                    "ring-sand relative inline-flex size-[15px] rounded-full border-2 ring-4",
                    isNext
                      ? "border-brand-light bg-brand-light"
                      : passed
                        ? "border-primary bg-primary"
                        : "border-primary/50 bg-sand"
                  )}
                />
              </span>

              <Reveal delay={i * 80} className="min-w-0">
                <div className="group relative isolate">
                  {/* The gold line from the photo frames: always on for the next date, on hover otherwise */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                      isNext
                        ? "translate-x-2 translate-y-2"
                        : "opacity-0 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100"
                    )}
                  />

                  <article
                    className={cn(
                      "flex items-stretch rounded-md border p-1.5 sm:p-2",
                      isNext
                        ? "border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)]"
                        : "border-primary/20 bg-linear-to-b from-white to-[#f7f0e3] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)]"
                    )}
                  >
                    {/* Calendar tile; the full date is read out from the text beside it */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "relative flex shrink-0 items-center justify-center rounded-md border p-2 sm:p-3",
                        isNext
                          ? "border-white/10 bg-black/15 [--grid:rgb(255_255_255/0.055)]"
                          : "border-primary/10 bg-sand [--grid:rgb(139_30_45/0.055)]"
                      )}
                    >
                      <div className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]" />
                      <div className="border-primary/15 relative w-[4.75rem] overflow-hidden rounded-md border bg-white text-center shadow-[0_10px_18px_-12px_rgb(60_20_20/0.6)] sm:w-24">
                        <p
                          className={cn(
                            "py-1 text-[11px] font-semibold",
                            isNext
                              ? "bg-linear-to-b from-[#efd18a] to-[#d4ab4e] text-[#2b1d04]"
                              : "bg-linear-to-b from-[#9c2a39] to-[#7c1826] text-white"
                          )}
                        >
                          {month}
                        </p>
                        <p
                          className={cn(
                            "font-display pt-2 leading-none font-semibold text-stone-900 tabular-nums",
                            item.endDate
                              ? "text-[1.3rem] sm:text-2xl"
                              : "text-[1.75rem] sm:text-[2.125rem]"
                          )}
                        >
                          {day}
                        </p>
                        <p className="pt-1 pb-2 text-[10px] text-stone-500 tabular-nums">
                          {year}
                        </p>
                      </div>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-center px-3 py-2 sm:px-5">
                      <p
                        className={cn(
                          "text-xs font-semibold tabular-nums",
                          isNext ? "text-brand-light" : "text-primary"
                        )}
                      >
                        <time dateTime={item.date}>{item.label}</time>
                      </p>
                      <ItemHeading
                        className={cn(
                          "font-display mt-1 text-[17px] leading-snug font-semibold text-balance sm:text-xl",
                          isNext ? "text-white" : "text-stone-900"
                        )}
                      >
                        {item.title}
                      </ItemHeading>
                      <div className="mt-2.5 flex min-h-6 flex-wrap items-center gap-2">
                        {status && (
                          <span
                            className={cn(
                              "rounded px-2 py-0.5 text-[11px] font-medium ring-1",
                              isNext
                                ? "bg-white/10 text-white ring-white/25"
                                : toneClass[status.tone]
                            )}
                          >
                            {status.label}
                          </span>
                        )}
                        {isNext && (
                          <span className="bg-brand-light rounded px-2 py-0.5 text-[11px] font-semibold text-[#2b1d04]">
                            Up next
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
