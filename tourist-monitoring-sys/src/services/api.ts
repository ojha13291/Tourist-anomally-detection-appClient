import { log } from './logger';

const API = import.meta.env.VITE_API_URL;

async function json<T>(method: string, path: string, body?: unknown, token?: string): Promise<{ ok: boolean; status: number; data: T | any }> {
  if (!API) {
    log.error('VITE_API_URL missing; cannot call API', { env: import.meta.env });
    throw new Error('Missing VITE_API_URL');
  }
  try {
    const res = await fetch(`${API}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    const ok = res.ok;
    if (!ok) log.error(`API ${method} ${path} failed`, { status: res.status, data });
    return { ok, status: res.status, data };
  } catch (e) {
    log.error(`API ${method} ${path} network error`, { e });
    throw e;
  }
}

export const Api = {
  listUsers: (token?: string) => json('GET', '/users', undefined, token),
  ackSOS: (id: string, token?: string) => json('POST', `/sos/${id}/ack`, {}, token),
  closeSOS: (id: string, notes: string, token?: string) => json('POST', `/sos/${id}/close`, { notes }, token),
  // Optional: Pull current location if needed
  currentLocation: (token?: string) => json('GET', `/location/current`, undefined, token)
};
