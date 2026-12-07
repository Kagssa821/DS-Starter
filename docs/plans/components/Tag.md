---
kind: component
component: Tag
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=322-2358
facts_complete: true
open_questions: 0
---

# Tag Component - Selectable State

## Purpose
Add a selectable/clickable state to the Tag component for use as filter buttons in neighborhood sections (Hotels, Motel, Guesthouse, Resort).

## Changes

### New Props
- `selectable?: boolean` - Makes the tag clickable with toggle behavior
- `selected?: boolean` - Controlled selected state
- `onSelect?: (selected: boolean) => void` - Callback when selection changes

### Styling
- **Default**: Current neutral tone styling
- **Hover**: Background #F6D7DF (light pink)
- **Selected**: Background #F6475F (primary pink), text #FFFFFF (white)

### Behavior
- When `selectable` is true, the tag becomes a toggle button
- Clicking toggles the selected state
- Keyboard accessible (Enter/Space to toggle)
- Uses `role="button"` and `aria-pressed` for accessibility

## Usage Example
```tsx
<Tag selectable selected={true}>Hotels</Tag>
<Tag selectable>Motel</Tag>
<Tag selectable>Guesthouse</Tag>
<Tag selectable>Resort</Tag>
```

## Color Mapping
| State | Background | Text |
|---|---|---|
| Default | var(--color-surface-raised) | var(--color-text) |
| Hover | #F6D7DF | var(--color-text) |
| Selected | #F6475F | #FFFFFF |

## Checklist
- [ ] Add selectable, selected, onSelect props
- [ ] Add hover style (#F6D7DF)
- [ ] Add selected style (#F6475F bg, #FFFFFF text)
- [ ] Add keyboard support (Enter/Space)
- [ ] Add ARIA attributes (role, aria-pressed)
- [ ] Update HomePage to use selectable tags
