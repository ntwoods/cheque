const API_BASE = import.meta.env.VITE_API_BASE;

function buildUrl(action, params = {}) {
  if (!API_BASE) {
    throw new Error('VITE_API_BASE is not configured');
  }
  const url = new URL(API_BASE);
  if (action) {
    url.searchParams.set('action', action);
  }
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });
  return url.toString();
}

async function apiRequest(action, { method = 'POST', body, idToken, query } = {}) {
  const url = buildUrl(action, query);
  const headers = {};
  let payload = body ? { ...body } : {};

  if (method !== 'GET') {
    headers['Content-Type'] = 'application/json';
  }

  if (idToken) {
    headers.Authorization = `Bearer ${idToken}`;
    if (!payload.id_token) {
      payload.id_token = idToken;
    }
  }

  const response = await fetch(url, {
    method,
    headers,
    body: method === 'GET' ? undefined : JSON.stringify(payload),
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : {};
  } catch (err) {
    throw new Error('Invalid response from server');
  }

  if (!response.ok || data.ok === false) {
    throw new Error(data.error || 'Request failed');
  }

  return data.data ?? data;
}

export const api = {
  authMe: (idToken) => apiRequest('authMe', { idToken }),
  createCheque: (payload, idToken) => apiRequest('createCheque', { body: payload, idToken }),
  listCheques: (filters, idToken) => apiRequest('listCheques', { body: filters, idToken }),
  getChequeJourney: (payload, idToken) => apiRequest('getChequeJourney', { body: payload, idToken }),
  addEvent: (payload, idToken) => apiRequest('addEvent', { body: payload, idToken }),
  health: () => apiRequest('health', { method: 'GET' }),
};

export function buildImageUrl(fileId, idToken) {
  return buildUrl('image', { fileId, id_token: idToken });
}
