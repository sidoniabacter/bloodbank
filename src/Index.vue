<script setup>
import { onMounted, ref } from "vue";

const ROLE_LABELS = {
  donator: "Donator",
  pacient: "Pacient",
  apartinator: "Apartinator",
};
const STORAGE_KEY = "bloodbank_role";

const roleLabel = ref("Donator");

onMounted(() => {
  try {
    const savedRole = window.localStorage.getItem(STORAGE_KEY);
    if (savedRole && ROLE_LABELS[savedRole]) {
      roleLabel.value = ROLE_LABELS[savedRole];
    }
  } catch {
    // localStorage unavailable: the prototype keeps the default role.
  }
});
</script>

<template>
  <main class="page-shell">
    <section class="welcome-panel" aria-labelledby="home-title">
      <a class="brand" href="/index.html" aria-label="Blood Bank home">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>Blood Bank</span>
        <span class="bi bi-heart-pulse text-white" aria-hidden="true"></span>
      </a>

      <div class="welcome-copy">
        <p class="eyebrow">Thank you for being here</p>
        <h1 id="home-title">Your generosity can change a life.</h1>
        <p class="welcome-description">
          You are signed in to the Blood Bank. Every donation brings hope a
          little closer.
        </p>
      </div>

      <p class="panel-note">Together, we can help save lives.</p>
    </section>

    <section class="login-panel" aria-labelledby="home-message">
      <div class="login-card">
        <p class="eyebrow">Login complete</p>
        <h2 id="home-message">Welcome to Blood Bank</h2>
        <p class="login-description">
          This is a prototype home page. No account or session data is stored.
        </p>
        <p class="role-note" aria-label="Signed in role">
          Signed in as: <strong>{{ roleLabel }}</strong>
        </p>
        <a class="login-button home-button" href="login.html"
          >Return to login</a
        >
      </div>
    </section>
  </main>
</template>

<style scoped>
.role-note {
  margin: 0 0 22px;
  color: var(--color-ink-muted);
  font-size: 0.95rem;
}

.role-note strong {
  color: var(--color-brand-dark);
}
</style>
