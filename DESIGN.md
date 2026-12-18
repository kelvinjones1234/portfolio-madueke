# DESIGN.md — Portfolio Design System

## 1. Design Philosophy

### Creative Direction: Warm Minimalism Meets Digital Editorial

The portfolio should feel like a carefully art-directed digital studio: dark, sophisticated, expressive and deliberately minimal.

The visual identity combines:
- A deep charcoal canvas.
- Warm terracotta accents.
- Soft off-white typography.
- Muted secondary text.
- Subtle surface distinctions.
- Oversized expressive typography.
- Minimal interface elements.
- Carefully considered spacing and composition.

The design should communicate creativity, technical competence, confidence and attention to detail.

It should not look like a generic developer portfolio, a SaaS landing page or a conventional corporate website.

### Core Principle

**The work is the decoration. The interface should remain quiet.**

Project screenshots, product interfaces, visual demonstrations and selected artwork should provide most of the visual interest.

The interface itself should never compete with the work.

---

# 2. Colour System

The colour system is built around Warm Terracotta / Burnt Orange.

Terracotta is the primary brand accent. It introduces warmth and personality into an otherwise monochromatic dark interface.

Use colour deliberately. Avoid excessive accent usage.

## Primary Colour Tokens

| Name | HEX | Role |
|---|---|---|
| Warm Charcoal | `#222329` | Main page background |
| Graphite | `#303138` | Cards and elevated surfaces |
| Bone White | `#F2F0ED` | Primary text |
| Warm Grey | `#A1A0A0` | Secondary text |
| Ash Grey | `#686970` | Tertiary text and metadata |
| Terracotta | `#E47755` | Primary brand accent |
| Border Grey | `#414149` | Borders and dividers |
| Deep Charcoal | `#191A1F` | Subtle darker surfaces |

## Colour Roles

### Background — #222329

The primary canvas for the entire website.

Requirements:
- Use consistently across the main page.
- Avoid pure black.
- Do not introduce unnecessary gradients.
- Maintain a dark, understated appearance.

### Card Surface — #303138

Used for:
- Biography cards.
- Project information cards.
- Secondary content panels.
- Interactive containers.
- Button backgrounds where appropriate.

Cards should be distinguishable from the background without requiring shadows.

### Primary Text — #F2F0ED

Used for:
- Main headings.
- Project titles.
- Body copy.
- Navigation.
- Primary button labels.

Avoid pure white (#FFFFFF). The slightly warm off-white creates a softer reading experience.

### Secondary Text — #A1A0A0

Used for:
- Project descriptions.
- Supporting information.
- Explanatory content.
- Secondary navigation.
- Less prominent text.

### Tertiary Text — #686970

Used for:
- Dates.
- Timestamps.
- Low-priority metadata.
- Inactive labels.

Ensure important information remains readable.

### Primary Accent — #E47755

Terracotta is the defining brand colour.

Use it selectively for:
- Availability indicators.
- Active navigation states.
- Selected project tags.
- Small interactive highlights.
- Hover states.
- Important interface details.
- Subtle decorative elements.

Do not use terracotta indiscriminately.

It should be recognisable whenever it appears.

### Borders — #414149

Used for:
- Subtle card borders when necessary.
- Dividers.
- Outlined buttons.
- Input boundaries.
- Separators.

Avoid strong or visually dominant borders.

---

# 3. Colour Discipline

The website should remain approximately 95–99% neutral in its interface presentation.

Terracotta should be an occasional visual signature rather than a dominant background colour.

### Do

- Maintain the dark charcoal background.
- Use terracotta sparingly.
- Use off-white for primary content.
- Use muted grey for secondary information.
- Create elevation through subtle surface differences.
- Preserve the colourful character of project artwork.
- Maintain consistency across all pages.

### Don't

- Do not use terracotta for every heading.
- Do not make every button orange.
- Do not introduce unnecessary accent colours.
- Do not use bright white backgrounds.
- Do not use excessive gradients.
- Do not introduce colourful shadows or glows.
- Do not use colour as a substitute for proper visual hierarchy.

### Important Distinction

The terracotta colour belongs to the website's identity.

Individual projects should retain their own visual identities.

Do not recolour project screenshots, product interfaces or branding to force them into the website's colour scheme.

---

# 4. Typography System

## Primary Typeface: Geist Sans

Geist Sans is the primary typeface throughout the portfolio.

It should be used for:
- Hero typography.
- Main headings.
- Section headings.
- Project titles.
- Body text.
- Navigation.
- Buttons.
- General interface content.

Characteristics:
- Modern.
- Geometric.
- Clean.
- Technical.
- Minimal.
- Highly readable.

Use predominantly regular weight.

The typography should feel confident without relying on excessive boldness.

## Secondary Typeface: Geist Mono

Geist Mono is reserved for structural and technical information.

Use it for:
- Project dates.
- Project categories.
- Technology labels.
- Metadata.
- Small section labels.
- Technical identifiers.
- Project tags.
- Timestamps.

This creates a deliberate distinction between expressive content and structural information.

## Font Weights

| Weight | Usage |
|---|---|
| 400 Regular | Default typography |
| 500 Medium | Occasional emphasis |
| 600 Semibold | Rare emphasis, only when necessary |

Avoid unnecessary bold typography.

The primary visual hierarchy should come from font size, spacing and positioning.

## Typography Scale

| Element | Font | Size | Weight |
|---|---|---:|---:|
| Hero display | Geist Sans | 120px+ | 400 |
| Main heading | Geist Sans | 48px | 400 |
| Section heading | Geist Sans | 36px | 400 |
| Project title | Geist Sans | 32–36px | 400 |
| Subheading | Geist Sans | 24px | 400 |
| Body text | Geist Sans | 18–20px | 400 |
| Small body | Geist Sans | 16px | 400 |
| Navigation | Geist Sans | 14px | 400 |
| Metadata | Geist Mono | 12–14px | 400 |
| Small labels | Geist Mono | 12px | 400 |

These sizes are desktop references. Scale typography appropriately on smaller screens.

## Letter Spacing

| Element | Letter Spacing |
|---|---|
| Hero | -0.055em |
| Main headings | -0.04em |
| Section headings | -0.035em |
| Project titles | -0.03em |
| Body text | -0.015em |
| Navigation | -0.015em |
| Metadata | 0em |

Do not apply extremely tight tracking to small text.

## Line Height

| Element | Line Height |
|---|---|
| Hero | 1.0–1.05 |
| Main headings | 1.05–1.15 |
| Section headings | 1.15–1.2 |
| Body text | 1.5–1.65 |
| Metadata | 1.3–1.4 |

Prioritise readability, particularly for longer descriptions.

---

# 5. Layout and Spacing

The layout should feel spacious without wasting screen space.

Maintain a compact but deliberate information hierarchy.

### Layout Specifications

| Element | Value |
|---|---|
| Maximum content width | 1200px |
| Base spacing unit | 4px |
| Section spacing | 64px |
| Large section spacing | 90px |
| Card padding | 24px |
| Element spacing | 12px |
| Compact spacing | 6px |
| Small spacing | 4px |

### Border Radius

| Element | Radius |
|---|---|
| Cards | 16px |
| Images | 16px |
| Buttons | 24px |
| Status pills | 64px |
| Tags | 64px |

Avoid sharp corners.

Maintain consistency across all components.

### General Layout Rules

- Use a centred content container.
- Maintain consistent horizontal alignment.
- Avoid unnecessary sidebars.
- Allow the hero section to occupy substantial visual space.
- Use generous spacing between major sections.
- Keep navigation minimal.
- Avoid unnecessary containers around simple text.

---

# 6. Component Design Rules

## 6.1 Navigation

The navigation should be minimal and sit directly on the main background.

Characteristics:
- No heavy navigation bar.
- No unnecessary background container.
- No excessive borders.
- Geist Sans, 14px.
- Regular weight.
- Subtle hover transitions.

Primary text: #F2F0ED.

Inactive text: #A1A0A0.

Active state: #E47755.

Navigation should remain easy to use on mobile devices.

## 6.2 Hero Section

The hero is the first major visual statement.

It should be expressive, oversized and memorable.

Use:
- Geist Sans.
- Regular weight.
- Large typography.
- Tight letter spacing.
- Deliberate line breaks.
- Strong visual composition.

The hero may incorporate colourful typography or custom artwork.

Terracotta can appear within the hero, but should not be forced into every element.

Avoid generic gradient text and excessive decorative effects.

The hero should immediately communicate what the portfolio represents.

## 6.3 Biography Card

Background: #303138.

Border radius: 16px.

Padding: 24px.

Typography:
- Introductory label: Geist Sans, 14px, #A1A0A0.
- Main content: Geist Sans, 18–20px, #F2F0ED.

No unnecessary shadows.

The card should feel understated and comfortable to read.

## 6.4 Availability Indicator

This component communicates whether the owner is available for work.

Use:
- Terracotta accent: #E47755.
- Dark or graphite background.
- Small status indicator.
- Off-white text.
- Full pill-shaped radius.

The indicator should be subtle but recognisable.

Do not use large orange backgrounds.

## 6.5 CTA Buttons

Primary CTA:
- Graphite background.
- Bone White text.
- 24px radius.
- 12px 24px padding.

Secondary CTA:
- Transparent background.
- Subtle border.
- Bone White text.

Hover behaviour:
- Slightly lighten the background.
- Introduce a subtle terracotta detail where appropriate.
- Maintain smooth transitions.

Avoid excessive animations.

## 6.6 Project Cards

Background: #303138.

Border radius: 16px.

Padding: 24px.

Structure:
- Project year.
- Project title.
- Description.
- Technology or category tags.

Typography:
- Year: Geist Mono, 14px, #A1A0A0.
- Project title: Geist Sans, 32–36px, #F2F0ED.
- Description: Geist Sans, 16–20px, #A1A0A0.
- Tags: Geist Mono, 12–14px.

Project cards should remain visually organised.

Do not overload them with unnecessary icons or decorative elements.

## 6.7 Project Tags

Use:
- Transparent background.
- 1px border.
- #414149 border colour.
- #A1A0A0 text.
- Geist Mono.
- Full pill-shaped radius.

Selected or active tags may use terracotta sparingly.

## 6.8 Project Showcases

Project showcases should provide room for the actual work to speak.

Use:
- Large project screenshots.
- Product interfaces.
- Website previews.
- Relevant visual demonstrations.

Maintain a 16px image radius.

Do not force all project visuals into the website's colour palette.

## 6.9 Section Headers

Use:
- Geist Sans.
- 36px.
- Regular weight.
- #F2F0ED.
- -0.035em letter spacing.

Avoid unnecessary decorative lines, icons or accent bars.

## 6.10 Dividers

Use:
- 1px solid #414149.
- Minimal visual prominence.
- Full content width where appropriate.

Dividers should organise content without becoming decorative features.

---

# 7. Interaction and Animation

Interactions should feel deliberate, smooth and restrained.

### General Principles

- Avoid excessive motion.
- Avoid unnecessary animation.
- Prioritise responsiveness.
- Keep transitions smooth.
- Use animation to communicate interaction, not merely decoration.

### Hover States

Navigation:
- Transition from muted grey to off-white or terracotta.

Buttons:
- Slight background adjustment.
- Optional subtle arrow movement.

Project cards:
- Subtle surface adjustment.
- Optional image movement or reveal.

Links:
- Subtle colour transition.
- Terracotta for selected interactive emphasis.

### Transition Timing

| Interaction | Duration |
|---|---|
| Colour transitions | 150–200ms |
| Button hover | 180–220ms |
| Card interactions | 200–300ms |
| Subtle entrance animations | 400–600ms |

Use appropriate easing.

Respect reduced-motion preferences.

Do not introduce unnecessary parallax, bouncing or exaggerated scroll effects.

---

# 8. Imagery and Visual Assets

The portfolio should prioritise authentic work.

Use:
- Actual project screenshots.
- Product interfaces.
- Custom illustrations.
- Relevant branding.
- Carefully selected visual demonstrations.

Avoid:
- Generic stock photographs.
- Unnecessary abstract backgrounds.
- Random decorative illustrations.
- Excessive icon usage.
- Unrelated imagery.

Every image should serve a purpose.

Preserve the original colours and visual identity of individual projects.

---

# 9. Responsive Design

The design must work beautifully across desktop, tablet and mobile.

### Desktop

- Maximum content width: 1200px.
- Large hero typography.
- Spacious project presentations.
- Multi-column layouts where appropriate.

### Tablet

- Reduce hero typography proportionally.
- Adjust horizontal spacing.
- Simplify project card layouts.
- Preserve visual hierarchy.

### Mobile

- Use a single-column layout.
- Reduce oversized typography.
- Prevent horizontal overflow.
- Simplify navigation.
- Stack project information vertically.
- Maintain comfortable reading sizes.
- Preserve the original visual identity.

Do not simply shrink the desktop design.

Reconsider component arrangements where necessary.

---

# 10. Accessibility

Visual sophistication must not compromise usability.

Requirements:
- Maintain readable text contrast.
- Provide visible keyboard focus states.
- Use semantic HTML.
- Provide descriptive image alt text.
- Ensure interactive elements are accessible.
- Do not rely exclusively on colour to communicate status.
- Respect reduced-motion preferences.
- Maintain accessible touch targets.

Terracotta should not be used for small text on the dark background unless the contrast is sufficient.

---

# 11. Technical Design Tokens

Use these CSS custom properties as the authoritative colour and typography definitions.

```css
:root {
  /* Brand Colours */
  --color-terracotta: #E47755;

  /* Backgrounds */
  --color-background: #222329;
  --color-surface: #303138;
  --color-surface-dark: #191A1F;

  /* Text */
  --color-text-primary: #F2F0ED;
  --color-text-secondary: #A1A0A0;
  --color-text-tertiary: #686970;

  /* Borders */
  --color-border: #414149;

  /* Typography */
  --font-primary: 'Geist Sans', sans-serif;
  --font-mono: 'Geist Mono', monospace;

  /* Font Weights */
  --font-regular: 400;
  --font-medium: 500;
  --font-semibold: 600;

  /* Border Radius */
  --radius-card: 16px;
  --radius-image: 16px;
  --radius-button: 24px;
  --radius-pill: 999px;

  /* Spacing */
  --spacing-unit: 4px;
  --spacing-small: 6px;
  --spacing-medium: 12px;
  --spacing-card: 24px;
  --spacing-section: 64px;
  --spacing-large: 90px;

  /* Layout */
  --container-width: 1200px;

  /* Transitions */
  --transition-fast: 180ms ease;
  --transition-normal: 250ms ease;
}
```

---

# 12. Non-Negotiable Design Rules

These rules take precedence over individual implementation preferences.

1. Maintain the dark editorial aesthetic.
2. Use Warm Terracotta (#E47755) as the primary brand accent.
3. Use Geist Sans for primary typography.
4. Use Geist Mono for metadata and technical labels.
5. Avoid excessive bold typography.
6. Never introduce random accent colours.
7. Never use pure white as the primary text colour.
8. Avoid unnecessary gradients.
9. Do not introduce excessive shadows or glowing effects.
10. Keep interface components visually quiet.
11. Allow project artwork to provide visual diversity.
12. Maintain consistent spacing and border radii.
13. Ensure responsive behaviour across all screen sizes.
14. Prioritise readability and accessibility.
15. Do not sacrifice usability for visual effects.

---

# 13. Final Design Identity

The finished portfolio should communicate:

- Creative confidence.
- Technical sophistication.
- Professionalism.
- Attention to detail.
- Individuality.
- Simplicity.
- Warmth.

### Final Design Combination

| Category | Selection |
|---|---|
| Design direction | Dark editorial minimalism |
| Primary background | #222329 |
| Card background | #303138 |
| Brand accent | #E47755 |
| Primary text | #F2F0ED |
| Secondary text | #A1A0A0 |
| Primary typography | Geist Sans |
| Secondary typography | Geist Mono |
| Primary font weight | 400 |
| Card radius | 16px |
| Button radius | 24px |
| Layout width | 1200px |

**The guiding principle: A sophisticated dark canvas, expressive typography, warm terracotta accents and authentic project work. Nothing should feel accidental, excessive or unnecessary.**
