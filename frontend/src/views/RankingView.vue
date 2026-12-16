<script setup>
import { ref, onMounted } from 'vue';
import { getRanking } from '../services/api';

const ranking = ref([]);
const me = ref(null);
const error = ref('');

onMounted(async () => {
  try {
    const data = await getRanking();
    ranking.value = data.ranking;
    me.value = data.me;
  } catch (err) {
    error.value = err.message;
  }
});
</script>

<template>
  <h1>Klassement</h1>

  <p v-if="error" class="error">{{ error }}</p>

  <div v-if="me" class="card">
    Je staat op plaats <strong>{{ me.position }}</strong>
    met <strong>{{ me.totalPoints }}</strong> punten.
  </div>

  <table class="card table">
    <thead>
      <tr>
        <th>#</th>
        <th>Speler</th>
        <th>Punten</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in ranking" :key="row._id" :class="{ highlight: me && row._id === me._id }">
        <td>{{ row.position }}</td>
        <td>{{ row.username }}</td>
        <td>{{ row.totalPoints }}</td>
      </tr>
    </tbody>
  </table>
</template>
