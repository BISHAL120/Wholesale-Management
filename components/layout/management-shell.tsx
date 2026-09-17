import type { ReactNode } from "react"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"

type ManagementShellProps = {
  children: ReactNode
}

export function ManagementShell({ children }: ManagementShellProps) {
  return (
    <div className="min-h-svh bg-[#f7faf8] lg:flex dark:bg-[#070c09] text-foreground selection:bg-emerald-500 selection:text-white">
      <DashboardSidebar />
      <div className="min-w-0 flex-1 flex flex-col">
        <DashboardHeader />
        <div className="flex-1">
          {children}
        </div>
      </div>
    </div>
  )
}
