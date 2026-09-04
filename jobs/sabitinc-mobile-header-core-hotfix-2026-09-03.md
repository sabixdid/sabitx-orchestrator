# SABITINC Mobile Header + Signal Core Hotfix — 2026-09-03

## Command model

GPT = architect / reviewer / decision layer.
Claude = primary execution operator.
Platform = existing SABITINC Squarespace V2.
Priority = P0 visual regression.

This hotfix takes precedence over the broader `jobs/sabitinc-sabitx-immersive-v3.md` mission until mobile visual QA passes.

Do not reinterpret this into a redesign, migration, or second animation system.

## User signal

The current mobile production capture at approximately 390 CSS px shows the top of the homepage behaving as three disconnected layers:

1. a thin `OPEN CHANNEL / PARTNER →` capsule;
2. a second heavy `SABIT INC / +` capsule;
3. a large blue rectangular hero field containing the signal core.

The navigation visually presses into the scene, the orbit field appears clipped by the chrome, the bloom reads as a hard blue slab rather than contained light, and the centered sphere feels detached from the typography below.

User directive: `wtf is going on here fix this bit … and have Claude work with it as well`

## Diagnosis

This is a responsive composition defect, not an art-direction problem.

The mobile header stack and the existing CORE scene are not sharing one vertical rhythm or one state model. Two rounded rails consume too much height and the hero luminosity begins immediately beneath them with a visible rectangular boundary. The result reads like stacked components over a wallpaper instead of one coherent SABIT INC command surface.

## Objective

Make the first mobile viewport read as a single integrated sequence:

`OPEN CHANNEL → SABIT INC COMMAND RAIL → SIGNAL CORE → SABIT INC LABEL → H1`

Preserve the approved desktop art direction, native H1, CTAs, routes, Stripe destination, forms, analytics, semantic content, and reduced-motion behavior.

## Non-negotiable constraints

- Keep Squarespace.
- Patch the existing `sx-artdirection` / shared behavior system.
- Reuse CORE, NODE, SIGNAL, PATH, PLANE, STATE, and TRANSITION.
- NO second engine.
- NO second canvas.
- NO Three.js or new dependency.
- NO broad homepage redesign.
- NO change to CTA destinations.
- NO brittle global selectors or blind `nth-child` rules.
- Desktop and tablet layouts above the mobile breakpoint must remain visually unchanged unless a verified shared defect requires a minimal correction.

## Operator sequence

### 1. Snapshot and map

Before changing code:

- Capture the current production top viewport at 390 × 844 and 375 × 812.
- Export or copy the current Squarespace Custom CSS and Code Injection blocks to a dated rollback file.
- Inspect the live DOM and identify the exact selectors for:
  - partner signal rail;
  - main command rail;
  - plus/menu control;
  - hero/core stage;
  - canvas or orbital layer;
  - glow/bloom layers;
  - SABIT INC eyebrow label;
  - any stray `0`, duplicate connector label, or debug/status artifact.
- Find the existing `sx-artdirection` and shared behavior declarations. Extend them; do not create a parallel system.

### 2. Correct the mobile command stack

At the actual mobile breakpoint, target this composition:

- Respect `env(safe-area-inset-top)`.
- Partner signal rail visual height: approximately 34–38 px.
- Main command rail visual height: approximately 52–56 px.
- Gap between rails: approximately 8 px.
- Match left/right insets so both rails share one grid.
- Reserve real document-flow space for both rails. Do not let either rail overlap or crop the CORE scene.
- Keep the menu control at least 44 × 44 CSS px with a visible focus state.
- On mobile, keep the signal bar concise: `OPEN CHANNEL` and `PARTNER →` are sufficient.
- If the live DOM contains a non-semantic `· 0`, duplicate `CONNECT`, or debug counter, remove or hide only that identified artifact on mobile. Do not suppress meaningful content blindly.

### 3. Recompose the existing signal core

Do not replace it. Correct its mobile framing:

- Hero/core stage target height: approximately 250–285 px at 375–390 widths.
- Core diameter target: approximately 78–92 px, adjusted optically after screenshot QA.
- Keep the core centered on the site grid, not merely the viewport if those differ.
- Establish 16–24 px of clean separation below the main command rail before the readable center of the scene.
- Ensure orbital paths remain visible and are not clipped by the rails.
- Reduce mobile bloom intensity and spread by roughly 30–40% from the current capture.
- Eliminate the hard rectangular blue-field edge. Use the existing vignette plus a CSS mask/gradient or contained radial field so luminosity dissolves into black on all sides.
- Keep blue/violet light local to the core and paths. The environment may glow; it must not become a flat blue panel.
- Preserve the dark core, orbital architecture, and behind-glass depth.
- Keep the gap from the resolved scene to the SABIT INC eyebrow / H1 deliberate and stable; no collision and no dead void.

### 4. Motion and performance

- Reuse the existing animation loop and STATE/TRANSITION logic.
- Do not add another `requestAnimationFrame` loop.
- Cap mobile canvas DPR at 1.5 or lower if already specified.
- Pause scene work when offscreen or when the document is hidden.
- Simplify pointer/parallax response on touch devices.
- Under `prefers-reduced-motion`, render a meaningful resolved static CORE state.
- Prevent cumulative layout shift while fonts, canvas, and injected code initialize.

### 5. CSS architecture

Within the existing art-direction block, prefer mobile custom properties for the shared measurements, for example:

```css
--sx-mobile-signal-h
--sx-mobile-nav-h
--sx-mobile-rail-gap
--sx-mobile-core-stage-h
--sx-mobile-core-size
--sx-mobile-bloom-scale
```

Use the real selectors discovered in the DOM. Do not ship placeholder selectors.

Keep the patch isolated, commented, reversible, and small. Remove superseded/conflicting mobile overrides instead of stacking another pile of `!important` declarations.

### 6. Visual QA

Capture and judge actual pixels after implementation:

- 390 × 844: top, menu open, menu closed, after 100 px scroll.
- 375 × 812: top and resolved scene.
- iOS safe-area behavior.
- Reduced-motion state.
- At least one desktop regression capture at 1440 px.

The first mobile viewport must feel like one instrument, not two pills floating over a blue rectangle.

## Acceptance criteria

- No command rail intersects, masks, or visually crushes the orbital field.
- No hard rectangular edge remains around the blue illumination.
- The core is optically balanced with the H1 and no longer reads as a random black marble.
- The top rails share one spacing system and remain easy to tap.
- `OPEN CHANNEL` and `PARTNER →` remain functional.
- The `+` menu opens, closes, traps/returns focus correctly where applicable, and does not shift the hero.
- No horizontal overflow at 375 or 390.
- No custom-code console errors.
- No duplicate animation loop.
- Native headline, copy, CTAs, forms, links, analytics, and Stripe destination are unchanged.
- Desktop remains unchanged except for a documented shared-defect correction.
- Before/after screenshots prove the fix.

## Publish gate

Implement and verify in Squarespace preview/editor first. Preserve the rollback snapshot.

Do not make an unverified live publish. Stop at the final Publish control and return the visual proof plus changed selectors/code unless the active session contains explicit approval to publish this exact hotfix.

## Return only

- DIAGNOSIS
- SELECTORS FOUND
- CODE CHANGED
- MOBILE 390 BEFORE / AFTER
- MOBILE 375 BEFORE / AFTER
- MENU + SAFE AREA
- REDUCED MOTION
- DESKTOP REGRESSION
- CONSOLE / OVERFLOW
- ROLLBACK LOCATION
- PUBLISH STATE
- BLOCKER, if any
- NEXT SINGLE MOVE
