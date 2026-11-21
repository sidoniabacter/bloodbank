<script setup></script>

<template>
  <main class="page-shell">
    <section class="welcome-panel" aria-labelledby="staff-title">
      <a class="brand" href="login.html" aria-label="Blood Bank home">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>Blood Bank</span>
        <span class="bi bi-heart-pulse text-white" aria-hidden="true"></span>
      </a>

      <div class="welcome-copy">
        <p class="eyebrow">Staff area</p>
        <h1 id="staff-title">Sign in to the staff area.</h1>
        <p class="welcome-description">
          This page is for Blood Bank administrators. Donors and patients use
          the public login page.
        </p>
      </div>

      <p class="panel-note">Together, we can help save lives.</p>
    </section>

    <section class="login-panel" aria-labelledby="admin-login-title">
      <div class="login-card">
        <p class="eyebrow">Admin sign in</p>
        <h2 id="admin-login-title">Sign in as administrator</h2>
        <p class="login-description">Enter your staff details to continue.</p>

        <form id="admin-login-form" novalidate>
          <div class="field">
            <label for="email">E-mail address</label>
            <input
              id="email"
              name="email"
              type="email"
              autocomplete="username"
              placeholder="you@example.com"
              aria-describedby="email-error"
              required
            />
            <p
              class="field-error"
              id="email-error"
              aria-live="polite"
              hidden
            ></p>
          </div>

          <div class="field">
            <label for="password">Password</label>
            <div class="password-control">
              <input
                id="password"
                name="password"
                type="password"
                autocomplete="current-password"
                placeholder="Enter your password"
                aria-describedby="password-error"
                required
              />
              <button
                class="password-toggle"
                id="password-toggle"
                type="button"
                aria-controls="password"
                aria-pressed="false"
              >
                Show password
              </button>
            </div>
            <p
              class="field-error"
              id="password-error"
              aria-live="polite"
              hidden
            ></p>
          </div>

          <p
            class="form-message"
            id="form-message"
            role="alert"
            aria-live="assertive"
            hidden
          ></p>
          <button
            class="login-button"
            id="login-button"
            type="submit"
            disabled
          >
            Login
          </button>
        </form>

        <section class="demo-account">
          <button
            class="demo-toggle"
            id="demo-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="demo-details"
          >
            Show demo admin account
          </button>
          <aside
            class="demo-note"
            id="demo-details"
            aria-label="Demo admin account details"
            hidden
          >
            <strong>Demo admin account</strong>
            <span>E-mail: <code>admin@bloodbank.test</code></span>
            <span>Password: <code>StaffArea2026</code></span>
            <small
              >This prototype checks credentials in your browser only.</small
            >
          </aside>
        </section>

        <a class="secondary-link" href="login.html">Not staff? Donor login</a>
      </div>
      <p class="copyright">Blood Bank · Making every donation count</p>
    </section>
  </main>
</template>

<style scoped></style>
