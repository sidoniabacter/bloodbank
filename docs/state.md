# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress

- Home page shows the picked role (src/Index.vue reads localStorage, always
  visible, defaults to Donator) and the admin signs in to a separate staff
  home page (admin-home.html + src/AdminHome.vue + src/admin-home.js, shows
  "Signed in as: Administrator"); js/admin.js redirects there.
- Demo accounts per role: js/login.js accepts donor@bloodbank.test (Donator),
  pacient@bloodbank.test (Pacient), apartinator@bloodbank.test (Apartinator),
  all with GiveLife2026; src/App.vue demo box lists the three accounts.
- Admin login (approved plan): admin-login.html + src/Admin.vue + src/admin.js + js/admin.js
  (duplicate of the donor script with the admin demo account, admin@bloodbank.test /
  StaffArea2026). "Sign in as admin" link on the donor login (src/App.vue); admin
  lands on admin-home.html. Spec: docs/specs/admin-login.md; tests: tests/admin.spec.js.
  js/login.js and the donor role dropdown untouched.
- Login role dropdown: src/App.vue has a native select (Donator / Pacient /
  Apartinator, no Admin, Donator default) above the email field; the choice
  is saved to localStorage("bloodbank_role") in the Vue layer. js/login.js
  is unchanged; css/login.css styles the select like the inputs.
- Vue integration (inverted mapping per user request): login.html renders
  src/App.vue (login page) via src/login.js; index.html renders src/Index.vue
  (home page) via src/index.js. Login validation stays in js/login.js.
- Design tokens centralized: colors and fonts live in the @theme static block
  of src/style.css (text-brand, bg-brand, font-display, ...); css/login.css
  references them via var(--color-*, --font-*). No hardcoded hex values left
  there except the welcome-panel gradient endpoints (#6e1428, #c44c55).
- Acknowledged: tests/check also verify Mockups structure (docs/mockups).
- Cosmetic round done (screenshot-verified): "Together, we can help save
  lives." restyled as the display font, italic 1.05rem (css/login.css
  .panel-note); demo box and toggle centered; #login-form and
  #admin-login-form share the grid rule (Login button centered in both);
  #role select styled like the inputs; .secondary-link for the corner links.
- Documentation updates (README, dev-environment.md).

## Open questions

- None.

## Rejected proposals

- 2025-01-17: Leave skills non-compliant - Refused; skills were updated to follow all 5 project specifications.
