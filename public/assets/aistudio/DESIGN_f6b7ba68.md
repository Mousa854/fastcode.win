---
name: Mustaqbal Academy
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#43474d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#74777e'
  outline-variant: '#c3c6ce'
  surface-tint: '#49607c'
  primary: '#001428'
  on-primary: '#ffffff'
  primary-container: '#0f2942'
  on-primary-container: '#7991af'
  inverse-primary: '#b0c9e8'
  secondary: '#006c4a'
  on-secondary: '#ffffff'
  secondary-container: '#82f5c1'
  on-secondary-container: '#00714e'
  tertiary: '#1f1000'
  on-tertiary: '#ffffff'
  tertiary-container: '#3b2200'
  on-tertiary-container: '#c77f00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e4ff'
  primary-fixed-dim: '#b0c9e8'
  on-primary-fixed: '#011d35'
  on-primary-fixed-variant: '#314863'
  secondary-fixed: '#85f8c4'
  secondary-fixed-dim: '#68dba9'
  on-secondary-fixed: '#002114'
  on-secondary-fixed-variant: '#005137'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 38px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 38px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
The brand personality reflects prestige, forward-thinking academic excellence, and cultural grounding. It balances institutional authority with an inspiring, approachable environment designed for prospective students, parents, and faculty. The emotional response must convey trust, pride, clarity, and modern optimism.

The design style is a sophisticated blend of **Modern Institutional Minimalism** and **Tactile Depth**. It pairs disciplined layout architecture, generous negative space, and refined Arabic typography with soft tonal layered cards, subtle border luminescence, and pill-shaped accents. The experience is designed RTL-first, ensuring natural visual scanning from right to left with mirrored balance and deliberate compositional flow.

## Colors
The palette establishes prestige and institutional gravitas through Deep Navy, supported by Emerald Green for vitality, growth, and academic achievement, with soft Amber Gold reserved for achievements, honors, and selective highlights:

- **Primary (`#0F2942`)**: Deep Navy Blue. Used for major structural headings, solid primary buttons, authoritative headers, and foundational framing.
- **Secondary (`#059669`)**: Warm Emerald Green. Used for active badges, growth indicators, success feedback, campus highlights, and vital callouts.
- **Tertiary (`#F59E0B`)**: Soft Amber/Gold. Used strategically for accolades, awards, rating stars, high-priority notifications, and subtle decorative borders.
- **Neutral (`#64748B`)**: Slate neutral. Drives secondary descriptive text, inactive states, metadata, and structural dividers.
- **Surface Foundations**: Pure `#FFFFFF` and warm off-white canvas `#F8FAFC` establish a clean, glare-free backdrop that enhances card elevation and content focus.

## Typography
Typography is tuned for Arabic reading comfort and crisp bilingual integration. The layout prioritizes harmonious vertical line heights (leading) to accommodate Arabic ascenders, descenders, and diacritics without clipping:

- **Arabic Pairings**: In localized production, use modern geometric Arabic typefaces (e.g., Cairo, Tajawal, or IBM Plex Sans Arabic) paired with Plus Jakarta Sans for Latin alphanumeric numerals and bilingual metadata.
- **RTL Baseline & Spacing**: Avoid aggressive negative tracking in Arabic scripts. Ensure open line spacing (minimum 1.5x font size for body copy, 1.3x for headlines) to preserve pristine legibility.
- **Numeric Figures**: Standardize on localized Eastern Arabic numerals (`٠١٢٣٤٥٦٧٨٩`) or international numerals based on context, maintaining uniform tabular alignment in tuition tables and curriculum schedules.

## Layout & Spacing
The layout follows a fluid 12-column grid system bounded by a max-width container of `1280px` to maintain focused readability on wide desktop displays:

- **Grid Structure**:
  - **Desktop (>= 1024px)**: 12-column layout with `gutter: 1.5rem` and outer margins of `3rem`.
  - **Tablet (768px - 1023px)**: 8-column layout with `gutter: 1.25rem` and outer margins of `2rem`.
  - **Mobile (< 768px)**: 4-column layout with `gutter-mobile: 1rem` and outer margins of `margin-mobile: 1.25rem`.
- **RTL Flow**: Directional alignment strictly reflects RTL logic: lead content, section anchors, and icons start from the right edge. Back/forward navigational cues are mirrored.
- **Vertical Rhythm**: Large section gaps (`4rem` to `6rem`) cleanly delineate curriculum tracks, campus virtual tours, admission paths, and testimonials without visual clutter.

## Elevation & Depth
Elevation conveys a light, welcoming architectural depth that mirrors modern educational facilities:

- **Surface Layering**: The primary canvas rests on `#F8FAFC`. Card surfaces sit on pure `#FFFFFF`, separated by a fine 1px border (`#E2E8F0` or `#CBD5E1/40`) to maintain crisp boundaries without dark, heavy frames.
- **Ambient Shadows**: Shadows are soft, wide, and tinted with deep navy rather than neutral grey to maintain richness:
  - **Card Rest**: `0 4px 20px -4px rgba(15, 41, 66, 0.05), 0 2px 6px -2px rgba(15, 41, 66, 0.03)`
  - **Card Hover / Active**: `0 16px 32px -8px rgba(15, 41, 66, 0.10), 0 4px 12px -2px rgba(15, 41, 66, 0.04)`
  - **Floating Navigation / Dropdowns**: `0 20px 40px -12px rgba(15, 41, 66, 0.12), 0 0 0 1px rgba(15, 41, 66, 0.04)`
- **Glass Accents**: Used sparingly on top navigation bars (`backdrop-filter: blur(16px)` with `background: rgba(255, 255, 255, 0.85)`) to maintain connection to page content while scrolling.

## Shapes
The shape language combines friendly approachability with structured academic rigor:

- **Pill System (`roundedness: 3`)**: Applied to all primary and secondary action buttons, input fields, and category tags to produce an inviting, soft touchpoint.
- **Card Containers**: Cards, modals, and spotlight containers utilize `rounded-xl` (24px to 32px) with smooth corner curvature, creating distinct content islands.
- **Media Masking**: Architectural imagery, student profiles, and campus life photography use gentle asymmetric rounded corners or balanced large radii matching card containers.

## Components

### Buttons & Interactive Controls
- **Primary Button**: Solid Deep Navy (`#0F2942`) with crisp white text, pill-shaped (`rounded-full`), generous padding (`14px 28px`), featuring a subtle lift on hover and gentle scale down (`0.98`) on press.
- **Secondary Button**: Solid Warm Emerald (`#059669`) with white text, used for primary admissions or enrollment actions.
- **Tertiary / Ghost Button**: Transparent background with a 1.5px border in `#0F2942` or `#E2E8F0`, pill-shaped, with soft tint fill on hover.

### Badges & Chips
- Fully pill-shaped with small, clear typography (`label-md` or `label-sm`).
- **Emerald Badge**: Soft emerald background (`#ECFDF5`), deep emerald text (`#047857`), used for "Accredited", "Admissions Open", or "Stem Certified".
- **Amber Badge**: Warm amber tint (`#FFFBEB`) with rich amber text (`#B45309`), used for honors, scholarships, and ranking highlights.

### Cards (Academic Tracks & Highlights)
- White background (`#FFFFFF`), `rounded-xl`, subtle 1px perimeter border (`#E2E8F0`), padded with `space-lg` to `space-xl`.
- Subtle emerald or gold top-accent borders (2px to 3px) for featured programs.
- Fluid hover motion with upward translation (`-4px`) and expanded navy-tinted ambient shadow.

### Form Inputs & Selectors
- Pill-shaped (`rounded-full`) text fields and dropdowns with 1.5px border in `#CBD5E1`.
- Focus states display an emerald outline glow (`0 0 0 3px rgba(5, 150, 105, 0.15)`) and border transition to `#059669`.
- Placeholder text placed in slate neutral (`#94A3B8`) with right-to-left textual alignment.

### Checkboxes & Radios
- Rounded squares (for checkboxes) and pure circles (for radios) with 2px borders. Selected states fill with `#059669` featuring an interior white checkmark or dot.

### Specialized Educational Components
- **Stats Counter Pill**: Horizontal elevated island showcasing key metrics (e.g., "100% University Acceptance", "15:1 Student-Teacher Ratio") with gold or emerald numeral callouts.
- **Curriculum Stage Tabs**: Pill-shaped segmented control toggling between primary, middle, and secondary school tracks.