---
kind: tokens
revision: 1
status: approved
source_url: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: b1a78939cc84b3ae434f5d35aa492420d06b46bcf9f92518b76bea5bfb610f45
content_hash: 931d33ec60b500a74eb4b5b85ef0c0336134a672071793dcb50965806e196fec
open_questions: 0
---
# Color Role Proposal — Airbnb UI Kit

Color·text plan uses only the header fields from the template. `source_url` is the imported Figma node.

Typography keeps the starter defaults. No typography plan needed unless you choose to change them.

Figma file: Airbnb UI Kit (Community), node 245:3518, imported 2026-11-19.
20 colors imported. 3 gradients were not sent by Figma (Gradient 01/02/03).

All mappings below are AI proposals — no semantic roles were declared in Figma.

<!-- token-mappings:start -->
| Role | Primitive | Figma Node | Value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | White background — standard for Airbnb's clean layout |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Subtle gray for cards and section backgrounds |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | White for elevated elements above gray surfaces |
| border | neutral-03 | 245:3518 | #DDDDDD | Subtle content dividers |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | Visible borders for focus and interactive states |
| text | shade-02 | 245:3518 | #222222 | Near-black for readable primary text |
| text-secondary | neutral-07 | 245:3518 | #717171 | Medium gray for supporting and caption text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Light gray for disabled-state text |
| primary | primary-02 | 245:3518 | #FF385C | Airbnb's iconic Rausch brand color |
| primary-hover | primary-01 | 245:3518 | #F6475F | Slightly darker shade for hover feedback |
| primary-active | accent-02 | 245:3518 | #D03660 | Deepest pink for pressed/active state |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text/icons on primary background |
| danger | error-02 | 245:3518 | #C13515 | Figma's declared error color for destructive actions |
| success | discounts | 245:3518 | #008A05 | Green from Figma's discount/positive color |
| warning | primary-01 | 245:3518 | #F6475F | No amber in palette; warm red signals caution (shared with primary-hover — warm tone serves double duty until a dedicated amber is added) |
| info | link | 245:3518 | #004CC4 | Figma's link blue for informational context |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 3.51:1 | warning |
| warning | surface | 3.28:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Review

- Q: Use the AI-proposed role mappings above? → A: Use these roles (AI proposal, chosen in chat)
- Student answers are recorded as `Q: … → A: … (AI proposal, chosen in chat)`.
- Run `pnpm ds:apply-token-plan --prepare` to build the contrast table and hashes (do not approve at this stage).
- After prepare, summarize the role→color mapping in chat and ask "Approve revision N" / "Change something".
- Only after the student approves, set `status: approved` and run `pnpm ds:apply-token-plan`.
- Content changes after approval require a new revision and re-review.
