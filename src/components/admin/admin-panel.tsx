"use client";

import { useEffect, useState, useCallback } from "react";
import type { FormEvent } from "react";
import { AdminSidebar, type AdminView } from "@/components/admin/admin-sidebar";
import {
  api,
  setToken,
  clearToken,
  getToken,
  type StatsCard,
  type ProgressItem,
  type Shipment,
  type ContactItem,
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
      const [s, sh, ct] = await Promise.all([
        api.stats(),
        api.shipments(),
        api.contacts(),
      ]);
      setStats(s.cards);
      setProgress(s.progress);
      setShipments(sh.items);
      setContacts(ct.items);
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
              {stats.map((stat) => (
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
                {progress.map((p) => (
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
                          className={`admin-status ${s.status.toLowerCase().replace(/\s+/g, "-")}`}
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

        {(view === "Tickets" ||
          view === "Customers" ||
          view === "Settings") && (
          <section
            className="admin-card"
            style={{ marginTop: "1.5rem", padding: "2rem" }}
          >
            <h2>{view}</h2>
            <p>This section is not wired to the backend yet.</p>
          </section>
        )}
      </section>
    </main>
  );
}
