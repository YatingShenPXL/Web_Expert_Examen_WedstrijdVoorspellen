import { createRouter, createWebHistory } from 'vue-router';
import { auth } from '../stores/auth';
import LoginView from '../views/LoginView.vue';
import MatchesView from '../views/MatchesView.vue';
import TeamsView from '../views/TeamsView.vue';
import RankingView from '../views/RankingView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/matches' },
    { path: '/login', component: LoginView },
    { path: '/matches', component: MatchesView },
    { path: '/teams', component: TeamsView },
    { path: '/ranking', component: RankingView },
  ],
});

// Niet ingelogd? Dan altijd naar /login.
// (Enkel voor de gebruiker: de echte beveiliging zit in de backend.)
router.beforeEach((to) => {
  if (to.path !== '/login' && !auth.token) {
    return '/login';
  }
  return true;
});

export default router;
