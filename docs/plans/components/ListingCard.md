---
kind: component
component: ListingCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=238-2550
facts_complete: true
open_questions: 0
---

# ListingCard

## 1. Request

- Document the existing ListingCard implementation against its Figma design. Code, CSS, and stories already exist at `src/components/ListingCard/`.
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file: Airbnb UI Kit, node 238:2550 ("Card"), read 2026-12-05
- Facts file: `node_modules/.cache/ds-figma/facts-A55ar73zo2RFE6QUOLX8Ad-238-2550.md`

### Deviations from Figma (confirmed by user)

| Figma shows | Existing code | User chose |
|---|---|---|
| Subtitle/dates text #5E5E5E (no matching semantic token) | --color-text-secondary (#717171) | Keep #717171 (existing code) |
| 5 carousel dots | 3 carousel dots | Keep 3 dots (existing code) |

## 2. Role and interpretation

| Item | Facts | AI interpretation | User decision |
|---|---|---|---|
| Purpose | Card showing a stay listing with image, location, dates, price, rating | Displays one stay in a neighborhood grid | Confirmed (existing code) |
| Clickable area | Whole card has `cursor: pointer` | Card is clickable (page navigation in page context) | Confirmed |
| Heart toggle | Internal `useState`, calls `onFavorite` callback | Toggles full/empty heart on click; not persisted after reload | Confirmed |
| Keyboard | Heart button is a real `<button>` via Button component | Tab-focusable, activatable with Enter/Space | Confirmed |

## 3. Existing files

- `src/components/ListingCard/ListingCard.tsx` — forwardRef component
- `src/components/ListingCard/ListingCard.css` — styles using semantic/layout tokens only
- `src/components/ListingCard/ListingCard.stories.tsx` — Default + Favorited stories with play functions
- `src/components/ListingCard/index.ts` — barrel export

## 4. Nested parts

| Figma instance | Original component | Kit component and props | Status |
|---|---|---|---|
| — | Heart button uses Button internally | `Button { variant="link" }` | confirmed |

## 5. States

| State | Implementation | Notes |
|---|---|---|
| Default (favorite=false) | Empty heart outline, #222 at 0.3 alpha, white stroke | Story: Default |
| Favorited (favorite=true) | Filled heart, var(--color-primary), alpha 1 | Story: Favorited |
| Carousel dots | 3 dots, first at full opacity, rest at 0.6 | Decorative, no interaction |

## 6. Tokens

| Element | Value | Token | Match |
|---|---|---|---|
| Card text color | #222222 | --color-text | ✓ |
| Subtitle/dates color | #717171 | --color-text-secondary | ✓ |
| Heart unfilled | #222222 @ 0.3 | inline | ✓ |
| Heart filled | var(--color-primary) | --color-primary | ✓ |
| Dot color | white | --color-surface-raised | ✓ |
| Image background | border color | --color-border-strong | ✓ |
| Card border radius | 12px | --radius-lg | ✓ |
| Title font weight | 590 | literal | ✓ |

No new tokens needed.

## 7. Icons

| Icon | Source | Size | Notes |
|---|---|---|---|
| Heart (outline/filled) | Inline SVG in TSX | 24×24 | fill toggles by state, stroke white 2px |
| Star | Inline SVG in TSX | 16×16 (viewBox 14×13) | fill var(--color-text) |

## 8. Public API

| Prop | Type | Default | Behavior |
|---|---|---|---|
| image | ReactNode | — | Cover image area content |
| title | string | — | Location name (e.g. "Groveland, California") |
| subtitle | string | — | Area name (e.g. "Yosemite National Park") |
| dates | string | — | Date range (e.g. "Oct 23 - 28") |
| price | string | — | Price per night (e.g. "$289") |
| rating | string | — | Star rating (e.g. "4.91") |
| favorite | boolean | false | Heart filled state |
| onFavorite | (favorited: boolean) => void | — | Called when heart is toggled |
| className | string | — | Additional CSS class |
| ref | Ref<HTMLDivElement> | — | Forwarded ref |

Root: `data-testid="ds-listing-card"`, CSS class `ds-listing-card`.

## 9. Q&A

| ID | Question | Choices | Answer | Status |
|---|---|---|---|---|
| Q-01 | Subtitle/dates color: #5E5E5E (Figma) vs #717171 (--color-text-secondary) | Figma / Existing code | Keep #717171 existing code (chosen in chat) | Resolved |
| Q-02 | Carousel dots: 5 (Figma) vs 3 (existing code) | Figma / Existing code | Keep 3 dots existing code (chosen in chat) | Resolved |

## 10. Verification

| Check | Method | Status |
|---|---|---|
| ai:check | `pnpm ai:check ListingCard` | To run after approval |
| ai:verify | `pnpm ai:verify ListingCard` | To run after approval |
| typecheck | `pnpm typecheck` | To run after approval |
| ds:guard | `pnpm ds:guard` | To run after approval |
| Stories play | Default + Favorited heart toggle assertions | Existing |
