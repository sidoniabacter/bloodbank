# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress

- GitHub Pages Safe Browsing warning (2026-12-04): latest Pages deployment
  succeeded (run 6). Added a visible demo-only notice to both login pages and
  focused tests (23 passed; production build passed). These changes are local;
  Google Safe Browsing still needs to reassess the deployed site.
- Phone screens for the 6 desktop-only gap screens (2026-12-02 session): 6
  phone screens (390x844, newest convention) appended in a row below all
  existing content (captions y 22970, frames y 23000, x 100/760/1420/2080/
  2740/3400) — Pacient INCHIDERE CERERE confirmare (dialog card, stacked
  buttons), Pacient CERERE INCHISA (closed badge, full progress, activity box,
  Publică din nou), Admin UTILIZATORI panou de acțiuni (user list + bottom
  sheet on warn-yellow with role select and Șterge/Anulează), Admin CERERI
  confirmare închidere (#REQ-103 dialog), Creare cont CONT CREAT and Resetare
  parola LINK TRIMIS (auth chrome cloned from the SMALL sign-up/recovery
  phones, green success box with ✓, brand CTA). Captions follow the
  "PHONE · <role> / <screen>" pattern. Append-only, verified against the
  pre-write backup (183 elements added, 0 old elements modified, 0 overlaps,
  unique ids/indices/seeds). Backup kept at
  docs/mockups/blood_bank.backup-2026-12-02-phone-gap-screens.excalidraw.
  Uncommitted; awaiting the user's visual check in Excalidraw. A decisions.md
  draft for this addition is in chat, not yet written by the user.
- Gap-filling mockups, suggestions 1-8 (2026-11-30 session, third task): 12
  screens appended below all existing content (rows y 13900-21700, x 100 and
  1900/2000) — Donator PROFIL (large+phone), Pacient INCHIDERE CERERE
  (confirmation dialog + closed state, large), Pacient EDITARE CERERE
  (large+phone, form prefilled), Resetare parola LINK TRIMIS (large), Creare
  cont CONT CREAT (large), Donator CERERI POTRIVITE fără rezultate
  (large+phone), Admin UTILIZATORI panou de acțiuni (large), Admin CERERI
  confirmare închidere (large). Each is a full clone of an existing screen
  with text edits; append-only verified against the pre-write backup (delta
  564, 0 old elements modified, 0 overlaps with old screens, content
  spot-checks passed). The user reviewed and approved them (2026-11-30).
- Playwright tests run in the Docker container (2026-11-30 session): system
  chromium baked into the image (`apk add --no-cache chromium` in
  .docker/Dockerfile, Option A — Playwright's downloaded Chromium targets
  glibc and cannot run on musl Alpine); CHROMIUM_EXECUTABLE_PATH in
  compose.yaml points playwright.config.js at /usr/bin/chromium-browser;
  bin/check now runs `docker compose exec -T app yarn test` instead of npm on
  the host. Adding the container browser exposed a real app gap: system
  Chromium requests /favicon.ico, which 404'd (console error → all 22 tests
  failed); fixed with a new root favicon.svg (brand heart-pulse) linked from
  all 4 HTML heads. Uncommitted: .docker/Dockerfile, compose.yaml,
  playwright.config.js, bin/check, favicon.svg, the 4 HTML files,
  docs/testing.md, docs/dev-environment.md, this file. Verified: container
  yarn test 22/22, bin/check green (6 pre-existing warnings), yarn build
  emits the fingerprinted favicon in dist/assets/. A decisions.md draft for
  the container-test move is in chat, not yet written by the user.
- Admin "vizualizare grupe de sange" mockups (2026-11-30 session, second task):
  4 screens appended to the right of the existing sets — LARGE matrix at
  (3948,-739), LARGE with group A+ selected (row highlighted, detail panel) at
  (5508,-739), PHONE 390x844 card list ("Poate dona către" per group) at
  (3948,300), PHONE with the A+ card expanded at (5508,300). Compatibility
  data (donate-to): O-→all 8, O+→O+,A+,B+,AB+; A-→A-,A+,AB-,AB+; A+→A+,AB+;
  B-→B-,B+,AB-,AB+; B+→B+,AB+; AB-→AB-,AB+; AB+→AB+ (27 checks). Desktop
  chrome cloned from the admin panou frame (-1064,-747); phone chrome from the
  admin panou phone (-2545,9287). Append-only verified against the pre-write
  backup: delta 466 elements, 0 old elements modified, 0 overlaps, matrix
  geometry-checked (27/27 cells correct), captions present. Uncommitted;
  the user reviewed and approved these screens afterwards.
- Phone mockups for "Grupa de sange" (2026-11-30 session): 3 phone screens
  (390x844) appended below the desktop sets in the right column (row at
  y≈-2940, x 5677/7279/8883, captions "PHONE · Pacient, Apartinator / ...") —
  view A+, dropdown open (clean 8-group list, O+ highlighted blue), view O+.
  Chrome cloned from the "Cereri potrivite" phone; content cloned from the
  desktop Pacient/Aparținător set (the Donator set was left alone per user
  choice; the stray "E-mail address / you@example.com" texts inside the
  desktop dropdown were deliberately omitted). Append-only verified;
  uncommitted, awaiting the user's visual check in Excalidraw.
- Phone mockups for the two "Probleme cu conectarea" categories: the user
  rearranged the agent's 2026-11-30 screens into two tidy rows — donor login
  problems (role dropdown open, password visible, invalid e-mail, incorrect
  credentials) at y≈11250–11360 and admin login problems (password visible,
  invalid e-mail, incorrect credentials) at y≈12700–12730; demo-revealed
  clones were removed (originals remain at their old spots). On 2026-11-30
  (second pass) the agent appended the two base states ("datele sunt
  introduse corect", empty form with #a39a96 placeholders) at the end of each
  row: donor at (-1904,11356), admin at (-2404,12728), cloned from the
  password-visible phones with field edits. Append-only verified; uncommitted,
  awaiting the user's visual check in Excalidraw.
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
- Verified after each change: docker compose exec app yarn test, 22/22 pass
  in the container; bin/check green (6 pre-existing warnings). No visual
  browser check was done in this session.
- The user still owes one docs/decisions.md entry (drafted in chat): the
  separate-stylesheet-per-page decision — that file is never written by the
  agent.

## Open questions

- None.

## Rejected proposals

- 2025-01-17: Leave skills non-compliant - Refused; skills were updated to follow all 5 project specifications.
