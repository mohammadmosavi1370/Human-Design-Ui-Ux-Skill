# Domain Playbook: Web Design, UI/UX & Dashboards

## Architecture First
1. Clarify primary user task, information architecture, and key user flow before styling.
2. Desktop baseline `1440px`; fluid responsive down to `390px` mobile.
3. Top bar: 1 clean row, 3 zones (`Brand` — `4–5 single-line nav links` — `1 primary action`).
4. Dashboards: sidebar or clean workspace tabs, flat `1px` hairline surfaces, high-density tables with `tabular-nums`, search/filter controls, and **no fake metrics or nested card sandwiches**.

## Mandatory State Completeness
Every view involving data or async calls must implement:
- Populated state · Loading skeleton · Empty state (with action) · Error state (actionable retry).
- Visible keyboard focus (`focus-visible`), `>= 40px` touch targets (`44px` mobile), `prefers-reduced-motion`.
- Real working handlers on every control (no dead buttons or decorative bells).

## Persian / RTL Web Rules
- `lang="fa" dir="rtl"`, native Persian font (`Vazirmatn` or licensed equivalent), ZWNJ preservation, isolated LTR spans for code/HEX/URLs/emails, mirrored directional arrows only.
