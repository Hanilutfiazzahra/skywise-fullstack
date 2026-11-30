const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

let accessToken = null;
let unauthorizedHandler = null;

export function setAccessToken(token) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

export function handleUnauthorized() {
  if (accessToken && unauthorizedHandler) {
    unauthorizedHandler();
  }
}

export function ambilPesanError(status, body) {
  if (status === 429) return 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.';
  if (Array.isArray(body.message)) return body.message.join(', ');
  if (body.message) return body.message;
  return `Permintaan gagal (${status}).`;
}

async function postJson(path, data) {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL belum diatur.');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(ambilPesanError(response.status, body));
  }
  return body;
}

export function registerUser(data) {
  return postJson('/auth/register', data);
}

export function loginUser(data) {
  return postJson('/auth/login', data);
}
