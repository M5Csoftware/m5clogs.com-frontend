import type { BlogPost } from "./blogs";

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
  const res = await fetch(path, {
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

export type QuoteRequestItem = {
  _id: string;
  reference: string;
  businessType: "business" | "sole-proprietor";
  name: string;
  businessName?: string;
  phone: string;
  email?: string;
  gstNumber?: string;
  mode: "parcel" | "air" | "sea";
  destinationCode: string;
  destination: string;
  weight: number;
  length?: number;
  width?: number;
  height?: number;
  volumetricWeight: number;
  chargeableWeight: number;
  product: string;
  quantity?: string;
  monthlyVolume?: string;
  pickupCity?: string;
  notes?: string;
  consent?: boolean;
  status: "new" | "verified" | "contacted" | "converted" | "closed";
  salesNotes?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type TicketItem = {
  _id: string;
  reference: string;
  name: string;
  phone: string;
  email?: string;
  shipmentReference?: string;
  issue: string;
  priority: "Normal" | "Urgent: shipment at risk";
  details: string;
  consent?: boolean;
  status: "new" | "in-progress" | "resolved" | "closed";
  agentNotes?: string;
  handledBy?: string;
  handledAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type SeaFreightItem = {
  _id: string;
  reference: string;
  name: string;
  phone: string;
  email?: string;
  shipperCity: string;
  destinationPort: string;
  containerType: "lcl" | "20ft" | "40ft" | "40hc" | "unsure";
  volume: string;
  commodity: string;
  grossWeightKg?: string;
  incoterm?: "EXW" | "FOB" | "CIF" | "DDP" | "DAP" | "Not sure";
  pickupDate?: string;
  notes?: string;
  consent?: boolean;
  status: "new" | "verified" | "contacted" | "converted" | "closed";
  salesNotes?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  createdAt: string;
  updatedAt: string;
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

  // ---------- Quote requests ----------
  submitQuote: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; id: string; reference: string }>("/api/quotes", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  quotes: (status?: string) =>
    request<{ items: QuoteRequestItem[] }>(
      `/api/quotes${status ? `?status=${status}` : ""}`,
    ),

  quote: (id: string) => request<QuoteRequestItem>(`/api/quotes/${id}`),

  updateQuote: (
    id: string,
    body: {
      status?: QuoteRequestItem["status"];
      salesNotes?: string;
      verifiedBy?: string;
    },
  ) =>
    request<QuoteRequestItem>(`/api/quotes/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  deleteQuote: (id: string) =>
    request<{ ok: boolean }>(`/api/quotes/${id}`, { method: "DELETE" }),

  // ---------- Support tickets ----------
  submitTicket: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; id: string; reference: string }>("/api/tickets", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  tickets: (status?: string) =>
    request<{ items: TicketItem[] }>(
      `/api/tickets${status ? `?status=${status}` : ""}`,
    ),

  ticket: (id: string) => request<TicketItem>(`/api/tickets/${id}`),

  updateTicket: (
    id: string,
    body: {
      status?: TicketItem["status"];
      agentNotes?: string;
      handledBy?: string;
    },
  ) =>
    request<TicketItem>(`/api/tickets/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  deleteTicket: (id: string) =>
    request<{ ok: boolean }>(`/api/tickets/${id}`, { method: "DELETE" }),

  // ---------- Blogs ----------
  blogs: () =>
    request<{ success: boolean; data: BlogPost[] }>("/api/admin/blogs"),

  createBlog: (payload: BlogPost) =>
    request<{ success: boolean; data?: BlogPost; message?: string }>(
      "/api/admin/blogs",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    ),

  updateBlog: (id: string, payload: BlogPost) =>
    request<{ success: boolean; data?: BlogPost; message?: string }>(
      `/api/admin/blogs/${encodeURIComponent(id)}`,
      {
        method: "PUT",
        body: JSON.stringify(payload),
      },
    ),

  deleteBlog: (id: string) =>
    request<{ success: boolean; message?: string }>(
      `/api/admin/blogs/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    ),

  uploadImage: (dataUri: string) =>
    request<{
      url?: string;
      publicId?: string;
      error?: string;
      message?: string;
    }>("/api/admin/upload", {
      method: "POST",
      body: JSON.stringify({ dataUri }),
    }),

  // ---------- Sea freight enquiries ----------
  submitSeaFreight: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; id: string; reference: string }>(
      "/api/sea-freight",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    ),

  seaFreight: (status?: string) =>
    request<{ items: SeaFreightItem[] }>(
      `/api/sea-freight${status ? `?status=${status}` : ""}`,
    ),

  seaFreightItem: (id: string) =>
    request<SeaFreightItem>(`/api/sea-freight/${id}`),

  updateSeaFreight: (
    id: string,
    body: {
      status?: SeaFreightItem["status"];
      salesNotes?: string;
      verifiedBy?: string;
    },
  ) =>
    request<SeaFreightItem>(`/api/sea-freight/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  deleteSeaFreight: (id: string) =>
    request<{ ok: boolean }>(`/api/sea-freight/${id}`, { method: "DELETE" }),
};
