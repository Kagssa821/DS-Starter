---
kind: component
component: DestinationCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=327-1117&m=dev
facts_complete: true
open_questions: 0
---

# DestinationCard — Implementation Plan

> A compact card showing a destination with image, description, and "Checks more →" link.

## 1. Request and rules

- **Request:** Implement the Destination Card from Figma (node 327:1117) as a new component.
- **Rules read:** `docs/ai-component-workflow.md` v1.0, R01–R09
- **Figma file/node:** Airbnb UI Kit, Destination Card 327:1117, read 2026-12-05
- **Token baseline:** `src/tokens/tokens.css` (needs new token: --color-surface-hover)

## 2. Component role and AI interpretation

| Item | Confirmed fact | AI interpretation | User decision |
|---|---|---|---|
| Component role | Card with title, image, description, link | Clickable destination card, navigates to destination detail | Confirmed |
| Click action | Entire card is clickable | onClick callback on root element | Confirmed |
| Keyboard/focus | Not shown in Figma | :focus-visible outline ring, Tab-navigable | Confirmed |
| Hover state | Figma shows bg change to #FCEDED | CSS :hover changes background color | Confirmed |
| "Checks more →" link | Text with arrow, #F6475F | Visual indicator, part of card click (not separate link) | Confirmed |

## 3. Existing components and change scope

- **Existing:** `src/components/Card/` (starter) — basic surface container, unchanged
- **New component:** `src/components/DestinationCard/DestinationCard.tsx`, `.css`, `.stories.tsx`
- **New token:** `--color-surface-hover: #FCEDED` (added to token system)
- **No existing consumers affected**

## 4. Nested parts

- Confirmed absence of nested instances: The DestinationCard contains only basic elements (text, image placeholder). No nested kit components.

## 5. Figma states and sizes

| Figma node / combo | Read basis | Event or persistent state | Applied area | Differs from default | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|
| 327:1116 — Default | facts | Base state | All destination cards | — | Default render | ✓ |
| 327:1115 — Hover | facts | :hover | Card background | bg → #FCEDED | CSS :hover | ✓ |

- **Size:** 361×168 (fixed width in Figma, but component should be flexible)
- **Focus ring:** 2px solid primary, 2px offset (consistent with Button)
- **No other states:** Figma only shows Default and Hover

## 6. Color/alpha/token mapping

| Element | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Card bg (default) | #FFFFFF | shade-01 | surface-raised | var(--color-surface-raised) | ✓ | White background |
| Card bg (hover) | #FCEDED | — | surface-hover | var(--color-surface-hover) | ✓ | **NEW TOKEN** |
| Card border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | |
| Title text | #222222 | shade-02 | text | var(--color-text) | ✓ | 18px semibold |
| Description text | #222222 | shade-02 | text | var(--color-text) | ✓ | 16px regular |
| Link text | #F6475F | primary-01 | primary-hover | var(--color-primary-hover) | ✓ | 12px semibold |
| Image placeholder | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | 148×83, rounded 12px |

### New token required

| Token | Value | Role | Rationale |
|---|---|---|---|
| --color-surface-hover | #FCEDED | Hover background for cards | Light pink tint for interactive feedback; no existing token matches |

## 7. Icons and assets

- No SVG icons in this component
- Image area is a placeholder (gray rectangle) — consumers will pass actual image via `image` prop

## 8. Public API

| prop / event | Basis | Default / allowed | Real behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| title | "Destination" text | string | Card heading | — | ✓ |
| description | "Short Description" text | string | Body text | — | ✓ |
| image | Image placeholder area | ReactNode or string (src) | Image content | — | ✓ |
| onClick | Card is clickable | () => void | Navigate to destination | Enter/Space triggers | ✓ |
| className | Style override | string | Additional classes | — | ✓ |

## 9. Q&A and user decisions

| Q-ID | Item | Choice | User answer | Status |
|---|---|---|---|---|
| Q-01 | Component structure: new or variant of Card? | New / Variant | New DestinationCard component | resolved |
| Q-02 | Hover background #FCEDED: new token or reuse? | New token / Reuse / Skip | Add new token --color-surface-hover | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state renders | Title, image placeholder, description, link | Storybook iframe | Visual match |
| Hover state | Background changes to #FCEDED | Playwright real pointer | CSS :hover works |
| Focus state | Outline ring appears | Tab key | :focus-visible works |
| Click action | onClick callback fires | Play function with fn() | Test passes |
| Type checks | No TS errors | `pnpm typecheck` | Pass |
| Token guard | No primitive leaks, new token valid | `pnpm ds:guard` | Pass |
| ai:check | Component rules | `pnpm ai:check DestinationCard` | Pass |
| ai:verify | Stories render + play | `pnpm ai:verify DestinationCard` | Pass |

## 11. User review

- User decisions: New component, add --color-surface-hover token
- Approved revision: pending
- Remaining before implementation: approval, token addition
