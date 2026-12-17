import Image from "next/image";
import { UserRound } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { ScrollCarousel } from "@/components/shared/scroll-carousel";
import type { Speaker } from "@/types/speakers";

// Row of speaker cards in the shared scrolling carousel.
export function SpeakersCarousel({ speakers }: { speakers: Speaker[] }) {
  const items = speakers.map((speaker, i) => (
    <Reveal key={i} from="zoom" delay={(i % 4) * 150}>
      <article className="group flex flex-col items-center text-center">
        <div className="group-hover:ring-brand-light/70 relative size-48 overflow-hidden rounded-full bg-white shadow-xl ring-8 ring-white transition-all duration-500 sm:size-56">
          {speaker.photo ? (
            <Image
              src={speaker.photo}
              alt={speaker.name}
              fill
              sizes="224px"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="from-sand flex size-full items-center justify-center bg-linear-to-br to-gray-200 text-gray-300">
              <UserRound className="size-24" strokeWidth={1.25} />
            </div>
          )}
        </div>
        <h3 className="group-hover:text-primary mt-7 text-xl font-semibold tracking-tight text-gray-900 transition-colors">
          {speaker.name}
        </h3>
        <p className="mt-2 max-w-64 leading-relaxed text-gray-600">
          {speaker.designation}
        </p>
      </article>
    </Reveal>
  ));

  return (
    <ScrollCarousel
      items={items}
      label="speakers"
      itemClassName="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4"
      // Centre the arrows on the photos (photo is 192px / 224px tall, plus 16px padding).
      arrowClassName="top-28 sm:top-32"
    />
  );
}
