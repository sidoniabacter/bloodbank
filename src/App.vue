<script setup>
import { onMounted } from "vue";

const STORAGE_KEY = "bloodbank_role";

onMounted(() => {
  const roleSelect = document.querySelector("#role");
  if (!roleSelect) return;

  try {
    const savedRole = window.localStorage.getItem(STORAGE_KEY);
    if (savedRole) {
      roleSelect.value = savedRole;
    }
  } catch {
    // localStorage unavailable: the prototype keeps working without it.
  }

  roleSelect.addEventListener("change", () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, roleSelect.value);
    } catch {
      // localStorage unavailable: the prototype keeps working without it.
    }
  });
});
</script>

<template>
  <main class="page-shell">
    <section class="welcome-panel" aria-labelledby="welcome-title">
      <a class="brand" href="login.html" aria-label="Blood Bank home">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>Blood Bank</span>
        <span class="bi bi-heart-pulse text-white" aria-hidden="true"></span>
      </a>

      <div class="welcome-copy">
        <p class="eyebrow">Give blood. Give life.</p>
        <h1 id="welcome-title">Every drop can make a difference.</h1>
        <p class="welcome-description">
          Sign in to stay connected with your community and the lives your
          generosity can touch.
        </p>
      </div>

      <p class="panel-note">Together, we can help save lives.</p>
    </section>

    <section class="login-panel" aria-labelledby="login-title">
      <div class="login-card">
        <p class="eyebrow">Welcome back</p>
        <h2 id="login-title">Sign in to your account</h2>
        <p class="login-description">Enter your details to continue.</p>

        <form id="login-form" novalidate>
          <div class="field">
            <label for="role">I am logging in as</label>
            <select
              id="role"
              name="role"
              aria-label="Login role"
            >
              <option value="donator" selected>Donator</option>
              <option value="pacient">Pacient</option>
              <option value="apartinator">Apartinator</option>
            </select>
          </div>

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

        <a class="secondary-link" href="admin-login.html">Sign in as admin</a>

        <section class="demo-account">
          <button
            class="demo-toggle"
            id="demo-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="demo-details"
          >
            Show demo account
          </button>
          <aside
            class="demo-note"
            id="demo-details"
            aria-label="Demo account details"
            hidden
          >
            <strong>Demo accounts</strong>
            <span>Donator: <code>donor@bloodbank.test</code></span>
            <span>Pacient: <code>pacient@bloodbank.test</code></span>
            <span>Apartinator: <code>apartinator@bloodbank.test</code></span>
            <span>Password for all: <code>GiveLife2026</code></span>
            <small
              >This prototype checks credentials in your browser only.</small
            >
          </aside>
        </section>
      </div>
      <p class="copyright">Blood Bank · Making every donation count</p>
    </section>
  </main>
</template>

<style scoped></style>
