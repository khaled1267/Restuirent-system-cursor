import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getSession();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Dashboard Overview</h1>
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          <p>
            Welcome, <strong>{session?.user?.name || session?.user?.email}</strong>
          </p>
          <p className="text-base-content/70 text-sm">
            Role: {session?.user?.role || "unknown"}
          </p>
          <p className="text-base-content/60 text-sm">
            Dashboard modules will be added in upcoming tasks.
          </p>
        </div>
      </div>
    </div>
  );
}
