import { reactive } from 'vue';

// Gedeelde login-gegevens. reactive => de UI past zich automatisch aan.
// localStorage => je blijft ingelogd na F5.
export const auth = reactive({
  token: localStorage.getItem('token'),
  username: localStorage.getItem('username'),
});

export function saveLogin(token, username) {
  auth.token = token;
  auth.username = username;
  localStorage.setItem('token', token);
  localStorage.setItem('username', username);
}

export function logout() {
  auth.token = null;
  auth.username = null;
  localStorage.removeItem('token');
  localStorage.removeItem('username');
}
