import { ambilPesanError, getAccessToken, handleUnauthorized } from './authService.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function request(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL belum diatur. Konfigurasikan URL backend saat API tersedia.');
  }

  const token = getAccessToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (response.status === 401) {
    handleUnauthorized();
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(ambilPesanError(response.status, body));
  }

  if (response.status === 204) return null;
  return response.json();
}

export function getLessons() {
  return request('/lessons');
}

export function createLesson(lesson) {
  return request('/lessons', {
    method: 'POST',
    body: JSON.stringify(lesson),
  });
}

export function updateLesson(id, lesson) {
  return request(`/lessons/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(lesson),
  });
}

export function deleteLessonById(id) {
  return request(`/lessons/${id}`, { method: 'DELETE' });
}

export function generateLessonDraft(topic) {
  return request('/ai/lesson-draft', {
    method: 'POST',
    body: JSON.stringify({ topic }),
  });
}
