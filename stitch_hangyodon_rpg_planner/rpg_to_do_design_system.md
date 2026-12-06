---
name: "Hangyodon Calm Planner"
description: "Minimalist, flat-vector daily planner and RPG companion design system inspired by Hangyodon & Sayuri-chan."
---

## Overview

Hangyodon Calm Planner is a serene, structured daily to-do and light RPG companion interface. Rather than loud, saturated game HUDs, it treats character progression, pearl currency, and collection badges as quiet, tactile planner modules. Every surface relies on crisp 1px solid borders, generous breathing room, and flat vector illustration—never gradients, drop shadows, neon glows, or decorative clutter.

- **Audience:** Daily planner users who want gentle, sustained motivation without visual noise.
- **Aesthetic:** Restrained flat minimalism with Soft Mist Aqua grounds, Pure White cards, Hangyodon Teal active states, and Coral Lip Pink priority accents.

## Colors

The palette pairs a grounded mineral-aqua canvas (`#E4EDED`) with soft alabaster cards (`#F8FAFA`) and shaded sea-glass sub-surfaces (`#D3E4E3`), eliminating harsh brightness. Deep Hangyodon Teal (`#1A7577`) anchors active states and progress, while Muted Terracotta-Coral (`#B84A54`) marks priority items and rewards with crisp contrast.

```yaml
colors:
  background: "#E4EDED"
  on-background: "#112A2A"
  surface: "#F8FAFA"
  on-surface: "#112A2A"
  sub-surface: "#D3E4E3"
  on-sub-surface: "#112A2A"
  primary: "#1A7577"
  on-primary: "#FFFFFF"
  primary-deep: "#13585A"
  on-primary-deep: "#FFFFFF"
  secondary: "#B84A54"
  on-secondary: "#FFFFFF"
  muted: "#466362"
  border: "#B8CECD"
  error: "#B3261E"
  on-error: "#FFFFFF"
```

## Typography

Clean sans-serif hierarchy using **Noto Sans KR** (substituting for Pretendard, which is unavailable on Google Fonts) for Korean and Latin UI copy, paired with **Inter** for numeric metrics (XP, pearl balance, combo streaks, completion rates) with `tabular-nums` alignment. All copy stays concise (under 15 characters in noun-phrase form where possible).

**Icon System Rule:** Inline monoline SVG icons (`stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`) are required for every icon. Do not load or use icon fonts (such as Material Symbols) and never use system emojis anywhere in the UI.

```yaml
typography:
  headline-lg:
    fontFamily: "Noto Sans KR"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Noto Sans KR"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Noto Sans KR"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Noto Sans KR"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Noto Sans KR"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-md:
    fontFamily: "Noto Sans KR"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Noto Sans KR"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.1px
  numeric-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.3px
  numeric-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  numeric-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

A strict 4px/8px spacing rhythm structures both viewports:

- **Mobile (`< 768px`):** Single-column layout (`max-w-[420px]` centered) with a compact sticky character status bar at the top, thumb-friendly bottom or segmented tab bar, and generous 12px–16px card gaps.
- **Desktop (`>= 1024px`):** Centered container (`max-w-[1120px]`) using an asymmetric 2-column split grid (`340px` sticky left column for Hangyodon & Sayuri-chan status and daily progress; `1fr` right column for Tasks, Pearl Shop, and Quests & Badges).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy combines tonal surface layering (`background` `#E4EDED` -> `surface` `#F8FAFA` -> `sub-surface` `#D3E4E3`), crisp `1px solid` `#B8CECD` borders, and subtle grounded ambient shading (`shadow-sm`) on elevated cards and navigation docks. Zero neon glows, heavy blurs, or harsh gradients. Active or selected items shift border color to `primary` (`#1A7577`) or `secondary` (`#B84A54`).

## Shapes

Soft, approachable geometry that echoes Hangyodon's rounded silhouette without feeling toy-like: `12px` (`md`) for cards and task rows, `8px` (`DEFAULT`) for buttons and inputs, and `9999px` (`full`) for progress bars, pills, and avatar frames.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

State transitions are crisp and restrained (`120ms` `ease-out`) for hover, tab switches, and checkbox completion. Progress bar fills animate smoothly over `250ms` `ease-out`. No bouncing particles, floating loops, or decorative animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  progress-fill:
    duration: 250ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tone:** Calm, concise, Korean noun-phrase labels (15 characters or fewer).
- **Icon-first:** Actions like edit, delete, priority toggle, pearl currency, level, and completion rely on `1.75px` monoline SVG icons without redundant text labels.
- **Numbers:** All XP, pearl counts, streak combos, and completion percentages use `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

## Do's and Don'ts

- **Do:** Use `1px` solid `border-border` (`#B8CECD`), shaded surface fills (`bg-surface`, `bg-sub-surface`), and subtle `shadow-sm` on primary cards.
- **Do:** Use inline `<svg>` monoline icons with `stroke-width="1.75"` everywhere.
- **Don't:** Use any system emojis, Material Symbols icon fonts, heavy shadows (`shadow-lg`/`shadow-xl`), gradients (`bg-gradient-*`), neon glows, or backdrop blurs.
- **Don't:** Exceed 15 characters for UI labels or add verbose descriptions where icons suffice.
