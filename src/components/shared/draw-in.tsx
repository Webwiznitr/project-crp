"use client";

import { useEffect, useRef } from "react";

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const DURATION = 900;
// Lets the surrounding Reveal get most of the way in before the pen starts.
const START = 180;

// Wrap a line-art <svg>: its strokes draw themselves the first time it is seen.
// Solid strokes are drawn; dashed strokes, fills and text fade in (animating
// their dash would destroy the dash pattern). Nothing is left on the elements
// afterwards, and nothing runs with "reduce motion" on.
export function DrawIn({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const svg = ref.current?.querySelector("svg");
    if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const shapes = svg.querySelectorAll<SVGElement>(
      "path, circle, ellipse, rect, line, text"
    );
    const step = Math.min(45, 500 / Math.max(shapes.length, 1));

    const animations = Array.from(shapes, (shape, i) => {
      const style = getComputedStyle(shape);
      const options: KeyframeAnimationOptions = {
        duration: DURATION,
        delay: START + i * step,
        easing: EASE,
        fill: "backwards",
      };

      const drawable =
        shape instanceof SVGGeometryElement &&
        style.stroke !== "none" &&
        style.strokeDasharray === "none";
      const length = drawable ? shape.getTotalLength() : 0;

      const animation = length
        ? shape.animate(
            [
              {
                strokeDasharray: `${length} ${length + 4}`,
                strokeDashoffset: length + 2,
                fillOpacity: 0,
              },
              {
                strokeDasharray: `${length} ${length + 4}`,
                strokeDashoffset: 0,
              },
            ],
            options
          )
        : shape.animate([{ opacity: 0, offset: 0 }], options);
      animation.pause();
      return animation;
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animations.forEach((animation) => animation.play());
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(svg);

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <span ref={ref} className="contents">
      {children}
    </span>
  );
}
