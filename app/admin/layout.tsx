import type { Metadata } from "next";
import AdminLayoutShell from "@/components/admin/AdminLayoutShell";
import { isDataLayerConfigured } from "@kattadam/data-layer";

/** Admin loads data from Lambda API; do not prerender at build time. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Kattadam",
  description: "Operations dashboard",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Checked here on the server: KATTADAM_API_URL is a server-only env var, so the
  // browser cannot see it and would always report "not configured".
  return <AdminLayoutShell apiConfigured={isDataLayerConfigured()}>{children}</AdminLayoutShell>;
}
