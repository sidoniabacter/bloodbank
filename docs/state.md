# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress

- Sign-up and recovery pages (2026-12-04 session): signup.html,
  signup-success.html, recovery.html, recovery-sent.html render
  src/Signup.vue, SignupSuccess.vue, Recovery.vue, RecoverySent.vue (entries
  src/signup.js etc.), with Romanian copy from the mockups. Forms bind with
  v-model, validate natively, and hand the typed e-mail to their success page
  through src/lib/demo-flow.js (sessionStorage, display only). The success
  pages fall back to nume@exemplu.ro on direct visits. One shared stylesheet
  css/signup-recovery.css serves all four pages. login.html now links to
  signup.html and recovery.html (the previous placeholder hrefs).
- Verified 2026-12-04: yarn build green (4 new bundles); 5 new Playwright
  tests in tests/signup-recovery.spec.js; screenshots of all four pages at
  375 px and 1280 px compared against the mockups; bin/check green with the
  6 pre-existing warnings.
- Prototype app page (2026-12-04 session): app.html renders
  src/AppScreens.vue (entry src/app.js, stylesheet css/app.css), where a
  screen menu switches three mockup screens — src/views/DonorRequests.vue,
  PatientCreateRequest.vue, AdminRequests.vue — with v-if (no Router). Each
  screen keeps its own demo data in refs: state survives screen switching but
  is per-screen, not shared between screens.
- Reusable app components with props/emits: ScreenMenu, StatusBadge,
  RequestCard, RequestRow, EmptyState in src/components/.
- AuthForm.vue fields now bind with v-model (emailTyped/passwordTyped refs
  feeding the live preview). js/login.js and js/admin.js stay untouched and
  still own submit, validation, and toggles; the refs are display-only.
- New specs: docs/specs/donor-matched-requests.md,
  patient-create-request.md, admin-requests-panel.md.
- vite.config.js gained an "app" build input; index.html (Index.vue) links to
  app.html with "Open the app".
- Verified 2026-12-04: yarn build green (app bundle 15.57 kB); Playwright
  33/33 (22 old + 11 new in tests/app-screens.spec.js); bin/check green with
  the same 6 pre-existing warnings; app.html screenshotted at 375 px and
  1280 px in the container and both layouts read well.
- Still owed by the owner: copy the drafted decisions entry (app screens +
  v-model) into docs/decisions.md, write the ai-log entry, and a visual pass
  over the patient and admin screens at both widths (only the donor screen
  was screenshotted).

## Open questions

- None.

## Rejected proposals

- 2025-01-17: Leave skills non-compliant - Refused; skills were updated to follow all 5 project specifications.
