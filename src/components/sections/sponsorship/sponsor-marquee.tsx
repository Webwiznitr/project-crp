import { SponsorLogo } from "@/components/sections/sponsorship/sponsor-logo";
import type { Sponsor } from "@/types/sponsors";

// Conveyor belt of sponsor logos: scrolls slowly and endlessly, pauses on hover.
// The list is rendered twice back to back so the -50% loop is seamless.
// With "reduce motion" on, it stops and shows a single wrapped row instead.
export function SponsorMarquee({ sponsors }: { sponsors: Sponsor[] }) {
  // Keep the speed roughly constant however many logos there are.
  const duration = `${Math.max(sponsors.length, 4) * 6}s`;

  return (
    <div className="group/marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] py-4">
      <ul
        className="animate-marquee flex w-max gap-8 pr-8 group-hover/marquee:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0"
        style={{ animationDuration: duration }}
      >
        {sponsors.map((sponsor, i) => (
          <li key={`a-${i}`}>
            <SponsorLogo sponsor={sponsor} />
          </li>
        ))}
        {sponsors.map((sponsor, i) => (
          <li
            key={`b-${i}`}
            aria-hidden="true"
            className="motion-reduce:hidden"
          >
            <SponsorLogo sponsor={sponsor} decorative />
          </li>
        ))}
      </ul>
    </div>
  );
}
