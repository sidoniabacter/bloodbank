<!-- Prototype app page: a screen menu switches between the three mockup
     screens with v-if (no Router). Each screen keeps its own demo state;
     switching away and back re-shows that state. -->

<script setup>
import { ref } from "vue";
import ScreenMenu from "./components/ScreenMenu.vue";
import DonorRequests from "./views/DonorRequests.vue";
import PatientCreateRequest from "./views/PatientCreateRequest.vue";
import AdminRequests from "./views/AdminRequests.vue";

const screens = [
  { id: "donor", label: "Donor requests" },
  { id: "patient", label: "Create request" },
  { id: "admin", label: "Admin panel" },
];

const activeScreen = ref("donor");
</script>

<template>
  <div class="min-h-screen bg-paper">
    <header
      class="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur"
    >
      <div
        class="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-8"
      >
        <span class="inline-flex items-center gap-2 font-bold text-brand">
          <i class="bi bi-heart-pulse" aria-hidden="true"></i> Blood Bank
        </span>
        <ScreenMenu
          :screens="screens"
          :active-id="activeScreen"
          @select="activeScreen = $event"
        />
      </div>
    </header>

    <main class="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-10">
      <DonorRequests v-if="activeScreen === 'donor'" />
      <PatientCreateRequest v-else-if="activeScreen === 'patient'" />
      <AdminRequests v-else />
    </main>
  </div>
</template>

<style scoped></style>
