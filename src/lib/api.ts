export type ServerSummary = {
  id: string;
  name: string;
  host: string;
  gamePort: number;
  rconPort: number;
  rconPassword: string;
  status: string;
  lastSeenAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ServerInfo = {
  name: string;
  map: string;
  seed: string;
  size: string;
  fps: number;
  uptime: string;
  players: number;
  maxPlayers: number;
  queue: number;
  wipeTime: string;
};

export type AuthUser = {
  id: string;
  steamId: string;
  username: string;
  avatarUrl?: string | null;
  role: string;
  createdAt: string;
  updatedAt: string;
};

const AUTH_TOKEN_KEY = 'mundo-perdido-auth-token';
const AUTH_USER_KEY = 'mundo-perdido-auth-user';

export function getStoredAuth() {
  if (typeof window === 'undefined') return { token: null as string | null, user: null as AuthUser | null };
  const token = window.localStorage.getItem(AUTH_TOKEN_KEY);
  const storedUser = window.localStorage.getItem(AUTH_USER_KEY);
  return {
    token,
    user: storedUser ? (JSON.parse(storedUser) as AuthUser) : null,
  };
}

export function saveStoredAuth(token: string, user: AuthUser | null) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(AUTH_TOKEN_KEY, token);
  if (user) {
    window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  } else {
    window.localStorage.removeItem(AUTH_USER_KEY);
  }
}

export function clearStoredAuth() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
  window.localStorage.removeItem(AUTH_USER_KEY);
}

export function hydrateAuthFromQuery(search: string) {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(search);
  const token = params.get('token');
  const authState = params.get('auth');

  if (authState === 'success' && token) {
    saveStoredAuth(token, null);
    return true;
  }

  if (authState === 'error') {
    clearStoredAuth();
  }

  return false;
}

const BACKEND_BASE_URL = import.meta.env.VITE_BACKEND_URL ?? '';

function buildApiUrl(path: string) {
  if (!BACKEND_BASE_URL) {
    return path;
  }

  return `${BACKEND_BASE_URL.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const auth = getStoredAuth();
  const headers = new Headers(init?.headers);
  headers.set('Accept', 'application/json');
  if (auth.token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${auth.token}`);
  }

  const response = await fetch(buildApiUrl(path), {
    ...init,
    headers,
  });

  if (!response.ok) {
    if (response.status === 401) {
      clearStoredAuth();
    }
    throw new Error(`Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getProfile(): Promise<{ user: AuthUser }> {
  return apiFetch<{ user: AuthUser }>('/api/profile');
}

export async function logout(): Promise<void> {
  try {
    await apiFetch('/api/auth/logout', { method: 'POST' });
  } catch {
    // Ignore logout errors and clear the local session anyway.
  }
  clearStoredAuth();
}

export async function getServers(): Promise<ServerSummary[]> {
  return apiFetch<ServerSummary[]>('/api/server');
}

export async function getServerInfo(serverId: string): Promise<ServerInfo> {
  return apiFetch<ServerInfo>(`/api/server/info/${serverId}`);
}

export async function getServerStatus(serverId: string): Promise<{ status: string }> {
  return apiFetch<{ status: string }>(`/api/server/status/${serverId}`);
}

function buildWebSocketUrl() {
  if (typeof window === 'undefined') {
    return '';
  }

  if (BACKEND_BASE_URL) {
    const backendUrl = new URL(BACKEND_BASE_URL);
    const protocol = backendUrl.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${protocol}//${backendUrl.host}/ws`;
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${window.location.host}/ws`;
}

export function loginWithSteam() {
  if (typeof window !== 'undefined') {
    window.location.assign(buildApiUrl('/api/auth/steam/start'));
  }
}

export function connectLiveUpdates(onMessage: (message: { type: string; payload: unknown }) => void) {
  if (typeof window === 'undefined') {
    return { close: () => undefined } as WebSocket;
  }

  const socket = new WebSocket(buildWebSocketUrl());

  socket.addEventListener('message', (event) => {
    try {
      const parsed = JSON.parse(event.data) as { type: string; payload: unknown };
      onMessage(parsed);
    } catch {
      // Ignore malformed payloads from the live feed.
    }
  });

  return socket;
}
