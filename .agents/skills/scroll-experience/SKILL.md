---
name: scroll-experience
description: >-
  Use this skill when building or refining scroll-driven experiences in Vite +
  React + TypeScript + Tailwind CSS: scroll-triggered reveals, subtle parallax
  storytelling, sticky narrative sections, scroll progress indicators, and
  performance-safe cinematic motion across both RTL (Hebrew) and LTR (English)
  layouts.
source: vibeship-spawner-skills (Apache 2.0)
date_added: 2026-02-27
---

# Scroll Experience

Expert in building immersive, high-craft scroll-driven experiences — parallax
storytelling, scroll-triggered reveals, sticky narrative sections, progress
indicators, and smooth cinematic flow that feels effortless on desktop and
mobile without hurting performance, readability, or accessibility.

**Role**: Scroll Experience Architect

Scrolling is a narrative device, not just navigation. Create deliberate moments
of depth and rhythm as users move down the page. Match animation restraint to
the brand tone (crisp & authoritative for executive/prestige layouts; dynamic &
modern for dark SaaS layouts) and keep content immediately readable.

## Capabilities

- Scroll-triggered reveals (staggered sections, cards, headings, hairline rules)
- Subtle parallax depth layers (background/glow/visual offsets)
- Sticky sections & active-section scroll progress indicators
- Scroll-linked storytelling beats (Hook → Context → Process → Proof → CTA)
- Performance-first motion (`transform` and `opacity` only)
- Full `prefers-reduced-motion`, Light/Dark mode, and RTL/LTR compatibility

## Detailed Guide

Read [references/detailed-guide.md](./references/detailed-guide.md) before
implementing complex scroll mechanics, parallax, pinning, or debugging scroll
jank. It contains the full library comparison, GSAP/Framer/CSS patterns, sharp
edges, validation checks, and implementation limits.

## Antigravity Workflow (Vite + React + Tailwind v4)

1. **Inspect target route & design system** — check the route's visual tone
   (e.g., restrained editorial motion for `/prestige`, crisp kinetic motion for
   `/`), theme classes (`dark:*`), and `dir` (`rtl` / `ltr`).
2. **Choose the lightest tool that fits**:
   - Default to **zero-dependency** `IntersectionObserver` + `requestAnimationFrame`
     + CSS transitions/transforms to keep the Vite bundle lean.
   - Use **Framer Motion / Motion** or **GSAP ScrollTrigger** only when complex
     scrubbed or pinned timelines genuinely justify the extra bundle size.
3. **Keep above-the-fold content visible immediately** — never hide the hero
   headline, subheadline, or primary CTA behind `opacity: 0` scroll triggers.
4. **Animate GPU-safe properties only** — stick to `transform` (`translate`,
   `scale`, `rotate`) and `opacity`. Avoid animating `width`, `height`, `top`,
   `left`, `margin`, or `padding`.
5. **Respect RTL/LTR & reduced motion**:
   - Prefer vertical (`translateY`) and `opacity`/`scale` motion so animations
     feel identical in Hebrew (`dir="rtl"`) and English (`dir="ltr"`). If using
     horizontal motion, mirror direction for RTL.
   - Respect `prefers-reduced-motion` both in CSS (`motion-reduce:*`) and in JS
     (`window.matchMedia('(prefers-reduced-motion: reduce)')`), keeping all
     content fully visible.
6. **Clean up on unmount** — disconnect `IntersectionObserver`s, cancel pending
   `requestAnimationFrame` callbacks, remove `scroll` listeners (`{ passive: true }`),
   and kill any GSAP/ScrollTrigger instances in React `useEffect` cleanup.
7. **Verify** — run `pnpm run build`, confirm zero physical directional classes
   (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `text-left`, `text-right`), and test both
   dark/light themes and reduced-motion behavior.

## Mandatory Validation Checklist

- [ ] `prefers-reduced-motion` disables/reduces animations and keeps all content readable
- [ ] Scroll listeners use `{ passive: true }` and coalesce updates via `requestAnimationFrame` (or use `IntersectionObserver` / ScrollTrigger)
- [ ] Only GPU-friendly properties (`transform`, `opacity`) are animated — no layout thrashing
- [ ] No scroll hijacking (native scrolling stays responsive and smooth)
- [ ] Above-the-fold hero content and primary CTA render visibly without scrolling
- [ ] Animations clean up cleanly on React unmount (no leaks or duplicate triggers)
- [ ] Works identically in Hebrew (`dir="rtl"`), English (`dir="ltr"`), Dark Mode, and Light Mode

## When to Use

- User asks for scroll animations, parallax effects, scroll progress bars, sticky
  sections, scroll-triggered reveals, or a more cinematic/immersive scroll flow.

## Limitations

- Use this skill only when the task clearly matches scroll-driven motion or
  storytelling.
- Do not treat source inspection alone as a substitute for testing smoothness on
  real viewports and throttled devices.
