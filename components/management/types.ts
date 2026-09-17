export type ModuleMetric = {
  label: string
  value: string
  note: string
}

export type ModuleRecord = {
  id: string
  name: string
  detail: string
  owner: string
  value: string
  status: string
  updated: string
}

export type ModuleFormField = {
  key: "name" | "detail" | "owner" | "value"
  label: string
  placeholder: string
}

export type ModuleConfig = {
  slug: string
  eyebrow: string
  title: string
  description: string
  entityName: string
  primaryAction: string
  searchPlaceholder: string
  headers: {
    name: string
    detail: string
    owner: string
    value: string
  }
  metrics: ModuleMetric[]
  records: ModuleRecord[]
  formFields: ModuleFormField[]
  insight: {
    title: string
    description: string
    action: string
  }
}
