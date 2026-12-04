<!-- Admin screen: all requests in one panel, filtered by status with a
     v-model select. Close marks a request closed; delete removes it. The
     counter and the empty-filter state react to every change. -->
<script setup>
import { ref } from "vue";
import EmptyState from "../components/EmptyState.vue";
import RequestRow from "../components/RequestRow.vue";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "matched", label: "Matched" },
  { value: "closed", label: "Closed" },
];

const filter = ref("all");

const requests = ref([
  {
    id: 1,
    patient: "Ana Popescu",
    bloodGroup: "0+",
    hospital: "County Hospital, Oradea",
    units: 2,
    status: "open",
  },
  {
    id: 2,
    patient: "Mihai Ionescu",
    bloodGroup: "A-",
    hospital: "City Hospital, Oradea",
    units: 1,
    status: "matched",
  },
  {
    id: 3,
    patient: "Elena Dumitru",
    bloodGroup: "B+",
    hospital: "County Hospital, Oradea",
    units: 3,
    status: "open",
  },
  {
    id: 4,
    patient: "Vlad Marin",
    bloodGroup: "AB+",
    hospital: "City Hospital, Oradea",
    units: 2,
    status: "closed",
  },
]);

// Rebuilt on every render; Vue reruns it because requests and filter are
// both refs used inside.
function filteredRequests() {
  if (filter.value === "all") return requests.value;
  return requests.value.filter((request) => request.status === filter.value);
}

function closeRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) request.status = "closed";
}

function removeRequest(id) {
  requests.value = requests.value.filter((item) => item.id !== id);
}
</script>

<template>
  <section aria-labelledby="admin-screen-title">
    <h1 id="admin-screen-title" class="font-display text-2xl font-bold text-ink">
      Requests panel
    </h1>
    <p class="mt-1 text-sm text-ink-muted">
      Every request in the prototype. Close a fulfilled one or delete it.
    </p>

    <div class="mt-4 flex flex-wrap items-center gap-3">
      <label class="text-sm font-semibold text-ink">
        Filter by status
        <select
          v-model="filter"
          class="mt-1 block rounded-lg border border-line px-3 py-2 font-normal"
        >
          <option v-for="item of FILTERS" :key="item.value" :value="item.value">
            {{ item.label }}
          </option>
        </select>
      </label>
      <p class="ml-auto text-sm text-ink-muted" aria-live="polite">
        Showing {{ filteredRequests().length }} of
        {{ requests.length }} requests
      </p>
    </div>

    <EmptyState
      v-if="filteredRequests().length === 0"
      class="mt-4"
      message="No requests match the filter."
    />
    <div
      v-else
      class="mt-4 md:rounded-xl md:border md:border-line md:bg-surface"
    >
      <div
        class="hidden grid-cols-[1.4fr_0.6fr_1.6fr_0.5fr_0.9fr_auto] items-center gap-4 border-b border-line px-3 py-2 text-xs font-semibold uppercase tracking-wide text-ink-muted md:grid"
        aria-hidden="true"
      >
        <span>Patient</span>
        <span>Group</span>
        <span>Hospital</span>
        <span>Units</span>
        <span>Status</span>
        <span>Actions</span>
      </div>
      <ul class="flex flex-col gap-3 md:gap-0">
        <RequestRow
          v-for="request of filteredRequests()"
          :key="request.id"
          :request="request"
          @close="closeRequest(request.id)"
          @remove="removeRequest(request.id)"
        />
      </ul>
    </div>
  </section>
</template>
