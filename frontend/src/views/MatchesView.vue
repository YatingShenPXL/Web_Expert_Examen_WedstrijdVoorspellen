<script setup>
import { ref, computed, onMounted } from 'vue';
import { getMatches, getTeams, getMyPredictions } from '../services/api';
import MatchCard from '../components/MatchCard.vue';

const matches = ref([]);
const teams = ref([]);
const predictions = ref([]);
const search = ref('');
const teamFilter = ref('');
const error = ref('');

async function loadData() {
  try {
    matches.value = await getMatches();
    teams.value = await getTeams();
    predictions.value = await getMyPredictions();
  } catch (err) {
    error.value = err.message;
  }
}

onMounted(loadData);

// Zoek of de speler al een voorspelling heeft voor deze match
function findPrediction(matchId) {
  return predictions.value.find((p) => p.match._id === matchId);
}

// Wordt automatisch opnieuw berekend als search of teamFilter verandert
const filteredMatches = computed(() => matches.value.filter((m) => {
  const names = `${m.homeTeam.name} ${m.awayTeam.name}`.toLowerCase();
  const fitsSearch = names.includes(search.value.toLowerCase());
  const fitsTeam = teamFilter.value === ''
    || m.homeTeam._id === teamFilter.value
    || m.awayTeam._id === teamFilter.value;
  return fitsSearch && fitsTeam;
}));
</script>

<template>
  <h1>Wedstrijden</h1>

  <div class="filters">
    <input v-model="search" type="search" placeholder="Zoek op team…" />
    <select v-model="teamFilter">
      <option value="">Alle teams</option>
      <option v-for="t in teams" :key="t._id" :value="t._id">{{ t.name }}</option>
    </select>
  </div>

  <p v-if="error" class="error">{{ error }}</p>
  <p v-if="filteredMatches.length === 0" class="muted">Geen wedstrijden gevonden.</p>

  <div class="grid">
    <MatchCard
      v-for="m in filteredMatches"
      :key="m._id"
      :match="m"
      :prediction="findPrediction(m._id)"
      @predicted="loadData"
    />
  </div>
</template>
