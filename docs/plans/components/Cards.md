---
kind: component
components: [ListingCard, ReservationCard]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=238-2547&m=dev
facts_complete: true
open_questions: 0
---

# Card Components — Implementation Plan

> Two card components based on the Airbnb UI Kit Figma design (node 238:2547).

## 1. Request and rules

- **Request:** Implement the Card from Figma as two separate components — ListingCard (image-based listing) and ReservationCard (booking summary with price breakdown).
- **Rules read:** `docs/ai-component-workflow.md` v1.0, R01–R09
- **Figma file/node:** Airbnb UI Kit, card 238:2547, read 2026-11-24
- **Token baseline:** `src/tokens/tokens.css` (20 primitives, 16 semantic roles, 57 layout tokens including gradient-card-1)

## 2. Component roles and AI interpretation

| Item | Confirmed fact | AI interpretation | User decision |
|---|---|---|---|
| ListingCard role | Image + location + price + rating | Clickable listing link, navigates to listing detail | Confirmed |
| ReservationCard role | Price breakdown + dates + guests + Reserve button | Booking summary, Reserve button triggers booking action | Confirmed |
| Heart icon | Figma: 24×24 heart with 30% black fill + white stroke | Favorite/wishlist toggle button (aria-pressed) | Confirmed |
| Star icon | Figma: ~14×13 filled star | Rating display, decorative | Confirmed |
| Carousel dots | Figma: 3-dot ellipsis indicator | Image carousel pagination indicator | Confirmed |
| Reserve button | Figma: gradient background, "Reserve" text | Uses Button component with gradient style override | Confirmed |

## 3. Existing components and change scope

- **Existing:** `src/components/Card/` (starter) — basic surface container
- **New components:**
  - `src/components/ListingCard/ListingCard.tsx`, `.css`, `.stories.tsx`
  - `src/components/ReservationCard/ReservationCard.tsx`, `.css`, `.stories.tsx`
- **Modified:** Button — add gradient style support (via className or style prop, no new variant)
- **No existing consumers affected**

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| gradient (I238:2547;238:2418) | Reserve button | none | ReservationCard | `Button { style={{ backgroundImage: "var(--gradient-card-1)" }} }` | confirmed |

- The "gradient" instance is the Reserve button — rendered using the existing Button component with a gradient background override.

## 5. Figma states and sizes

### ListingCard (303×387)

| Element | Figma value | Token | CSS | Confirmed |
|---|---|---|---|---|
| Image area | 303×287, rounded 12px, #B0B0B0 placeholder | --color-border-strong | bg: var(--color-border-strong) | ✓ |
| Heart icon | 24×24, top-right (279, 16) | — | inline SVG | ✓ |
| Location | "Groveland, California", 14px semibold, #222 | --color-text | color: var(--color-text) | ✓ |
| Subtitle | "Yosemite National Park", 14px regular, #5E5E5E | --color-text-secondary | color: var(--color-text-secondary) | ✓ |
| Dates | "Oct 23 - 28", 14px regular, #5E5E5E | --color-text-secondary | color: var(--color-text-secondary) | ✓ |
| Star + rating | 16×16 star + "4.91", 14px, #222 | --color-text | color: var(--color-text) | ✓ |
| Price | "$289" semibold + "night" regular, 14px | --color-text | color: var(--color-text) | ✓ |
| Carousel dots | 49×6, 3 dots | — | inline SVG or CSS | ✓ |

### ReservationCard (373×532)

| Element | Figma value | Token | CSS | Confirmed |
|---|---|---|---|---|
| Card container | 373×532, border #DDD, rounded 12px, shadow | --color-border, --shadow-* | border, border-radius, box-shadow | ✓ |
| Price header | $500 (strikethrough, #717171) → $440 (bold, #222) | --color-text-secondary, --color-text | text-decoration, color | ✓ |
| "night" label | 16px regular, #222 | --color-text | color: var(--color-text) | ✓ |
| Star + reviews | 16×16 star + "4.99" + "·" + "337 reviews" | --color-text, --color-text-secondary | color tokens | ✓ |
| Date inputs | CHECK-IN/CHECKOUT labels (10px semibold), dates (16px underlined) | --color-text, --color-text-secondary | font-size, text-decoration | ✓ |
| Guest input | GUESTS label (10px), "1 guest" (14px) | --color-text, --color-text-secondary | font-size | ✓ |
| Reserve button | Gradient bg, "Reserve" text, white, rounded 8px | --gradient-card-1, --color-on-primary | Button with gradient style | ✓ |
| Price breakdown | 4 line items: nights, discount (green), cleaning, service | --color-text, --color-success | color tokens | ✓ |
| Discount | "-$300" in #008A05 | --color-success | color: var(--color-success) | ✓ |
| Total | "Total before taxes" + "$2,400", 16px semibold | --color-text | font-weight, color | ✓ |
| Note | "You won't be charged yet", 14px, #5E5E5E | --color-text-secondary | color: var(--color-text-secondary) | ✓ |

## 6. Color/alpha/token mapping

| Element | Figma value | primitive | semantic | CSS value | Match |
|---|---|---|---|---|---|
| Card border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ |
| Primary text | #222222 | shade-02 | text | var(--color-text) | ✓ |
| Secondary text | #717171 / #5E5E5E | neutral-07 / neutral-08 | text-secondary | var(--color-text-secondary) | ✓ |
| Success/discount | #008A05 | discounts | success | var(--color-success) | ✓ |
| On-primary (button text) | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ |
| Image placeholder | #B0B0B0 | neutral-06 | border-strong | var(--color-border-strong) | ✓ |
| Gradient button bg | gradient | — | — | var(--gradient-card-1) | ✓ |

- #5E5E5E and #717171 both map to --color-text-secondary (user decision)
- No new tokens needed

## 7. Icons and assets

| Asset | Source | Size | Appears in | Confirmed |
|---|---|---|---|---|
| Heart | Figma SVG (24×24, stroke white, fill #222 @ 30%) | 24×24 | ListingCard | ✓ — inline JSX |
| Star | Figma SVG (~14×13, fill #222) | 16×16 (scaled) | Both cards | ✓ — inline JSX |
| Carousel dots | Figma SVG (49×6, 3 dots) | 49×6 | ListingCard | ✓ — inline JSX or CSS |

## 8. Public API

### ListingCard

| prop / event | Basis | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| image | Cover image | ReactNode or string (src) | Image area content | ✓ |
| title | Location name | string | Primary text | ✓ |
| subtitle | Park/description | string | Secondary text | ✓ |
| dates | Date range | string | Secondary text | ✓ |
| price | Nightly price | string | "$289" bold + "night" | ✓ |
| rating | Star rating | string | "4.91" with star icon | ✓ |
| favorite | Heart state | boolean | aria-pressed toggle | ✓ |
| onFavorite | Favorite click | () => void | Toggle callback | ✓ |
| onClick | Card click | () => void | Navigate to listing | ✓ |

### ReservationCard

| prop / event | Basis | Default / allowed | Real behavior | Confirmed |
|---|---|---|---|---|
| originalPrice | Strikethrough price | string | "$500" with line-through | ✓ |
| price | Current price | string | "$440" bold | ✓ |
| rating | Star rating | string | "4.99" | ✓ |
| reviews | Review count | string | "337 reviews" | ✓ |
| checkIn | Check-in date | string | "2/6/2023" | ✓ |
| checkOut | Check-out date | string | "2/11/2023" | ✓ |
| guests | Guest count | string | "1 guest" | ✓ |
| lineItems | Price breakdown | Array<{label, value, discount?}> | Line items list | ✓ |
| total | Total price | string | "$2,400" bold | ✓ |
| note | Disclaimer text | string | "You won't be charged yet" | ✓ |
| onReserve | Reserve button click | () => void | Booking callback | ✓ |

## 9. Q&A and user decisions

| Q-ID | Item | Choice | User answer | Status |
|---|---|---|---|---|
| Q-01 | Card structure: one or two components? | Separate / Combined | Two separate components | resolved |
| Q-02 | Reserve button: use Button or styled div? | Button / Div | Use the Button component | resolved |
| Q-03 | Text colors: one or two tokens? | One / Two | One token for both | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| ListingCard renders | Image, location, price, rating, heart | Storybook iframe | Visual match |
| ReservationCard renders | Price breakdown, dates, Reserve button | Storybook iframe | Visual match |
| Heart toggle | aria-pressed changes, callback fires | Play function with fn() | Test passes |
| Reserve click | onReserve callback fires | Play function with fn() | Test passes |
| Gradient button | Uses --gradient-card-1 | Computed style | Visual match |
| Type checks | No TS errors | `pnpm typecheck` | Pass |
| Token guard | No primitive leaks | `pnpm ds:guard` | Pass |
| ai:check | Component rules | `pnpm ai:check ListingCard`, `pnpm ai:check ReservationCard` | Pass |
| ai:verify | Stories render + play | `pnpm ai:verify ListingCard`, `pnpm ai:verify ReservationCard` | Pass |

## 11. User review

- User decisions: Two separate components, use Button for Reserve, one text-secondary token
- Approved revision: pending
- Remaining before implementation: approval
