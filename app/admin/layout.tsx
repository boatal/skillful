import { AdminShell } from "@/components/layout/admin-shell";

export const metadata = {
  title: "Admin — EdgeIQ",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
