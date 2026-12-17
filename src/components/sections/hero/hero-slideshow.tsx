"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ImageSlide } from "@/types/media";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false
  );
}

export function HeroSlideshow({
  slides,
  className,
  label = "Conference photos",
  priority = true,
}: {
  slides: ImageSlide[];
  className?: string;
  label?: string;
  // Load the first photo eagerly; turn off when the slideshow is below the fold.
  priority?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  // null until the visitor presses play/pause; until then we follow their motion preference.
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const count = slides.length;
  if (count === 0) return null;

  const playing = playChoice ?? !reducedMotion;

  return (
    <figure
      className={cn("relative isolate", className)}
      aria-roledescription="carousel"
      aria-label={label}
    >
      {/* Gold hairline offset behind the frame */}
      <div
        aria-hidden="true"
        className="border-brand-light/55 pointer-events-none absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-md border sm:translate-x-3 sm:translate-y-3"
      />

      {/* Ivory mount, built like the buttons: fine edge, light inner rim, weighted bottom lip */}
      <div className="border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] p-1.5 shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-20px_rgb(60_30_20/0.5)] sm:p-2">
        <div className="relative aspect-3/2 overflow-hidden rounded-md bg-stone-200">
          {slides.map((slide, i) => (
            <Image
              key={slide.src}
              src={slide.src}
              alt={i === activeIndex ? slide.alt : ""}
              aria-hidden={i !== activeIndex}
              fill
              loading={priority && i === 0 ? "eager" : "lazy"}
              fetchPriority={priority && i === 0 ? "high" : "auto"}
              sizes="(min-width: 1024px) 52vw, 100vw"
              className={cn(
                "object-cover transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                i === activeIndex ? "opacity-100" : "opacity-0"
              )}
            />
          ))}
          {/* Inset hairline: defines the photo's edge without a border that shifts layout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-black/10 ring-inset"
          />
        </div>

        <figcaption
          className={cn(
            "flex justify-between pt-1.5 pb-0.5 pl-1.5 sm:pt-2",
            // Many photos: the indicators get their own row so the caption stays readable.
            count > 5
              ? "flex-col items-start gap-0.5 pt-2.5 xl:flex-row xl:items-center xl:gap-4 xl:pt-2"
              : "items-center gap-4"
          )}
        >
          <span className="max-w-full min-w-0 truncate text-xs font-medium text-stone-600">
            {slides[activeIndex].alt}
          </span>

          {count > 1 && (
            <div className="flex shrink-0 items-center">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Show photo ${i + 1} of ${count}`}
                  aria-current={i === activeIndex}
                  className="group focus-visible:ring-primary flex h-8 w-9 items-center justify-center rounded-md outline-none focus-visible:ring-1"
                >
                  <span className="relative h-0.5 w-6 overflow-hidden rounded-full bg-stone-900/15 transition-colors group-hover:bg-stone-900/30">
                    {i === activeIndex && (
                      <span
                        onAnimationEnd={() => setActiveIndex((i + 1) % count)}
                        className={cn(
                          "bg-primary absolute inset-0 origin-left",
                          !(reducedMotion && !playing) &&
                            "animate-hero-progress",
                          !playing && "[animation-play-state:paused]"
                        )}
                      />
                    )}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPlayChoice(!playing)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="btn-bevel btn-ivory ml-1 flex size-8 items-center justify-center"
              >
                {playing ? (
                  <Pause aria-hidden="true" className="size-3.5" />
                ) : (
                  <Play aria-hidden="true" className="size-3.5" />
                )}
              </button>
            </div>
          )}
        </figcaption>
      </div>
    </figure>
  );
}
