import type React from "react"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-primary-dark">
      <Navbar />
      <Sidebar />
      <main className="lg:ml-72 pt-16 min-h-screen">{children}</main>
    </div>
  )
}
