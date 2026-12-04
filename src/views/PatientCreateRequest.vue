<!-- Patient screen: create a blood request with a v-model form. Saving adds
     the request to the in-memory list on this screen; required-field errors
     are shown with v-if and clear as soon as any field is edited. -->
<script setup>
import { ref } from "vue";
import EmptyState from "../components/EmptyState.vue";
import StatusBadge from "../components/StatusBadge.vue";

const BLOOD_GROUPS = ["0+", "0-", "A+", "A-", "B+", "B-", "AB+", "AB-"];

const patientName = ref("");
const bloodGroup = ref("");
const hospital = ref("");
const units = ref(null);
const error = ref("");

let nextId = 2;

const savedRequests = ref([
  {
    id: 1,
    patient: "Ana Popescu",
    bloodGroup: "0+",
    hospital: "County Hospital, Oradea",
    units: 2,
    status: "open",
  },
]);

function saveRequest() {
  if (!patientName.value || !bloodGroup.value || !hospital.value) {
    error.value = "Patient name, blood group, and hospital are required.";
    return;
  }
  if (!units.value || units.value < 1) {
    error.value = "Units needed must be at least 1.";
    return;
  }

  savedRequests.value.unshift({
    id: nextId,
    patient: patientName.value,
    bloodGroup: bloodGroup.value,
    hospital: hospital.value,
    units: Number(units.value),
    status: "open",
  });
  nextId = nextId + 1;

  patientName.value = "";
  bloodGroup.value = "";
  hospital.value = "";
  units.value = null;
  error.value = "";
}
</script>

<template>
  <section aria-labelledby="patient-screen-title">
    <h1
      id="patient-screen-title"
      class="font-display text-2xl font-bold text-ink"
    >
      Create a blood request
    </h1>
    <p class="mt-1 text-sm text-ink-muted">
      Demo prototype: the request stays in this browser and is never sent
      anywhere.
    </p>

    <form
      class="mt-4 flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 shadow-sm"
      novalidate
      @submit.prevent="saveRequest"
    >
      <label class="block text-sm font-semibold text-ink">
        Patient name
        <input
          v-model.trim="patientName"
          type="text"
          class="mt-1 w-full rounded-lg border border-line px-3 py-2 font-normal"
          placeholder="Who needs the blood"
          @input="error = ''"
        />
      </label>

      <div class="grid gap-3 sm:grid-cols-2">
        <label class="block text-sm font-semibold text-ink">
          Blood group
          <select
            v-model="bloodGroup"
            class="mt-1 w-full rounded-lg border border-line px-3 py-2 font-normal"
            @input="error = ''"
          >
            <option value="" disabled>Select a group</option>
            <option v-for="group of BLOOD_GROUPS" :key="group" :value="group">
              {{ group }}
            </option>
          </select>
        </label>

        <label class="block text-sm font-semibold text-ink">
          Units needed
          <input
            v-model.number="units"
            type="number"
            min="1"
            class="mt-1 w-full rounded-lg border border-line px-3 py-2 font-normal"
            placeholder="1"
            @input="error = ''"
          />
        </label>
      </div>

      <label class="block text-sm font-semibold text-ink">
        Hospital
        <input
          v-model.trim="hospital"
          type="text"
          class="mt-1 w-full rounded-lg border border-line px-3 py-2 font-normal"
          placeholder="Where the transfusion happens"
          @input="error = ''"
        />
      </label>

      <p class="text-sm text-ink-muted" aria-live="polite">
        <template v-if="patientName || bloodGroup || hospital || units">
          {{ patientName || "Someone" }} needs
          {{ (units || 0) * 450 }} ml of {{ bloodGroup || "blood" }} at
          {{ hospital || "an unnamed hospital" }}.
        </template>
        <template v-else>
          The request summary appears here as you fill in the form.
        </template>
      </p>

      <p v-if="error" class="text-sm font-semibold text-red-600" role="alert">
        {{ error }}
      </p>

      <button
        type="submit"
        class="rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark"
      >
        Save request
      </button>
    </form>

    <h2 class="mt-6 font-display text-lg font-bold text-ink">
      Your requests
    </h2>
    <div class="mt-3 flex flex-col gap-3">
      <EmptyState
        v-if="savedRequests.length === 0"
        message="You have not created any request yet."
      />
      <template v-else>
        <article
          v-for="request of savedRequests"
          :key="request.id"
          class="flex items-center justify-between rounded-xl border border-line bg-surface p-4"
        >
          <div>
            <p class="font-semibold text-ink">{{ request.patient }}</p>
            <p class="text-sm text-ink-muted">
              {{ request.bloodGroup }} · {{ request.hospital }} ·
              {{ request.units }} unit{{ request.units === 1 ? "" : "s" }}
            </p>
          </div>
          <StatusBadge :status="request.status" />
        </article>
      </template>
    </div>
  </section>
</template>
