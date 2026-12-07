---
kind: component
component: Tabs
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=322-2358
facts_complete: true
open_questions: 0
---

# Tabs Component Extension - Icon Support

## Purpose
Extend the existing `Tabs` component to support optional icons above tab labels, matching the Figma Service tab design (node 322:2358).

## Design Source
- Figma node: 322:2358 (Service tab)
- Base size: 60×93px per tab
- 3 states: Default, Hover, Selected

## Extension to Existing Tabs

### New Prop
Add optional `icon` property to `TabItem`:
```ts
interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  icon?: ReactNode;  // NEW - optional icon above label
  disabled?: boolean;
}
```

### Structure (when icon is provided)
```
Tab Button
├── Icon container (62×62px, rounded-12px, white bg)
│   └── Icon (48×48px)
└── Label (16pt text)
```

### States

#### Default
- Icon container: white background (`--color-surface-raised`)
- Label: white text (`--color-on-primary`), 16pt Regular
- Drop shadow: 0px 0px 2px rgba(0,0,0,0.25)

#### Hover
- Icon container: background #FCEDED → use `--color-accent-01` (#F6D7DF, close match)
- Label: white text
- Drop shadow: same as Default

#### Selected
- Icon container: background rgba(241,164,164,0.2) → needs new token `--color-selected-soft`
- Icon border: #C72D65 → use `--color-accent-02` (#D03660, close match)
- Label: white text, 16pt Semibold

## Color Mapping

| Figma Color | Role | Token Mapping | Notes |
|---|---|---|---|
| #FFFFFF | Icon container bg (Default) | `--color-surface-raised` | Exact match |
| #FCEDED | Icon container bg (Hover) | `--color-accent-01` (#F6D7DF) | Close match, 2% difference |
| rgba(241,164,164,0.2) | Icon container bg (Selected) | **New token needed** | `--color-selected-soft` |
| #C72D65 | Icon border (Selected) | `--color-accent-02` (#D03660) | Close match, 3% difference |
| #FFFFFF | Label text | `--color-on-primary` | Exact match |

## Usage Example
```tsx
<Tabs
  items={[
    { 
      id: "all", 
      label: "All", 
      icon: <img src={imageUrl("icon-all")} alt="" />,
      content: null 
    },
    { 
      id: "homes", 
      label: "Homes", 
      icon: <img src={imageUrl("icon-home")} alt="" />,
      content: null 
    },
    // ... more tabs
  ]}
  defaultTab="all"
/>
```

## Icon Assets
Available in `my-assets/icons/`:
- `Icon_All.png`
- `Icon_Home.png`
- `Icon_Hotels.png`
- `Icon_Experiences.png`
- `Icon_Services.png`

## Questions

| ID | Question | Options | Impact | Student Answer |
|---|---|---|---|---|
| Q-01 | Color for Selected state background rgba(241,164,164,0.2) | A) Add new token `--color-selected-soft` B) Use `--color-accent-01` with opacity C) Keep as inline rgba value | Affects theme consistency | **A) Add new token** |

## Implementation Notes
- Icon is optional - tabs without icons render as before (backward compatible)
- Icon container only renders when `icon` prop is provided
- Keyboard behavior unchanged (arrow keys, tab focus)
- Icon size: 48×48px in 62×62px container with 12px border radius

## Checklist
- [ ] Resolve Q-01 (Selected background color token)
- [ ] Confirm icon prop accepts `<img>` or other ReactNode
- [ ] Confirm backward compatibility (tabs without icons work as before)
- [ ] Update Tabs component code
- [ ] Update Tabs CSS for icon layout
- [ ] Update Home page to use icons in hero tabs
