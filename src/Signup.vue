<!-- Sign-up page: role, name, e-mail, password, and the terms checkbox.
     The account is not stored anywhere; submitting hands the typed e-mail
     to signup-success.html (see src/lib/demo-flow.js). -->

<script setup>
import { ref } from "vue";
import PageLayout from "./components/PageLayout.vue";
import { DEMO_LOGIN_NOTICE } from "./lib/app-config.js";
import {
  SIGNUP_EMAIL_KEY,
  saveDemoEmail,
} from "./lib/demo-flow.js";
import { saveRole } from "./lib/app-config.js";

const role = ref("donator");
const fullName = ref("");
const email = ref("");
const password = ref("");

// The submit event only fires after the browser's native validation passes
// (all fields required, valid e-mail, terms checked).
function createAccount() {
  saveRole(role.value);
  saveDemoEmail(SIGNUP_EMAIL_KEY, email.value);
  window.location.assign("signup-success.html");
}
</script>

<template>
  <PageLayout
    welcome-eyebrow="Give blood. Give life."
    welcome-title="A safer way to support patients."
    welcome-title-id="signup-welcome-title"
    welcome-description="Conectăm donatorii cu oamenii care au nevoie de sprijin."
    card-eyebrow="Bine ai venit"
    card-title="Creează un cont"
    card-title-id="signup-title"
    card-description="Alege rolul potrivit."
    :card-notice="DEMO_LOGIN_NOTICE"
  >
    <form id="signup-form" @submit.prevent="createAccount">
      <div class="field">
        <label for="signup-role">Tip de cont</label>
        <select id="signup-role" name="role" aria-label="Tip de cont" v-model="role">
          <option value="donator">Donator</option>
          <option value="pacient">Pacient</option>
          <option value="apartinator">Apartinator</option>
        </select>
      </div>

      <div class="field">
        <label for="signup-name">Nume complet</label>
        <input
          id="signup-name"
          name="name"
          type="text"
          autocomplete="name"
          placeholder="Numele tău"
          required
          v-model.trim="fullName"
        />
      </div>

      <div class="field">
        <label for="signup-email">Adresă de e-mail</label>
        <input
          id="signup-email"
          name="email"
          type="email"
          autocomplete="username"
          placeholder="nume@exemplu.ro"
          required
          v-model.trim="email"
        />
      </div>

      <div class="field">
        <label for="signup-password">Parolă</label>
        <input
          id="signup-password"
          name="password"
          type="password"
          autocomplete="new-password"
          placeholder="Alege o parolă"
          required
          v-model="password"
        />
      </div>

      <div class="field">
        <label class="terms" for="signup-terms">
          <input id="signup-terms" name="terms" type="checkbox" required />
          <span>Accept termenii și politica de confidențialitate</span>
        </label>
      </div>

      <button class="login-button" type="submit">Creează contul</button>
    </form>

    <a class="secondary-link" href="login.html">Ai deja cont? Autentificare</a>
  </PageLayout>
</template>

<style scoped></style>
