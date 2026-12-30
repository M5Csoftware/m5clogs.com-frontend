"use client";

import { useEffect, useState, useCallback } from "react";
import type { FormEvent } from "react";
import { AdminSidebar, type AdminView } from "@/components/admin/admin-sidebar";
import { BlogManager } from "@/components/admin/blog-manager";
import {
  api,
  setToken,
  clearToken,
  getToken,
  type StatsCard,
  type ProgressItem,
  type Shipment,
  type ContactItem,
  type QuoteRequestItem,
  type TicketItem,
} from "@/lib/api";

export function AdminPanel() {
  const [checked, setChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [view, setView] = useState<AdminView>("Dashboard");
  const [adminName, setAdminName] = useState("Administrator");
  const [adminEmail, setAdminEmail] = useState("admin@m5clogs.com");

  const [stats, setStats] = useState<StatsCard[]>([]);
  const [progress, setProgress] = useState<ProgressItem[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequestItem[]>([]);
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequestItem | null>(
    null,
  );
  const [salesNoteDraft, setSalesNoteDraft] = useState("");
  const [tickets, setTickets] = useState<TicketItem[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<TicketItem | null>(null);
  const [ticketNoteDraft, setTicketNoteDraft] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  }, []);

  // Restore session on mount
  useEffect(() => {
    const token = getToken();
    if (!token) {
      setChecked(true);
      return;
    }
    api
      .me()
      .then((me) => {
        setAdminName(me.name || "Administrator");
        setAdminEmail(me.email || "admin@m5clogs.com");
        setAuthenticated(true);
        loadAll();
      })
      .catch(() => clearToken())
      .finally(() => setChecked(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [s, sh, ct, q, tk] = await Promise.all([
        api.stats(),
        api.shipments(),
        api.contacts(),
        api.quotes(),
        api.tickets(),
      ]);
      setStats(s.cards || []);
      setProgress(s.progress || []);
      setShipments(sh.items || []);
      setContacts(ct.items || []);
      setQuotes(
        (q.items || []).map((qr) => ({
          ...qr,
          reference: qr.reference ?? "",
          name: qr.name ?? "",
          phone: qr.phone ?? "",
          product: qr.product ?? "",
          destination: qr.destination ?? "",
          destinationCode: qr.destinationCode ?? "",
          mode: qr.mode ?? "parcel",
          businessType: qr.businessType ?? "sole-proprietor",
          weight: qr.weight ?? 0,
          volumetricWeight: qr.volumetricWeight ?? 0,
          chargeableWeight: qr.chargeableWeight ?? 0,
          status: qr.status ?? "new",
          createdAt: qr.createdAt ?? new Date().toISOString(),
          updatedAt: qr.updatedAt ?? new Date().toISOString(),
        })),
      );
      setTickets(
        (tk.items || []).map((t) => ({
          ...t,
          reference: t.reference ?? "",
          name: t.name ?? "",
          phone: t.phone ?? "",
          issue: t.issue ?? "",
          details: t.details ?? "",
          priority: t.priority ?? "Normal",
          status: t.status ?? "new",
          createdAt: t.createdAt ?? new Date().toISOString(),
          updatedAt: t.updatedAt ?? new Date().toISOString(),
        })),
      );
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const id = String(data.get("id") ?? "");
    const password = String(data.get("password") ?? "");

    try {
      const res = await api.login(id, password);
      setToken(res.token);
      setAdminName(res.admin.name || "Administrator");
      setAdminEmail(res.admin.email || "admin@m5clogs.com");
      setAuthenticated(true);
      await loadAll();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed");
    }
  }

  function handleLogout() {
    clearToken();
    setAuthenticated(false);
    setStats([]);
    setProgress([]);
    setShipments([]);
    setContacts([]);
    setQuotes([]);
    setSelectedQuote(null);
    setTickets([]);
    setSelectedTicket(null);
    setView("Dashboard");
  }

  async function updateContactStatus(
    id: string,
    status: ContactItem["status"],
  ) {
    // optimistic update
    setContacts((prev) =>
      prev.map((c) => (c._id === id ? { ...c, status } : c)),
    );
    try {
      await api.updateContactStatus(id, status);
    } catch (e) {
      console.error(e);
      loadAll(); // reload to resync on failure
    }
  }

  async function updateQuote(
    id: string,
    body: { status?: QuoteRequestItem["status"]; salesNotes?: string },
  ) {
    // optimistic update
    setQuotes((prev) =>
      prev.map((q) => (q._id === id ? { ...q, ...body } : q)),
    );
    setSelectedQuote((prev) =>
      prev && prev._id === id ? { ...prev, ...body } : prev,
    );
    try {
      await api.updateQuote(id, { ...body, verifiedBy: adminName });
    } catch (e) {
      console.error(e);
      loadAll(); // reload to resync on failure
    }
  }

  function openQuote(q: QuoteRequestItem) {
    setSelectedQuote(q);
    setSalesNoteDraft(q.salesNotes ?? "");
  }

  async function updateTicket(
    id: string,
    body: { status?: TicketItem["status"]; agentNotes?: string },
  ) {
    // optimistic update
    setTickets((prev) =>
      prev.map((t) => (t._id === id ? { ...t, ...body } : t)),
    );
    setSelectedTicket((prev) =>
      prev && prev._id === id ? { ...prev, ...body } : prev,
    );
    try {
      await api.updateTicket(id, { ...body, handledBy: adminName });
    } catch (e) {
      console.error(e);
      loadAll(); // reload to resync on failure
    }
  }

  function openTicket(t: TicketItem) {
    setSelectedTicket(t);
    setTicketNoteDraft(t.agentNotes ?? "");
  }

  // ---------- Derived dashboard numbers (live, from lists) ----------
  const newQuotes = quotes.filter((q) => q.status === "new").length;
  const verifiedQuotes = quotes.filter((q) => q.status === "verified").length;
  const contactedQuotes = quotes.filter((q) => q.status === "contacted").length;
  const convertedQuotes = quotes.filter((q) => q.status === "converted").length;
  const openTickets = tickets.filter(
    (t) => t.status === "new" || t.status === "in-progress",
  ).length;
  const urgentTickets = tickets.filter(
    (t) => t.priority === "Urgent: shipment at risk" && t.status !== "closed",
  ).length;
  const newContacts = contacts.filter((c) => c.status === "new").length;
  const activeShipments = shipments.filter(
    (s) => s.status && s.status.toLowerCase() !== "delivered",
  ).length;

  const liveCards: StatsCard[] = [
    {
      label: "New quote requests",
      value: String(newQuotes),
      change: `${quotes.length} total`,
      tone: "blue",
    },
    {
      label: "Open tickets",
      value: String(openTickets),
      change: urgentTickets > 0 ? `${urgentTickets} urgent` : "No urgent",
      tone: urgentTickets > 0 ? "red" : "green",
    },
    {
      label: "New enquiries",
      value: String(newContacts),
      change: `${contacts.length} total`,
      tone: "amber",
    },
    {
      label: "Active shipments",
      value: String(activeShipments),
      change: `${shipments.length} total`,
      tone: "purple",
    },
  ];

  const liveProgress: ProgressItem[] = [
    {
      label: "Quotes → verified",
      value: quotes.length
        ? Math.round(
            ((verifiedQuotes + contactedQuotes + convertedQuotes) /
              quotes.length) *
              100,
          )
        : 0,
    },
    {
      label: "Quotes → contacted",
      value: quotes.length
        ? Math.round(
            ((contactedQuotes + convertedQuotes) / quotes.length) * 100,
          )
        : 0,
    },
    {
      label: "Quotes → converted",
      value: quotes.length
        ? Math.round((convertedQuotes / quotes.length) * 100)
        : 0,
    },
    {
      label: "Tickets resolved",
      value: tickets.length
        ? Math.round(
            (tickets.filter(
              (t) => t.status === "resolved" || t.status === "closed",
            ).length /
              tickets.length) *
              100,
          )
        : 0,
    },
  ];

  if (!checked) return null;

  // ---------- Login screen (unchanged design) ----------
  if (!authenticated) {
    return (
      <main className="admin-shell admin-login-shell">
        <section
          className="admin-login-card"
          aria-labelledby="admin-login-title"
        >
          <div className="admin-login-brand">
            <span className="admin-logo">M5C</span>
            <span>
              <strong>M5C Logistics</strong>
              <small>Administration</small>
            </span>
          </div>
          <div className="admin-login-heading">
            <p>Welcome back</p>
            <h1 id="admin-login-title">Sign in to your account</h1>
            <span>Use your administrator credentials to continue.</span>
          </div>
          <form className="admin-login-form" onSubmit={handleLogin}>
            <label htmlFor="admin-id">Admin ID</label>
            <input
              autoComplete="username"
              id="admin-id"
              name="id"
              placeholder="Enter admin ID"
              required
            />
            <label htmlFor="admin-password">Password</label>
            <div className="admin-password-field">
              <input
                autoComplete="current-password"
                id="admin-password"
                name="password"
                placeholder="Enter password"
                required
                type={showPassword ? "text" : "password"}
              />
              <button
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 4.2A10.8 10.8 0 0112 4c5.5 0 9.5 5.3 9.5 8 0 1.1-.7 2.7-1.8 4.1M6.2 6.2C3.9 7.8 2.5 10.2 2.5 12c0 2.7 4 8 9.5 8 1.2 0 2.4-.3 3.5-.8" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2.5 12c0-2.7 4-8 9.5-8s9.5 5.3 9.5 8-4 8-9.5 8-9.5-5.3-9.5-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
            {error && (
              <p className="admin-login-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit">Sign in</button>
          </form>
          <p className="admin-login-note">
            Authorized personnel only. All access is monitored.
          </p>
        </section>
      </main>
    );
  }

  // ---------- Authenticated shell ----------
  return (
    <main className="admin-shell">
      <AdminSidebar
        activeItem={view}
        onNavigate={setView}
        onLogout={handleLogout}
      />

      <section className="admin-content">
        <header className="admin-header">
          <div>
            <p>
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
            <h1>Good morning, Admin</h1>
          </div>
          <div className="admin-profile">
            <span>AD</span>
            <div>
              <strong>{adminName}</strong>
              <small>{adminEmail}</small>
            </div>
          </div>
        </header>

        {view === "Dashboard" && (
          <>
            {loading && <p style={{ padding: "0 1.5rem" }}>Loading…</p>}

            <div className="admin-stats">
              {liveCards.map((stat) => (
                <article className="admin-stat" key={stat.label}>
                  <div className={`admin-stat-icon ${stat.tone}`}>↗</div>
                  <p>{stat.label}</p>
                  <strong>{stat.value}</strong>
                  <small>{stat.change}</small>
                </article>
              ))}
            </div>

            <div className="admin-grid">
              <section className="admin-card admin-shipments">
                <div className="admin-card-heading">
                  <div>
                    <h2>Recent shipments</h2>
                    <p>Latest shipment activity</p>
                  </div>
                  <button type="button" onClick={loadAll}>
                    Refresh
                  </button>
                </div>
                <div className="admin-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Reference</th>
                        <th>Service</th>
                        <th>Destination</th>
                        <th>Status</th>
                        <th>Updated</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipments.slice(0, 5).map((s) => (
                        <tr key={s._id}>
                          <td>
                            <strong>{s.reference}</strong>
                          </td>
                          <td>{s.service}</td>
                          <td>{s.destination}</td>
                          <td>
                            <span
                              className={`admin-status ${s.status
                                .toLowerCase()
                                .replace(/\s+/g, "-")}`}
                            >
                              {s.status}
                            </span>
                          </td>
                          <td>{new Date(s.updatedAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                      {shipments.length === 0 && !loading && (
                        <tr>
                          <td
                            colSpan={5}
                            style={{ textAlign: "center", padding: "1rem" }}
                          >
                            No shipments yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="admin-card admin-overview">
                <div className="admin-card-heading">
                  <div>
                    <h2>Operations overview</h2>
                    <p>Current workload</p>
                  </div>
                </div>
                {liveProgress.map((p) => (
                  <div className="admin-progress" key={p.label}>
                    <div>
                      <span>{p.label}</span>
                      <strong>{p.value}%</strong>
                    </div>
                    <progress max="100" value={p.value}>
                      {p.value}%
                    </progress>
                  </div>
                ))}
              </section>
            </div>

            <div className="admin-grid" style={{ marginTop: "1.25rem" }}>
              <section className="admin-card admin-shipments">
                <div className="admin-card-heading">
                  <div>
                    <h2>Latest quote requests</h2>
                    <p>Newest first</p>
                  </div>
                  <button type="button" onClick={() => setView("Quotes")}>
                    View all
                  </button>
                </div>
                <div className="admin-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Reference</th>
                        <th>Customer</th>
                        <th>Route</th>
                        <th>Status</th>
                        <th>Received</th>
                      </tr>
                    </thead>
                    <tbody>
                      {quotes.slice(0, 5).map((q) => (
                        <tr key={q._id}>
                          <td>
                            <strong>{q.reference || "—"}</strong>
                          </td>
                          <td>
                            {q.name || "—"}
                            <br />
                            <small>{q.phone || "—"}</small>
                          </td>
                          <td>
                            {q.mode} → {q.destination || "—"}
                          </td>
                          <td>
                            <span className={`admin-status ${q.status}`}>
                              {q.status}
                            </span>
                          </td>
                          <td>{new Date(q.createdAt).toLocaleString()}</td>
                        </tr>
                      ))}
                      {quotes.length === 0 && !loading && (
                        <tr>
                          <td
                            colSpan={5}
                            style={{ textAlign: "center", padding: "1rem" }}
                          >
                            No quote requests yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="admin-card admin-shipments">
                <div className="admin-card-heading">
                  <div>
                    <h2>Latest tickets</h2>
                    <p>Newest first</p>
                  </div>
                  <button type="button" onClick={() => setView("Tickets")}>
                    View all
                  </button>
                </div>
                <div className="admin-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Reference</th>
                        <th>Customer</th>
                        <th>Issue</th>
                        <th>Status</th>
                        <th>Received</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tickets.slice(0, 5).map((t) => (
                        <tr key={t._id}>
                          <td>
                            <strong>{t.reference || "—"}</strong>
                          </td>
                          <td>
                            {t.name || "—"}
                            <br />
                            <small>{t.phone || "—"}</small>
                          </td>
                          <td>{t.issue || "—"}</td>
                          <td>
                            <span className={`admin-status ${t.status}`}>
                              {t.status}
                            </span>
                          </td>
                          <td>{new Date(t.createdAt).toLocaleString()}</td>
                        </tr>
                      ))}
                      {tickets.length === 0 && !loading && (
                        <tr>
                          <td
                            colSpan={5}
                            style={{ textAlign: "center", padding: "1rem" }}
                          >
                            No tickets yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </>
        )}

        {view === "Quotes" && (
          <>
            <section
              className="admin-card admin-shipments"
              style={{ marginTop: "1.5rem" }}
            >
              <div className="admin-card-heading">
                <div>
                  <h2>Quote requests</h2>
                  <p>
                    {quotes.length} total — verify details, then contact for
                    slab &amp; bulk rates
                  </p>
                </div>
                <button type="button" onClick={loadAll}>
                  Refresh
                </button>
              </div>

              <div className="admin-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Type</th>
                      <th>Customer</th>
                      <th>GST</th>
                      <th>Shipment</th>
                      <th>Weight</th>
                      <th>Volume</th>
                      <th>Status</th>
                      <th>Received</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotes.map((q) => (
                      <tr key={q._id}>
                        <td>
                          <strong>{q.reference}</strong>
                        </td>
                        <td>
                          <span className={`admin-status ${q.businessType}`}>
                            {q.businessType === "business"
                              ? "Business"
                              : "Sole prop."}
                          </span>
                        </td>
                        <td>
                          <strong>{q.name}</strong>
                          {q.businessName && (
                            <>
                              <br />
                              <small>{q.businessName}</small>
                            </>
                          )}
                          <br />
                          <small>{q.phone}</small>
                          {q.email && (
                            <>
                              <br />
                              <small>{q.email}</small>
                            </>
                          )}
                        </td>
                        <td>{q.gstNumber || "—"}</td>
                        <td>
                          {q.product || "—"}
                          <br />
                          <small>
                            {q.mode} → {q.destination || "—"}
                          </small>
                        </td>
                        <td>
                          {Number(q.weight || 0).toFixed(2)} kg
                          <br />
                          <small>
                            chg. {Number(q.chargeableWeight || 0).toFixed(2)} kg
                          </small>
                        </td>
                        <td>{q.monthlyVolume || "—"}</td>
                        <td>
                          <select
                            aria-label="Quote status"
                            value={q.status}
                            onChange={(e) =>
                              updateQuote(q._id, {
                                status: e.target
                                  .value as QuoteRequestItem["status"],
                              })
                            }
                          >
                            <option value="new">new</option>
                            <option value="verified">verified</option>
                            <option value="contacted">contacted</option>
                            <option value="converted">converted</option>
                            <option value="closed">closed</option>
                          </select>
                        </td>
                        <td>{new Date(q.createdAt).toLocaleString()}</td>
                        <td>
                          <button type="button" onClick={() => openQuote(q)}>
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                    {quotes.length === 0 && !loading && (
                      <tr>
                        <td
                          colSpan={10}
                          style={{ textAlign: "center", padding: "1rem" }}
                        >
                          No quote requests yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {selectedQuote && (
              <section
                className="admin-card"
                style={{
                  marginTop: "1.25rem",
                  padding: "1.25rem",
                  border: "1px solid rgba(0,0,0,.08)",
                }}
              >
                <div className="admin-card-heading">
                  <div>
                    <h2>Verify — {selectedQuote.reference}</h2>
                    <p>
                      {selectedQuote.businessType === "business"
                        ? "Business owner"
                        : "Sole proprietor"}{" "}
                      · {selectedQuote.name}
                    </p>
                  </div>
                  <button type="button" onClick={() => setSelectedQuote(null)}>
                    Close
                  </button>
                </div>

                <dl
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "0.75rem",
                    margin: "1rem 0",
                  }}
                >
                  <div>
                    <dt>Phone</dt>
                    <dd>{selectedQuote.phone || "—"}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{selectedQuote.email || "—"}</dd>
                  </div>
                  <div>
                    <dt>GST</dt>
                    <dd>{selectedQuote.gstNumber || "—"}</dd>
                  </div>
                  <div>
                    <dt>Mode / route</dt>
                    <dd>
                      {selectedQuote.mode} → {selectedQuote.destination || "—"}
                    </dd>
                  </div>
                  <div>
                    <dt>Weight</dt>
                    <dd>
                      {Number(selectedQuote.weight || 0).toFixed(2)} kg
                      {Number(selectedQuote.volumetricWeight || 0) > 0 && (
                        <>
                          {" "}
                          / vol.{" "}
                          {Number(selectedQuote.volumetricWeight).toFixed(2)} kg
                        </>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>Chargeable</dt>
                    <dd>
                      {Number(selectedQuote.chargeableWeight || 0).toFixed(2)}{" "}
                      kg
                    </dd>
                  </div>
                  <div>
                    <dt>Product</dt>
                    <dd>
                      {selectedQuote.product || "—"}
                      {selectedQuote.quantity
                        ? ` · ${selectedQuote.quantity}`
                        : ""}
                    </dd>
                  </div>
                  <div>
                    <dt>Monthly volume</dt>
                    <dd>{selectedQuote.monthlyVolume || "—"}</dd>
                  </div>
                  <div>
                    <dt>Pickup city</dt>
                    <dd>{selectedQuote.pickupCity || "—"}</dd>
                  </div>
                  {selectedQuote.notes && (
                    <div style={{ gridColumn: "1 / -1" }}>
                      <dt>Customer notes</dt>
                      <dd style={{ whiteSpace: "pre-wrap" }}>
                        {selectedQuote.notes}
                      </dd>
                    </div>
                  )}
                </dl>

                <label htmlFor="sales-notes">
                  <strong>Sales notes</strong>
                </label>
                <textarea
                  id="sales-notes"
                  rows={3}
                  style={{ width: "100%", marginTop: "0.35rem" }}
                  placeholder="Verified dimensions, slab applied, follow-up date…"
                  value={salesNoteDraft}
                  onChange={(e) => setSalesNoteDraft(e.target.value)}
                />

                <div
                  className="button-row"
                  style={{
                    marginTop: "0.75rem",
                    display: "flex",
                    gap: "0.5rem",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() =>
                      updateQuote(selectedQuote._id, {
                        status: "verified",
                        salesNotes: salesNoteDraft,
                      })
                    }
                  >
                    Mark verified
                  </button>
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={() =>
                      updateQuote(selectedQuote._id, {
                        status: "contacted",
                        salesNotes: salesNoteDraft,
                      })
                    }
                  >
                    Mark contacted
                  </button>
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() =>
                      updateQuote(selectedQuote._id, {
                        salesNotes: salesNoteDraft,
                      })
                    }
                  >
                    Save notes
                  </button>
                  {selectedQuote.phone && (
                    <a
                      className="button button-outline"
                      href={`tel:${selectedQuote.phone}`}
                    >
                      Call customer
                    </a>
                  )}
                </div>
              </section>
            )}
          </>
        )}

        {view === "Contacts" && (
          <section
            className="admin-card admin-shipments"
            style={{ marginTop: "1.5rem" }}
          >
            <div className="admin-card-heading">
              <div>
                <h2>Enquiries</h2>
                <p>{contacts.length} total — newest first</p>
              </div>
              <button type="button" onClick={loadAll}>
                Refresh
              </button>
            </div>
            <div className="admin-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Kind</th>
                    <th>Topic / Product</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Received</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((c) => (
                    <tr key={c._id}>
                      <td>
                        <strong>{c.name}</strong>
                      </td>
                      <td>
                        {c.phone}
                        {c.email && (
                          <>
                            <br />
                            <small>{c.email}</small>
                          </>
                        )}
                      </td>
                      <td>
                        <span className={`admin-status ${c.kind}`}>
                          {c.kind}
                        </span>
                      </td>
                      <td>{c.topic || c.product || "—"}</td>
                      <td style={{ maxWidth: 320, whiteSpace: "pre-wrap" }}>
                        {c.message || "—"}
                      </td>
                      <td>
                        <select
                          aria-label="Contact status"
                          value={c.status}
                          onChange={(e) =>
                            updateContactStatus(
                              c._id,
                              e.target.value as ContactItem["status"],
                            )
                          }
                        >
                          <option value="new">new</option>
                          <option value="contacted">contacted</option>
                          <option value="closed">closed</option>
                        </select>
                      </td>
                      <td>{new Date(c.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                  {contacts.length === 0 && (
                    <tr>
                      <td
                        colSpan={7}
                        style={{ textAlign: "center", padding: "1rem" }}
                      >
                        No enquiries yet. Submissions from the contact form will
                        appear here.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {view === "Shipments" && (
          <section
            className="admin-card admin-shipments"
            style={{ marginTop: "1.5rem" }}
          >
            <div className="admin-card-heading">
              <div>
                <h2>All shipments</h2>
                <p>{shipments.length} total</p>
              </div>
              <button type="button" onClick={loadAll}>
                Refresh
              </button>
            </div>
            <div className="admin-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Service</th>
                    <th>Destination</th>
                    <th>Status</th>
                    <th>Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {shipments.map((s) => (
                    <tr key={s._id}>
                      <td>
                        <strong>{s.reference}</strong>
                      </td>
                      <td>{s.service}</td>
                      <td>{s.destination}</td>
                      <td>
                        <span
                          className={`admin-status ${s.status
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        >
                          {s.status}
                        </span>
                      </td>
                      <td>{new Date(s.updatedAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {view === "Tickets" && (
          <>
            <section
              className="admin-card admin-shipments"
              style={{ marginTop: "1.5rem" }}
            >
              <div className="admin-card-heading">
                <div>
                  <h2>Support tickets</h2>
                  <p>
                    {tickets.length} total — newest first. Update status as you
                    work each ticket.
                  </p>
                </div>
                <button type="button" onClick={loadAll}>
                  Refresh
                </button>
              </div>

              <div className="admin-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Customer</th>
                      <th>AWB / Ref</th>
                      <th>Issue</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Received</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tickets.map((t) => (
                      <tr key={t._id}>
                        <td>
                          <strong>{t.reference || "—"}</strong>
                        </td>
                        <td>
                          <strong>{t.name || "—"}</strong>
                          <br />
                          <small>{t.phone || "—"}</small>
                          {t.email && (
                            <>
                              <br />
                              <small>{t.email}</small>
                            </>
                          )}
                        </td>
                        <td>{t.shipmentReference || "—"}</td>
                        <td>
                          {t.issue || "—"}
                          <br />
                          <small
                            style={{
                              display: "inline-block",
                              maxWidth: 260,
                              whiteSpace: "pre-wrap",
                            }}
                          >
                            {t.details
                              ? t.details.length > 80
                                ? `${t.details.slice(0, 80)}…`
                                : t.details
                              : "—"}
                          </small>
                        </td>
                        <td>
                          <span
                            className={`admin-status ${
                              t.priority === "Normal" ? "normal" : "urgent"
                            }`}
                          >
                            {t.priority === "Normal" ? "Normal" : "Urgent"}
                          </span>
                        </td>
                        <td>
                          <select
                            aria-label="Ticket status"
                            value={t.status}
                            onChange={(e) =>
                              updateTicket(t._id, {
                                status: e.target.value as TicketItem["status"],
                              })
                            }
                          >
                            <option value="new">new</option>
                            <option value="in-progress">in-progress</option>
                            <option value="resolved">resolved</option>
                            <option value="closed">closed</option>
                          </select>
                        </td>
                        <td>{new Date(t.createdAt).toLocaleString()}</td>
                        <td>
                          <button type="button" onClick={() => openTicket(t)}>
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                    {tickets.length === 0 && !loading && (
                      <tr>
                        <td
                          colSpan={8}
                          style={{ textAlign: "center", padding: "1rem" }}
                        >
                          No tickets yet. Submissions from the “Raise a ticket”
                          page will appear here.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {selectedTicket && (
              <section
                className="admin-card"
                style={{
                  marginTop: "1.25rem",
                  padding: "1.25rem",
                  border: "1px solid rgba(0,0,0,.08)",
                }}
              >
                <div className="admin-card-heading">
                  <div>
                    <h2>Ticket — {selectedTicket.reference || "—"}</h2>
                    <p>
                      {selectedTicket.name || "—"} ·{" "}
                      {selectedTicket.issue || "—"} ·{" "}
                      {selectedTicket.priority || "Normal"}
                    </p>
                  </div>
                  <button type="button" onClick={() => setSelectedTicket(null)}>
                    Close
                  </button>
                </div>

                <dl
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "0.75rem",
                    margin: "1rem 0",
                  }}
                >
                  <div>
                    <dt>Phone</dt>
                    <dd>{selectedTicket.phone || "—"}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{selectedTicket.email || "—"}</dd>
                  </div>
                  <div>
                    <dt>AWB / Ref</dt>
                    <dd>{selectedTicket.shipmentReference || "—"}</dd>
                  </div>
                  <div>
                    <dt>Issue</dt>
                    <dd>{selectedTicket.issue || "—"}</dd>
                  </div>
                  <div>
                    <dt>Priority</dt>
                    <dd>{selectedTicket.priority || "Normal"}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{selectedTicket.status || "new"}</dd>
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <dt>Customer description</dt>
                    <dd style={{ whiteSpace: "pre-wrap" }}>
                      {selectedTicket.details || "—"}
                    </dd>
                  </div>
                </dl>

                <label htmlFor="ticket-notes">
                  <strong>Agent notes</strong>
                </label>
                <textarea
                  id="ticket-notes"
                  rows={3}
                  style={{ width: "100%", marginTop: "0.35rem" }}
                  placeholder="Checks done, follow-up date, outcome…"
                  value={ticketNoteDraft}
                  onChange={(e) => setTicketNoteDraft(e.target.value)}
                />

                <div
                  className="button-row"
                  style={{
                    marginTop: "0.75rem",
                    display: "flex",
                    gap: "0.5rem",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() =>
                      updateTicket(selectedTicket._id, {
                        status: "in-progress",
                        agentNotes: ticketNoteDraft,
                      })
                    }
                  >
                    Mark in progress
                  </button>
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={() =>
                      updateTicket(selectedTicket._id, {
                        status: "resolved",
                        agentNotes: ticketNoteDraft,
                      })
                    }
                  >
                    Mark resolved
                  </button>
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() =>
                      updateTicket(selectedTicket._id, {
                        status: "closed",
                        agentNotes: ticketNoteDraft,
                      })
                    }
                  >
                    Close ticket
                  </button>
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() =>
                      updateTicket(selectedTicket._id, {
                        agentNotes: ticketNoteDraft,
                      })
                    }
                  >
                    Save notes
                  </button>
                  {selectedTicket.phone && (
                    <a
                      className="button button-outline"
                      href={`tel:${selectedTicket.phone}`}
                    >
                      Call customer
                    </a>
                  )}
                </div>
              </section>
            )}
          </>
        )}

        {view === "Blogs" && <BlogManager onNotify={notify} />}

        {(view === "Customers" || view === "Settings") && (
          <section
            className="admin-card"
            style={{ marginTop: "1.5rem", padding: "2rem" }}
          >
            <h2>{view}</h2>
            <p>This section is not wired to the backend yet.</p>
          </section>
        )}
      </section>
      {toast ? (
        <div className="adm-toast" role="status" aria-live="polite">
          {toast}
        </div>
      ) : null}
    </main>
  );
}
