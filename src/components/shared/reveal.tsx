"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface RevealProps extends React.ComponentProps<"div"> {
  // Delay before this element appears, in ms (to stagger siblings).
  delay?: number;
  // "fade" resolves in place. "grow" is only for rules and timeline lines that draw downward.
  variant?: "fade" | "grow";
}

const variants = {
  fade: {
    base: "transition-[opacity,filter] duration-[550ms]",
    hidden: "opacity-0 blur-[4px]",
    visible: "opacity-100 blur-none",
  },
  grow: {
    base: "origin-top transition-[scale] duration-[1400ms]",
    hidden: "scale-y-0",
    visible: "scale-y-100",
  },
};

// Brings its children in the first time they scroll into view. Content never
// travels across the screen: it sharpens and fades up where it already sits.
export function Reveal({
  delay = 0,
  variant = "fade",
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
      // Start once the top edge is a little way into the viewport. A ratio
      // threshold would make tall blocks wait far too long on phones.
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { base, hidden, visible: shown } = variants[variant];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      className={cn(
        base,
        "ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:blur-none motion-reduce:transition-none",
        visible ? shown : hidden,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
