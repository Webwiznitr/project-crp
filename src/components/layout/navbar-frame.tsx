"use client";

import { usePathname } from "next/navigation";

import { heroPaths } from "@/config/navigation";
import { cn } from "@/lib/utils";

// The navbar's <header>. On pages with a full-bleed hero it sets `data-over-hero`,
// which turns on the `on-hero` styles (transparent, white text) for everything inside.
// Decided from the URL (not a CSS :has check) because Next keeps recently visited
// pages hidden in the DOM, where their hero would still match.
export function NavbarFrame({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const overHero = heroPaths.includes(pathname);

  return (
    <header
      data-over-hero={overHero ? "" : undefined}
      className={cn(className)}
    >
      {children}
    </header>
  );
}
