---
kind: component
component: PhotoGallery
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=340-6330&m=dev
facts_complete: true
open_questions: 0
---

# PhotoGallery — Component Plan

## 1. Request and rules

- Request: Build a PhotoGallery component from Figma node 340:6330 for the Listing Detail page Photos section.
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · cache: A55ar73zo2RFE6QUOLX8Ad · 340:6330 · cached (0 Figma calls)
- Target code / tokens: `src/tokens/tokens.css` (current)

## 2. Role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: "Service Icon/Photo Gallery" — a 1-large + 4-small photo grid with a "Show all" button | Display component showing up to 5 listing photos in a grid layout | Confirmed |
| Clickable areas | Figma: image containers are `<div>` placeholders; "Show all" is a `<button>` | Images are display-only; "Show all" button is presentational | Confirmed: nothing, just shows it |
| Click / select behavior | Figma: no interaction states read | No click behavior — images and button are decorative | Confirmed |
| Keyboard / focus | Figma: button is focusable | "Show all" is a native `<button>` so it gets Tab/focus naturally; images are `<img>` (not focusable) | Confirmed |
| Disabled behavior | Figma: no disabled state | Not applicable | Confirmed |

## 3. Existing components and change scope

- Same-role existing component: none — no photo gallery exists in the kit
- Existing props/stories: N/A
- Reason for new component: spec requires a 1+4 photo grid unique to the Listing Detail page
- Files to create: `src/components/PhotoGallery/PhotoGallery.tsx`, `PhotoGallery.css`, `PhotoGallery.stories.tsx`, `index.ts`
- Affected existing consumers: none (new component)

## 4. Nested parts

No nested Figma instances that map to kit components. The "Show all" button is a custom styled `<button>` inside this component (its Figma style — bg #F2F2F2, rounded 9px, with gallery icon — does not match any existing Button variant). The gallery icon SVG is drawn inside this part from the Figma SVG asset.

- Confirmed absence of nested instances: no Figma component instances found inside node 340:6330

## 5. Figma states and sizes

| Figma node / combo | Read basis | Event or persistent state | Applied area | Values different from base | Icons | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 340:6330 · base | facts file · 1280×567 | persistent (display only) | entire component | — | gallery icon in "Show all" button | `ds-photo-gallery` root | ✓ |

- Focus ring: native `:focus-visible` on the "Show all" `<button>` only (outline: 2px solid var(--color-primary), offset 2px — matches Button pattern)
- Figma states not present: no hover/active/disabled/selected states were read
- No failed/truncated reads

## 6. Colors, alpha and design tokens

| Element / state | Figma value · alpha / variable ID | primitive | semantic / role | CSS value | Value·role match | Notes |
|---|---|---|---|---|---|---|
| Image placeholder bg | rgba(34,34,34,0.1) | shade-02 at 10% | — | `rgb(34 34 34 / 0.1)` | no semantic match | Placeholder behind real `<img>`; visible only while image loads |
| "Show all" button bg | #F2F2F2 · fills-vibrant-tertiary | fills---vibrant-tertiary (#F2F2F2) | — | `var(--color-fills-vibrant-use-plus-lighter-darker-tertiary)` | primitive used directly | No semantic token for this value; used as-is for button background |
| "Show all" text/icon | #222222 | shade-02 | --color-text | `var(--color-text)` | ✓ | Exact match |

- Image placeholder fill vs parent: the rgba(34,34,34,0.1) is the image container background, visible only when no image is loaded. Real images cover it via `object-fit: cover`.
- Button bg uses a primitive directly because no semantic token maps to #F2F2F2. This is acceptable — the button is a custom element within this component.
- No new tokens needed.

## 7. Source icons and assets

| Asset / Figma node | Source | Size · color · stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Gallery icon (imgContainer) | Figma SVG downloaded from local asset server | 18×18px · fill #222222 · no stroke | base variant · "Show all" button | ✓ |

- The SVG is a 3×3 grid of circles (photo gallery icon). It will be embedded as inline SVG in JSX, preserving original geometry and fill color.
- Fill color #222222 = `var(--color-text)` → monochrome, approved for currentColor usage.

## 8. Public API

| prop / event | Reason | Default · allowed | Real behavior | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `images: string[]` | Photo sources to display | `[]` · array of image URLs/srcs | Renders up to 5 images in the grid layout | — | ✓ |
| `onShowAll?: () => void` | Optional callback for "Show all" button | `undefined` | Calls callback on click; button hidden if not provided | native button keyboard | ✓ |
| `className?: string` | Additional CSS class | `undefined` | Appended to root element | — | ✓ |
| HTML div attributes | Standard passthrough via `...rest` | — | Spread on root element | — | ✓ |

- Layout: images[0] = large left; images[1-4] = right column (2×2). If fewer than 5 images, empty slots are hidden.
- "Show all" button: positioned at bottom-right of the gallery, always visible when `onShowAll` is provided. Text: "Show all".

## 9. Q&A and user decisions

| ID | Item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | What happens when "Show all" is clicked? | Nothing (decorative) / Opens modal / Calls callback | → A: Nothing, just shows it (chosen in chat) | resolved |
| Q-02 | Should individual photos be clickable? | No (display-only) / Yes (clickable) | → A: No, just shows them (chosen in chat) | resolved |
| Q-03 | What if fewer than 5 images are provided? | Show only given images / Show gray placeholders | → A: Show only the images given (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state with 5 images | 1 large left + 4 small right grid, "Show all" button at bottom-right | Storybook render + computed style | ai:verify pass |
| Fewer than 5 images | Layout adjusts, empty slots hidden | Storybook story with 1, 3, 5 images | ai:verify pass |
| "Show all" button | Visible with gallery icon + "Show all" text, bg #F2F2F2, rounded corners | Storybook render + computed style | ai:verify pass |
| Gallery icon | 18×18px grid icon, fill matches --color-text | DOM inspection | ai:verify pass |
| Focus / keyboard | Tab reaches "Show all" button; focus-visible ring visible | Tab in Storybook | ai:verify pass |
| No images | Empty gallery or minimal container | Storybook story with 0 images | ai:verify pass |
| Common checks | typecheck, ds:guard, ai:check | `pnpm ai:check PhotoGallery && pnpm ai:verify PhotoGallery && pnpm typecheck && pnpm ds:guard` | all pass |

## 11. User review

- User decisions on PhotoGallery:
  - "Show all" button: decorative, nothing happens
  - Photos: display-only, not clickable
  - Image count: show only given images, no placeholders
- Approved revision: —
- Remaining before implementation: approval
