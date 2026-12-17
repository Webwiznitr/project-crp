import { DrawIn } from "@/components/shared/draw-in";
import type { ConferenceTheme } from "@/types/themes";

// Line drawings for the theme cards. Linework uses currentColor so each card
// sets the ink colour; the point of interest in every drawing is gold.
const gold = "var(--brand-light)";

function Embankment() {
  return (
    <>
      <path d="M0 132H400" />
      <path d="M62 132 148 48H252L338 132" strokeWidth="1.75" />
      <g opacity="0.35">
        <path d="M134 62H266M113 82H287M93 102H307" />
      </g>
      {/* Water table */}
      <path
        d="M76 119C130 104 170 100 210 104S290 116 325 122"
        strokeDasharray="2 4"
        opacity="0.75"
      />
      {/* Surcharge on the crest */}
      <path d="M176 16V40M172 34l4 6 4-6M200 16V40M196 34l4 6 4-6M224 16V40M220 34l4 6 4-6" />
      <path d="M170 16H230" />
      {/* Critical slip surface */}
      <g stroke={gold}>
        <path
          d="M222 48C222 118 275 152 342 132"
          strokeWidth="1.75"
          strokeDasharray="5 4"
        />
        <circle cx="330" cy="34" r="3.5" fill={gold} stroke="none" />
        <path d="M330 34 222 48M330 34 342 132" opacity="0.5" />
      </g>
    </>
  );
}

function OpenPit() {
  return (
    <>
      <path
        d="M12 34H76V58H118V82H158V112H242V82H282V58H324V34H388"
        strokeWidth="1.75"
      />
      <g opacity="0.3">
        <path d="M12 58H64M12 82H104M12 112H144M12 134H388M256 112H388M296 82H388M336 58H388" />
      </g>
      {/* Fault plane */}
      <path d="M300 14 222 142" strokeDasharray="2 4" opacity="0.65" />
      {/* Overall slope angle */}
      <g stroke={gold}>
        <path d="M76 34 158 112" strokeWidth="1.75" strokeDasharray="5 4" />
        <path d="M128 112A30 30 0 0 1 136 91" />
        <circle cx="76" cy="34" r="3.5" fill={gold} stroke="none" />
        <circle cx="158" cy="112" r="3.5" fill={gold} stroke="none" />
      </g>
    </>
  );
}

function Mesh() {
  return (
    <>
      <path d="M40 134V98H136L256 26H360V134Z" strokeWidth="1.75" />
      <g opacity="0.45">
        <path d="M88 98V134M136 98V134M196 62V134M256 26V134M308 26V134M196 98H360M196 62H360" />
        <path d="M40 98 88 134M88 98 136 134M136 98 196 134M136 98 196 98M196 62 256 98M196 98 256 134M256 26 308 62M256 62 308 98M256 98 308 134M308 26 360 62M308 62 360 98M308 98 360 134" />
      </g>
      {/* Elements in the shear band */}
      <g fill={gold} stroke="none">
        <path d="M136 98H196L196 134Z" opacity="0.55" />
        <path d="M196 62V98H256Z" opacity="0.75" />
        <path d="M196 98H256V134Z" opacity="0.35" />
        <path d="M256 26V62H308Z" opacity="0.6" />
      </g>
      <circle cx="136" cy="98" r="3.5" fill={gold} stroke="none" />
      <circle cx="256" cy="26" r="3.5" fill={gold} stroke="none" />
    </>
  );
}

function Monitoring() {
  return (
    <>
      <path d="M0 128C70 128 110 118 160 90S260 42 400 36" strokeWidth="1.75" />
      {/* Rainfall */}
      <g opacity="0.55">
        <path d="M58 18l-8 20M92 10l-8 20M126 20l-8 20M74 52l-8 20M110 48l-8 20" />
      </g>
      {/* Sensor station */}
      <path d="M286 42V8M276 42H296" strokeWidth="1.75" />
      <path d="M302 4a16 16 0 0 1 0 22M314 -4a30 30 0 0 1 0 38M270 4a16 16 0 0 0 0 22" />
      {/* Piezometer */}
      <path d="M208 68V132M200 112H216" strokeDasharray="2 4" />
      {/* Displacement trace */}
      <g stroke={gold}>
        <path
          d="M224 116H252l8-18 10 34 10-48 10 58 10-38 8 12h50"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="286" cy="8" r="3.5" fill={gold} stroke="none" />
      </g>
    </>
  );
}

function Network() {
  return (
    <>
      <g opacity="0.3">
        <path d="M62 34 152 22M62 34 152 74M62 34 152 126M62 74 152 22M62 74 152 74M62 74 152 126M62 114 152 22M62 114 152 74M62 114 152 126M152 22 242 50M152 22 242 100M152 74 242 50M152 74 242 100M152 126 242 50M152 126 242 100" />
      </g>
      <path d="M242 50 326 75M242 100 326 75" />
      <g fill="none" strokeWidth="1.75">
        {[34, 74, 114].map((y) => (
          <circle key={y} cx="62" cy={y} r="8" />
        ))}
        {[22, 74, 126].map((y) => (
          <circle key={y} cx="152" cy={y} r="8" />
        ))}
        {[50, 100].map((y) => (
          <circle key={y} cx="242" cy={y} r="8" />
        ))}
      </g>
      <g stroke={gold}>
        <circle cx="326" cy="75" r="22" strokeDasharray="3 4" />
        <path
          d="M311 85C321 85 327 63 341 63"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="341" cy="63" r="3.5" fill={gold} stroke="none" />
      </g>
    </>
  );
}

const figures = {
  embankment: Embankment,
  "open-pit": OpenPit,
  mesh: Mesh,
  monitoring: Monitoring,
  network: Network,
};

export function ThemeFigure({
  name,
  className,
}: {
  name: ConferenceTheme["figure"];
  className?: string;
}) {
  const Drawing = figures[name];
  return (
    <DrawIn>
      <svg
        aria-hidden="true"
        viewBox="0 -8 400 156"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        className={className}
      >
        <Drawing />
      </svg>
    </DrawIn>
  );
}
