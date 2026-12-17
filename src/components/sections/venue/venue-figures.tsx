import { DrawIn } from "@/components/shared/draw-in";
import type { AttractionFigure } from "@/types/venue";

// Line drawings for the venue bento tiles. They draw in `currentColor`,
// with gold accents, so they work on both the ivory and the maroon tiles.

const gold = "stroke-brand-light";

const drawings: Record<AttractionFigure, React.ReactNode> = {
  stadium: (
    <>
      {/* Floodlights */}
      <path d="M38 118V30M202 118V30" />
      <path d="M26 30h24v-10H26ZM190 30h24v-10h-24Z" />
      <path
        className={gold}
        strokeDasharray="3 4"
        d="M50 32l38 34M190 32l-38 34"
      />
      {/* Stands and pitch */}
      <ellipse cx="120" cy="104" rx="108" ry="48" />
      <ellipse cx="120" cy="104" rx="92" ry="37" strokeOpacity="0.5" />
      <rect
        x="54"
        y="80"
        width="132"
        height="48"
        rx="3"
        fill="currentColor"
        fillOpacity="0.07"
      />
      <path d="M120 80v48M87 80v48M153 80v48" strokeOpacity="0.6" />
      <path d="M54 88a20 16 0 0 1 0 32M186 88a20 16 0 0 0 0 32" />
      {/* Ball */}
      <circle cx="137" cy="107" r="4" className={gold} />
    </>
  ),
  statue: (
    <>
      <path d="M14 142h212" />
      <path
        d="M82 142v-18h76v18M94 124v-14h52v14"
        fill="currentColor"
        fillOpacity="0.07"
      />
      {/* Figure with a mace */}
      <circle cx="120" cy="47" r="11" />
      <path d="M111 36l9-12 9 12" className={gold} />
      <path d="M105 110l5-42h20l5 42M110 70 92 92M130 70l20-14V30" />
      <circle cx="150" cy="21" r="10" className={gold} />
      <circle cx="120" cy="50" r="41" className={gold} strokeDasharray="2 6" />
      <path
        d="M42 142v-30M42 116c-24 0-24-42 0-42s24 42 0 42M198 142v-30M198 116c-24 0-24-42 0-42s24 42 0 42"
        strokeOpacity="0.55"
      />
    </>
  ),
  temple: (
    <>
      <path d="M58 116h124" />
      <path
        d="M94 116V82c0-30 14-46 26-58 12 12 26 28 26 58v34"
        fill="currentColor"
        fillOpacity="0.07"
      />
      <path d="M97 70h46M102 52h36M120 24V8" />
      <path d="M120 8h22l-9 7 9 7h-22" className={gold} />
      <path d="M109 116V98a11 11 0 0 1 22 0v18M68 116V88l13-20 13 20M146 88l13-20 13 20v28" />
      {/* Two rivers meeting */}
      <path
        className={gold}
        d="M10 128c34-8 66 16 110 12s76-20 110-12M10 146c40 6 76-4 110-6s72 10 110 6"
      />
    </>
  ),
  plant: (
    <>
      <path d="M14 140h212" />
      <path
        d="M36 140V92l34 20V92l34 20V92l34 20v28Z"
        fill="currentColor"
        fillOpacity="0.07"
      />
      <path d="M154 140l6-102h18l6 102M194 140l4-74h14l4 74" />
      <path d="M159 58h21M197 84h16" strokeOpacity="0.6" />
      <path
        className={gold}
        d="M169 26c-10-14 10-18 0-30M205 54c-9-12 9-17 0-30"
      />
      <path d="M54 124h12M90 124h12" />
    </>
  ),
  dam: (
    <>
      <circle cx="56" cy="38" r="20" className={gold} />
      <path
        className={gold}
        strokeDasharray="2 6"
        d="M56 6v-10M20 38H8M92 38h12M31 13l-9-9M81 13l9-9"
      />
      <path d="M14 78h112M26 94h78M14 110h112M38 126h70" strokeOpacity="0.55" />
      <path d="M128 66h28l34 76h-62Z" fill="currentColor" fillOpacity="0.07" />
      <path d="M128 66V46h28v20M142 46V34M170 98h-42M183 126h-55M14 142h212" />
      <path
        d="M196 128c10-8 20 8 30 0M192 110c10-8 22 8 34 0"
        strokeOpacity="0.55"
      />
    </>
  ),
  hills: (
    <>
      <path
        d="M8 108 66 34l34 44 38-58 62 88"
        fill="currentColor"
        fillOpacity="0.07"
      />
      <path className={gold} d="M52 52l14 10 13-11M122 45l16 12 16-13" />
      <path
        d="M8 108h224M34 124h120M172 124h46M58 140h132"
        strokeOpacity="0.55"
      />
      <path d="M206 108V94m0 0-14 0 14-30 14 30ZM224 108V98m0 0h-10l10-22 10 22ZM26 108V98m0 0H14l12-24 12 24Z" />
      <circle cx="208" cy="28" r="14" className={gold} />
    </>
  ),
};

export function AttractionDrawing({
  figure,
  className,
}: {
  figure: AttractionFigure;
  className?: string;
}) {
  return (
    <DrawIn>
      <svg
        aria-hidden="true"
        viewBox="0 0 240 156"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        {drawings[figure]}
      </svg>
    </DrawIn>
  );
}

// A route arriving at the campus: track for rail, a dashed arc for flights.
export function RouteDrawing({
  rail,
  className,
}: {
  rail: boolean;
  className?: string;
}) {
  return (
    <DrawIn>
      <svg
        aria-hidden="true"
        viewBox="0 0 240 110"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        {rail ? (
          <>
            <path
              d="M26 84C86 84 88 32 146 32h68"
              strokeWidth="9"
              strokeOpacity="0.18"
              strokeLinecap="butt"
              strokeDasharray="2 9"
            />
            <path d="M26 79C83 79 85 27 146 27h68M26 89c63 0 65-52 120-52h68" />
          </>
        ) : (
          <path
            d="M26 84Q120-22 214 32"
            className={gold}
            strokeDasharray="4 6"
          />
        )}
        <circle cx="26" cy="84" r="7" />
        <circle cx="26" cy="84" r="2.5" fill="currentColor" stroke="none" />
        <circle cx="214" cy="32" r="13" className={gold} strokeOpacity="0.45" />
        <circle
          cx="214"
          cy="32"
          r="6"
          className="fill-brand-light"
          stroke="none"
        />
        <text
          x="214"
          y="68"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          fontSize="10"
          fontWeight="600"
        >
          NITR
        </text>
      </svg>
    </DrawIn>
  );
}
