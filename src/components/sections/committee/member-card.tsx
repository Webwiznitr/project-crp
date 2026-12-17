import Image from "next/image";
import { UserRound } from "lucide-react";

import { cn } from "@/lib/utils";
import type { CommitteeMember } from "@/types/committee";

// A committee member: framed portrait, role, name and affiliation.
// A compact row on phones, a vertical card from md up.
export function MemberCard({
  member,
  featured = false,
}: {
  member: CommitteeMember;
  // Maroon treatment, for the lead group.
  featured?: boolean;
}) {
  return (
    <div className="group relative isolate h-full">
      {/* The gold line from the photo frames slides out on hover */}
      <div
        aria-hidden="true"
        className="border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none"
      />

      <article
        className={cn(
          "flex h-full items-stretch rounded-md border p-1.5 sm:p-2 md:flex-col",
          featured
            ? "border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)]"
            : "border-primary/20 bg-linear-to-b from-white to-[#f7f0e3] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)]"
        )}
      >
        {/* Portrait, on the same graph paper as the theme drawings */}
        <div
          className={cn(
            "relative flex shrink-0 items-center justify-center rounded-md border p-3 md:py-7",
            featured
              ? "border-white/10 bg-black/15 [--grid:rgb(255_255_255/0.055)]"
              : "border-primary/10 bg-sand [--grid:rgb(139_30_45/0.055)]"
          )}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]"
          />
          <div className="relative isolate">
            <div
              aria-hidden="true"
              className="border-brand-light/70 absolute inset-0 -z-10 translate-x-1.5 translate-y-1.5 rounded-md border"
            />
            <div className="border-primary/15 rounded-md border bg-white p-1 shadow-[0_10px_20px_-12px_rgb(60_20_20/0.55)]">
              <div className="bg-sand relative h-28 w-[5.6rem] overflow-hidden rounded-md md:h-48 md:w-[9.6rem]">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(min-width: 768px) 154px, 90px"
                    className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                ) : (
                  <div className="text-primary/25 flex size-full items-center justify-center">
                    <UserRound className="size-14" strokeWidth={1.25} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-2 md:justify-start md:px-3 md:pt-5 md:pb-4 md:text-center">
          {member.role && (
            <p
              className={cn(
                "text-xs font-semibold",
                featured ? "text-brand-light" : "text-primary"
              )}
            >
              {member.role}
            </p>
          )}
          <p
            className={cn(
              "font-display mt-1 text-[17px] leading-snug font-semibold text-balance md:text-lg",
              featured ? "text-white" : "text-stone-900"
            )}
          >
            {member.name}
          </p>
          {member.affiliation && (
            <p
              className={cn(
                "mt-1 text-[13px] leading-snug",
                featured ? "text-white/75" : "text-stone-500"
              )}
            >
              {member.affiliation}
            </p>
          )}
        </div>
      </article>
    </div>
  );
}
