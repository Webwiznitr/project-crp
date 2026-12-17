import Image from "next/image";
import { UserRound } from "lucide-react";

import type { Speaker } from "@/types/speakers";

// A speaker: framed square portrait on graph paper, then name and designation.
// A compact row on phones, a vertical card from sm up.
export function SpeakerCard({
  speaker,
  index,
  headingAs: Heading = "h3",
}: {
  speaker: Speaker;
  index: number;
  headingAs?: "h2" | "h3";
}) {
  return (
    <div className="group relative isolate h-full">
      {/* The gold line from the photo frames slides out on hover */}
      <div
        aria-hidden="true"
        className="border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none"
      />

      <article className="border-primary/20 flex h-full items-stretch rounded-md border bg-linear-to-b from-white to-[#f7f0e3] p-1.5 shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)] sm:flex-col sm:p-2">
        <div className="border-primary/10 bg-sand relative flex shrink-0 items-center justify-center rounded-md border p-3 [--grid:rgb(139_30_45/0.055)] sm:py-9">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]"
          />
          <span
            aria-hidden="true"
            className="font-display text-primary/45 absolute top-3 left-3.5 hidden text-xs font-semibold tabular-nums sm:block"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="relative isolate">
            <div
              aria-hidden="true"
              className="border-brand-light/70 absolute inset-0 -z-10 translate-x-1.5 translate-y-1.5 rounded-md border sm:translate-x-2.5 sm:translate-y-2.5"
            />
            <div className="border-primary/15 rounded-md border bg-white p-1 shadow-[0_10px_20px_-12px_rgb(60_20_20/0.55)] sm:p-1.5">
              <div className="bg-sand relative size-24 overflow-hidden rounded-md sm:size-44 xl:size-52">
                {speaker.photo ? (
                  <Image
                    src={speaker.photo}
                    alt={speaker.name}
                    fill
                    sizes="(min-width: 1280px) 208px, (min-width: 640px) 176px, 96px"
                    className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="text-primary/25 flex size-full items-center justify-center bg-linear-to-b from-[#f7f0e3] to-[#efe3cd]"
                  >
                    <UserRound className="size-14 sm:size-24" strokeWidth={1} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-2 sm:justify-start sm:px-3 sm:pt-5 sm:pb-4 sm:text-center">
          <p className="text-primary text-xs font-semibold text-balance">
            {speaker.designation}
          </p>
          <Heading className="font-display mt-1 text-[17px] leading-snug font-semibold text-balance text-stone-900 sm:text-xl">
            {speaker.name}
          </Heading>
        </div>
      </article>
    </div>
  );
}
