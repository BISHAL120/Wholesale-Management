export type MetricIcon = "revenue" | "profit" | "orders" | "payments"

export type DashboardMetric = {
  label: string
  value: string
  change: string
  changeLabel: string
  icon: MetricIcon
  trend: "up" | "down"
  positive: boolean
  reason: string
}

export type RevenuePoint = {
  month: string
  revenue: number
  profit: number
}

export type PipelineStage = {
  label: string
  orders: number
  value: string
  progress: number
  tone: "blue" | "violet" | "amber" | "cyan" | "emerald"
}

export type OrderStatus =
  | "Awaiting deposit"
  | "In production"
  | "Ready to ship"
  | "In transit"
  | "Delivered"

export type PaymentStatus = "Paid" | "Partial" | "Unpaid"

export type RecentOrder = {
  id: string
  buyer: string
  initials: string
  country: string
  flag: string
  total: string
  payment: PaymentStatus
  status: OrderStatus
  dueDate: string
}

export type AttentionItem = {
  title: string
  description: string
  action: string
  count: number
  tone: "red" | "amber" | "blue" | "violet"
  icon: "payment" | "inventory" | "shipment" | "approval"
}

export type MarketPerformance = {
  market: string
  region: string
  value: string
  share: number
  change: string
  flag: string
}
