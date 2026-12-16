<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from '../services/api';
import { usePagination } from '../composables/usePagination';
import MatchCard from '../components/MatchCard.vue';
import Pagination from '../components/Pagination.vue';

const matches = ref([]);
const teams = ref([]);
const predictions = ref({}); // { [matchId]: prediction }
const loading = ref(true);
const error = ref('');

const search = ref('');
const teamFilter = ref('');
const hidePredicted = ref(false);

onMounted(async () => {
  try {
    // Drie onafhankelijke requests tegelijk
    const [m, t, p] = await Promise.all([
      api.getMatches('upcoming'),
      api.getTeams(),
      api.getMyPredictions(),
    ]);
    matches.value = m;
    teams.value = t;
    predictions.value = Object.fromEntries(
      p.filter((pred) => pred.match).map((pred) => [pred.match._id, pred]),
    );
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase();
  return matches.value.filter((m) => {
    const names = `${m.homeTeam.name} ${m.awayTeam.name}`.toLowerCase();
    if (q && !names.includes(q)) return false;
    if (teamFilter.value && m.homeTeam._id !== teamFilter.value && m.awayTeam._id !== teamFilter.value) return false;
    if (hidePredicted.value && predictions.value[m._id]) return false;
    return true;
  });
});

const { page, totalPages, pageItems } = usePagination(filtered, 5);

function onPredicted(prediction) {
  // Backend geeft match terug als ID (niet gepopuleerd)
  predictions.value[prediction.match] = prediction;
}
</script>

<template>
  <h1>Komende wedstrijden</h1>

  <div class="filters">
    <input v-model="search" type="search" placeholder="Zoek op team…" />
    <select v-model="teamFilter">
      <option value="">Alle teams</option>
      <option v-for="t in teams" :key="t._id" :value="t._id">{{ t.name }}</option>
    </select>
    <label class="check">
      <input v-model="hidePredicted" type="checkbox" /> Verberg voorspelde
    </label>
  </div>

  <p v-if="loading" class="muted">Laden…</p>
  <p v-else-if="error" class="error">{{ error }}</p>
  <p v-else-if="filtered.length === 0" class="muted">Geen wedstrijden gevonden.</p>

  <div v-else class="grid">
    <MatchCard
      v-for="m in pageItems"
      :key="m._id"
      :match="m"
      :prediction="predictions[m._id]"
      @predicted="onPredicted"
    />
  </div>

  <Pagination v-model="page" :total-pages="totalPages" />
</template>
