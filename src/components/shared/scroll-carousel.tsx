"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 3500;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Scroll the row by one item, wrapping around at either end.
function scrollStep(el: HTMLElement | null, direction: 1 | -1) {
  const item = el?.firstElementChild as HTMLElement | null;
  if (!el || !item) return;
  const behavior = prefersReducedMotion() ? "auto" : "smooth";
  const max = el.scrollWidth - el.clientWidth;
  if (direction > 0 && el.scrollLeft >= max - 4) {
    el.scrollTo({ left: 0, behavior });
  } else if (direction < 0 && el.scrollLeft <= 4) {
    el.scrollTo({ left: max, behavior });
  } else {
    el.scrollBy({ left: direction * item.offsetWidth, behavior });
  }
}

interface ScrollCarouselProps {
  items: React.ReactNode[];
  // Width of each item, e.g. "w-4/5 sm:w-1/2 lg:w-1/4" (padding is the gap).
  itemClassName?: string;
  // Vertical position of the arrow buttons (default: centred).
  arrowClassName?: string;
  // What the items are, for the arrow labels, e.g. "speakers".
  label: string;
}

// Horizontally scrolling row: swipe/scroll with snapping, arrow buttons, and a
// gentle autoplay that pauses while hovered or focused (off with reduced motion).
export function ScrollCarousel({
  items,
  itemClassName,
  arrowClassName = "top-1/2",
  label,
}: ScrollCarouselProps) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => {
      if (!pausedRef.current && !document.hidden)
        scrollStep(scrollerRef.current, 1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, []);

  const pause = () => (pausedRef.current = true);
  const resume = () => (pausedRef.current = false);

  const arrowBase =
    "hover:bg-primary absolute flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg ring-1 ring-gray-200 transition-colors hover:text-white";

  return (
    <div
      className="relative"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
    >
      <ul
        ref={scrollerRef}
        className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto scroll-smooth py-4 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <li
            key={i}
            className={cn("shrink-0 snap-start px-3 sm:px-4", itemClassName)}
          >
            {item}
          </li>
        ))}
      </ul>

      <button
        type="button"
        aria-label={`Previous ${label}`}
        onClick={() => scrollStep(scrollerRef.current, -1)}
        className={cn(
          arrowBase,
          "left-0 -translate-x-1/2 max-sm:translate-x-0",
          arrowClassName
        )}
      >
        <ChevronLeft className="size-6" />
      </button>
      <button
        type="button"
        aria-label={`Next ${label}`}
        onClick={() => scrollStep(scrollerRef.current, 1)}
        className={cn(
          arrowBase,
          "right-0 translate-x-1/2 max-sm:translate-x-0",
          arrowClassName
        )}
      >
        <ChevronRight className="size-6" />
      </button>
    </div>
  );
}
