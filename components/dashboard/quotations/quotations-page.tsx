import { staffModuleConfigs } from "@/components/dashboard/user/data/staff-module-configs"
import { StaffModulePage } from "@/components/dashboard/user/staff-module-page"

export function QuotationsPage() {
  return <StaffModulePage config={staffModuleConfigs.quotations} />
}
