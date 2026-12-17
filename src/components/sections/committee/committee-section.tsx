import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { MemberCard } from "@/components/sections/committee/member-card";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { ScrollCarousel } from "@/components/shared/scroll-carousel";
import { committeeGroups } from "@/data/committee";
import type { CommitteeGroup, CommitteeMember } from "@/types/committee";
import { cn } from "@/lib/utils";

// Split members into rows of the given sizes; anything left over forms one more row.
function toRows(members: CommitteeMember[], sizes?: number[]) {
  if (!sizes) return [members];
  const rows: CommitteeMember[][] = [];
  let start = 0;
  for (const size of sizes) {
    rows.push(members.slice(start, start + size));
    start += size;
  }
  if (start < members.length) rows.push(members.slice(start));
  return rows.filter((row) => row.length > 0);
}

// From md up the page is a 3-column grid and a group takes one column per member,
// so a group of one and a group of two share a row.
const groupSpan = ["md:col-span-1", "md:col-span-2", "md:col-span-3"];
const memberCols = ["md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3"];

function columnsFor(group: CommitteeGroup) {
  if (group.layout === "carousel" || group.rows) return 3;
  return Math.min(Math.max(group.members.length, 1), 3);
}

export function CommitteeSection({
  headingAs: Heading = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Group titles sit one level below the section heading.
  const GroupHeading = Heading === "h1" ? "h2" : "h3";

  return (
    <section id="committee" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
              <span aria-hidden="true" className="bg-brand-light h-px w-8" />
              Organising committee
            </p>
            <Heading className="font-display mt-5 text-balance text-stone-900">
              <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
                Our{" "}
              </span>
              <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
                Team
              </span>
            </Heading>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
              The faculty of NIT Rourkela bringing the conference together. For
              questions about CRP SLOPE 2027, get in touch with the organisers.
            </p>
            <Link
              href="/contact"
              className="btn-bevel btn-ivory group mt-6 flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:inline-flex sm:h-9 sm:px-3.5"
            >
              Contact the Organisers
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-5 gap-y-10 sm:mt-14 md:grid-cols-3 md:gap-y-14">
          {committeeGroups.map((group, g) => {
            const columns = columnsFor(group);
            return (
              <div
                key={group.title}
                className={cn("flex min-w-0 flex-col", groupSpan[columns - 1])}
              >
                <Reveal>
                  <GroupHeading className="font-display flex items-center gap-4 text-lg font-semibold text-stone-900">
                    {group.title}
                    <span
                      aria-hidden="true"
                      className="from-brand-light/70 h-px flex-1 bg-linear-to-r to-transparent"
                    />
                  </GroupHeading>
                </Reveal>

                {group.layout === "carousel" ? (
                  <div className="mt-2">
                    <ScrollCarousel
                      label={`${group.title} members`}
                      itemClassName="w-full md:w-1/3 lg:w-1/4"
                      items={group.members.map((member, i) => (
                        <Reveal key={i} delay={(i % 4) * 90} className="h-full">
                          <MemberCard member={member} />
                        </Reveal>
                      ))}
                    />
                  </div>
                ) : (
                  <div className="mt-5 flex flex-1 flex-col gap-5">
                    {toRows(group.members, group.rows).map((row, r) => (
                      <ul
                        key={r}
                        className={cn(
                          "grid flex-1 gap-4 md:gap-5",
                          memberCols[columns - 1]
                        )}
                      >
                        {row.map((member, i) => (
                          <li key={i} className="min-w-0">
                            <Reveal delay={i * 90} className="h-full">
                              <MemberCard member={member} featured={g === 0} />
                            </Reveal>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
