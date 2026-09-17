import Link from "next/link"
import {
  ArrowRightIcon,
  ChecksIcon,
  CoinsIcon,
  PackageIcon,
  ShippingContainerIcon,
} from "@phosphor-icons/react/dist/ssr"

import type { AttentionItem } from "@/components/dashboard/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

const attentionIcons = {
  payment: CoinsIcon,
  inventory: PackageIcon,
  shipment: ShippingContainerIcon,
  approval: ChecksIcon,
}

const toneStyles: Record<AttentionItem["tone"], string> = {
  red: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
  amber: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  blue: "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
  violet:
    "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
}

type AttentionCardProps = {
  items: AttentionItem[]
}

export function AttentionCard({ items }: AttentionCardProps) {
  return (
    <Card className="shadow-[0_1px_2px_rgba(16,24,40,0.04)] ring-black/6 dark:ring-white/10">
      <CardHeader>
        <CardTitle>Needs attention</CardTitle>
        <CardDescription>Items that may affect operations</CardDescription>
      </CardHeader>
      <CardContent className="gap-1">
        {items.map((item) => {
          const Icon = attentionIcons[item.icon]
          const href = {
            payment: "/admin/payments",
            inventory: "/admin/inventory",
            shipment: "/admin/shipments",
            approval: "/admin/approvals",
          }[item.icon]

          return (
            <Button
              render={<Link href={href} />}
              nativeButton={false}
              key={item.title}
              variant="ghost"
              className="h-auto w-full justify-start gap-3 px-2 py-3 text-left"
            >
              <div
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-lg",
                  toneStyles[item.tone]
                )}
              >
                <Icon className="size-[18px]" weight="duotone" />
              </div>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate text-xs font-semibold">
                    {item.title}
                  </span>
                  <Badge variant="secondary" className="h-4 px-1.5 text-[9px]">
                    {item.count}
                  </Badge>
                </span>
                <span className="mt-1 block truncate text-[10px] font-normal text-muted-foreground">
                  {item.description}
                </span>
              </span>
              <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground" />
            </Button>
          )
        })}
      </CardContent>
    </Card>
  )
}
