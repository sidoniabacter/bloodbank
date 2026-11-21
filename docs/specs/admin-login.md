# Admin login

Status: draft · Owner: project owner

## Goal

Staff with an admin account can sign in through a separate, dedicated login
page that is linked from the donor login page. A public demo admin account is
checked in client-side JavaScript; this is not real authentication.

## Out of scope

- Authenticating real accounts or determining whether an admin exists.
- Sending credentials to a server, storing them, or creating a persistent
  session.
- A dedicated admin dashboard with management tools: after login, the admin
  lands on a simple staff home page (`admin-home.html`) with placeholder
  content only.
- A role dropdown on the admin page: the donor roles (Donator / Pacient /
  Apartinator) apply only to the public login, which stays untouched.
- Password recovery.

## Behavior

- [ ] The donor login page shows a "Sign in as admin" link below the Login
      button; the donor form itself is unchanged, including its role dropdown
      with exactly Donator, Pacient, and Apartinator.
- [ ] When I click "Sign in as admin", the admin login page
      (`admin-login.html`) opens, with a labeled e-mail field, a password field,
      and a Login button that is disabled until both fields contain text.
- [ ] The admin page has no role dropdown.
- [ ] Given I submit without an email address, when the form is submitted,
      then an inline email error is shown.
- [ ] Given I submit without a password, when the form is submitted, then an
      inline password error is shown.
- [ ] Given I enter an invalid email format, when I submit the form, then an
      inline email-format error is shown and I remain on the admin page.
- [ ] Given I enter a valid-format email or password that does not match the
      demo admin account, when I submit the form, then an
      incorrect-credentials message is shown and I remain on the admin page.
- [ ] Given I enter the demo admin credentials, when I submit the form, then
      I am navigated to `admin-home.html`, which shows the "Welcome to the
      staff area" heading, a "Signed in as: Administrator" note, and a link
      that returns to the public login page.
- [ ] The demo admin credentials are hidden initially and can be revealed or
      hidden using the demo-account control.
- [ ] I can show or hide the password without changing its value.

## Done when

- [ ] Every behavior above has been checked in the browser tests.
