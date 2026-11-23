# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress

- Per-page stylesheets (2026-11-23 session): css/index.css, css/login.css,
  css/admin-login.css, css/admin-home.css — each linked only by its own HTML
  page. The four files are complete copies (all pages render the same shared
  components), so a shared visual change must be edited in all four or the
  pages drift apart; only colors and fonts stay centralized in src/style.css
  tokens. Each file has a header comment warning about this.
- Documentation comments (2026-11-23 session): js/login.js carries per-function
  comments, mirrored word-for-word in js/admin.js (the files mirror each other
  on purpose, per decision). src/lib/app-config.js, src/style.css, and the
  before-fields slot in AuthForm.vue are documented too.
- Still true and easy to break: Demo toggle labels in the components must stay
  in sync with js/*.js textContent swaps (noted in component comments). The
  theme-color meta in the HTML heads stays hardcoded (#f8f5f2): HTML cannot
  read CSS variables.
- Verified after each change: npx playwright test 22/22 pass; bin/check green
  (6 pre-existing warnings). No visual browser check was done in this session.
- The user still owes one docs/decisions.md entry (drafted in chat): the
  separate-stylesheet-per-page decision — that file is never written by the
  agent.

## Open questions

- None.

## Rejected proposals

- 2025-01-17: Leave skills non-compliant - Refused; skills were updated to follow all 5 project specifications.
