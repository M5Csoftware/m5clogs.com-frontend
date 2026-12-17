import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin/admin-panel";
import "./admin.css";

export const metadata: Metadata = {
  title: "Admin",
  description: "M5C Logistics administration panel",
};

export default function AdminPage() {
  return <AdminPanel />;
}
