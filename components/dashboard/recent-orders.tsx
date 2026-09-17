import Link from "next/link"
import { ArrowRightIcon, DotsThreeIcon } from "@phosphor-icons/react/dist/ssr"

import type {
  OrderStatus,
  PaymentStatus,
  RecentOrder,
} from "@/components/dashboard/types"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const orderStatusStyles: Record<OrderStatus, string> = {
  "Awaiting deposit":
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300",
  "In production":
    "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300",
  "Ready to ship":
    "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-300",
  "In transit":
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-300",
  Delivered:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300",
}

const paymentStatusStyles: Record<PaymentStatus, string> = {
  Paid: "text-emerald-700 dark:text-emerald-300",
  Partial: "text-amber-700 dark:text-amber-300",
  Unpaid: "text-rose-700 dark:text-rose-300",
}

type RecentOrdersProps = {
  orders: RecentOrder[]
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <Card className="min-w-0 shadow-[0_1px_2px_rgba(16,24,40,0.04)] ring-black/6 dark:ring-white/10">
      <CardHeader>
        <CardTitle>Recent orders</CardTitle>
        <CardDescription>Latest wholesale order activity</CardDescription>
        <CardAction>
          <Button
            render={<Link href="/admin/orders" />}
            nativeButton={false}
            variant="ghost"
            size="sm"
          >
            View all
            <ArrowRightIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="px-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-6 text-[10px] text-muted-foreground uppercase">
                Order / Buyer
              </TableHead>
              <TableHead className="text-[10px] text-muted-foreground uppercase">
                Total
              </TableHead>
              <TableHead className="text-[10px] text-muted-foreground uppercase">
                Payment
              </TableHead>
              <TableHead className="text-[10px] text-muted-foreground uppercase">
                Fulfillment
              </TableHead>
              <TableHead className="text-[10px] text-muted-foreground uppercase">
                Due
              </TableHead>
              <TableHead className="w-10 pr-5" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} className="h-[68px]">
                <TableCell className="pl-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-8">
                      <AvatarFallback className="bg-muted text-[10px] font-semibold text-foreground">
                        {order.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-xs font-semibold">{order.id}</p>
                      <p className="mt-1 max-w-48 truncate text-[10px] text-muted-foreground">
                        <span className="mr-1">{order.flag}</span>
                        {order.buyer}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-xs font-semibold tabular-nums">
                  {order.total}
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "text-[11px] font-medium",
                      paymentStatusStyles[order.payment]
                    )}
                  >
                    {order.payment}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      "h-6 font-medium",
                      orderStatusStyles[order.status]
                    )}
                  >
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-[11px] text-muted-foreground">
                  {order.dueDate}
                </TableCell>
                <TableCell className="pr-5">
                  <Button
                    render={<Link href={`/admin/orders?search=${order.id}`} />}
                    nativeButton={false}
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Actions for ${order.id}`}
                  >
                    <DotsThreeIcon className="size-5" weight="bold" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
