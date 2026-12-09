import {
  Coffee,
  Landmark,
  MapPin,
  Mic,
  Presentation,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { scheduleDays, scheduleIntro } from "@/data/schedule";
import { cn } from "@/lib/utils";
import type { SessionKind } from "@/types/schedule";

const kindStyles: Record<
  SessionKind,
  { label: string; icon: LucideIcon; bar: string; badge: string }
> = {
  ceremony: {
    label: "Ceremony",
    icon: Landmark,
    bar: "border-l-brand-light",
    badge: "bg-brand-soft/70 text-brand-deep",
  },
  keynote: {
    label: "Keynote",
    icon: Mic,
    bar: "border-l-primary",
    badge: "bg-primary text-white",
  },
  technical: {
    label: "Technical",
    icon: Presentation,
    bar: "border-l-brand-bright",
    badge: "bg-primary/8 text-primary",
  },
  panel: {
    label: "Panel",
    icon: Users,
    bar: "border-l-moss",
    badge: "bg-moss/10 text-moss",
  },
  social: {
    label: "Social",
    icon: Sparkles,
    bar: "border-l-rock",
    badge: "bg-rock text-white",
  },
  break: {
    label: "Break",
    icon: Coffee,
    bar: "",
    badge: "",
  },
};

const legendKinds: SessionKind[] = [
  "ceremony",
  "keynote",
  "technical",
  "panel",
  "social",
];

// Dates are fixed data, so formatting them on the server is safe.
const formatDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

export function ScheduleSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const DayHeading = headingAs === "h1" ? "h2" : "h3";
  const SessionHeading = headingAs === "h1" ? "h3" : "h4";

  return (
    <section id="schedule" className="pb-20 sm:pb-28">
      <Container className="max-w-5xl">
        <SectionHeading
          eyebrow="Programme"
          title="Conference"
          highlight="Schedule"
          description={scheduleIntro}
          as={headingAs}
        />

        <Tabs defaultValue={scheduleDays[0]?.date} className="gap-0">
          <Reveal>
            <TabsList className="mx-auto grid h-auto w-full max-w-3xl grid-cols-3 gap-1.5 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm group-data-horizontal/tabs:h-auto">
              {scheduleDays.map((day, i) => (
                <TabsTrigger
                  key={day.date}
                  value={day.date}
                  className="data-active:bg-primary hover:text-primary h-auto flex-col gap-0.5 rounded-xl px-2 py-3 text-gray-600 data-active:text-white data-active:shadow-md data-active:hover:text-white sm:py-4"
                >
                  <span className="text-[0.65rem] font-medium tracking-[0.2em] uppercase opacity-80">
                    Day {i + 1}
                  </span>
                  <span className="text-base font-semibold sm:text-lg">
                    {formatDay(day.date)}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Reveal>

          {/* Legend */}
          <Reveal delay={100}>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {legendKinds.map((kind) => {
                const { label, icon: Icon, badge } = kindStyles[kind];
                return (
                  <li
                    key={kind}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
                      badge
                    )}
                  >
                    <Icon className="size-3.5" />
                    {label}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {scheduleDays.map((day, d) => (
            <TabsContent key={day.date} value={day.date} className="mt-10">
              <div className="mb-8 flex flex-col items-center gap-1 text-center">
                <DayHeading className="text-2xl font-light tracking-tight text-gray-800">
                  Day {d + 1}:{" "}
                  <span className="text-primary font-semibold">
                    {day.theme}
                  </span>
                </DayHeading>
                <p className="text-sm text-gray-500">
                  {new Date(`${day.date}T00:00:00Z`).toLocaleDateString(
                    "en-GB",
                    {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    }
                  )}{" "}
                  ·{" "}
                  <span className="text-brand-light font-medium">
                    Tentative
                  </span>
                </p>
              </div>

              <ol className="space-y-3">
                {day.sessions.map((session, i) => {
                  const style = kindStyles[session.kind];
                  const Icon = style.icon;
                  const isBreak = session.kind === "break";

                  return (
                    <li key={`${session.start}-${session.title}`}>
                      <Reveal
                        from="bottom"
                        delay={Math.min(i, 6) * 60}
                        className="grid grid-cols-[4rem_1fr] items-center gap-3 sm:grid-cols-[6.5rem_1fr] sm:gap-6"
                      >
                        {/* Time */}
                        <div className="text-right">
                          <time
                            className={cn(
                              "block font-semibold tabular-nums",
                              isBreak
                                ? "text-sm text-gray-400"
                                : "text-base text-gray-900 sm:text-lg"
                            )}
                          >
                            {session.start}
                          </time>
                          {session.end && !isBreak && (
                            <time className="block text-xs text-gray-500 tabular-nums">
                              to {session.end}
                            </time>
                          )}
                        </div>

                        {/* Session */}
                        {isBreak ? (
                          <div className="flex items-center gap-2 rounded-xl border border-dashed border-gray-300 px-4 py-2.5 text-sm text-gray-500">
                            <Icon className="size-4" />
                            {session.title}
                            {session.end && (
                              <span className="ml-auto text-xs tabular-nums">
                                till {session.end}
                              </span>
                            )}
                          </div>
                        ) : (
                          <article
                            className={cn(
                              "group flex flex-col gap-3 rounded-xl border border-l-4 border-gray-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:translate-x-1 hover:shadow-md sm:flex-row sm:items-center",
                              style.bar
                            )}
                          >
                            <div className="min-w-0 flex-1">
                              <SessionHeading className="font-semibold text-gray-900">
                                {session.title}
                              </SessionHeading>
                              {(session.detail || session.venue) && (
                                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                                  {session.detail && (
                                    <span>{session.detail}</span>
                                  )}
                                  {session.venue && (
                                    <span className="inline-flex items-center gap-1">
                                      <MapPin className="text-brand-light size-3.5" />
                                      {session.venue}
                                    </span>
                                  )}
                                </p>
                              )}
                            </div>
                            <span
                              className={cn(
                                "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
                                style.badge
                              )}
                            >
                              <Icon className="size-3.5" />
                              {style.label}
                            </span>
                          </article>
                        )}
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
            </TabsContent>
          ))}
        </Tabs>

        <Reveal className="mt-10">
          <p className="mx-auto max-w-2xl text-center text-sm text-gray-500">
            The programme is tentative and may change. Session-wise paper
            allocation will be shared with authors by email.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
