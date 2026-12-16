<script setup>
import { useRouter } from 'vue-router';
import { auth, logout } from './stores/auth';

const router = useRouter();

function onLogout() {
  logout();
  router.push('/login');
}
</script>

<template>
  <header v-if="auth.token" class="topbar">
    <strong>⚽ Voorspel</strong>
    <nav>
      <RouterLink to="/matches">Wedstrijden</RouterLink>
      <RouterLink to="/teams">Teams</RouterLink>
      <RouterLink to="/ranking">Klassement</RouterLink>
    </nav>
    <span>{{ auth.username }}</span>
    <button class="btn-ghost" @click="onLogout">Uitloggen</button>
  </header>

  <main class="container">
    <RouterView />
  </main>
</template>
