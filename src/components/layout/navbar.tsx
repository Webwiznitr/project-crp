import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { NavbarFrame } from "@/components/layout/navbar-frame";
import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { navLinks } from "@/config/navigation";
import { cn } from "@/lib/utils";

const linkClass =
  "hover:text-primary on-hero:text-white on-hero:hover:text-brand-soft on-hero:[text-shadow:0_1px_6px_rgb(0_0_0/0.45)] text-sm font-normal whitespace-nowrap text-gray-700 transition-colors 2xl:text-base";

export function Navbar() {
  // Solid + sticky on normal pages; over the hero on hero pages, a gold glow
  // that fades from the top edge down, with a very light blur
  // (see NavbarFrame and the `on-hero` variant in globals.css).
  return (
    <NavbarFrame className="on-hero:absolute on-hero:border-transparent on-hero:bg-transparent on-hero:from-brand-light/55 on-hero:via-brand-light/20 on-hero:bg-linear-to-b on-hero:to-transparent on-hero:backdrop-blur-[2px] sticky top-0 z-40 w-full border-b border-gray-100 bg-white/90 backdrop-blur">
      <Container className="flex h-20 max-w-none items-center justify-between gap-6 lg:px-6">
        <SiteLogo />

        {/* Desktop menu */}
        <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {navLinks.map((link) =>
            link.children ? (
              // Opens on hover, or when the link is focused with the keyboard.
              <div key={link.href} className="group/dropdown relative">
                <Link
                  href={link.href}
                  className={cn(linkClass, "flex items-center gap-1")}
                >
                  {link.label}
                  <ChevronDown className="size-3.5 transition-transform duration-200 group-focus-within/dropdown:rotate-180 group-hover/dropdown:rotate-180" />
                </Link>
                <div className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-200 group-focus-within/dropdown:visible group-focus-within/dropdown:translate-y-0 group-focus-within/dropdown:opacity-100 group-hover/dropdown:visible group-hover/dropdown:translate-y-0 group-hover/dropdown:opacity-100">
                  <ul className="border-brand-light/40 min-w-48 overflow-hidden rounded-xl border bg-white p-1.5 shadow-xl">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="hover:bg-primary/8 hover:text-primary focus-visible:bg-primary/8 block rounded-lg px-3 py-2 text-sm whitespace-nowrap text-gray-700 transition-colors"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile / tablet menu */}
        <div className="xl:hidden">
          <MobileDrawer />
        </div>
      </Container>
    </NavbarFrame>
  );
}
