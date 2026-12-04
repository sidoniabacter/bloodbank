<!-- One row of the admin requests panel: a table row on desktop, a stacked
     card on phone widths. The parent owns the array and updates it from the
     close and remove events emitted here. -->
<script setup>
import StatusBadge from "./StatusBadge.vue";

defineProps({
  request: { type: Object, required: true },
});

defineEmits(["close", "remove"]);
</script>

<template>
  <li
    class="grid grid-cols-2 gap-2 rounded-xl border border-line bg-surface p-4 md:grid-cols-[1.4fr_0.6fr_1.6fr_0.5fr_0.9fr_auto] md:items-center md:gap-4 md:rounded-none md:border-0 md:border-b md:border-line md:p-3 md:shadow-none"
  >
    <span class="font-semibold text-ink">{{ request.patient }}</span>
    <span class="text-sm text-ink-muted md:text-ink">
      {{ request.bloodGroup }}
    </span>
    <span class="text-sm text-ink-muted col-span-2 md:col-span-1">
      {{ request.hospital }}
    </span>
    <span class="text-sm text-ink-muted">
      {{ request.units }} unit{{ request.units === 1 ? "" : "s" }}
    </span>
    <StatusBadge :status="request.status" />
    <div class="col-span-2 flex gap-2 md:col-span-1 md:justify-end">
      <button
        type="button"
        class="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-ink-muted hover:border-brand-light hover:text-ink"
        :disabled="request.status === 'closed'"
        :class="{ 'opacity-50': request.status === 'closed' }"
        @click="$emit('close')"
      >
        Close
      </button>
      <button
        type="button"
        class="rounded-lg px-3 py-1.5 text-sm font-semibold text-brand hover:bg-blush-soft"
        @click="$emit('remove')"
      >
        Delete
      </button>
    </div>
  </li>
</template>
