# Design Brief: Sri Vasundhara Solutions Premium Redesign

## Purpose
Premium SaaS/AI startup aesthetic for a digital marketing agency. Multi-gradient system with glassmorphism effects, modern typography, and conversion-focused UX.

## Visual Direction
Bold, wealthy, forward-looking. Glassmorphism cards, vibrant gradients (warm and cool lanes), large spacing, floating elements with subtle glow.

## Color Palette (OKLCH)
| Color | Value | Usage |
|-------|-------|-------|
| Pink | 0.62 0.25 318 | Gradient warm lane start |
| Orange | 0.65 0.22 51 | Gradient warm lane mid |
| Yellow | 0.82 0.18 104 | Gradient warm lane end, accents |
| Green | 0.68 0.22 128 | Gradient cool lane start, highlights |
| Cyan | 0.68 0.25 200 | Gradient cool lane mid |
| Blue | 0.51 0.22 280 | Primary UI, gradient cool lane end |
| Purple | 0.55 0.23 298 | Depth accents, gradient overlays |

## Typography
| Layer | Font | Usage |
|-------|------|-------|
| Display | GeneralSans | Headlines (H1–H6), tech-forward |
| Body | DMSans | Content, labels, UI copy |
| Mono | GeistMono | Code, metadata, timestamps |

## Structural Zones
| Zone | Treatment | Details |
|------|-----------|----------|
| Header | Glassmorphic navbar, backdrop blur | Semi-transparent, mega dropdown with icons |
| Hero | Warm gradient button, floating elements | Large spacing, subtle glow accents |
| Sections | Alternating white + gradient overlays | No dark backgrounds, breathing room |
| Cards | Semi-transparent with `backdrop-filter: blur` | Gradient borders optional, hover lift |
| Footer | Clean, no heavy effects | Consistent typography hierarchy |

## Component Patterns
- **Buttons**: Gradient fill (warm lane for CTA), shadow glow, hover lift (+2px translate)
- **Cards**: `bg-card/80 backdrop-blur-md border-white/20`, rounded-2xl
- **Hover**: Lift + shadow enhancement + opacity increase
- **Spacing**: 1.5–2rem between sections (breathing room)
- **Radius**: 12px–24px (rounded-xl to rounded-2xl)

## Motion
- **Transitions**: `duration-300` smooth easing (cubic-bezier)
- **Float**: 3s infinite vertical oscillation for decorative elements
- **Glow**: 2s pulse animation for accent halos

## Constraints
- No emojis, no keyword stuffing, clean professional copy
- No dark mode toggle (glassmorphism only in light mode)
- No advanced portfolio sliders or live chat (scope exclusion)
- All CTAs use warm gradient (Pink→Orange→Yellow)
- Internal links and mega dropdown use icon categorization

## Signature Detail
Multi-gradient buttons with glowing shadow halos. Glassmorphic cards with semi-transparent backgrounds and backdrop blur create depth and premium feel without dark mode. Mega dropdown categorizes services by icon + label (SEO, Google Ads, Website Design, Social Media, Local SEO, Lead Generation).
