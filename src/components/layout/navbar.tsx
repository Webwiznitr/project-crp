import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { NavbarFrame } from "@/components/layout/navbar-frame";
import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { cn } from "@/lib/utils";

export function Navbar() {
  return (
    <NavbarFrame
      className={cn(
        // Sticky on normal pages; fixed on hero pages so it floats over the hero
        "sticky top-0 z-40 w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ease-out data-hero-page:fixed",
        // Frosted cream bar on standard pages and once the hero is scrolled past
        "border-primary/10 bg-sand/90 shadow-[0_8px_24px_-20px_rgb(60_20_20/0.45)] backdrop-blur-md",
        // At the top of the hero: no bar, the hero background shows through
        "on-hero:border-transparent on-hero:bg-transparent on-hero:shadow-none on-hero:backdrop-blur-none"
      )}
    >
      <Container className="flex h-20 max-w-[88rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <SiteLogo />
        <DesktopNav />
        <div className="xl:hidden">
          <MobileDrawer />
        </div>
      </Container>
    </NavbarFrame>
  );
}
