<script setup></script>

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
        <a class="login-button home-button" href="login.html"
          >Return to login</a
        >
      </div>
    </section>
  </main>
</template>

<style scoped></style>
