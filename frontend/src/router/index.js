import { createRouter, createWebHistory } from 'vue-router';
import { auth } from '../stores/auth';

// Lazy loading (() => import(...)): pagina wordt pas geladen bij bezoek
// en voorkomt een circulaire import (router -> view -> api -> router).
const routes = [
  { path: '/login', component: () => import('../views/LoginView.vue'), meta: { public: true } },
  { path: '/', redirect: '/matches' },
  { path: '/matches', component: () => import('../views/MatchesView.vue') },
  { path: '/teams', component: () => import('../views/TeamsView.vue') },
  { path: '/ranking', component: () => import('../views/RankingView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/matches' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation guard: enkel UX. De echte beveiliging is de JWT-check in de backend.
router.beforeEach((to) => {
  if (!to.meta.public && !auth.token) return '/login';
  if (to.path === '/login' && auth.token) return '/matches';
  return true;
});

export default router;
