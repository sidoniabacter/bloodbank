<script setup>
defineProps({
  href: { type: String, default: "login.html" },
});
</script>

<template>
  <a class="brand" :href="href" aria-label="Blood Bank home">
    <span class="brand-mark" aria-hidden="true"></span>
    <span>Blood Bank</span>
    <span class="bi bi-heart-pulse text-white" aria-hidden="true"></span>
  </a>
</template>
