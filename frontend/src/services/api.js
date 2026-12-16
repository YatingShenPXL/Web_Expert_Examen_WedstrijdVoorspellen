import { auth, logout } from '../stores/auth';

// Alle requests naar de API gaan via deze functie.
async function request(path, method = 'GET', body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };

  if (auth.token) {
    options.headers.Authorization = `Bearer ${auth.token}`;
  }
  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(`/api${path}`, options);
  const data = await res.json();

  // Token verlopen => uitloggen en terug naar de loginpagina
  if (res.status === 401 && auth.token) {
    logout();
    window.location.href = '/login';
  }

  // fetch gooit zelf geen fout bij 400/500, dus dat doen we zelf
  if (!res.ok) {
    throw new Error(data.message);
  }

  return data;
}

export const login = (username, password) => request('/auth/login', 'POST', { username, password });
export const getMatches = () => request('/matches');
export const getTeams = () => request('/teams');
export const getMyPredictions = () => request('/player/predictions');
export const getRanking = () => request('/player/ranking');
export const createPrediction = (matchId, homeScore, awayScore) => request(`/matches/${matchId}/predictions`, 'POST', { homeScore, awayScore });
