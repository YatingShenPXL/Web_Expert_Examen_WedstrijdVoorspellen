<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from '../services/api';

const ranking = ref([]);
const me = ref(null);
const predictions = ref([]);
const statusFilter = ref('all');
const loading = ref(true);
const error = ref('');

onMounted(async () => {
  try {
    const [r, p] = await Promise.all([api.getRanking(), api.getMyPredictions()]);
    ranking.value = r.ranking;
    me.value = r.me;
    predictions.value = p;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

const filteredPredictions = computed(() => predictions.value.filter(
  (p) => p.match && (statusFilter.value === 'all' || p.match.status === statusFilter.value),
));
</script>

<template>
  <h1>Klassement</h1>

  <p v-if="loading" class="muted">Laden…</p>
  <p v-else-if="error" class="error">{{ error }}</p>

  <template v-else>
    <div class="stats">
      <div class="card stat">
        <span class="muted">Jouw positie</span>
        <strong>#{{ me.position }}</strong>
      </div>
      <div class="card stat">
        <span class="muted">Punten</span>
        <strong>{{ me.totalPoints }}</strong>
      </div>
      <div class="card stat">
        <span class="muted">Voorspellingen</span>
        <strong>{{ me.predictionCount }}</strong>
      </div>
    </div>

    <table class="card table">
      <thead>
        <tr><th>#</th><th>Speler</th><th>Voorspellingen</th><th>Punten</th></tr>
      </thead>
      <tbody>
        <tr v-for="row in ranking" :key="row._id" :class="{ highlight: row._id === me._id }">
          <td>{{ row.position }}</td>
          <td>{{ row.username }}</td>
          <td>{{ row.predictionCount }}</td>
          <td><strong>{{ row.totalPoints }}</strong></td>
        </tr>
      </tbody>
    </table>

    <h2>Mijn voorspellingen</h2>
    <div class="filters">
      <select v-model="statusFilter">
        <option value="all">Alle</option>
        <option value="upcoming">Nog te spelen</option>
        <option value="finished">Afgelopen</option>
      </select>
    </div>

    <table class="card table">
      <thead>
        <tr><th>Wedstrijd</th><th>Voorspeld</th><th>Uitslag</th><th>Punten</th></tr>
      </thead>
      <tbody>
        <tr v-for="p in filteredPredictions" :key="p._id">
          <td>{{ p.match.homeTeam.name }} - {{ p.match.awayTeam.name }}</td>
          <td>{{ p.homeScore }} - {{ p.awayScore }}</td>
          <td>{{ p.match.status === 'finished' ? `${p.match.homeScore} - ${p.match.awayScore}` : '—' }}</td>
          <td>
            <!-- !== null i.p.v. truthy-check: 0 punten is ook een geldige waarde -->
            <span v-if="p.points !== null" class="badge">{{ p.points }}</span>
            <span v-else class="muted">open</span>
          </td>
        </tr>
        <tr v-if="filteredPredictions.length === 0">
          <td colspan="4" class="muted">Geen voorspellingen.</td>
        </tr>
      </tbody>
    </table>
  </template>
</template>
