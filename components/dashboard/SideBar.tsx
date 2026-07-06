"use client"
import Link from "next/link"
import {usePathname} from "next/navigation"

export default function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
    },
    {
      name: "Analytics",
      href: "/dashboard/analytics",
    },
    {
      name: "Settings",
      href: "/dashboard/settings",
    },
  ]

  return (
    <aside className="w-56 min-h-screen bg-gray-100 p-5">
      <h2 className="text-2xl font-bold mb-8 text-gray-800">
        FlowPilot
      </h2>

      <nav>
        <ul className="flex flex-col gap-3 ">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`block rounded-lg px-3 py-2 text-gray-800 hover:bg-gray-500 transition ${
                    pathname === item.href ? "bg-gray-500 text-white" : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
        </ul>
      </nav>

      <div className="mt-10 border-t pt-5">
        <p className="font-medium">Dagimawi</p>
        <p className="text-sm text-gray-500">
          Free Plan
        </p>
      </div>
    </aside>
  )
}