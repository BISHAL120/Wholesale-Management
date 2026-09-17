import type {
  AttentionItem,
  DashboardMetric,
  MarketPerformance,
  PipelineStage,
  RecentOrder,
  RevenuePoint,
} from "@/components/dashboard/types"

export const dashboardMetrics: DashboardMetric[] = [
  {
    label: "Net revenue",
    value: "$1.28M",
    change: "+12.8%",
    changeLabel: "vs last month",
    icon: "revenue",
    trend: "up",
    positive: true,
    reason:
      "Shows how much sales value the business earned after returns and discounts.",
  },
  {
    label: "Gross profit",
    value: "$328.4K",
    change: "+9.4%",
    changeLabel: "25.6% margin",
    icon: "profit",
    trend: "up",
    positive: true,
    reason:
      "Shows what remains after product and direct order costs, so the owner can protect margin.",
  },
  {
    label: "Open orders",
    value: "148",
    change: "+18",
    changeLabel: "$642K in value",
    icon: "orders",
    trend: "up",
    positive: true,
    reason:
      "Shows operational workload and future revenue that still needs fulfillment.",
  },
  {
    label: "Outstanding",
    value: "$186.5K",
    change: "-8.4%",
    changeLabel: "12 overdue invoices",
    icon: "payments",
    trend: "down",
    positive: true,
    reason:
      "Shows buyer money still not collected and where cash-flow risk needs attention.",
  },
]

export const revenueHistory: RevenuePoint[] = [
  { month: "Jan", revenue: 132, profit: 31 },
  { month: "Feb", revenue: 148, profit: 38 },
  { month: "Mar", revenue: 141, profit: 35 },
  { month: "Apr", revenue: 169, profit: 43 },
  { month: "May", revenue: 158, profit: 40 },
  { month: "Jun", revenue: 187, profit: 49 },
  { month: "Jul", revenue: 214, profit: 57 },
  { month: "Aug", revenue: 176, profit: 45 },
]

export const orderPipeline: PipelineStage[] = [
  {
    label: "Confirmed",
    orders: 31,
    value: "$98.4K",
    progress: 100,
    tone: "blue",
  },
  {
    label: "In production",
    orders: 46,
    value: "$214.8K",
    progress: 78,
    tone: "violet",
  },
  {
    label: "Packing",
    orders: 18,
    value: "$76.2K",
    progress: 56,
    tone: "amber",
  },
  {
    label: "In transit",
    orders: 34,
    value: "$183.6K",
    progress: 42,
    tone: "cyan",
  },
  {
    label: "Delivered",
    orders: 19,
    value: "$69.0K",
    progress: 28,
    tone: "emerald",
  },
]

export const recentOrders: RecentOrder[] = [
  {
    id: "SO-26084",
    buyer: "Nordhaus Retail GmbH",
    initials: "NR",
    country: "Germany",
    flag: "🇩🇪",
    total: "$48,720",
    payment: "Partial",
    status: "In production",
    dueDate: "18 Aug",
  },
  {
    id: "SO-26083",
    buyer: "Riviera Maison SARL",
    initials: "RM",
    country: "France",
    flag: "🇫🇷",
    total: "$32,450",
    payment: "Paid",
    status: "Ready to ship",
    dueDate: "12 Aug",
  },
  {
    id: "SO-26082",
    buyer: "Atlas Home Imports",
    initials: "AH",
    country: "United States",
    flag: "🇺🇸",
    total: "$76,180",
    payment: "Partial",
    status: "In transit",
    dueDate: "24 Aug",
  },
  {
    id: "SO-26081",
    buyer: "Sakura Living Co.",
    initials: "SL",
    country: "Japan",
    flag: "🇯🇵",
    total: "$21,960",
    payment: "Unpaid",
    status: "Awaiting deposit",
    dueDate: "10 Aug",
  },
  {
    id: "SO-26080",
    buyer: "Oasis General Trading",
    initials: "OG",
    country: "UAE",
    flag: "🇦🇪",
    total: "$54,300",
    payment: "Paid",
    status: "Delivered",
    dueDate: "08 Aug",
  },
]

export const attentionItems: AttentionItem[] = [
  {
    title: "Overdue payments",
    description: "$42,680 needs collection",
    action: "Review invoices",
    count: 12,
    tone: "red",
    icon: "payment",
  },
  {
    title: "Low stock products",
    description: "Below safety stock level",
    action: "Review inventory",
    count: 8,
    tone: "amber",
    icon: "inventory",
  },
  {
    title: "Delayed shipments",
    description: "ETA changed by carriers",
    action: "Track shipments",
    count: 3,
    tone: "blue",
    icon: "shipment",
  },
  {
    title: "Waiting approval",
    description: "Discounts and stock changes",
    action: "Open approvals",
    count: 7,
    tone: "violet",
    icon: "approval",
  },
]

export const topMarkets: MarketPerformance[] = [
  {
    market: "United States",
    region: "North America",
    value: "$286.4K",
    share: 84,
    change: "+18.2%",
    flag: "🇺🇸",
  },
  {
    market: "Germany",
    region: "Europe",
    value: "$214.8K",
    share: 67,
    change: "+11.7%",
    flag: "🇩🇪",
  },
  {
    market: "United Arab Emirates",
    region: "Middle East",
    value: "$168.2K",
    share: 53,
    change: "+8.5%",
    flag: "🇦🇪",
  },
  {
    market: "Japan",
    region: "East Asia",
    value: "$126.7K",
    share: 41,
    change: "+6.9%",
    flag: "🇯🇵",
  },
]
