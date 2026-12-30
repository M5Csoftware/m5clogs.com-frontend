"use client";

export type AdminView =
  | "Dashboard"
  | "Quotes"
  | "Sea Freight"
  | "Contacts"
  | "Shipments"
  | "Tickets"
  | "Blogs"
  | "Customers"
  | "Settings";

type AdminSidebarProps = {
  activeItem?: AdminView;
  onNavigate?: (view: AdminView) => void;
  onLogout: () => void;
};

export const adminSidebarItems: { label: AdminView; icon: string }[] = [
  { label: "Dashboard", icon: "⌂" },
  { label: "Quotes", icon: "₹" },
  { label: "Sea Freight", icon: "⛴" },
  { label: "Contacts", icon: "✉" },
  { label: "Shipments", icon: "◇" },
  { label: "Tickets", icon: "◫" },
  { label: "Blogs", icon: "✎" },
  { label: "Customers", icon: "○" },
  { label: "Settings", icon: "⚙" },
];

export function AdminSidebar({
  activeItem = "Dashboard",
  onNavigate,
  onLogout,
}: AdminSidebarProps) {
  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <span className="admin-logo">M5C</span>
        <span>
          <strong>M5C Logistics</strong>
          <small>Admin panel</small>
        </span>
      </div>
      <nav aria-label="Admin navigation" className="admin-nav">
        {adminSidebarItems.map((item) => (
          <button
            className={item.label === activeItem ? "active" : undefined}
            key={item.label}
            type="button"
            onClick={() => onNavigate?.(item.label)}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <button className="admin-logout" onClick={onLogout} type="button">
        ↪ Log out
      </button>
    </aside>
  );
}
