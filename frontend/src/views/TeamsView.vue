<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from '../services/api';

const teams = ref([]);
const search = ref('');
const error = ref('');

onMounted(async () => {
  try {
    teams.value = await api.getTeams();
  } catch (err) {
    error.value = err.message;
  }
});

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase();
  return teams.value.filter((t) => `${t.name} ${t.city ?? ''}`.toLowerCase().includes(q));
});
</script>

<template>
  <h1>Teams</h1>
  <div class="filters">
    <input v-model="search" type="search" placeholder="Zoek op naam of stad…" />
  </div>

  <p v-if="error" class="error">{{ error }}</p>
  <div class="grid">
    <article v-for="t in filtered" :key="t._id" class="card team-card">
      <h3>{{ t.name }}</h3>
      <p class="muted">{{ t.city }}</p>
    </article>
  </div>
  <p v-if="!error && filtered.length === 0" class="muted">Geen teams gevonden.</p>
</template>
