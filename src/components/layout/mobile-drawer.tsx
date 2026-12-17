"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

import { SiteLogo } from "@/components/shared/site-logo";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, registerLink } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types/navigation";

// Shown as the two buttons at the foot of the menu, so they are left out of the list.
const submissionHref = "/submission";

function DrawerLink({
  link,
  active,
  onClick,
}: {
  link: Pick<NavLink, "label" | "href">;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Link
      href={link.href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "active:bg-primary/[0.08] focus-visible:ring-primary/50 relative flex h-11 items-center rounded-md px-3 text-[15px] font-medium transition-colors duration-150 ease-out outline-none focus-visible:ring-2",
        active
          ? "bg-primary/[0.06] text-primary"
          : "hover:bg-primary/[0.05] hover:text-primary text-stone-700"
      )}
    >
      {active && (
        <span
          aria-hidden="true"
          className="bg-brand-light absolute inset-y-2.5 left-0 w-0.5 rounded-full"
        />
      )}
      {link.label}
    </Link>
  );
}

export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="btn-bevel btn-ivory flex size-10 items-center justify-center"
      >
        <Menu aria-hidden="true" className="size-5" />
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="bg-sand border-primary/15 gap-0 text-stone-900 duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] data-[side=right]:w-[min(20rem,86vw)] data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-ending-style:opacity-100 data-[side=right]:data-starting-style:translate-x-full data-[side=right]:data-starting-style:opacity-100 motion-reduce:transition-none"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>

        <div className="border-primary/10 flex h-20 shrink-0 items-center justify-between border-b pr-4 pl-3">
          <div onClick={close}>
            <SiteLogo />
          </div>
          <SheetClose
            aria-label="Close menu"
            className="btn-bevel btn-ivory flex size-10 items-center justify-center"
          >
            <X aria-hidden="true" className="size-5" />
          </SheetClose>
        </div>

        <nav
          aria-label="Main"
          className="flex-1 space-y-0.5 overflow-y-auto overscroll-contain p-3"
        >
          {navLinks
            .filter(
              (link) =>
                link.href !== registerLink.href && link.href !== submissionHref
            )
            .map((link) =>
              link.children ? (
                <div
                  key={link.href}
                  className="border-primary/10 my-2 space-y-0.5 border-y py-2"
                >
                  <p className="px-3 pb-1 text-xs text-stone-500">
                    {link.label}
                  </p>
                  {link.children.map((child) => (
                    <DrawerLink
                      key={child.href}
                      link={child}
                      active={child.href === pathname}
                      onClick={close}
                    />
                  ))}
                </div>
              ) : (
                <DrawerLink
                  key={link.href}
                  link={link}
                  active={link.href === pathname}
                  onClick={close}
                />
              )
            )}
        </nav>

        <div className="border-primary/10 shrink-0 border-t p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <p className="mb-3 text-center text-xs text-stone-500">
            {siteConfig.dates} · {siteConfig.venue}
          </p>
          <div className="grid gap-2.5">
            <Link
              href={submissionHref}
              onClick={close}
              className="btn-bevel btn-gold group flex h-10 items-center justify-center gap-1.5 text-[13px] font-semibold"
            >
              Abstract Submission
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href={registerLink.href}
              onClick={close}
              className="btn-bevel btn-ivory flex h-10 items-center justify-center text-[13px] font-semibold"
            >
              {registerLink.label}
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
