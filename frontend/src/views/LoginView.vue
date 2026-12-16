<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../services/api';
import { auth } from '../stores/auth';

const router = useRouter();
const username = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

async function submit() {
  error.value = '';
  loading.value = true;
  try {
    const { token, user } = await api.login(username.value, password.value);
    // Opdracht: acties zijn enkel mogelijk voor de rol player
    if (user.role !== 'player') {
      error.value = 'Deze app is enkel voor spelers.';
      return;
    }
    auth.login(token, user);
    router.push('/matches');
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="card login">
    <h1>⚽ Voorspel</h1>
    <p class="muted">Log in om wedstrijden te voorspellen</p>
    <form @submit.prevent="submit">
      <label>
        Gebruikersnaam
        <input v-model.trim="username" required autocomplete="username" />
      </label>
      <label>
        Wachtwoord
        <input v-model="password" type="password" required autocomplete="current-password" />
      </label>
      <p v-if="error" class="error">{{ error }}</p>
      <button class="btn" :disabled="loading">{{ loading ? 'Bezig…' : 'Inloggen' }}</button>
    </form>
  </div>
</template>
