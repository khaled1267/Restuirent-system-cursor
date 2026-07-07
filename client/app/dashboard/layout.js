import { redirect } from "next/navigation";
import { requireStaffSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }) {
  const session = await requireStaffSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-full bg-base-200">
      <header className="navbar bg-base-100 border-base-300 border-b px-4">
        <div className="flex-1">
          <span className="text-lg font-semibold">Staff Dashboard</span>
        </div>
        <div className="text-sm opacity-70">
          {session.user.name || session.user.email} ({session.user.role})
        </div>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
