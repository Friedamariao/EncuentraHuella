# EncuentraHuella Design System

## Purpose

This document describes the visual foundations used by the EncuentraHuella frontend.

The interface should communicate trust, clarity, community and hope. The design uses warm backgrounds, restrained shadows and accessible contrast to provide a calm experience for people searching through animal sighting reports.

## Brand principles

The interface should feel:

- Calm
- Supportive
- Reliable
- Accessible
- Community-oriented
- Clear and easy to navigate

The interface should avoid:

- Excessive visual decoration
- Heavy shadows
- Aggressive animations
- Low-contrast text
- Inconsistent components
- Visual language limited exclusively to dogs

## Color palette

### Primary colors

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#17324D` | Headings, navigation and structural elements |
| `--color-primary-dark` | `#001D36` | High-emphasis text and dark surfaces |
| `--color-primary-light` | `#D1E4FF` | Soft decorative backgrounds |

### Secondary colors

| Token | Value | Usage |
|---|---|---|
| `--color-secondary` | `#2F7D72` | Primary actions and success states |
| `--color-secondary-dark` | `#1C6E64` | Hover and active states |
| `--color-secondary-light` | `#A2EEE0` | Soft action backgrounds |

### Accent colors

| Token | Value | Usage |
|---|---|---|
| `--color-accent` | `#D99A3D` | Map markers and important highlights |
| `--color-accent-light` | `#FFDDB4` | Soft highlighted surfaces |

### Surface colors

| Token | Value | Usage |
|---|---|---|
| `--color-background` | `#F7F3EA` | Global page background |
| `--color-surface` | `#FFFFFF` | Cards, forms and content surfaces |
| `--color-surface-muted` | `#F1EEE5` | Secondary sections |
| `--color-surface-strong` | `#E6E2D9` | Stronger section separation |

### Feedback colors

| Token | Value | Usage |
|---|---|---|
| `--color-error` | `#B94A48` | Form errors and destructive feedback |
| `--color-success` | `#2F7D72` | Confirmation and success feedback |
| `--color-warning` | `#D99A3D` | Warnings and important notices |

Red should not be used as a general report status because the frontend represents animal sightings and does not confirm that every reported animal is lost.

## Typography

EncuentraHuella uses:

- **Manrope** for headings.
- **Inter** for body text, buttons, labels and form controls.

Fallback fonts are included in case the web fonts cannot be downloaded.

### Type scale

| Token | Size | Typical usage |
|---|---:|---|
| `--font-size-xs` | `12px` | Small metadata |
| `--font-size-sm` | `14px` | Labels and secondary text |
| `--font-size-base` | `16px` | Body text |
| `--font-size-lg` | `18px` | Lead text |
| `--font-size-xl` | `20px` | Card headings |
| `--font-size-2xl` | `24px` | Section headings |
| `--font-size-3xl` | `32px` | Mobile page headings |
| `--font-size-4xl` | `40px` | Desktop page headings |

Body text uses a `1.6` line height to support comfortable reading. Headings use tighter line heights to create a clear visual hierarchy.

## Spacing

The spacing system is based primarily on increments of eight pixels.

| Token | Value |
|---|---:|
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `24px` |
| `--space-6` | `32px` |
| `--space-7` | `48px` |
| `--space-8` | `64px` |
| `--space-9` | `80px` |

Use smaller values between related elements and larger values between separate content sections.

## Layout

The main desktop container has a maximum width of `1200px`.

Page padding:

- Mobile: `16px`
- Tablet: `24px`
- Desktop: `40px`

Responsive breakpoints:

- Tablet: `768px`
- Desktop: `1024px`
- Wide desktop: `1200px`

Responsive styles should follow a mobile-first approach.

## Borders and shapes

Standard controls and cards use an `8px` border radius.

Larger visual elements may use radii between `16px` and `24px`.

Pill-shaped elements should be reserved for tags, small filters and status indicators.

## Shadows

Shadows should remain subtle. Borders and background tones are preferred for separating surfaces.

Available shadow levels:

- Small: minor separation
- Medium: interactive hover state
- Large: overlays or elevated panels

## Accessibility

All components should:

- Preserve visible keyboard focus
- Use semantic HTML
- Maintain readable color contrast
- Avoid communicating meaning through color alone
- Provide text alternatives for meaningful images
- Respect reduced-motion preferences
- Maintain interactive targets of at least `44px` when possible

## Motion

Transitions should be short and functional.

Motion may be used to communicate:

- Hover states
- Focus changes
- Menu opening
- Modal opening
- Selection changes

Decorative or continuous animation should be avoided.