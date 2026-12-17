import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ThemeFigure } from "@/components/sections/themes/theme-figure";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { conferenceThemes, themesIntro } from "@/data/themes";
import { cn } from "@/lib/utils";

// Bento layout on lg: a 7 + 5 row, then three equal cells. On md: one wide, then pairs.
const cellSpan = [
  "md:col-span-2 lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

export function ThemesSection() {
  return (
    <section id="themes" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Call for Papers
            </p>
            <h2 className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Conference{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Themes
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
              {themesIntro}
            </p>
            <Link
              href="/submission"
              className="btn-bevel btn-gold group mt-6 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:inline-flex sm:h-9 sm:px-3.5"
            >
              Submit an Abstract
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {conferenceThemes.map(({ title, icon: Icon, figure, topics }, i) => {
            const featured = i === 0;
            return (
              <li key={title} className={cn("min-w-0", cellSpan[i])}>
                <Reveal delay={(i < 2 ? i : i - 2) * 90} className="h-full">
                  <div className="group relative isolate h-full">
                    {/* The gold line from the photo frames slides out on hover */}
                    <div
                      aria-hidden="true"
                      className="border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none"
                    />

                    <article
                      className={cn(
                        "flex h-full flex-col rounded-md border p-1.5 sm:p-2",
                        featured
                          ? "border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)]"
                          : "border-primary/20 bg-linear-to-b from-white to-[#f7f0e3] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)]"
                      )}
                    >
                      {/* Drawing, on a faint graph-paper ground */}
                      <div
                        className={cn(
                          "relative h-40 overflow-hidden rounded-md border sm:h-44",
                          featured
                            ? "border-white/10 bg-black/15 text-white/70 [--grid:rgb(255_255_255/0.055)]"
                            : "border-primary/10 bg-sand text-primary/70 [--grid:rgb(139_30_45/0.055)]"
                        )}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]"
                        />
                        <ThemeFigure
                          name={figure}
                          className="absolute inset-0 size-full p-4 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </div>

                      <div className="flex flex-1 flex-col px-3 pt-5 pb-4 sm:px-4">
                        <p
                          className={cn(
                            "flex items-center justify-between text-xs font-semibold tabular-nums",
                            featured ? "text-brand-light" : "text-primary"
                          )}
                        >
                          Theme {String(i + 1).padStart(2, "0")}
                          <Icon aria-hidden="true" className="size-4" />
                        </p>

                        <h3
                          className={cn(
                            "font-display mt-2 text-xl leading-snug font-semibold text-balance",
                            featured
                              ? "text-white sm:text-2xl"
                              : "text-stone-900"
                          )}
                        >
                          {title}
                        </h3>

                        <ul
                          className={cn(
                            "mt-4 space-y-2.5 text-sm leading-relaxed",
                            featured ? "text-white/80" : "text-stone-600"
                          )}
                        >
                          {topics.map((topic) => (
                            <li key={topic} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="bg-brand-light mt-[0.7em] h-px w-3 shrink-0"
                              />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
