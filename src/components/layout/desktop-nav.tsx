"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

import { navLinks, registerLink } from "@/config/navigation";
import { cn } from "@/lib/utils";

const linkClass =
  "group/link relative flex h-9 items-center gap-1 rounded-md px-2 text-[13px] font-medium whitespace-nowrap outline-none transition-colors duration-150 ease-out hover:bg-primary/[0.05] hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/50 2xl:px-2.5 2xl:text-sm";

// Gold marker under the current page's link.
function ActiveMark() {
  return (
    <span
      aria-hidden="true"
      className="bg-brand-light absolute inset-x-2 bottom-0.5 h-0.5 rounded-full 2xl:inset-x-2.5"
    />
  );
}

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <div className="hidden items-center gap-3 xl:flex">
      <nav aria-label="Main" className="flex items-center">
        {navLinks
          .filter((link) => link.href !== registerLink.href)
          .map((link) => {
            const active = link.children
              ? link.children.some((child) => child.href === pathname)
              : link.href === pathname;
            const classes = cn(
              linkClass,
              active ? "text-primary" : "text-stone-700"
            );

            if (!link.children) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={classes}
                >
                  {link.label}
                  {active && <ActiveMark />}
                </Link>
              );
            }

            return (
              <div key={link.href} className="group/dropdown relative">
                <Link href={link.href} className={classes}>
                  {link.label}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 ease-out group-focus-within/dropdown:rotate-180 group-hover/dropdown:rotate-180 motion-reduce:transition-none"
                  />
                  {active && <ActiveMark />}
                </Link>
                {/* pt-2 keeps the hover area continuous between trigger and panel */}
                <div className="invisible absolute top-full right-0 z-50 origin-top-right scale-[0.97] pt-2 opacity-0 transition-[opacity,scale,visibility] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-focus-within/dropdown:visible group-focus-within/dropdown:scale-100 group-focus-within/dropdown:opacity-100 group-hover/dropdown:visible group-hover/dropdown:scale-100 group-hover/dropdown:opacity-100 motion-reduce:scale-100 motion-reduce:transition-none">
                  <ul className="border-primary/20 min-w-48 space-y-0.5 rounded-md border bg-linear-to-b from-white to-[#f7f0e3] p-1.5 shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_16px_32px_-16px_rgb(60_30_20/0.4)]">
                    {link.children.map((child) => {
                      const childActive = child.href === pathname;
                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={childActive ? "page" : undefined}
                            className={cn(
                              "hover:bg-primary/[0.06] hover:text-primary focus-visible:bg-primary/[0.06] relative block rounded-md px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ease-out outline-none",
                              childActive
                                ? "bg-primary/[0.06] text-primary"
                                : "text-stone-700"
                            )}
                          >
                            {childActive && (
                              <span
                                aria-hidden="true"
                                className="bg-brand-light absolute inset-y-2 left-0 w-0.5 rounded-full"
                              />
                            )}
                            {child.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
      </nav>

      <span aria-hidden="true" className="h-5 w-px bg-stone-900/10" />

      <Link
        href={registerLink.href}
        aria-current={pathname === registerLink.href ? "page" : undefined}
        className="btn-bevel btn-gold flex h-9 items-center px-3.5 text-[13px] font-semibold"
      >
        {registerLink.label}
      </Link>
    </div>
  );
}
