import Link from "next/link"
import {
  ArrowRightIcon,
  GlobeHemisphereWestIcon,
} from "@phosphor-icons/react/dist/ssr"

import type { MarketPerformance as MarketPerformanceData } from "@/components/dashboard/types"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

type MarketPerformanceProps = {
  markets: MarketPerformanceData[]
}

export function MarketPerformance({ markets }: MarketPerformanceProps) {
  return (
    <Card className="shadow-[0_1px_2px_rgba(16,24,40,0.04)] ring-black/6 dark:ring-white/10">
      <CardHeader>
        <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
          <GlobeHemisphereWestIcon className="size-[18px]" weight="duotone" />
        </div>
        <CardTitle>Top markets</CardTitle>
        <CardDescription>Revenue by buyer country</CardDescription>
        <CardAction>
          <Button
            render={<Link href="/admin/reports" />}
            nativeButton={false}
            variant="ghost"
            size="icon-sm"
            aria-label="View market report"
          >
            <ArrowRightIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="gap-5">
        {markets.map((market) => (
          <div key={market.market} className="space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="text-lg" aria-hidden="true">
                {market.flag}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">
                  {market.market}
                </p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  {market.region}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold tabular-nums">
                  {market.value}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-emerald-600">
                  {market.change}
                </p>
              </div>
            </div>
            <Progress
              value={market.share}
              className="gap-0 [&_[data-slot=progress-indicator]]:bg-[#2d6a54]"
              aria-label={`${market.market} revenue share`}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
