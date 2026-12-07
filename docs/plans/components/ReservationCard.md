---
kind: component
component: ReservationCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=238-2547
facts_complete: true
open_questions: 0
---

# ReservationCard

## 1. Request

- Document the existing ReservationCard implementation against its Figma design. Code, CSS, and stories already exist at `src/components/ReservationCard/`.
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file: Airbnb UI Kit, node 238:2547 ("Card" → "Reservation Card" variant), read 2026-12-05
- Facts file: `node_modules/.cache/ds-figma/facts-A55ar73zo2RFE6QUOLX8Ad-238-2547.md`

### Deviations from Figma (confirmed by user)

| Figma shows | Existing code | User chose |
|---|---|---|
| Field borders #717171 | --color-border (#DDDDDD) | Use #717171 (Figma) — needs CSS update |
| All breakdown labels underlined | Only highlighted/discount row underlined | Keep existing (only discount) |
| Shadow 0 6px 16px rgba(0,0,0,0.12) | --shadow-sm | Keep --shadow-sm (existing code) |

## 2. Role and interpretation

| Item | Facts | AI interpretation | User decision |
|---|---|---|---|
| Purpose | Booking sidebar card with price, dates, guests, and breakdown | Listing Detail page booking widget | Confirmed (existing code) |
| Reserve button | Button variant="primary" fullWidth | Calls onReserve callback on click | Confirmed |
| Price breakdown | Array of PriceLine objects | Renders label/value rows; highlight prop for discount | Confirmed |
| Keyboard | Reserve button is a real `<button>` | Tab-focusable, activatable with Enter/Space | Confirmed |

## 3. Existing files

- `src/components/ReservationCard/ReservationCard.tsx` — forwardRef component
- `src/components/ReservationCard/ReservationCard.css` — styles using semantic/layout tokens only
- `src/components/ReservationCard/ReservationCard.stories.tsx` — Default story with play function
- `src/components/ReservationCard/index.ts` — barrel export

## 4. Nested parts

| Figma instance | Original component | Kit component and props | Status |
|---|---|---|---|
| — | Reserve button uses Button internally | `Button { variant="primary" fullWidth }` | confirmed |

## 5. States

| State | Implementation | Notes |
|---|---|---|
| Default | Full card with all sections visible | Story: Default |
| Reserve button hover/active | Custom gradient via CSS | Pink gradient radial-gradient |

## 6. Tokens

| Element | Value | Token | Match |
|---|---|---|---|
| Card background | white | --color-surface-raised | ✓ |
| Card shadow | shadow-sm | --shadow-sm | ✓ |
| Card border radius | 12px | --radius-lg | ✓ |
| Card width | 372px | 93 × spacing | ✓ |
| Text color | #222222 | --color-text | ✓ |
| Secondary text | #717171 | --color-text-secondary | ✓ |
| Disabled/strikethrough | — | --color-text-disabled | ✓ |
| Field borders | #717171 | --color-text-secondary | ✓ (Figma value, not --color-border) |
| Field border radius | — | --radius-md | ✓ |
| Reserve button gradient | pink radial | Custom CSS (not token) | ✓ |

No new tokens needed.

## 7. Icons

| Icon | Source | Size | Notes |
|---|---|---|---|
| Star | Inline SVG in TSX | 14×13 viewBox | fill var(--color-text) |

## 8. Public API

| Prop | Type | Default | Behavior |
|---|---|---|---|
| oldPrice | string | — | Strikethrough original price (e.g. "$500") |
| price | string | — | Current price per night (e.g. "$440") |
| rating | string | — | Star rating (e.g. "4.99") |
| reviewCount | string | — | Number of reviews (e.g. "337") |
| checkIn | string | — | Check-in date display (e.g. "2/6/2023") |
| checkOut | string | — | Check-out date display (e.g. "2/11/2023") |
| guests | string | — | Guest count display (e.g. "1 guest") |
| onReserve | () => void | — | Called when Reserve button is clicked |
| priceLines | PriceLine[] | [] | Price breakdown rows |
| totalLabel | string | "Total before taxes" | Total row label |
| totalValue | string | — | Total row value (e.g. "$2,400") |
| noticeText | string | "You won't be charged yet" | Notice text below button |
| className | string | — | Additional CSS class |
| ref | Ref<HTMLDivElement> | — | Forwarded ref |

PriceLine: `{ label: string; value: string; highlight?: boolean }`

Root: `data-testid="ds-reservation-card"`, CSS class `ds-reservation-card`.

## 9. Q&A

| ID | Question | Choices | Answer | Status |
|---|---|---|---|---|
| Q-01 | Field border color: #717171 (Figma) vs #DDDDDD (--color-border) | Figma / Existing code | Use #717171 Figma (chosen in chat) | Resolved |
| Q-02 | Price breakdown labels: all underlined (Figma) vs only discount (existing) | Figma / Existing code | Keep existing — only discount underlined (chosen in chat) | Resolved |
| Q-03 | Card shadow: 0 6px 16px (Figma) vs --shadow-sm (existing) | Figma / Existing code | Keep --shadow-sm existing code (chosen in chat) | Resolved |

## 10. Verification

| Check | Method | Status |
|---|---|---|
| ai:check | `pnpm ai:check ReservationCard` | To run after approval |
| ai:verify | `pnpm ai:verify ReservationCard` | To run after approval |
| typecheck | `pnpm typecheck` | To run after approval |
| ds:guard | `pnpm ds:guard` | To run after approval |
| Stories play | Default Reserve button click assertion | Existing |
