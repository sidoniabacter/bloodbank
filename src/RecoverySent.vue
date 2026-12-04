<!-- Reset-link-sent page: confirms the request made on recovery.html and
     links back to the login. Shows the typed e-mail, or the mockup fallback
     when the page is opened directly. -->

<script setup>
import { ref } from "vue";
import PageLayout from "./components/PageLayout.vue";
import { DEMO_LOGIN_NOTICE } from "./lib/app-config.js";
import {
  RECOVERY_EMAIL_KEY,
  readDemoEmail,
} from "./lib/demo-flow.js";

const email = ref(readDemoEmail(RECOVERY_EMAIL_KEY));
</script>

<template>
  <PageLayout
    welcome-eyebrow="Give blood. Give life."
    welcome-title="A safer way to support patients."
    welcome-title-id="recovery-sent-welcome-title"
    welcome-description="Conectăm donatorii cu oamenii care au nevoie de sprijin."
    card-eyebrow="Bine ai venit"
    card-title="Resetează parola"
    card-title-id="recovery-sent-title"
    card-description="Linkul a fost trimis."
    :card-notice="DEMO_LOGIN_NOTICE"
  >
    <p class="success-badge">
      <span class="bi bi-check-circle" aria-hidden="true"></span>
      <span>Link trimis către {{ email }}</span>
    </p>
    <p class="form-note">
      Deschide e-mailul și urmează linkul. Expiră în 30 de minute.
    </p>

    <a class="secondary-link" href="login.html">Înapoi la autentificare</a>
  </PageLayout>
</template>

<style scoped></style>
