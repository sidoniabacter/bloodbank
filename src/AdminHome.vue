<script setup></script>

<template>
  <main class="page-shell">
    <section class="welcome-panel" aria-labelledby="staff-home-title">
      <a class="brand" href="login.html" aria-label="Blood Bank home">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>Blood Bank</span>
        <span class="bi bi-heart-pulse text-white" aria-hidden="true"></span>
      </a>

      <div class="welcome-copy">
        <p class="eyebrow">Staff area</p>
        <h1 id="staff-home-title">Welcome, administrator.</h1>
        <p class="welcome-description">
          This is the staff area of the Blood Bank. Admin tools for managing
          donations will live here in future versions of the prototype.
        </p>
      </div>

      <p class="panel-note">Together, we can help save lives.</p>
    </section>

    <section class="login-panel" aria-labelledby="staff-home-message">
      <div class="login-card">
        <p class="eyebrow">Admin login complete</p>
        <h2 id="staff-home-message">Welcome to the staff area</h2>
        <p class="login-description">
          This is a prototype staff home page. No account or session data is
          stored.
        </p>
        <p class="role-note" aria-label="Signed in role">
          Signed in as: <strong>Administrator</strong>
        </p>
        <a class="login-button home-button" href="login.html"
          >Return to public login</a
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
