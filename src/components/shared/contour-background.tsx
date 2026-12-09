// Site-wide page background: cream with faint topographic contour lines
// (terrain-map look). Place inside a `relative isolate` parent.
export function ContourBackground() {
  return (
    <>
      <div aria-hidden="true" className="bg-sand absolute inset-0 -z-10" />
      {/* Contour rings radiating from the top-right and bottom-left corners */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[repeating-radial-gradient(ellipse_at_100%_0%,transparent_0,transparent_28px,var(--primary)_29px,transparent_30px),repeating-radial-gradient(ellipse_at_0%_100%,transparent_0,transparent_28px,var(--primary)_29px,transparent_30px)] opacity-10"
      />
      {/* Soft fade so the lines stay behind the content in the middle */}
      <div
        aria-hidden="true"
        className="from-sand/0 via-sand/85 to-sand/0 absolute inset-0 -z-10 bg-radial"
      />
    </>
  );
}
