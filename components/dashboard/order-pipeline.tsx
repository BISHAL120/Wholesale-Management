import Link from "next/link"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr"

import type { PipelineStage } from "@/components/dashboard/types"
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
import { cn } from "@/lib/utils"

const progressTones: Record<PipelineStage["tone"], string> = {
  blue: "[&_[data-slot=progress-indicator]]:bg-blue-500",
  violet: "[&_[data-slot=progress-indicator]]:bg-violet-500",
  amber: "[&_[data-slot=progress-indicator]]:bg-amber-500",
  cyan: "[&_[data-slot=progress-indicator]]:bg-cyan-500",
  emerald: "[&_[data-slot=progress-indicator]]:bg-emerald-500",
}

type OrderPipelineProps = {
  stages: PipelineStage[]
}

export function OrderPipeline({ stages }: OrderPipelineProps) {
  return (
    <Card className="shadow-[0_1px_2px_rgba(16,24,40,0.04)] ring-black/6 dark:ring-white/10">
      <CardHeader>
        <CardTitle>Order pipeline</CardTitle>
        <CardDescription>148 active wholesale orders</CardDescription>
        <CardAction>
          <Button
            render={<Link href="/admin/orders" />}
            nativeButton={false}
            variant="ghost"
            size="icon-sm"
            aria-label="View all orders"
          >
            <ArrowRightIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="gap-5">
        {stages.map((stage) => (
          <div key={stage.label} className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium">{stage.label}</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  {stage.orders} orders
                </p>
              </div>
              <p className="text-xs font-semibold tabular-nums">
                {stage.value}
              </p>
            </div>
            <Progress
              value={stage.progress}
              className={cn("gap-0", progressTones[stage.tone])}
              aria-label={`${stage.label}: ${stage.orders} orders`}
            />
          </div>
        ))}

        <div className="grid grid-cols-2 gap-3 border-t pt-4">
          <div>
            <p className="text-[10px] text-muted-foreground">Pipeline value</p>
            <p className="mt-1 text-sm font-semibold">$642,000</p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground">Avg. lead time</p>
            <p className="mt-1 text-sm font-semibold">24 days</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
