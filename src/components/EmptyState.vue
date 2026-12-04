<!-- Full-width message shown when a list has nothing to display. -->
<script setup>
defineProps({
  message: { type: String, required: true },
});
</script>

<template>
  <p
    class="rounded-xl border border-dashed border-line bg-surface px-4 py-6 text-center text-sm text-ink-muted"
  >
    {{ message }}
  </p>
</template>
