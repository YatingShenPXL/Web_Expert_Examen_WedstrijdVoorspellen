<script setup>
import { ref } from 'vue';
import { createPrediction } from '../services/api';

const props = defineProps(['match', 'prediction']);
const emit = defineEmits(['predicted']);

const homeScore = ref(0);
const awayScore = ref(0);
const error = ref('');

async function submit() {
  error.value = '';
  try {
    await createPrediction(props.match._id, homeScore.value, awayScore.value);
    emit('predicted'); // laat de parent weten dat hij opnieuw moet laden
  } catch (err) {
    error.value = err.message;
  }
}

function formatDate(date) {
  return new Date(date).toLocaleString('nl-BE');
}
</script>

<template>
  <div class="card">
    <p class="muted">{{ formatDate(match.kickoffTime) }}</p>
    <h3>{{ match.homeTeam.name }} - {{ match.awayTeam.name }}</h3>

    <!-- Afgelopen match: toon de uitslag -->
    <p v-if="match.status === 'finished'">
      Uitslag: <strong>{{ match.homeScore }} - {{ match.awayScore }}</strong>
    </p>

    <!-- Al voorspeld: toon voorspelling en (indien berekend) de punten -->
    <div v-if="prediction">
      <p class="badge">Jouw voorspelling: {{ prediction.homeScore }} - {{ prediction.awayScore }}</p>
      <!-- !== null: ook 0 punten moet getoond worden -->
      <p v-if="prediction.points !== null">
        Punten: <strong>{{ prediction.points }}</strong>
      </p>
    </div>

    <!-- Nog niet voorspeld en match nog niet gespeeld: formulier -->
    <form v-else-if="match.status === 'upcoming'" class="predict" @submit.prevent="submit">
      <input v-model.number="homeScore" type="number" min="0" required />
      <span>-</span>
      <input v-model.number="awayScore" type="number" min="0" required />
      <button class="btn">Voorspel</button>
    </form>

    <p v-else class="muted">Niet voorspeld</p>

    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>
