"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart3, Rss, TrendingUp, UserCheck, User, FileText, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { name: "Feed", href: "/feed", icon: Rss },
  { name: "Stocks", href: "/stocks", icon: TrendingUp },
  { name: "Onboarding", href: "/onboarding", icon: UserCheck },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Docs", href: "/docs", icon: FileText },
]

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-16 bottom-0 z-40 bg-primary-panel border-r border-primary-accent/20 transition-all duration-300 hidden lg:block",
          isCollapsed ? "w-16" : "w-72",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Collapse Toggle */}
          <div className="flex justify-end p-4">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-md hover:bg-primary-accent/20 transition-colors"
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 pb-4">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors focus-visible:focus",
                        isActive
                          ? "bg-primary-accent text-primary-text"
                          : "text-primary-text/70 hover:text-primary-text hover:bg-primary-accent/20",
                        isCollapsed ? "justify-center" : "justify-start",
                      )}
                      title={isCollapsed ? item.name : undefined}
                    >
                      <item.icon className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                      {!isCollapsed && <span className="truncate">{item.name}</span>}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      <div className="lg:hidden">{/* Mobile navigation would go here - simplified for now */}</div>
    </>
  )
}
