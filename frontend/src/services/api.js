import { auth } from '../stores/auth';
import router from '../router';

// Eén plek voor: token meesturen, JSON parsen en fouten afhandelen.
async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (auth.token) {
    headers.Authorization = `Bearer ${auth.token}`;
  }

  const res = await fetch(`/api${path}`, { ...options, headers });
  const data = await res.json().catch(() => null);

  // Token verlopen of ongeldig => uitloggen en naar login
  if (res.status === 401 && auth.token) {
    auth.logout();
    router.push('/login');
  }
  // fetch gooit zelf geen fout bij 4xx/5xx, dus we controleren res.ok
  if (!res.ok) {
    throw new Error(data?.message || `Fout ${res.status}`);
  }
  return data;
}

export const api = {
  login: (username, password) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  }),
  getMatches: (status) => request(status ? `/matches?status=${status}` : '/matches'),
  getTeams: () => request('/teams'),
  getMyPredictions: () => request('/player/predictions'),
  getRanking: () => request('/player/ranking'),
  createPrediction: (matchId, homeScore, awayScore) => request(`/matches/${matchId}/predictions`, {
    method: 'POST',
    body: JSON.stringify({ homeScore, awayScore }),
  }),
};
