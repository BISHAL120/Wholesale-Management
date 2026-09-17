import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  CurrencyDollarIcon,
  ShoppingCartSimpleIcon,
  TrendUpIcon,
  WalletIcon,
} from "@phosphor-icons/react/dist/ssr"

import type { DashboardMetric, MetricIcon } from "@/components/dashboard/types"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const metricIcons: Record<MetricIcon, typeof CurrencyDollarIcon> = {
  revenue: CurrencyDollarIcon,
  profit: TrendUpIcon,
  orders: ShoppingCartSimpleIcon,
  payments: WalletIcon,
}

const iconStyles: Record<MetricIcon, string> = {
  revenue:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  profit: "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
  orders:
    "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
  payments:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
}

type DashboardMetricCardProps = {
  metric: DashboardMetric
}

export function DashboardMetricCard({ metric }: DashboardMetricCardProps) {
  const Icon = metricIcons[metric.icon]
  const ChangeIcon =
    metric.trend === "up" ? ArrowUpRightIcon : ArrowDownRightIcon

  return (
    <Card className="border-0 py-0 shadow-[0_1px_2px_rgba(16,24,40,0.04)] ring-black/6 transition-transform duration-200 hover:-translate-y-0.5 dark:ring-white/10">
      <CardContent className="gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              {metric.label}
            </p>
            <p className="mt-2 font-heading text-[28px] leading-none font-semibold tracking-[-0.025em]">
              {metric.value}
            </p>
          </div>
          <div
            className={cn(
              "flex size-10 items-center justify-center rounded-xl",
              iconStyles[metric.icon]
            )}
          >
            <Icon className="size-5" weight="duotone" />
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[11px]">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 font-semibold",
              metric.positive ? "text-emerald-600" : "text-rose-600"
            )}
          >
            <ChangeIcon className="size-3.5" />
            {metric.change}
          </span>
          <span className="truncate text-muted-foreground">
            {metric.changeLabel}
          </span>
        </div>
        <p className="border-t pt-3 text-[10px] leading-4 text-muted-foreground">
          <span className="font-semibold text-foreground">Why it matters:</span>{" "}
          {metric.reason}
        </p>
      </CardContent>
    </Card>
  )
}
