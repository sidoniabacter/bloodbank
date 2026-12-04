# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

## Parts

TODO: one line per part: what it is responsible for.

- **Pages**: Root HTML files (index.html, login.html, admin-login.html,
  admin-home.html, app.html, signup.html, signup-success.html, recovery.html,
  recovery-sent.html) – Vite pages
- **Styles**: css/ holds one standalone stylesheet per page (index.css,
  login.css, admin-login.css, admin-home.css; complete copies of each other —
  keep shared changes in sync — plus app.css, which only carries the
  document-level rules because the app page styles itself with Tailwind
  utilities, and signup-recovery.css, one shared file for the four sign-up
  and recovery pages); src/style.css defines the design tokens (@theme block)
  that css/ references; src/ imports Tailwind and icons
- **Pages (Vue)**: src/*.js entry points mount one Vue component per page;
  src/App.vue, Index.vue, Admin.vue, AdminHome.vue hold only page-specific
  copy, as do Signup.vue, SignupSuccess.vue, Recovery.vue and RecoverySent.vue
- **App screens**: src/AppScreens.vue renders the app.html page; a screen menu
  switches src/views/ screens (DonorRequests, PatientCreateRequest,
  AdminRequests) with v-if — no Vue Router; each screen keeps its own demo
  state in refs
- **Shared components**: src/components/ – PageLayout (the two-panel page
  shell) wraps WelcomePanel and BrandHeader; AuthForm and DemoAccount render
  the shared form and demo-note markup (they keep the element IDs that the
  js/ scripts query; the js/ scripts own the behavior); ScreenMenu,
  StatusBadge, RequestCard, RequestRow, and EmptyState are the app page's
  repeated blocks, wired with props and emits
- **Shared logic**: src/lib/app-config.js – role labels and the
  localStorage helpers every page uses; src/lib/demo-flow.js – the
  sessionStorage handoff from the sign-up/recovery forms to their success
  pages (display only; nothing is stored or sent)
- **Scripts**: js/ contains page behavior (login validation, admin login);
  js/login.js and js/admin.js are intentionally separate copies
- **Tests**: tests/ directory – Playwright browser tests
- **Build tooling**: Vite serves and builds the root HTML pages
- **Documentation**: docs/ directory – Project knowledge and specifications
- **Agent Skills**: .agents/skills/ directory – AI agent workspace skills

## How they connect

TODO: who calls whom, and through what (HTTP, a function call, a queue, a file).

- Vite redirects the server root to login.html; successful login opens index.html
- index.html links to app.html, where the screen menu switches the three
  mockup screens with v-if (no Router)
- login.html links to signup.html ("Nu ai cont? Creează un cont") and, through
  the shared AuthForm, to recovery.html ("Ai uitat parola?"); each form page
  navigates to its success page (signup-success.html, recovery-sent.html),
  which links back to login.html
- Each page loads its own stylesheet (css/<page>.css) and its entry script
  (src/<page>.js to mount Vue; js/login.js or js/admin.js additionally load
  form behavior on the two login pages)
- Vite processes Tailwind CSS and Bootstrap Icons for development and builds
- js/login.js handles client-side validation and navigation
- Playwright tests the pages served by Vite

## Data

TODO: where data lives and who is allowed to change it.

- All data is client-side only (demo credentials in login.js)
- No server, database, or persistent storage

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
