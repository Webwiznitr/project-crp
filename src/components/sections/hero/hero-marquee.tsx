import { Fragment } from "react";

import { heroMarqueeItems } from "@/data/hero";

export function HeroMarquee() {
  const sequence = (copy: number) =>
    heroMarqueeItems.map((item, i) => (
      <Fragment key={`${copy}-${i}`}>
        <span>{item}</span>
        <span aria-hidden="true" className="text-brand-light">
          /
        </span>
      </Fragment>
    ));

  return (
    <div className="bg-primary overflow-hidden py-2.5 text-white/85">
      <p className="sr-only">{heroMarqueeItems.join(" · ")}</p>
      <div
        aria-hidden="true"
        className="animate-marquee flex w-max items-center gap-6 pr-6 text-xs whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:animate-none"
      >
        {sequence(0)}
        {sequence(1)}
      </div>
    </div>
  );
}
