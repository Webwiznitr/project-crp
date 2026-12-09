"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface RevealProps extends React.ComponentProps<"div"> {
  // Delay before this element animates in, in ms (to stagger siblings).
  delay?: number;
  // Direction the element slides in from ("zoom" scales up, "grow" draws downward).
  from?: "bottom" | "left" | "right" | "zoom" | "grow";
}

const hiddenOffset = {
  bottom: "translate-y-10",
  left: "-translate-x-10",
  right: "translate-x-10",
  zoom: "translate-y-6 scale-90",
  // Grows downwards (e.g. a timeline line being drawn). Also pass className="origin-top".
  grow: "origin-top scale-y-0",
};

// Fades and slides its children in the first time they scroll into view.
export function Reveal({
  delay = 0,
  from = "bottom",
  className,
  style,
  children,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      className={cn(
        "transition-all duration-1000 ease-out motion-reduce:translate-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none",
        visible
          ? "translate-0 scale-100 opacity-100"
          : cn("opacity-0", hiddenOffset[from]),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
