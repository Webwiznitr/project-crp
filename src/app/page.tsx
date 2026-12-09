import { AboutSection } from "@/components/sections/about/about-section";
import { DatesSection } from "@/components/sections/dates/dates-section";
import { HeroSection } from "@/components/sections/hero/hero-section";
import { ThemesSection } from "@/components/sections/themes/themes-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ThemesSection />
      <DatesSection />
    </>
  );
}
