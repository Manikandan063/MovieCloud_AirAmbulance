const DEFAULT_BASE = import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? 'https://air-ambulance-moviecloud-1.onrender.com' : 'http://localhost:8000');

function getToken() {
  try {
    return localStorage.getItem('token') || '';
  } catch {
    return '';
  }
}

function buildUrl(path: string) {
  if (!path) return DEFAULT_BASE;
  if (path.startsWith('http')) return path;
  // ensure leading slash
  if (!path.startsWith('/')) path = `/${path}`;
  return `${DEFAULT_BASE}${path}`;
}

async function request(path: string, options: RequestInit = {}) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(buildUrl(path), { ...options, headers });

  const text = await res.text();
  const contentType = res.headers.get('content-type') || '';
  let data: any = text;
  if (contentType.includes('application/json') && text) {
    try { data = JSON.parse(text); } catch { data = text; }
  }

  if (!res.ok) {
    const err: any = new Error(data?.detail || data || 'API request failed');
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

export const apiClient = {
  get: (path: string) => request(path, { method: 'GET' }),
  post: (path: string, body?: any) => request(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: (path: string, body?: any) => request(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
  del: (path: string) => request(path, { method: 'DELETE' }),
  rawRequest: request,
};

export default apiClient;
