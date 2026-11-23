<script setup>
// The shared email/password login form. The markup is controlled by the page
// scripts in js/*.js, which query these exact IDs; do not rename them here
// and do not add Vue handlers — the scripts own the behaviour.
defineProps({
  formId: { type: String, required: true },
});
</script>

<template>
  <form :id="formId" novalidate>
    <!-- Named slot for page-specific fields placed before the e-mail field
         (currently the role select on the login page). -->
    <slot name="before-fields"></slot>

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
      <p class="field-error" id="email-error" aria-live="polite" hidden></p>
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
      <p class="field-error" id="password-error" aria-live="polite" hidden></p>
    </div>

    <p
      class="form-message"
      id="form-message"
      role="alert"
      aria-live="assertive"
      hidden
    ></p>
    <button class="login-button" id="login-button" type="submit" disabled>
      Login
    </button>
  </form>
</template>
