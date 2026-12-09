import { SpeakersCarousel } from "@/components/sections/speakers/speakers-carousel";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { speakers, speakersIntro } from "@/data/speakers";

// `headingAs="h1"` when this is the main content of the Speakers page.
export function SpeakersSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="speakers" className="pb-20 sm:pb-28">
      <Container className="max-w-7xl">
        <SectionHeading
          eyebrow="Distinguished guests"
          title="Invited"
          highlight="Speakers"
          description={speakersIntro}
          as={headingAs}
        />

        <SpeakersCarousel speakers={speakers} />
      </Container>
    </section>
  );
}
