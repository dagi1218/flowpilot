import "@/components/dashboard/SideBar"
import Sidebar from "@/components/dashboard/SideBar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div style={{ display: "flex" }}>
     
    <Sidebar />
      <main style={{ padding: "20px", flex: 1 }}>
        {children}
      </main>
    </div>
  )
}