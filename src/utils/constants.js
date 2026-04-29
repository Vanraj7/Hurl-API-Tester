export const HTTP_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']

export const METHOD_COLORS = {
  GET:     { bg: 'rgba(0,255,136,0.12)',  text: '#00ff88', border: 'rgba(0,255,136,0.3)'  },
  POST:    { bg: 'rgba(96,165,250,0.12)', text: '#60a5fa', border: 'rgba(96,165,250,0.3)' },
  PUT:     { bg: 'rgba(251,191,36,0.12)', text: '#fbbf24', border: 'rgba(251,191,36,0.3)' },
  PATCH:   { bg: 'rgba(167,139,250,0.12)',text: '#a78bfa', border: 'rgba(167,139,250,0.3)'},
  DELETE:  { bg: 'rgba(248,113,113,0.12)',text: '#f87171', border: 'rgba(248,113,113,0.3)'},
  HEAD:    { bg: 'rgba(45,212,191,0.12)', text: '#2dd4bf', border: 'rgba(45,212,191,0.3)' },
  OPTIONS: { bg: 'rgba(251,146,60,0.12)', text: '#fb923c', border: 'rgba(251,146,60,0.3)' },
}

export const STATUS_COLORS = {
  2: '#00ff88',
  3: '#fbbf24',
  4: '#f87171',
  5: '#f87171',
}

export function getStatusColor(status) {
  if (!status) return '#6b7280'
  return STATUS_COLORS[Math.floor(status / 100)] || '#6b7280'
}

export function getStatusLabel(status) {
  const labels = {
    200: 'OK', 201: 'Created', 204: 'No Content',
    301: 'Moved Permanently', 302: 'Found', 304: 'Not Modified',
    400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden',
    404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict',
    422: 'Unprocessable Entity', 429: 'Too Many Requests',
    500: 'Internal Server Error', 502: 'Bad Gateway', 503: 'Service Unavailable',
  }
  return labels[status] || 'Unknown'
}

export const DEFAULT_COLLECTIONS = [
  {
    id: 'demo',
    name: 'Demo Requests',
    requests: [
      {
        id: 'r1',
        name: 'Get All Posts',
        method: 'GET',
        url: 'https://jsonplaceholder.typicode.com/posts',
        headers: [{ key: 'Accept', value: 'application/json', enabled: true }],
        params: [{ key: 'userId', value: '1', enabled: true }],
        body: '',
        bodyType: 'json',
        auth: { type: 'none', token: '' },
      },
      {
        id: 'r2',
        name: 'Create a Post',
        method: 'POST',
        url: 'https://jsonplaceholder.typicode.com/posts',
        headers: [
          { key: 'Content-Type', value: 'application/json', enabled: true },
          { key: 'Accept', value: 'application/json', enabled: true },
        ],
        params: [],
        body: JSON.stringify({ title: 'Hello World', body: 'Test post body', userId: 1 }, null, 2),
        bodyType: 'json',
        auth: { type: 'none', token: '' },
      },
      {
        id: 'r3',
        name: 'Get a User',
        method: 'GET',
        url: 'https://jsonplaceholder.typicode.com/users/1',
        headers: [],
        params: [],
        body: '',
        bodyType: 'json',
        auth: { type: 'none', token: '' },
      },
      {
        id: 'r4',
        name: 'Delete a Post',
        method: 'DELETE',
        url: 'https://jsonplaceholder.typicode.com/posts/1',
        headers: [],
        params: [],
        body: '',
        bodyType: 'json',
        auth: { type: 'none', token: '' },
      },
    ],
  },
]

export function newRequest(overrides = {}) {
  return {
    id: Date.now().toString(),
    name: 'New Request',
    method: 'GET',
    url: '',
    headers: [],
    params: [],
    body: '',
    bodyType: 'json',
    auth: { type: 'none', token: '', username: '', password: '' },
    ...overrides,
  }
}
