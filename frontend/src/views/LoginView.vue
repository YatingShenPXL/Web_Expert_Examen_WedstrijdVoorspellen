<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { login } from '../services/api';
import { saveLogin } from '../stores/auth';

const router = useRouter();
const username = ref('');
const password = ref('');
const error = ref('');

async function submit() {
  error.value = '';
  try {
    const data = await login(username.value, password.value);

    if (data.user.role !== 'player') {
      error.value = 'Deze app is enkel voor spelers.';
      return;
    }
    saveLogin(data.token, data.user.username);

    router.push('/matches');
  } catch (err) {
    error.value = err.message;
  }
}
</script>

<template>
  <div class="card login">
    <h1>⚽ Voorspel</h1>
    <form @submit.prevent="submit">
      <label>Gebruikersnaam <input v-model="username" required /></label>
      <label>Wachtwoord <input v-model="password" type="password" required /></label>
      <p v-if="error" class="error">{{ error }}</p>
      <button class="btn">Inloggen</button>
    </form>
  </div>
</template>
