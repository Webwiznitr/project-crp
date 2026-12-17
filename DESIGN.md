# Design System: CRP SLOPE 2027

**Read this before writing or changing any UI in this project.** It applies to every contributor, human or AI agent. New work should look like it was made by the same person, on the same day, as the existing pages.

This is the website of a national conference hosted by NIT Rourkela, an Institute of National Importance. The look is **academic, warm and precise**: cream paper, NIT maroon, restrained gold, serif headlines, fine borders, engineering graph paper. It must never look like a generic AI-generated landing page.

When this file and the code disagree, the code in the reference files (section 15) wins. Update this file in the same change.

---

## 1. Non-negotiables

1. **Light theme only.** Cream background, maroon and gold accents. No dark hero, no dark page themes. Maroon is used for panels and the footer.
2. **4px corners everywhere** (`rounded-md`). `rounded-full` is allowed only for dots, avatars and thin progress bars.
3. **All buttons use `btn-bevel`** plus one variant. Never hand-roll a button style.
4. **Headlines are serif** (`font-display`), body and UI text are sans (the default).
5. **No tracked-out uppercase labels, no gradient text, no glassmorphism, no glows, no emoji as icons.**
6. **Icons come from `lucide-react`.** Illustrations are inline SVG line drawings (section 9).
7. **Every page works at 390px and at 1520px**, with no horizontal scrolling.
8. **Never invent content.** No made-up names, numbers, dates, sponsors, testimonials or stats. Missing content gets an honest placeholder ("To be announced", "Logo coming soon").

## 2. Color

Tokens are defined in `src/app/globals.css`. Use the token classes; do not add new brand colors.

| Role                | Class                                          | Notes                                                      |
| :------------------ | :--------------------------------------------- | :--------------------------------------------------------- |
| Page background     | `bg-sand`                                      | Cream. The contour background is added by the root layout. |
| Primary / maroon    | `text-primary`, `bg-primary`                   | Eyebrows, lead lines, links, key values                    |
| Gold                | `bg-brand-light`, `border-brand-light/60`      | Rules, dots, offset lines. As **text**, only on maroon.    |
| Heading text        | `text-stone-900`                               | On light surfaces                                          |
| Lead paragraph      | `text-stone-800`                               |                                                            |
| Secondary text      | `text-stone-600`                               |                                                            |
| Muted text / labels | `text-stone-500`                               |                                                            |
| Dividers            | `border-stone-900/10`, `divide-stone-900/10`   | On light surfaces                                          |
| Text on maroon      | `text-white`, `text-white/80`, `text-white/70` |                                                            |
| Dividers on maroon  | `border-white/12`, `divide-white/12`           |                                                            |

Use the `stone` scale for neutrals. Do not use `gray`, `slate`, `zinc` or `neutral`.

## 3. Typography

Fonts are loaded in `src/app/layout.tsx`: **Source Serif 4** (`font-display`) and **IBM Plex Sans** (`font-sans`, the default). Do not add fonts.

`h1`-`h3` default to the sans font, so **add `font-display` explicitly** to headings.

| Element                 | Classes                                                                                                                            |
| :---------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| Eyebrow (section)       | `text-primary flex items-center gap-3 text-[13px] font-semibold` + gold rule `bg-brand-light h-px w-8`                             |
| Eyebrow (inside a card) | same, with `text-xs` and a `w-6` rule; `text-brand-light` on maroon                                                                |
| Heading lead line       | `text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]`                                                           |
| Heading main line       | `mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]`                |
| Intro paragraph         | `text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]`                                                 |
| Body text               | `text-[15px] leading-7 text-pretty text-stone-600`                                                                                 |
| Card title              | `font-display text-xl leading-snug font-semibold text-balance text-stone-900` (up to `text-2xl` / `text-[1.75rem]` on large tiles) |
| Card body               | `text-sm leading-6 text-pretty text-stone-600`                                                                                     |
| Small label             | `text-xs font-semibold text-primary`                                                                                               |

- Headings are kept moderate in size. Do not scale them up past the values above; oversized headlines were explicitly rejected.
- Use `text-balance` on headings, `text-pretty` on paragraphs, `tabular-nums` on dates, prices and counts.
- Sentence case for buttons, labels and card titles ("Get directions", "Important notes").

## 4. Layout and spacing

- Section wrapper: `<section className="scroll-mt-20 pb-20 sm:pb-28">`
- Container: `<Container className="max-w-[88rem] px-5 sm:px-8 lg:px-12">`
- Route wrapper for inner pages: `<div className="pt-16 sm:pt-20">` (clears the navbar)
- Header to content: `mt-12 sm:mt-14`
- Between major groups on a page: `mt-20 sm:mt-28`
- Between cards in a grid: `gap-4 sm:gap-5`
- Card padding: `p-5 sm:p-7` for text cards; `p-1.5 sm:p-2` for mounted cards that contain an inner panel
- Align edges. Cards in one row should be equal height (`h-full`).

## 5. Section header

Every section opens with the same two-column header: eyebrow and serif heading on the left, intro and actions on the right. It stacks on mobile.

```tsx
<Reveal className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
  <div>
    <p className="text-primary flex items-center gap-3 text-[13px] font-semibold">
      <span aria-hidden="true" className="bg-brand-light h-px w-8" />
      Plan your stay
    </p>
    <Heading className="font-display mt-5 text-balance text-stone-900">
      <span className="text-primary block text-xl leading-snug font-medium sm:text-[1.375rem]">
        Delegate{" "}
      </span>
      <span className="mt-1.5 block text-[1.875rem] leading-[1.15] font-semibold tracking-[-0.015em] sm:text-[2.125rem] xl:text-[2.5rem]">
        Accommodation
      </span>
    </Heading>
  </div>

  <div className="max-w-xl lg:justify-self-end">
    <p className="text-[17px] leading-[1.7] text-pretty text-stone-800 sm:text-lg sm:leading-[1.7]">
      One or two sentences of intro.
    </p>
    {/* optional buttons: mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap */}
  </div>
</Reveal>
```

Do **not** use `src/components/shared/section-heading.tsx` for new work. It is the old centered, gradient style and is being phased out.

## 6. Buttons

Defined as utilities in `globals.css`. They already include border, radius, shadow, hover, press and focus states.

| Variant                | Use for                                            |
| :--------------------- | :------------------------------------------------- |
| `btn-bevel btn-gold`   | The primary action. Ideally one per view or panel. |
| `btn-bevel btn-ivory`  | Secondary actions, icon buttons                    |
| `btn-bevel btn-maroon` | A strong action inside an ivory card               |
| `btn-bevel btn-dark`   | Rare: actions on charcoal surfaces                 |

Standard size: 40px tall on mobile, 36px from `sm`, 13px semibold text, 14px icon.

```tsx
<Link
  href="/register"
  className="btn-bevel btn-gold group inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-semibold sm:h-9 sm:px-3.5"
>
  Register
  <ArrowRight
    aria-hidden="true"
    className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
  />
</Link>
```

- Do not make buttons bigger than this. Large buttons were explicitly rejected.
- Buttons stack full width on mobile and sit inline from `sm`.
- An unavailable action ("Registration opens soon") is not a button: render a `<span>` with a dashed border.

## 7. Surfaces

There are three surfaces. Build from these.

**Ivory card** (the default):

```
border-primary/20 rounded-md border bg-linear-to-b from-white to-[#f7f0e3]
shadow-[inset_0_0_0_2px_rgb(255_255_255/0.85),inset_0_-4px_0_-1px_rgb(110_30_40/0.06),0_1px_2px_rgb(60_20_20/0.08),0_18px_36px_-24px_rgb(60_30_20/0.45)]
```

**Maroon panel** (the featured tile, call to action, or one emphasis per group):

```
rounded-md border border-[#5a101a] bg-linear-to-b from-[#8f2231] to-[#6f1521] text-white
shadow-[inset_0_0_0_2px_rgb(255_220_220/0.12),inset_0_-4px_0_-1px_rgb(50_5_10/0.3),0_18px_36px_-20px_rgb(60_10_15/0.6)]
```

**Graph paper** (inset area behind drawings, photos, icons and logos):

```tsx
<div className="border-primary/10 bg-sand relative overflow-hidden rounded-md border [--grid:rgb(139_30_45/0.055)]">
  <div
    aria-hidden="true"
    className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[20px_20px]"
  />
  {/* content, positioned `relative` */}
</div>
```

On a maroon panel the graph-paper inset becomes `border-white/10 bg-black/15 [--grid:rgb(255_255_255/0.055)]`.

**Gold offset line**, the signature detail. On hover for cards:

```tsx
<div className="group relative isolate h-full">
  <div
    aria-hidden="true"
    className="border-brand-light/60 pointer-events-none absolute inset-0 -z-10 rounded-md border opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-100 motion-reduce:transition-none"
  />
  <article className="...ivory card or maroon panel..." />
</div>
```

On framed photos and slideshows the line is always visible: `border-brand-light/55 translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3`.

Primary action chips and icon tiles inside cards reuse the button gradients: maroon `border-[#5a101a] from-[#9c2a39] to-[#7c1826]`, gold `border-[#8a6a1c] from-[#efd18a] to-[#d4ab4e] text-[#2b1d04]`.

## 8. Bento grids

Groups of cards with different importance use a bento grid, not a row of identical cards.

- Give the most important item the largest tile, usually a maroon panel. The rest are ivory.
- Mix spans (large 2x2, wide 2x1, small 1x1) and make sure the grid closes with no holes.
- One column on mobile, two from `sm`, four (or 12-column spans) from `lg`/`xl`.
- A tile is typically: graph-paper area with a drawing on top (or on the left for wide tiles), then label, serif title, body.

Plain equal grids are fine for genuinely equal items (speakers, committee members, fee categories).

## 9. Illustrations and images

- Illustrations: inline SVG, line art, `fill="none"`, `stroke="currentColor"`, `strokeWidth="1.5"`, round caps and joins, `fillOpacity` around `0.07` for masses, gold accents via `stroke-brand-light`. Mark them `aria-hidden="true"`.
- Subjects should be specific to the content (a slope section, a dam, a guest house), not abstract blobs.
- Photos: `next/image` with `sizes`, `.webp`, compressed. Photo slideshows reuse `HeroSlideshow`.
- Keep photo credits wherever a license requires them.

## 10. Data rows and tables

- Label/value lists: `<dl>` with `divide-y divide-stone-900/10`, label in `text-stone-500`, value in `font-medium text-stone-900`.
- Tabular data (fees, dates) stays a real `<table>` with `<th scope>` and a `<caption>` (can be `sr-only`). Style it with hairlines, not boxed cells.
- Unknown values show "To be announced" in `text-primary` (`text-brand-light` on maroon).

## 11. Forms

- Labels are always visible: `text-[13px] font-medium`.
- Fields: `rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-base text-stone-900 lg:text-sm`, gold focus border and ring. Keep `text-base` below `lg`, otherwise iOS zooms the page on focus.
- See `contact-form.tsx` for the reference.

## 12. Motion

The rule: **content appears where it belongs. It never flies in.** Movement is reserved for responding to something the visitor did.

- **Never** slide, rise or zoom content into view from the X or Y axis (no `translate` or `scale` entrances, no "fade up"). This was explicitly rejected.
- Scroll-in: wrap in the `Reveal` component. It fades in place while a 4px blur clears (550ms, `cubic-bezier(0.23,1,0.32,1)`). Stagger siblings with `delay` steps of about 90-100ms. Do not build other entrance animations.
- Above the fold in the hero: `animate-hero-in`, the same effect on load.
- Line-art illustrations: wrap the `<svg>` in `DrawIn` so its strokes draft themselves once. This is for illustrations only, never icons, logos or UI.
- `<Reveal variant="grow">` is only for timeline lines and rules that draw downward.
- Interaction feedback: 150-300ms, `ease-out` or `cubic-bezier(0.23,1,0.32,1)`, never `ease-in`. Allowed: press `scale: 0.97` (built into `btn-bevel`), a 2px arrow nudge on hover, the gold offset line, a subtle image or drawing scale on card hover, spatial transitions for overlays such as the mobile drawer.
- No bouncing, no parallax, no scroll-jacking, no counters ticking up, no typewriter text.
- **Every animation has a reduced-motion fallback.** Auto-playing media has a pause control.

## 13. Accessibility and semantics

- One `h1` per page. Section components take a `headingAs` prop (`"h1" | "h2"`) and derive the levels of their sub-headings from it. Do not skip levels.
- Decorative icons, drawings and rules get `aria-hidden="true"`. Icon-only buttons get an `aria-label`.
- External links: `target="_blank" rel="noopener noreferrer"`.
- Dates in markup use `<time dateTime="...">` where practical.
- Do not put gold text on cream or white: the contrast is too low.

## 14. Code conventions for UI

- Next.js App Router, React, TypeScript, Tailwind v4. Read `AGENTS.md` for the Next.js version rules.
- Server components by default. Add `"use client"` only for state, effects or browser APIs.
- Page sections live in `src/components/sections/<page>/`, content in `src/data/`, types in `src/types/`. Do not hardcode content lists in components.
- Merge conditional classes with `cn` from `@/lib/utils`.
- Do not add UI or animation libraries without asking.
- A redesign changes presentation only. Preserve existing logic, data, links, empty states and SEO unless the task says otherwise.

## 15. Reference implementations

Copy the closest existing pattern before inventing a new one. Paths are under `src/components/`.

| You are building                          | Look at                                                                                        |
| :---------------------------------------- | :--------------------------------------------------------------------------------------------- |
| Hero, framed slideshow                    | `sections/hero/hero-section.tsx`, `sections/hero/hero-slideshow.tsx`                           |
| Bento grid with drawings                  | `sections/themes/themes-section.tsx`, `sections/venue/venue-section.tsx`                       |
| Small bento / option tiles                | `sections/accommodation/accommodation-section.tsx`                                             |
| People cards                              | `sections/committee/member-card.tsx`, `sections/speakers/speaker-card.tsx`                     |
| Timeline with status                      | `sections/dates/dates-timeline.tsx`                                                            |
| Pricing, tables, copyable details         | `sections/registration/registration-section.tsx`                                               |
| Form, contact tiles                       | `sections/contact/contact-form.tsx`, `sections/contact/contact-section.tsx`                    |
| Steps, sticky sidebar, embed, empty state | `sections/submission/submission-section.tsx`                                                   |
| Logos, call-to-action banner              | `sections/sponsorship/sponsorship-section.tsx`                                                 |
| Navigation, footer                        | `layout/navbar.tsx`, `layout/desktop-nav.tsx`, `layout/mobile-drawer.tsx`, `layout/footer.tsx` |

> The `/schedule` page has not been moved to this system yet. Do not use it as a reference.

## 16. Before you call UI work done

- [ ] Looked at it in a browser at 390px and ~1520px
- [ ] No horizontal scroll, no clipped text, no holes in grids
- [ ] Header, container, radius, buttons and surfaces match this file
- [ ] Hover, focus-visible and reduced-motion states work
- [ ] No invented content; placeholders are honest
- [ ] `npm run typecheck` and `npm run lint` pass
