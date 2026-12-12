---
version: "alpha"
name: "LUMEN Cable Works · Solent spur, 68 km unrepeatered"
description: "Lumen Cable Dashboard Section is designed for demonstrating application workflows and interface hierarchy. Key features include clear information density, modular panels, and interface rhythm. It is suitable for product showcases, admin panels, and analytics experiences."
colors:
  primary: "#3BFF8E"
  secondary: "#EAF6EE"
  tertiary: "#45E8FF"
  neutral: "#EAF6EE"
  background: "#020806"
  surface: "#020806"
  text-primary: "#EAF6EE"
  text-secondary: "#3BFF8E"
  border: "#EAF6EE"
  accent: "#3BFF8E"
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: "59.262px"
    fontWeight: 300
    lineHeight: "60.4472px"
    letterSpacing: "-0.025em"
  body-md:
    fontFamily: "Spline Sans Mono"
    fontSize: "12px"
    fontWeight: 300
    lineHeight: "21.6px"
  label-md:
    fontFamily: "Spline Sans Mono"
    fontSize: "9.5px"
    fontWeight: 300
    lineHeight: "15.2px"
    letterSpacing: "2.28px"
    textTransform: "uppercase"
rounded:
  md: "0px"
spacing:
  base: "4px"
  sm: "1px"
  md: "2px"
  lg: "3px"
  xl: "4px"
  gap: "2px"
  card-padding: "15.21px"
  section-padding: "24.81px"
components:
  button-secondary:
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "3px"
  button-link:
    textColor: "{colors.secondary}"
    rounded: "{rounded.md}"
    padding: "0px"
  card:
    rounded: "2px"
    padding: "15.21px"
---

## Overview

- **Composition cues:**
  - Layout: Grid
  - Content Width: Full Bleed
  - Framing: Glassy
  - Grid: Strong

## Colors

The color system uses light mode with #3BFF8E as the main accent and #EAF6EE as the neutral foundation.

- **Primary (#3BFF8E):** Main accent and emphasis color.
- **Secondary (#EAF6EE):** Supporting accent for secondary emphasis.
- **Tertiary (#45E8FF):** Reserved accent for supporting contrast moments.
- **Neutral (#EAF6EE):** Neutral foundation for backgrounds, surfaces, and supporting chrome.

- **Usage:** Background: #020806; Surface: #020806; Text Primary: #EAF6EE; Text Secondary: #3BFF8E; Border: #EAF6EE; Accent: #3BFF8E

- **Gradients:** bg-gradient-to-br from-[rgba(234,246,238,0.2)] to-[rgba(234,246,238,0.03)]

## Typography

Typography pairs Space Grotesk for display hierarchy with Spline Sans Mono for supporting content and interface copy.

- **Display (`display-lg`):** Space Grotesk, 59.262px, weight 300, line-height 60.4472px, letter-spacing -0.025em.
- **Body (`body-md`):** Spline Sans Mono, 12px, weight 300, line-height 21.6px.
- **Labels (`label-md`):** Spline Sans Mono, 9.5px, weight 300, line-height 15.2px, letter-spacing 2.28px, uppercase.

## Layout

Layout follows a grid composition with reusable spacing tokens. Preserve the grid, full bleed structural frame before changing ornament or component styling. Use 4px as the base rhythm and let larger gaps step up from that cadence instead of introducing unrelated spacing values.

Treat the page as a grid / full bleed composition, and keep that framing stable when adding or remixing sections.

- **Layout type:** Grid
- **Content width:** Full Bleed
- **Base unit:** 4px
- **Scale:** 1px, 2px, 3px, 4px, 6px, 8px, 9px, 13.29px
- **Section padding:** 24.81px
- **Card padding:** 15.21px
- **Gaps:** 2px, 16px, 22px, 24px

## Elevation & Depth

Depth is communicated through glass, border contrast, and reusable shadow or blur treatments. Keep those recipes consistent across hero panels, cards, and controls so the page reads as one material system.

Surfaces should read as glass first, with borders, shadows, and blur only reinforcing that material choice.

- **Surface style:** Glass
- **Borders:** 1px #EAF6EE; 1px #3BFF8E
- **Blur:** 4px

### Techniques
- **Gradient border shell:** Use a thin gradient border shell around the main card. Wrap the surface in an outer shell with 1px padding and a 3px radius. Drive the shell with linear-gradient(to right bottom, rgba(234, 246, 238, 0.2), rgba(234, 246, 238, 0.03)) so the edge reads like premium depth instead of a flat stroke. Keep the actual stroke understated so the gradient shell remains the hero edge treatment. Inset the real content surface inside the wrapper with a slightly smaller radius so the gradient only appears as a hairline frame.

## Shapes

Shapes rely on a tight radius system anchored by 2px and scaled across cards, buttons, and supporting surfaces. Icon geometry should stay compatible with that soft-to-controlled silhouette.

Use the radius family intentionally: larger surfaces can open up, but controls and badges should stay within the same rounded DNA instead of inventing sharper or pill-only exceptions.

- **Corner radii:** 2px, 3px
- **Icon treatment:** Linear
- **Icon sets:** Solar

## Components

Anchor interactions to the detected button styles. Reuse the existing card surface recipe for content blocks.

### Buttons
- **Secondary:** text #3BFF8E, radius 0px, padding 3px, border 0px 0px 1px solid rgba(59, 255, 142, 0.34).
- **Links:** text #EAF6EE, radius 0px, padding 0px, border 0px solid rgb(229, 231, 235).

### Cards and Surfaces
- **Card surface:** background rgba(2, 8, 6, 0.6), border 0px solid rgb(229, 231, 235), radius 2px, padding 15.21px, shadow none, blur 4px.

### Iconography
- **Treatment:** Linear.
- **Sets:** Solar.

## Do's and Don'ts

Use these constraints to keep future generations aligned with the current system instead of drifting into adjacent styles.

### Do
- Do use the primary palette as the main accent for emphasis and action states.
- Do keep spacing aligned to the detected 4px rhythm.
- Do reuse the Glass surface treatment consistently across cards and controls.
- Do keep corner radii within the detected 2px, 3px family.

### Don't
- Don't introduce extra accent colors outside the core palette roles unless the page needs a new semantic state.
- Don't mix unrelated shadow or blur recipes that break the current depth system.
- Don't exceed the detected moderate motion intensity without a deliberate reason.

## Motion

Motion feels controlled and interface-led across text, layout, and section transitions. Timing clusters around 200ms and 150ms. Easing favors ease and cubic-bezier(0.4. Hover behavior focuses on text and stroke changes. Scroll choreography uses GSAP ScrollTrigger for section reveals and pacing.

**Motion Level:** moderate

**Durations:** 200ms, 150ms

**Easings:** ease, cubic-bezier(0.4, 0, 0.2, 1)

**Hover Patterns:** text, stroke

**Scroll Patterns:** gsap-scrolltrigger

## WebGL

Reconstruct the graphics as a full-bleed background field using custom shaders. The effect should read as technical, meditative, and atmospheric: dot-matrix particle field with black and sparse spacing. Build it from dot particles + soft depth fade so the effect reads clearly. Animate it as slow breathing pulse. Interaction can react to the pointer, but only as a subtle drift. Preserve reduced motion + dom fallback.

**Id:** webgl

**Label:** WebGL

**Stack:** WebGL

**Insights:**
  - **Scene:**
    - **Value:** Full-bleed background field
  - **Effect:**
    - **Value:** Dot-matrix particle field
  - **Primitives:**
    - **Value:** Dot particles + soft depth fade
  - **Motion:**
    - **Value:** Slow breathing pulse
  - **Interaction:**
    - **Value:** Pointer-reactive drift
  - **Render:**
    - **Value:** custom shaders

**Techniques:** Dot matrix, Breathing pulse, Pointer parallax, Shader gradients, DOM fallback

**Code Evidence:**
  - **HTML reference:**
    - **Language:** html
    - **Snippet:**
      ```html
      <body class="h-full bg-[#020806] text-[#EAF6EE] overflow-hidden font-['Spline_Sans_Mono',ui-monospace,SFMono-Regular,monospace] font-light text-[14px] leading-[1.6] antialiased">

      <canvas id="c" aria-hidden="true" class="fixed inset-0 w-full h-full block pointer-events-none"></canvas>

      <div class="fixed inset-0 grid" style="grid-template-rows: 1fr clamp(132px,23vh,208px) auto;">
      ```
  - **JS reference:**
    - **Language:** js
    - **Snippet:**
      ```
      /* GSAP Masked Reveal for h1 */
      document.addEventListener("DOMContentLoaded", () => {
        gsap.registerPlugin(ScrollTrigger);
        gsap.to('.gs-reveal', {
          y: "0%",
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
      …
      ```
