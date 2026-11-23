<script setup>
// The full two-panel page shell shared by every Blood Bank page.
// Pages only pass their unique copy and put their card content in the slot.

import WelcomePanel from "./WelcomePanel.vue";

defineProps({
  welcomeEyebrow: { type: String, required: true },
  welcomeTitle: { type: String, required: true },
  welcomeTitleId: { type: String, required: true },
  welcomeDescription: { type: String, required: true },
  welcomeNote: { type: String, default: "Together, we can help save lives." },
  cardEyebrow: { type: String, required: true },
  cardTitle: { type: String, required: true },
  cardTitleId: { type: String, required: true },
  cardDescription: { type: String, required: true },
});
</script>

<template>
  <main class="page-shell">
    <WelcomePanel
      :eyebrow="welcomeEyebrow"
      :title="welcomeTitle"
      :title-id="welcomeTitleId"
      :description="welcomeDescription"
      :note="welcomeNote"
    />

    <section class="login-panel" :aria-labelledby="cardTitleId">
      <div class="login-card">
        <p class="eyebrow">{{ cardEyebrow }}</p>
        <h2 :id="cardTitleId">{{ cardTitle }}</h2>
        <p class="login-description">{{ cardDescription }}</p>
        <slot></slot>
        <slot name="card-foot"></slot>
      </div>
      <p class="copyright">Blood Bank · Making every donation count</p>
    </section>
  </main>
</template>
