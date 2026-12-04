<script setup>
// The shared email/password login form. The markup is controlled by the page
// scripts in js/*.js, which query these exact IDs; do not rename them here.
// The login behaviour (validation, submit, toggles) stays in the scripts;
// Vue handlers are used only for the optional live-preview readout, enabled
// per page with the live-preview prop.
import { ref } from "vue";

defineProps({
  formId: { type: String, required: true },
  livePreview: { type: Boolean, default: false },
});

// Field state kept with v-model. It feeds only the live preview lines; the
// scripts read the fields from the DOM and never read these refs.
const emailTyped = ref("");
const passwordTyped = ref("");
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
        v-model.trim="emailTyped"
      />
      <p
        v-if="livePreview && emailTyped"
        class="mt-1 text-sm text-slate-500"
        aria-live="polite"
      >
        Signing in as: {{ emailTyped }}
      </p>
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
          v-model="passwordTyped"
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
        v-if="livePreview && passwordTyped"
        class="mt-1 text-sm text-slate-500"
        aria-live="polite"
      >
        {{ passwordTyped.length >= 8 ? "Long password" : "Short password" }}
      </p>
      <p class="field-error" id="password-error" aria-live="polite" hidden></p>
      <!-- Placeholder destination: the recovery page is not built yet
           (mockups only). Do not point it at a real URL until one exists. -->
      <a class="forgot-link" href="#">Ai uitat parola?</a>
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
