---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=239-2831
facts_complete: true
open_questions: 0
---

# Navigation — Component Plan

## 1. Request and rules

- Requested work: Build the Navigation bar from Figma node 239:2831 (1440×81)
- Figma file · node · read time: A55ar73zo2RFE6QUOLX8Ad · 239:2831 · 2026-12-05 15:55
- Target code · token version: src/components/Navigation/ · src/tokens/tokens.css (current)

## 2. Role and AI interpretation

| Item | Confirmed facts (source) | AI interpretation | User decision |
|---|---|---|---|
| Part role | Top bar of the page, 1440×81px, white bg, bottom border (Figma) | Site header/navigation bar with logo, search pill, and user controls | Settled |
| Clickable areas | Drop down has search icon (imgGroup2); Login has globe button and menu button (Figma code) | Search pill opens search; globe toggles language; menu opens profile dropdown | Behavior not confirmed — display-only for now |
| Click/selection behavior | Not specified in Figma | Display-only until page plan defines behavior | User to confirm when building page |
| Keyboard · focus | Not specified in Figma | Tab order: search pill → globe button → menu button (left to right) | User to confirm |
| disabled behavior | Not in Figma | No disabled state in this variant | — |

## 3. Existing components and change scope

- No existing Navigation component in the kit
- New component needed: src/components/Navigation/Navigation.tsx, .css, .stories.tsx, index.ts
- No existing consumers to affect

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo (I239:2831;8:227) | unknown | none confirmed | Navigation (239:2831) | none — plain `<img>` for the Airbnb logo image | confirmed |
| Drop down (I239:2831;27:9260) | unknown | none confirmed | Navigation (239:2831) | none — built inside this part from Figma design (search pill: "Anywhere" / "Any week" / "Add guests" + search icon) | confirmed |
| Login (I239:2831;8:194) | unknown | none confirmed | Navigation (239:2831) | IconButton × 2 { globe label="Globe", menu label="Menu" } — built inside this part from Figma SVGs | confirmed |

- Logo is a raster image (PNG), rendered as `<img>` — not a kit component.
- Drop down is the compact search pill (not the full Hero SearchBar). It has 3 text fields, 2 separator icons, and 1 search icon.
- Login contains two clickable icon buttons (globe + hamburger/menu) built from Figma SVG assets inside the Navigation component.

## 5. Figma states and sizes

| Figma node ID / combination | Read basis | Event or persistent state | Applied area | Different from base | Icons | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 239:2831 Navigation · 1440×81 · base | facts file | persistent (default render) | root | — | yes (see §7) | root element | yes |

- Only one variant (base) is in scope.
- Focus ring: not specified in Figma — needs user confirmation when building page.
- Figma states not read: hover, active, focus for search pill and buttons (not in this variant).

## 6. Colors, alpha, token mapping

| Element / state | Figma value / variable | primitive | semantic / role | CSS value | Value·role match | Notes |
|---|---|---|---|---|---|---|
| root background | #FFFFFF / Shade 01 | --color-shade-01 | --color-bg | #FFFFFF | ✓ | |
| root border | #DDDDDD / Neutral 03 | --color-neutral-03 | --color-border | #DDDDDD | ✓ | |
| Drop down background | #FFFFFF / Shade 01 | --color-shade-01 | --color-surface-raised | #FFFFFF | ✓ | |
| Drop down border | #EBEBEB / Neutral 02 | --color-neutral-02 | **needs mapping** | #EBEBEB | ✗ | No semantic token for this border — propose --color-border-subtle or use --color-neutral-02 directly |
| "Anywhere" / "Any week" text | #222222 / Shade 02 | --color-shade-02 | --color-text | #222222 | ✓ | |
| "Add guests" text | #5E5E5E / Neutral 08 | --color-neutral-08 | --color-text-secondary | **value change** | ⚠ | Current --color-text-secondary → --color-neutral-07 (#717171). User chose to map to --color-text-secondary; requires updating the token to → --color-neutral-08 (#5E5E5E) |
| Drop down shadow | 0px 4px 2px rgba(0,0,0,0.04) | — | — | same | — | Close to --shadow-sm (0 1px 2px rgba(0,0,0,.06)); use Figma value as-is |
| Drop down radius | 500px (pill) | — | --radius-full | 9999px | ✓ | |

- Component fill vs parent background: root bg is #FFFFFF (opaque white), separate from any page background.
- Token change needed: --color-text-secondary should point to --color-neutral-08 (#5E5E5E) instead of --color-neutral-07 (#717171). This affects all components that use --color-text-secondary.

## 7. Icons and assets

| Asset / Figma node | Source | Size · color · stroke | Appears in | Confirmed |
|---|---|---|---|---|
| imgLogo | PNG raster image | 102×32 | base | yes — logo image |
| imgLine1 | SVG (separator, rotated 90°) | 24×1 | base — between "Anywhere" and "Any week" | needs SVG verification |
| imgLine2 | SVG (separator, rotated 90°) | 24×1 | base — between "Any week" and "Add guests" | needs SVG verification |
| imgGroup2 | SVG (search icon) | 32×32 | base — search button in Drop down | needs SVG verification |
| imgFrame17 | SVG (globe icon part) | 14×8 | base — inside Login globe button | needs SVG verification |
| imgGroup3 | SVG (globe icon part) | 30×30 | base — inside Login globe button | needs SVG verification |
| imgGroup5, imgGroup6 | SVG (globe mask layers) | various | base — globe icon detail | needs SVG verification |
| imgEllipse8, imgEllipse11, imgEllipse12 | SVG (globe icon detail) | various | base — globe icon detail | needs SVG verification |
| imgEllipse11, imgEllipse12 | SVG (menu icon dots) | 16×16, 6×16 | base — hamburger/menu icon | needs SVG verification |
| imgLine8 | SVG (menu icon line) | various | base — menu icon detail | needs SVG verification |

- All SVGs must be downloaded from Figma localhost URLs while Figma is open and verified before implementation.
- Profile avatar (imgEllipse8 area inside Login) may be a user-specific image, not a static icon.

## 8. Public API

| prop / event | Basis | Default · allowed | Real behavior | Keyboard · disabled | User confirmed |
|---|---|---|---|---|---|
| (none yet) | Display-only for now | — | Renders the navigation bar | — | not yet |

- No props until page integration defines callbacks (search, globe click, menu click).

## 9. Q&A

| ID | Open item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Color #5E5E5E → --color-text-secondary requires changing the token from #717171 to #5E5E5E. Affects all components using this token. | Update token (chosen) / Keep current #717171 / Create new token | Use --color-text-secondary | resolved — update token |
| Q-02 | 13pt text styles (Body Copy/13pt Semibold, 13pt Regular) have no font tokens yet. Current tokens start at 12pt. | Create 13pt tokens / Use 14pt tokens / Use raw CSS | Use raw CSS values matching Figma (13px SF Pro Semibold/Regular) — typography defaults stay unchanged per work-card rules | resolved — raw CSS |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Base state vs canvas bg | White bar, #DDDDDD bottom border, 1440×81 | computed style / screenshot | |
| Drop down pill | Rounded pill, shadow, 3 text fields + search icon | DOM / screenshot vs Figma | |
| Login area | Globe icon + menu icon, clickable buttons | DOM / screenshot | |
| Colors match tokens | All colors resolve to semantic tokens | computed style check | |
| Nested parts identity | Each IconButton renders its own data-testid | ai:verify DOM check | |
| Commands | — | `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard` | |

## 11. User review

- User decisions so far:
  - Nested parts: SearchBar (Drop down) + Login area (2 IconButtons) + Logo image
  - Part name: Navigation
  - Color #5E5E5E: use --color-text-secondary (update token from #717171 to #5E5E5E)
- Approved revision: —
- Conditions before implementation: Q-02 resolved (13pt font tokens), SVG assets verified
