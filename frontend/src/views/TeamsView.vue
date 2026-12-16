<script setup>
import { ref, computed, onMounted } from 'vue';
import { getTeams } from '../services/api';

const teams = ref([]);
const search = ref('');
const error = ref('');

onMounted(async () => {
  try {
    teams.value = await getTeams();
  } catch (err) {
    error.value = err.message;
  }
});

const filteredTeams = computed(() => teams.value.filter(
  (t) => t.name.toLowerCase().includes(search.value.toLowerCase()),
));
</script>

<template>
  <h1>Teams</h1>

  <div class="filters">
    <input v-model="search" type="search" placeholder="Zoek een team…" />
  </div>

  <p v-if="error" class="error">{{ error }}</p>

  <div class="grid">
    <div v-for="t in filteredTeams" :key="t._id" class="card">
      <h3>{{ t.name }}</h3>
      <p class="muted">{{ t.city }}</p>
    </div>
  </div>
</template>
