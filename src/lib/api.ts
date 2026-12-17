import { API_URL } from "./api-url";

const TOKEN_KEY = "m5c-admin-token";

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(t: string) {
  localStorage.setItem(TOKEN_KEY, t);
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as any)?.message || `Request failed (${res.status})`);
  }
  return data as T;
}

export type StatsCard = {
  label: string;
  value: string;
  change: string;
  tone: string;
};
export type ProgressItem = { label: string; value: number };
export type StatsResponse = { cards: StatsCard[]; progress: ProgressItem[] };

export type Shipment = {
  _id: string;
  reference: string;
  service: string;
  destination: string;
  status: string;
  updatedAt: string;
};

export type ContactItem = {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  topic?: string;
  product?: string;
  message?: string;
  consent?: boolean;
  kind: "contact" | "health-check";
  status: "new" | "contacted" | "closed";
  createdAt: string;
};

export const api = {
  login: (id: string, password: string) =>
    request<{
      token: string;
      admin: { id: string; name: string; email: string };
    }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ id, password }),
    }),
  me: () =>
    request<{ id: string; name: string; email: string }>("/api/auth/me"),

  stats: () => request<StatsResponse>("/api/stats"),
  shipments: () => request<{ items: Shipment[] }>("/api/shipments"),
  contacts: () => request<{ items: ContactItem[] }>("/api/contact"),

  submitContact: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; id: string }>("/api/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  updateContactStatus: (id: string, status: ContactItem["status"]) =>
    request<any>(`/api/contact/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};
