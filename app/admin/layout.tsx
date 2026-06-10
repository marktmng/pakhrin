import { redirect } from "next/navigation";

import DashboardShell from "@/components/admin/DashboardShell";
import { requireAdmin } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  if (!user) {
    redirect("/");
  }

  return (
    <DashboardShell>
      {children}
    </DashboardShell>
  );
}