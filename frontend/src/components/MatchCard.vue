<script setup>
import { ref, computed } from 'vue';
import { api } from '../services/api';

const props = defineProps({
  match: { type: Object, required: true },
  prediction: { type: Object, default: null },
});
const emit = defineEmits(['predicted']);

// Elke kaart heeft haar eigen formulier-state
const home = ref(0);
const away = ref(0);
const error = ref('');
const saving = ref(false);

const kickoff = computed(() => new Date(props.match.kickoffTime).toLocaleString('nl-BE', {
  weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
}));

async function submit() {
  error.value = '';
  saving.value = true;
  try {
    const created = await api.createPrediction(props.match._id, home.value, away.value);
    emit('predicted', created); // events naar boven, de parent beslist wat ermee gebeurt
  } catch (err) {
    error.value = err.message;
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <article class="card match">
    <p class="muted">{{ kickoff }}</p>
    <div class="teams">
      <span class="team">{{ match.homeTeam.name }}</span>
      <span class="vs">vs</span>
      <span class="team away">{{ match.awayTeam.name }}</span>
    </div>

    <p v-if="prediction" class="badge">
      Jouw voorspelling: {{ prediction.homeScore }} - {{ prediction.awayScore }}
    </p>
    <form v-else class="predict" @submit.prevent="submit">
      <input v-model.number="home" type="number" min="0" required aria-label="Score thuisploeg" />
      <span>-</span>
      <input v-model.number="away" type="number" min="0" required aria-label="Score uitploeg" />
      <button class="btn" :disabled="saving">{{ saving ? '…' : 'Voorspel' }}</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
  </article>
</template>
