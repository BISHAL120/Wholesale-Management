import Link from "next/link"
import {
  ArrowRightIcon,
  CalendarBlankIcon,
} from "@phosphor-icons/react/dist/ssr"

import type { RevenuePoint } from "@/components/dashboard/types"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type RevenueOverviewProps = {
  data: RevenuePoint[]
}

const maxRevenue = 220

export function RevenueOverview({ data }: RevenueOverviewProps) {
  return (
    <Card className="min-w-0 shadow-[0_1px_2px_rgba(16,24,40,0.04)] ring-black/6 dark:ring-white/10">
      <CardHeader>
        <CardTitle>Revenue & profit</CardTitle>
        <CardDescription>Monthly performance in USD</CardDescription>
        <CardAction>
          <Button
            render={<Link href="/admin/reports" />}
            nativeButton={false}
            variant="ghost"
            size="sm"
          >
            Full report
            <ArrowRightIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-heading text-2xl font-semibold tracking-tight">
                $1,284,600
              </p>
              <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                +12.8%
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              $328,440 gross profit · 25.6% margin
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-500" />
              Revenue
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#17201d] dark:bg-white/70" />
              Profit
            </span>
          </div>
        </div>

        <div className="relative h-56 border-b border-border/70">
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-7">
            {["$220K", "$165K", "$110K", "$55K"].map((label) => (
              <div key={label} className="flex items-center gap-2">
                <span className="w-9 text-[9px] text-muted-foreground/65">
                  {label}
                </span>
                <span className="h-px flex-1 bg-border/55" />
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 right-0 left-11 flex items-end justify-between gap-2 pb-7 sm:gap-4">
            {data.map((item) => (
              <div
                key={item.month}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="flex h-full w-full max-w-9 items-end justify-center gap-1">
                  <div
                    className="w-2/3 rounded-t-[5px] bg-emerald-400 transition-opacity hover:opacity-80"
                    style={{ height: `${(item.revenue / maxRevenue) * 100}%` }}
                    title={`${item.month} revenue: $${item.revenue}K`}
                  />
                  <div
                    className="w-1/3 rounded-t-[4px] bg-[#17201d] transition-opacity hover:opacity-75 dark:bg-white/70"
                    style={{ height: `${(item.profit / maxRevenue) * 100}%` }}
                    title={`${item.month} profit: $${item.profit}K`}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-muted/55 px-3 py-2.5 text-xs text-muted-foreground">
          <CalendarBlankIcon className="size-4 text-emerald-600" />
          August data is month-to-date through 9 August.
        </div>
      </CardContent>
    </Card>
  )
}
