<!-- Password-recovery page: requests a reset link for an e-mail address.
     Nothing is sent anywhere; submitting hands the typed e-mail to
     recovery-sent.html (see src/lib/demo-flow.js). -->

<script setup>
import { ref } from "vue";
import PageLayout from "./components/PageLayout.vue";
import { DEMO_LOGIN_NOTICE } from "./lib/app-config.js";
import {
  RECOVERY_EMAIL_KEY,
  saveDemoEmail,
} from "./lib/demo-flow.js";

const email = ref("");

// The submit event only fires after the browser's native validation passes.
function sendLink() {
  saveDemoEmail(RECOVERY_EMAIL_KEY, email.value);
  window.location.assign("recovery-sent.html");
}
</script>

<template>
  <PageLayout
    welcome-eyebrow="Give blood. Give life."
    welcome-title="A safer way to support patients."
    welcome-title-id="recovery-welcome-title"
    welcome-description="Conectăm donatorii cu oamenii care au nevoie de sprijin."
    card-eyebrow="Bine ai venit"
    card-title="Resetează parola"
    card-title-id="recovery-title"
    card-description="Primește un link securizat."
    :card-notice="DEMO_LOGIN_NOTICE"
  >
    <form id="recovery-form" @submit.prevent="sendLink">
      <div class="field">
        <label for="recovery-email">Adresă de e-mail</label>
        <input
          id="recovery-email"
          name="email"
          type="email"
          autocomplete="username"
          placeholder="nume@exemplu.ro"
          required
          v-model.trim="email"
        />
      </div>

      <p class="form-note">
        Vei primi un link dacă adresa este asociată unui cont.
      </p>

      <button class="login-button" type="submit">
        Trimite linkul de resetare
      </button>
    </form>

    <a class="secondary-link" href="login.html">Înapoi la autentificare</a>
  </PageLayout>
</template>

<style scoped></style>
