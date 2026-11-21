# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress

- Vue integration (inverted mapping per user request): login.html renders
  src/App.vue (login page) via src/login.js; index.html renders src/Index.vue
  (home page) via src/index.js. Login validation stays in js/login.js.
- Design tokens centralized: colors and fonts live in the @theme static block
  of src/style.css (text-brand, bg-brand, font-display, ...); css/login.css
  references them via var(--color-*, --font-*). No hardcoded hex values left
  there except the welcome-panel gradient endpoints (#6e1428, #c44c55).
- Acknowledged: tests/check also verify Mockups structure (docs/mockups).
- Documentation updates (README, dev-environment.md).

## Open questions

- None.

## Rejected proposals

- 2025-01-17: Leave skills non-compliant - Refused; skills were updated to follow all 5 project specifications.
