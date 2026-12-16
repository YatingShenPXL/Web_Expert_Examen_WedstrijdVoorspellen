<script setup>
import { useRouter } from 'vue-router';
import { auth } from './stores/auth';

const router = useRouter();

function logout() {
  auth.logout();
  router.push('/login');
}
</script>

<template>
  <header v-if="auth.token" class="topbar">
    <span class="brand">⚽ Voorspel</span>
    <nav>
      <RouterLink to="/matches">Wedstrijden</RouterLink>
      <RouterLink to="/teams">Teams</RouterLink>
      <RouterLink to="/ranking">Klassement</RouterLink>
    </nav>
    <div class="user">
      <span>{{ auth.user?.username }}</span>
      <button class="btn-ghost" @click="logout">Uitloggen</button>
    </div>
  </header>

  <main class="container">
    <RouterView />
  </main>
</template>
