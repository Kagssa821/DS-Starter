---
kind: component
component: SearchBar
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=239-2833
facts_complete: true
open_questions: 0
---

# SearchBar

## 1. Request

- Build a new SearchBar component from the Figma "Expanded Stays Navigation" variant (node 239:2833).
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file: Airbnb UI Kit, node 239:2833, read 2026-12-05
- Facts file: `node_modules/.cache/ds-figma/facts-A55ar73zo2RFE6QUOLX8Ad-239-2833.md`

### Deviations from Figma (confirmed by user)

| Figma shows | Spec says | User chose |
|---|---|---|
| "Who" (4th field label) | "How many guest" | Spec: "How many guest" |
| Two separate fields: "Check-in" + "Check-out" | One combined field: "Check-in & out" | Spec: one combined field |
| 4 fields total | 3 fields total | 3 fields (Where / Check-in & out / How many guest) |
| Search button triggers action | Display-only | Display-only |

## 2. Role and interpretation

| Item | Facts | AI interpretation | User decision |
|---|---|---|---|
| Purpose | Pill-shaped search bar with 3 fields + search button | Hero section search widget on Home page | Confirmed |
| Clickable areas | Fields and button are display-only | No interaction for now | Confirmed (display-only) |
| Keyboard | N/A (display-only) | No keyboard behavior needed | Confirmed |

## 3. Structure

- Root: `ds-search-bar` — white background, border #D3D3D3, fully rounded (border-radius: 500px), horizontal flex, gap 0
- 3 field sections, each with:
  - Label: 12px semibold (weight 590), color #222222 (--color-text)
  - Placeholder: 14px regular (weight 400), color #717171 (--color-text-secondary)
  - Padding: 24px horizontal, 14px vertical
  - Gap between label and placeholder: 4px
- 2 vertical line separators between fields (SVG from Figma: imgLine11, 25px, rotated 90°)
- Search button: 48×48 circular, contains magnifying glass icon (imgGroup4 SVG)

Files to create:
- `src/components/SearchBar/SearchBar.tsx`
- `src/components/SearchBar/SearchBar.css`
- `src/components/SearchBar/SearchBar.stories.tsx`
- `src/components/SearchBar/index.ts`

## 4. Nested parts

No nested component instances. The search icon SVG is drawn inside this component from the Figma SVG asset (imgGroup4). The separator lines are drawn inside this component from the Figma SVG asset (imgLine11).

## 5. States

| State | Implementation | Notes |
|---|---|---|
| Default | All fields show label + placeholder text | Only state (display-only) |

No interactive states — user confirmed display-only.

## 6. Tokens

| Element | Figma value | Token | Match |
|---|---|---|---|
| Root border | #D3D3D3 | --color-neutral-04 | Needs verification — not --color-border (#DDDDDD) |
| Field label text | #222222 | --color-text | ✓ |
| Field placeholder text | #717171 | --color-text-secondary | ✓ |
| Field background | white | --color-surface-raised | ✓ |
| Search button background | Gradient (Primary 02 #FF385C family) | Custom CSS gradient | Needs Figma gradient values |
| Separator line | From SVG asset | inline SVG | ✓ |

Font: SF Pro 12pt Semibold (labels), SF Pro 14pt Regular (placeholders) — maps to --font-sans family.

## 7. Icons

| Icon | Source | Size | Notes |
|---|---|---|---|
| Search (magnifying glass) | imgGroup4 from Figma | 48×48 container | In search button |
| Separator (vertical line) | imgLine11 from Figma | 25px, rotated 90° | Between fields |

## 8. Public API

| Prop | Type | Default | Behavior |
|---|---|---|---|
| whereLabel | string | "Where" | First field label |
| wherePlaceholder | string | "Search destinations" | First field placeholder |
| datesLabel | string | "Check-in & out" | Second field label |
| datesPlaceholder | string | "Add dates" | Second field placeholder |
| guestsLabel | string | "How many guest" | Third field label |
| guestsPlaceholder | string | "Add guests" | Third field placeholder |
| className | string | — | Additional CSS class |
| ref | Ref<HTMLDivElement> | — | Forwarded ref |

Root: `data-testid="ds-search-bar"`, CSS class `ds-search-bar`.

## 9. Q&A

| ID | Question | Choices | Answer | Status |
|---|---|---|---|---|
| Q-01 | Guest field label: "Who" (Figma) vs "How many guest" (spec) | Figma / Spec | Spec: "How many guest" (chosen in chat) | Resolved |
| Q-02 | Date fields: two separate (Figma) vs one combined (spec) | Figma / Spec | Spec: one combined "Check-in & out" (chosen in chat) | Resolved |
| Q-03 | Search button behavior | Clickable / Display-only | Display-only (chosen in chat) | Resolved |

## 10. Verification

| Check | Method | Status |
|---|---|---|
| ai:check | `pnpm ai:check SearchBar` | To run after approval |
| ai:verify | `pnpm ai:verify SearchBar` | To run after approval |
| typecheck | `pnpm typecheck` | To run after approval |
| ds:guard | `pnpm ds:guard` | To run after approval |
| Visual comparison | Compare rendered output to Figma screenshot | To run after build |
