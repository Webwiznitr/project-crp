"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import type { ImageSlide } from "@/types/media";

const HOLD_MS = 2000;
const SLIDE_MS = 800;

// Full-bleed background slideshow: each slide holds, then slides left to the next.
// A copy of the first slide is appended so the loop back to the start is seamless.
export function HeroSlideshow({ slides }: { slides: ImageSlide[] }) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const count = slides.length;

  useEffect(() => {
    if (count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      if (document.hidden) return;
      setAnimate(true);
      setIndex((i) => (i >= count ? 1 : i + 1));
    }, HOLD_MS + SLIDE_MS);
    return () => clearInterval(id);
  }, [count]);

  if (count === 0) return null;

  // After sliding onto the copy of the first slide, jump back to the real one without animating.
  const handleTransitionEnd = () => {
    if (index === count) {
      setAnimate(false);
      setIndex(0);
    }
  };

  const track = count > 1 ? [...slides, slides[0]] : slides;

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
      <div
        className="flex h-full"
        style={{
          transform: `translateX(-${index * 100}%)`,
          transition: animate ? `transform ${SLIDE_MS}ms ease-in-out` : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {track.map((slide, i) => (
          <div key={i} className="relative h-full w-full shrink-0">
            <Image
              src={slide.src}
              alt=""
              fill
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
