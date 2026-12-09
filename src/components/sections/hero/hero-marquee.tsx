import { Fragment } from "react";

import { heroMarqueeItems } from "@/data/hero";

// Terracotta strip with endlessly scrolling text, shown under the hero.
export function HeroMarquee() {
  // Rendered twice back to back so the CSS animation (-50%) loops seamlessly.
  const sequence = (copy: number) =>
    heroMarqueeItems.map((item, i) => (
      <Fragment key={`${copy}-${i}`}>
        <span>{item}</span>
        <span aria-hidden="true" className="text-brand-soft text-[0.6rem]">
          ◆
        </span>
      </Fragment>
    ));

  return (
    <div className="bg-primary border-brand-hover overflow-hidden border-y py-3 text-white">
      <p className="sr-only">{heroMarqueeItems.join(" · ")}</p>
      <div
        aria-hidden="true"
        className="animate-marquee flex w-max items-center gap-10 pr-10 text-xs font-medium tracking-[0.22em] whitespace-nowrap uppercase motion-reduce:animate-none sm:text-sm"
      >
        {sequence(0)}
        {sequence(1)}
      </div>
    </div>
  );
}
