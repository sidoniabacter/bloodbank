<!-- Colored status chip for a blood request. The label and colors are chosen
     from the status prop; unknown statuses fall back to a neutral chip. -->
<script setup>
defineProps({
  status: { type: String, required: true },
});

// Full class strings so Tailwind can find them in this file as text.
const STATUS_STYLES = {
  open: "bg-amber-100 text-amber-800",
  matched: "bg-emerald-100 text-emerald-800",
  closed: "bg-slate-200 text-slate-600",
};

const STATUS_LABELS = {
  open: "Open",
  matched: "Matched",
  closed: "Closed",
};
</script>

<template>
  <span
    class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
    :class="STATUS_STYLES[status] ?? 'bg-slate-200 text-slate-600'"
  >
    {{ STATUS_LABELS[status] ?? status }}
  </span>
</template>
