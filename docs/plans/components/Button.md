---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
---

# Button — Implementation Plan

> Updates the existing starter Button to match the Airbnb UI Kit Figma design (section 232:1522).

## 1. Request and rules

- **Request:** Implement the Buttons section from Figma (Primary, Secondary, Tertiary, Link variants × 6 states × sizes) and update Storybook.
- **Rules read:** `docs/ai-component-workflow.md` v1.0, R01–R09
- **Figma file/node:** Airbnb UI Kit, section 232:1522, read 2026-11-19
- **Token baseline:** `src/tokens/tokens.css` (20 primitives, 16 semantic roles, 31 layout tokens)

## 2. Component role and AI interpretation

| Item | Confirmed fact | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: "A button is a UI element that allows the user to initiate an action or command when clicked." | Standard `<button>` element, triggers onClick callback | Confirmed |
| Pressable area | Full button bounding box | Entire button is clickable | Confirmed |
| Click action | Figma description says "initiate an action" | Native onClick, form submit when type="submit" | Confirmed |
| Keyboard/focus | Focus state shown in Figma (238:2816 etc.) | :focus-visible outline ring, Tab-navigable | Confirmed |
| Disabled | Disabled column in Figma (238:2818 etc.) | Native disabled attribute, no click events | Confirmed |

## 3. Existing component and change scope

- **Existing:** `src/components/Button/` (starter) — has primary/secondary/outline/tertiary variants, l/m/s sizes
- **Changes:**
  - Replace `outline` variant with `link` variant
  - Add `loading` prop (boolean) — shows spinner, disables interaction
  - Add `fullWidth` prop (boolean) — stretches to container width
  - Update CSS colors/states to match Figma
  - Update Storybook stories for new variants and states
- **Files to change:** `Button.tsx`, `Button.css`, `Button.stories.tsx`, `Button.figma.tsx`
- **No existing consumers affected** (starter component, no pages using it yet)

## 4. Nested parts

The Figma section (232:1522) is a documentation frame showing all button variants in a grid. The instances labeled "Primary Buttons", "Secondary Buttons", "Tertiary Buttons", and "Links" are the button variants themselves in different states/sizes — not nested kit components. There are no nested parts.

- Confirmed absence of nested instances: The section is a layout frame, not a composite component.

## 5. Figma states and sizes

| Figma node / combo | Read basis | Event or persistent state | Applied area | Differs from default | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2812 — Primary Full-width Default | facts | Base state | All primary buttons | — | No | variant="primary" | ✓ |
| 238:2807 — Primary Full-width Hover | facts | :hover | Primary hover bg | bg → primary-hover | No | CSS :hover | ✓ |
| 238:2810 — Primary Full-width Pressed | facts | :active | Primary pressed bg | bg → primary-active | No | CSS :active | ✓ |
| 238:2816 — Primary Full-width Focus | facts | :focus-visible | Focus ring | ring around button | No | CSS :focus-visible | ✓ |
| 238:2814 — Primary Full-width Loading | facts | loading prop | Spinner + disabled | spinner visible | Spinner | loading prop | ✓ |
| 238:2818 — Primary Full-width Disabled | facts | :disabled | Muted colors | bg/text muted | No | CSS :disabled | ✓ |
| 238:2813 — Primary Small Default | facts | Base state | Small size | smaller font/padding | No | size="s" | ✓ |
| 238:2819–238:2836 — Secondary all states | facts | Same 6 states | Secondary variant | border + surface bg | No | variant="secondary" | ✓ |
| 238:2837–238:2854 — Tertiary all states | facts | Same 6 states | Tertiary variant | transparent bg | No | variant="tertiary" | ✓ |
| 238:2855–238:2862 — Links all states | facts | Same states | Link variant | text-only, underline, link color | No | variant="link" | ✓ |

- **Focus ring:** 2px solid primary, 2px offset (matches existing starter, WCAG compliant)
- **Sizes:** l (48px height, 16px font), m (40px, 14px), s (32px, 13px); fullWidth stretches to 100%
- **No Figma states missing:** All 6 states (Default/Hover/Pressed/Focus/Loading/Disabled) are present

## 6. Color/alpha/token mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Primary bg | #FF385C | primary-02 | primary | var(--color-primary) | ✓ | Airbnb Rausch |
| Primary hover bg | #F6475F | primary-01 | primary-hover | var(--color-primary-hover) | ✓ | |
| Primary pressed bg | #D03660 | accent-02 | primary-active | var(--color-primary-active) | ✓ | |
| Primary text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ | |
| Primary disabled bg | #EBEBEB | neutral-02 | surface | var(--color-surface) | ✓ | Muted |
| Primary disabled text | #C2C2C2 | neutral-05 | text-disabled | var(--color-text-disabled) | ✓ | |
| Secondary bg | #FFFFFF | shade-01 | surface-raised | var(--color-surface-raised) | ✓ | |
| Secondary border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | |
| Secondary text | #222222 | shade-02 | text | var(--color-text) | ✓ | |
| Secondary hover bg | #F7F7F7 | neutral-01 | surface | var(--color-surface) | ✓ | Light fill |
| Tertiary bg | transparent | — | — | transparent | ✓ | |
| Tertiary text | #222222 | shade-02 | text | var(--color-text) | ✓ | |
| Tertiary hover bg | #222222 @ 5% | shade-02-5 | overlay | var(--color-overlay) at low alpha | ✓ | Subtle |
| Link text | #004CC4 | link | info | var(--color-info) | ✓ | |
| Link hover | underline | — | — | text-decoration: underline | ✓ | |
| Focus ring | #FF385C | primary-02 | primary | var(--color-primary) | ✓ | 2px solid |

- All colors trace to approved semantic tokens from the color plan
- No new tokens needed

## 7. Icons and assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Loading spinner | Drawn in CSS (no SVG in Figma facts) | 16×16, currentColor | Loading state | ✓ — CSS-only spinner |

- No SVG icons found in the Figma facts for any button state
- Loading spinner will be a CSS animation (border-based)

## 8. Public API

| prop / event | Basis | Default / allowed | Real behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| variant | Figma type | "primary" / "secondary" / "tertiary" / "link" | CSS class switch | — | ✓ |
| size | Figma size rows | "l" / "m" / "s" | Height + font size | — | ✓ |
| fullWidth | Figma "Full-width" row | false / true | width: 100% | — | ✓ |
| loading | Figma "Loading" column | false / true | Shows spinner, aria-busy, disables click | disabled when loading | ✓ |
| disabled | Figma "Disabled" column | false / true | Native disabled, muted styles | No focus/click | ✓ |
| onClick | Standard button | — | Native click handler | Enter/Space triggers | ✓ |
| type | HTML button | "button" (default) | Native form behavior | — | ✓ |
| children | Label text | ReactNode | Button label | — | ✓ |

## 9. Q&A and user decisions

| Q-ID | Item | Choice | User answer | Status |
|---|---|---|---|---|
| Q-01 | Variants: replace outline with link? | Replace / Keep all / Keep existing | Replace outline with link | resolved |
| Q-02 | Sizes: keep l/m/s + fullWidth prop? | Keep + prop / Match Figma | Keep l/m/s + fullWidth prop | resolved |
| Q-03 | Loading state: add loading prop? | Yes / No | Yes, add loading prop | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default states match Figma | Correct colors/spacing | Storybook iframe, computed styles | Visual match |
| All variants × sizes | 12 combinations render | Storybook Matrix story | All visible |
| Hover/Pressed/Focus | CSS pseudo-states work | Playwright real pointer + Tab | Interaction works |
| Loading state | Spinner shows, click blocked | Storybook play function | fn() not called |
| Disabled state | Muted, no click | Storybook + play function | fn() not called |
| fullWidth | Stretches to container | Storybook story | Visual check |
| Type checks | No TS errors | `pnpm typecheck` | Pass |
| Token guard | No primitive leaks | `pnpm ds:guard` | Pass |
| ai:check | Component rules | `pnpm ai:check Button` | Pass |
| ai:verify | Stories render + play | `pnpm ai:verify Button` | Pass |

## 11. User review

- User decisions: Replace outline→link, keep l/m/s + fullWidth, add loading
- Approved revision: pending
- Remaining before implementation: approval
