<!-- One donor-side request card: patient, hospital, blood group and status,
     with accept and dismiss actions. Shows one element of the requests list;
     the parent owns the array and updates it from the emitted events. -->
<script setup>
import StatusBadge from "./StatusBadge.vue";

defineProps({
  request: { type: Object, required: true },
});

defineEmits(["accept", "dismiss"]);
</script>

<template>
  <article
    class="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
  >
    <div class="flex items-start gap-3">
      <span
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush-soft font-bold text-brand"
        aria-hidden="true"
      >
        {{ request.bloodGroup }}
      </span>
      <div>
        <p class="font-semibold text-ink">{{ request.patient }}</p>
        <p class="text-sm text-ink-muted">{{ request.hospital }}</p>
        <p class="mt-1 text-sm text-ink-muted">
          Needed: {{ request.units }} unit{{ request.units === 1 ? "" : "s" }}
        </p>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <StatusBadge :status="request.status" />
      <div class="flex gap-2">
        <button
          type="button"
          class="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-dark"
          @click="$emit('accept')"
        >
          Accept
        </button>
        <button
          type="button"
          class="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-ink-muted hover:border-brand-light hover:text-ink"
          @click="$emit('dismiss')"
        >
          Dismiss
        </button>
      </div>
    </div>
  </article>
</template>
