export type StaffRecord = {
  id: string
  title: string
  subtitle: string
  value: string
  status: string
  due: string
  priority: "High" | "Normal" | "Low"
}

export type StaffModuleConfig = {
  slug: string
  eyebrow: string
  title: string
  description: string
  entityName: string
  primaryAction: string
  searchPlaceholder: string
  metrics: Array<{ label: string; value: string; note: string }>
  records: StaffRecord[]
  insight: string
}
