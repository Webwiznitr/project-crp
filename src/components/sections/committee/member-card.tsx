import Image from "next/image";
import { UserRound } from "lucide-react";

import type { CommitteeMember } from "@/types/committee";

// A committee member: round photo, role badge, name and affiliation.
export function MemberCard({ member }: { member: CommitteeMember }) {
  return (
    <article className="group hover:border-brand-light/60 relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-7 pb-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <span
        aria-hidden="true"
        className="from-primary to-brand-light absolute inset-x-0 top-0 h-1 origin-center scale-x-0 bg-linear-to-r transition-transform duration-500 group-hover:scale-x-100"
      />
      <div className="group-hover:ring-brand-light/60 relative size-28 overflow-hidden rounded-full bg-white shadow-md ring-4 ring-gray-100 transition-all duration-300">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.name}
            fill
            sizes="112px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="from-sand flex size-full items-center justify-center bg-linear-to-br to-gray-200 text-gray-300">
            <UserRound className="size-14" strokeWidth={1.25} />
          </div>
        )}
      </div>

      {member.role && (
        <span className="bg-primary/8 text-primary mt-5 rounded-full px-3 py-1 text-[0.7rem] font-medium tracking-[0.15em] uppercase">
          {member.role}
        </span>
      )}
      <p className="group-hover:text-primary mt-3 font-semibold text-gray-900 transition-colors">
        {member.name}
      </p>
      {member.affiliation && (
        <p className="mt-1 text-sm leading-snug text-gray-500">
          {member.affiliation}
        </p>
      )}
    </article>
  );
}
