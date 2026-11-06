# Login

Status: draft · Owner: project owner

## Goal

Users can use a login form to enter the Blood Bank prototype. A public demo
account is checked in client-side JavaScript; this is not real account
authentication.

## Out of scope

- Authenticating real accounts or determining whether an account exists.
- Sending credentials to a server, storing them, or creating a persistent
  session.
- Password recovery, including an “Forgot password” link or flow.

## Behavior

- [ ] When I open the site root, I am redirected to the login page.
- [ ] When I open the login page, I see labeled fields for my email address and
      password, and the Login button is disabled until both fields contain
      text.
- [ ] Given I submit without an email address, when the form is submitted, then
      an inline email error is shown.
- [ ] Given I submit without a password, when the form is submitted, then an
      inline password error is shown.
- [ ] Given I enter an invalid email format, when I submit the form, then an
      inline email-format error is shown and I remain on the login page.
- [ ] Given I enter a valid-format email or password that does not match the
      public demo account, when I submit the form, then an incorrect-credentials
      message is shown and I remain on the login page.
- [ ] Given I enter the public demo account credentials, when I submit the
      form, then I am navigated to `index.html`.
- [ ] When I open `index.html` directly, I see the prototype welcome page and
      can return to the login page.
- [ ] The demo credentials are hidden initially and can be revealed or hidden
      using the demo-account control.
- [ ] I can show or hide the password without changing its value.
- [ ] I do not see an “Forgot password” link or password-recovery flow on the
      login page.

## Done when

- [ ] Every behavior above has been checked in the browser tests.
