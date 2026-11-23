# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

## Parts

TODO: one line per part: what it is responsible for.

- **Pages**: Root HTML files (index.html, login.html) – Vite pages
- **Styles**: css/ contains page styles; src/style.css defines the design
  tokens (@theme block) that css/ references; src/ imports Tailwind and icons
- **Pages (Vue)**: src/*.js entry points mount one Vue component per page;
  src/App.vue, Index.vue, Admin.vue, AdminHome.vue hold only page-specific copy
- **Shared components**: src/components/ – PageLayout (the two-panel page
  shell) wraps WelcomePanel and BrandHeader; AuthForm and DemoAccount render
  the shared form and demo-note markup (they keep the element IDs that the
  js/ scripts query; the js/ scripts own the behavior)
- **Shared logic**: src/lib/app-config.js – role labels and the
  localStorage helpers every page uses
- **Scripts**: js/ contains page behavior (login validation, admin login);
  js/login.js and js/admin.js are intentionally separate copies
- **Tests**: tests/ directory – Playwright browser tests
- **Build tooling**: Vite serves and builds the root HTML pages
- **Documentation**: docs/ directory – Project knowledge and specifications
- **Agent Skills**: .agents/skills/ directory – AI agent workspace skills

## How they connect

TODO: who calls whom, and through what (HTTP, a function call, a queue, a file).

- Vite redirects the server root to login.html; successful login opens index.html
- Pages load page-specific CSS and JavaScript and the shared src/main.js entry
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
