# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress

- Shared component refactor (approved plan, scripts untouched): all four pages
  compose src/components/PageLayout.vue (full two-panel shell, slots for card
  content), which wraps WelcomePanel.vue and BrandHeader.vue. AuthForm.vue
  (email/password/toggle/errors/button) and DemoAccount.vue (demo note) are
  shared; they keep the exact element IDs so js/login.js and js/admin.js (kept
  separate on purpose, per decision) still own the behavior. Role constants and
  localStorage helpers moved to src/lib/app-config.js (ROLE_LABELS, SAVE/GET).
  Pages now only carry unique copy: src/App.vue, src/Index.vue, src/Admin.vue,
  src/AdminHome.vue (23-62 lines each, no scoped styles left).
- Design tokens now complete in src/style.css: added --color-brand-deep
  (#6e1428), --color-brand-light (#c44c55), --color-surface (#ffffff);
  css/login.css has zero hardcoded hex values (the welcome-panel gradient uses
  the tokens). .role-note styles moved from Index.vue/AdminHome.vue scoped
  styles into css/login.css. Demo toggle labels in the components must stay in
  sync with js/*.js textContent swaps (noted in component comments).
- Verified: npx playwright test 22/22 pass; npx vite build clean.
- The theme-color meta in the HTML heads stays hardcoded (#f8f5f2): HTML
  cannot read CSS variables. Acknowledged: tests/check also verify Mockups
  structure (docs/mockups).
- Documentation updates (README, dev-environment.md).

## Open questions

- None.

## Rejected proposals

- 2025-01-17: Leave skills non-compliant - Refused; skills were updated to follow all 5 project specifications.
