import { MemberCard } from "@/components/sections/committee/member-card";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { ScrollCarousel } from "@/components/shared/scroll-carousel";
import { SectionHeading } from "@/components/shared/section-heading";
import { committeeGroups } from "@/data/committee";
import type { CommitteeMember } from "@/types/committee";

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

export function CommitteeSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Group titles sit one level below the section heading.
  const GroupHeading = headingAs === "h1" ? "h2" : "h3";

  return (
    <section id="committee" className="pb-20 sm:pb-28">
      <Container className="max-w-6xl">
        <SectionHeading
          eyebrow="Organising committee"
          title="Our"
          highlight="Team"
          description="The people bringing the conference together."
          as={headingAs}
        />

        <div className="space-y-16">
          {committeeGroups.map((group) => (
            <div key={group.title}>
              <Reveal>
                <GroupHeading className="flex items-center justify-center gap-4 text-center text-2xl font-semibold tracking-tight text-gray-800">
                  <span className="to-brand-light hidden h-px w-16 bg-linear-to-r from-transparent sm:block" />
                  {group.title}
                  <span className="from-brand-light hidden h-px w-16 bg-linear-to-r to-transparent sm:block" />
                </GroupHeading>
              </Reveal>

              {group.layout === "carousel" ? (
                <div className="mt-6">
                  <ScrollCarousel
                    label={`${group.title} members`}
                    itemClassName="w-3/5 sm:w-1/3 lg:w-1/4 xl:w-1/5"
                    items={group.members.map((member, i) => (
                      <Reveal
                        key={i}
                        from="zoom"
                        delay={(i % 5) * 120}
                        className="h-full"
                      >
                        <MemberCard member={member} />
                      </Reveal>
                    ))}
                  />
                </div>
              ) : (
                <div className="mt-8 space-y-6">
                  {toRows(group.members, group.rows).map((row, r) => (
                    <ul key={r} className="flex flex-wrap justify-center gap-6">
                      {row.map((member, i) => (
                        <li key={i} className="w-full max-w-60 sm:w-60">
                          <Reveal
                            from="zoom"
                            delay={i * 150}
                            className="h-full"
                          >
                            <MemberCard member={member} />
                          </Reveal>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
