import type { ReactNode } from "react"

import { StaffHeader } from "@/components/dashboard/user/staff-header"
import { StaffSidebar } from "@/components/dashboard/user/staff-sidebar"

export function StaffDashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-svh bg-slate-50 lg:flex dark:bg-background">
      <StaffSidebar />
      <div className="min-w-0 flex-1">
        <StaffHeader />
        {children}
      </div>
    </div>
  )
}
