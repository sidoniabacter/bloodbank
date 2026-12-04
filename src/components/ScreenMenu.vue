<!-- Screen switcher for the prototype app page: one button per screen; the
     active one is highlighted and announced with aria-current. Emits the
     chosen screen id; the page decides what to render with v-if. -->
<script setup>
defineProps({
  screens: { type: Array, required: true },
  activeId: { type: String, required: true },
});

defineEmits(["select"]);
</script>

<template>
  <nav aria-label="Prototype screens" class="flex flex-wrap gap-2">
    <button
      v-for="screen of screens"
      :key="screen.id"
      type="button"
      :aria-current="screen.id === activeId ? 'page' : undefined"
      class="rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors"
      :class="
        screen.id === activeId
          ? 'border-brand bg-brand text-white'
          : 'border-line bg-surface text-ink hover:border-brand-light'
      "
      @click="$emit('select', screen.id)"
    >
      {{ screen.label }}
    </button>
  </nav>
</template>
