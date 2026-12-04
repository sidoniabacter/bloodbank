<!-- Donor screen: matched patient requests, rendered with v-for from a ref
     array. Accept marks a request as matched; dismiss removes it. When the
     list runs out, an empty state replaces it (v-if/v-else). -->
<script setup>
import { ref } from "vue";
import EmptyState from "../components/EmptyState.vue";
import RequestCard from "../components/RequestCard.vue";

let nextId = 4;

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
    status: "open",
  },
  {
    id: 3,
    patient: "Elena Dumitru",
    bloodGroup: "B+",
    hospital: "County Hospital, Oradea",
    units: 3,
    status: "matched",
  },
]);

function acceptRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) request.status = "matched";
}

function dismissRequest(id) {
  requests.value = requests.value.filter((item) => item.id !== id);
}
</script>

<template>
  <section aria-labelledby="donor-screen-title">
    <h1 id="donor-screen-title" class="font-display text-2xl font-bold text-ink">
      Matched patient requests
    </h1>
    <p class="mt-1 text-sm text-ink-muted">
      Requests waiting for a donor like you. Accept one to commit, dismiss to
      take it off your list.
    </p>

    <div class="mt-4 flex flex-col gap-3">
      <EmptyState
        v-if="requests.length === 0"
        message="No requests left. Check back later — new patients appear here."
      />
      <template v-else>
        <RequestCard
          v-for="request of requests"
          :key="request.id"
          :request="request"
          @accept="acceptRequest(request.id)"
          @dismiss="dismissRequest(request.id)"
        />
      </template>
    </div>
  </section>
</template>
