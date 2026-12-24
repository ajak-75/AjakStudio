import type { Metadata } from "next";

import { AdminApp } from "@/components/admin/AdminApp";

export const metadata: Metadata = {
  title: "CONTROL CENTER — Ajak Studio",
  robots: { index: false, follow: false, nocache: true },
};

/** `/{locale}/admin/` — the whole screen is client-rendered against the local store or Supabase.
 *  In a production export `AdminApp` resolves to `AdminLocked` (next.config.ts). */
export default function AdminPage() {
  return <AdminApp />;
}
