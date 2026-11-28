---
name: Atmospheric Precision
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#bfc7d2'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#89929b'
  outline-variant: '#3f4850'
  surface-tint: '#93ccff'
  primary: '#93ccff'
  on-primary: '#003351'
  primary-container: '#3198dc'
  on-primary-container: '#002c47'
  inverse-primary: '#006398'
  secondary: '#7bd0ff'
  on-secondary: '#00354a'
  secondary-container: '#00a6e0'
  on-secondary-container: '#00374d'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00a572'
  on-tertiary-container: '#00311f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#cce5ff'
  primary-fixed-dim: '#93ccff'
  on-primary-fixed: '#001d31'
  on-primary-fixed-variant: '#004b73'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-xl-mobile:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  data-metric:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.03em
  data-metric-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.06em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system delivers a high-fidelity meteorological experience tailored for regional precision and atmospheric intelligence. The aesthetic merges precision data visualization with environmental atmosphere: deep maritime slate tones, vivid atmospheric cyan accents, and clear situational indicators.

### Personality & Tone
- **Authoritative & Scientific:** Grounded in sensor fidelity, meteorological accuracy, and structural legibility.
- **Atmospheric & Calibrated:** Evokes shifting skies, deep tropical pressure fronts, and crisp visibility without unnecessary ornament.
- **Decisive & Reassuring:** Prioritizes immediate readability of critical outdoors safety indexes, wind velocity, and precipitation bands.

### Target Audience & Use Context
Engineers, maritime operators, urban commuters, and outdoor enthusiasts throughout Vietnam navigating rapid monsoonal shifts, high UV exposure, and tropical storms. The interface must provide instant scanning under direct sunlight as well as low-glare clarity during night storm tracking.

### Design Movement: Atmospheric Precision
A disciplined combination of **Modern Corporate Utility** and **Subtle Glassmorphic Depth**. Surfaces rely on strict typographic hierarchy, fine hairline borders (`#E2E8F0` / dark-mode translucent lines), and localized backdrops with controlled blurs to simulate barometric depth.

## Colors

The system employs a dual-context surface strategy: an atmospheric, night-ready canvas built from deep slate navy anchors high-contrast cyan data curves, while critical environmental state tokens communicate conditions instantaneously.

### Palette Architecture
- **Primary Canvas & Neutrals (`#0F172A` Slate Navy):** The absolute structural baseline. Supported by calibrated slate steps (`#1E293B`, `#334155`, `#64748B`, `#94A3B8`, `#F8FAFC`).
- **Atmospheric Blue (`#0284C7` Ocean Blue & `#38BDF8` Sky Cyan):** Represents barometric pressure lines, active radar vectors, interactive triggers, and core telemetry metrics.
- **Advisory Emerald (`#10B981`):** Applied exclusively to optimal weather conditions, favorable air quality ratings (AQI 0–50), and benign marine states.
- **Solar Amber (`#F59E0B`):** Warns against extreme UV indices (>8), escalating heat stress, and gale alerts.
- **Hazard Crimson (`#EF4444`):** Reserved for typhoon warnings, flash flood advisories, and hazardous pollution thresholds.

### Surface System
- `surface-canvas`: `#0F172A`
- `surface-elevated`: `#1E293B`
- `surface-translucent`: `rgba(30, 41, 59, 0.72)` with 12px blur
- `border-subtle`: `rgba(226, 232, 240, 0.12)` on dark surfaces, `#E2E8F0` on light/print panels.

## Typography

The typographic hierarchy prioritizes rapid optical parsing of alphanumeric readings across varying light conditions.

### Font Roles
- **Primary & Display (`Inter`):** Handles everything from main temperature displays to continuous forecast tables. Its neutral grotesk rhythm allows large numeric values to be scanned instantly without stylistic distortion.
- **Telemetry & Labels (`JetBrains Mono`):** Dedicated to technical metadata, coordinates (`10.8231° N, 106.6297° E`), timestamps, wind headings, and raw station IDs. Monospacing eliminates tabular shift during real-time data streaming.

### Typographic Rules
- All numeric readouts (humidity percentages, millibar values, mm/h rainfall) use tabular figures (`font-variant-numeric: tabular-nums`).
- Section category headers must be set in uppercase `label-sm` with positive tracking (`letterSpacing: 0.06em`) to anchor analytical modular blocks.
- Text contrast must satisfy WCAG AA across all ambient backgrounds, holding minimum `4.5:1` ratios for secondary values and `7:1` for core temperature digits.

## Layout & Spacing

The layout model uses a multi-tier fluid grid system calibrated for dynamic information density, accommodating high-frequency telemetry sidebars alongside full-bleed satellite radar viewports.

### Grid Framework
- **Desktop (1280px+):** 12-column layout with fixed 320px persistent telemetry control sidebar, `margin: 2rem`, and `gutter: 1.25rem`.
- **Tablet (768px – 1279px):** 8-column layout with collapsing drawer panels, `margin: 1.5rem`, and `gutter: 1rem`.
- **Mobile (<768px):** 4-column layout, `margin-mobile: 1rem`, `gutter-mobile: 0.75rem`. Meteorological dashboards fold into a vertical linear stack prioritized by: (1) Current Alert, (2) Hero Temp/Condition, (3) Hourly Ribbon, (4) Environmental Index Cards.

### Spatial Rhythm
Padding inside widgets adheres strictly to the `space-*` scale:
- Tight inline groupings (temperature unit toggles, indicator badges): `space-xs` (4px) to `space-sm` (8px).
- Internal card padding: `space-md` (16px) for compact metrics, `space-lg` (24px) for hero radar panels.
- Separation between macro modular clusters: `space-xl` (40px).

## Elevation & Depth

Visual hierarchy does not rely on heavy drop shadows, which degrade clarity on high-contrast radar maps. Instead, depth is structured through layered atmospheric density and translucent borders.

### Depth Stratification
1. **Level 0 (Canvas Base):** Deepest `#0F172A` tone. Host surface for satellite maps and geographic outlines.
2. **Level 1 (Card Containers):** Semi-opaque `#1E293B` at 85% opacity with `backdrop-filter: blur(12px)`. Outlined with a fine 1px border (`rgba(226, 232, 240, 0.08)`).
3. **Level 2 (Hover & Active Contexts):** Solid `#1E293B` elevated with an ambient glow tinted to the accent: `box-shadow: 0 4px 20px -2px rgba(2, 132, 199, 0.15)`. Border brightens to `rgba(56, 189, 248, 0.3)`.
4. **Level 3 (Modals, Overlays, Floating Radar Tooltips):** Background `rgba(15, 23, 42, 0.94)` with `backdrop-filter: blur(16px)`, enclosed by 1px border `#38BDF8` at 35% opacity, and cast shadow `0 12px 32px -4px rgba(0, 0, 0, 0.5)`.

## Shapes

The design system employs **Rounded Level 2** geometry (`0.5rem` / `8px` base corner radius). This creates an instrument-panel feel that is ergonomic without appearing toy-like.

### Geometry Breakdown
- **Standard Controls & Metric Blocks (`rounded` - 8px):** Applied to data tiles, input fields, dropdown trigger buttons, and UV/AQI progress bars.
- **Large Surface Containers (`rounded-lg` - 16px):** Used for primary radar viewports, 7-day forecast cards, and modal dialog envelopes.
- **Structural Overlays (`rounded-xl` - 24px):** Reserved for floating bottom navigation sheets on mobile viewpoints and hero alert callouts.
- **Telemetry Chips & Badges (`rounded-full`):** Outdoor advisory pills, status pings, and category indicators use 9999px fully rounded caps.

## Components

### Buttons
- **Primary Action:** Solid `#0284C7` background, white label, 8px radius, height 40px (desktop) / 44px (touch). On hover: shifts to `#38BDF8` with a subtle `0 0 12px rgba(56, 189, 248, 0.35)` luminous aura.
- **Secondary / Ghost:** Transparent background, 1px border `#334155`, text `#F8FAFC`. On hover: border transitions to `#38BDF8`, background to `rgba(56, 189, 248, 0.06)`.
- **Destructive / Alert Action:** Translucent red `rgba(239, 68, 68, 0.12)`, text `#EF4444`, border `rgba(239, 68, 68, 0.25)`.

### Authentication & Telemetry Input Fields
- Dark field surface (`#0F172A`), precise 1px border (`#334155`), text color `#F8FAFC`, placeholder `#64748B`.
- In focus state: border shifts to vibrant `#38BDF8` with a 2px outer glow (`rgba(56, 189, 248, 0.2)`). Error states replace border with `#EF4444`.
- Integrated micro-icons (search locations, coordinates, password reveals) tinted with `#94A3B8`.

### Chips & Advisory Badges
- **Favorable Outside Conditions:** Background `rgba(16, 185, 129, 0.12)`, border `rgba(16, 185, 129, 0.25)`, text `#10B981`, leading dot pulse animation.
- **Elevated UV Warning:** Background `rgba(245, 158, 11, 0.12)`, border `rgba(245, 158, 11, 0.25)`, text `#F59E0B`.
- **System Tags:** Monospace `JetBrains Mono` label, background `#1E293B`, text `#94A3B8`.

### Meteorological Metric Cards
- Background: `rgba(30, 41, 59, 0.75)` with 12px backdrop blur.
- Border: 1px continuous hairline `rgba(226, 232, 240, 0.08)`.
- Internal Layout: Metric category label in top-left, status badge in top-right, bold primary reading (`data-metric`) centered, and trend indicator (sparkline or vector arrow) across the base.

### Selection Controls (Checkboxes & Radios)
- Unchecked: 18px box, border 1.5px `#475569`, background `#0F172A`.
- Checked: Background `#0284C7`, border `#0284C7`, sharp geometric white check or dot inside.
- Transition timing: 150ms ease-out.

### Domain-Specific Components
- **Barometric Pressure Horizon:** Horizontal linear track featuring gradient transitions between standard (1013 hPa) and live pressure fronts.
- **UV Gauge:** Semi-circular stepped dial with categorical markers from 1 to 12+, using continuous fill transitioning from Emerald (`#10B981`) to Solar Amber (`#F59E0B`) through Hazard Crimson (`#EF4444`).
- **Hourly Forecast Ribbon:** Horizontally scrollable list on mobile, fluid ribbon on desktop, showing timestamp, weather glyph, precipitation probability bar, and temperature graph curve.