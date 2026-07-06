import StatCard from "@/components/ui/StatCard"
import LiveStats from "@/components/dashboard/LiveStats"
import {getDashboardStats } from "@/lib/dashboard"


export default async function DashboardPage() {
  const stats=await getDashboardStats();
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome back to FlowPilot
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Revenue"
          value={stats.revenue}
        />

        <StatCard
          title="Active Users"
          value={stats.users}
        />

        <StatCard
          title="Projects"
          value={stats.projects}
        />

        <StatCard
          title="Conversion Rate"
          value={stats.conversion}
        />
      </div>

       <LiveStats></LiveStats>
    </div>

   
  )
}