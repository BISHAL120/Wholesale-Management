"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRightIcon,
  CalendarCheckIcon,
  CheckCircleIcon,
  ClockIcon,
  QuotesIcon,
  ShoppingBagOpenIcon,
  SparkleIcon,
  TargetIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react"

import { StaffDashboardShell } from "@/components/dashboard/user/staff-dashboard-shell"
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
import { Progress } from "@/components/ui/progress"

const personalMetrics = [
  {
    label: "Sales this month",
    value: "$136.6K",
    note: "78% of target",
    icon: TargetIcon,
    tone: "indigo",
    reason:
      "Shows whether your current sales activity is enough to reach the monthly goal.",
  },
  {
    label: "Assigned buyers",
    value: "42",
    note: "6 need follow-up",
    icon: UsersThreeIcon,
    tone: "sky",
    reason: "Shows the buyer relationships you are personally responsible for.",
  },
  {
    label: "Active quotations",
    value: "12",
    note: "$184K total value",
    icon: QuotesIcon,
    tone: "violet",
    reason:
      "Shows potential revenue that still needs follow-up or buyer decisions.",
  },
  {
    label: "Open orders",
    value: "23",
    note: "4 ready to ship",
    icon: ShoppingBagOpenIcon,
    tone: "amber",
    reason:
      "Shows confirmed business requiring buyer communication and delivery follow-up.",
  },
]

const tasks = [
  {
    id: 1,
    title: "Follow up with Nordhaus",
    detail: "Quotation QT-26091 · expires tomorrow",
    time: "09:30",
  },
  {
    id: 2,
    title: "Confirm Atlas packaging",
    detail: "Order SO-26082 · buyer approval needed",
    time: "11:00",
  },
  {
    id: 3,
    title: "Send Oasis price revision",
    detail: "Kitchen assortment · CIF Jebel Ali",
    time: "14:30",
  },
  {
    id: 4,
    title: "Review Sakura payment",
    detail: "Deposit is 2 days overdue",
    time: "16:00",
  },
]

const assignedOrders = [
  {
    id: "SO-26084",
    buyer: "Nordhaus Retail",
    value: "$48,720",
    stage: "In production",
    due: "18 Aug",
  },
  {
    id: "SO-26082",
    buyer: "Atlas Home Imports",
    value: "$76,180",
    stage: "In transit",
    due: "24 Aug",
  },
  {
    id: "SO-26081",
    buyer: "Sakura Living",
    value: "$21,960",
    stage: "Payment due",
    due: "10 Aug",
  },
]

const staffPriorities = [
  {
    step: "1",
    title: "Finish today’s tasks",
    description: "4 buyer and order actions have deadlines today.",
    action: "Open my tasks",
    href: "/dashboard/tasks",
  },
  {
    step: "2",
    title: "Contact waiting buyers",
    description: "6 assigned buyers have not received a recent update.",
    action: "Open buyers",
    href: "/dashboard/buyers",
  },
  {
    step: "3",
    title: "Protect open quotations",
    description: "2 quotations expire this week and need follow-up.",
    action: "Open quotations",
    href: "/dashboard/quotations",
  },
]

export function StaffDashboardPage() {
  const [completedTasks, setCompletedTasks] = useState<number[]>([])

  function toggleTask(id: number) {
    setCompletedTasks((current) =>
      current.includes(id)
        ? current.filter((taskId) => taskId !== id)
        : [...current, id]
    )
  }

  return (
    <StaffDashboardShell>
      <main className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-indigo-100 uppercase">
                <SparkleIcon className="size-3.5" weight="fill" />
                My sales workspace
              </div>
              <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Good morning, Mia
              </h1>
              <p className="mt-2 max-w-xl text-sm text-indigo-100">
                You have 4 tasks today and 2 quotations that need buyer
                follow-up.
              </p>
            </div>
            <div className="min-w-64 rounded-xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs">
                <span className="text-indigo-100">August sales target</span>
                <span className="font-semibold">78%</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-[78%] rounded-full bg-white" />
              </div>
              <p className="mt-2 text-[10px] text-indigo-100">
                $136,600 of $175,000
              </p>
            </div>
          </div>
        </section>

        <Card className="mt-5 border-indigo-200 bg-indigo-50/70 ring-0 dark:border-indigo-500/20 dark:bg-indigo-500/8">
          <CardHeader>
            <CardTitle>Start here · My action center</CardTitle>
            <CardDescription className="max-w-3xl leading-5">
              Work from left to right. Finish deadlines first, then contact
              buyers, then move quotations forward.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {staffPriorities.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border bg-background p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                    {item.step}
                  </span>
                  <p className="text-xs font-semibold">{item.title}</p>
                </div>
                <p className="mt-2 min-h-10 text-[11px] leading-5 text-muted-foreground">
                  {item.description}
                </p>
                <Button
                  render={<Link href={item.href} />}
                  nativeButton={false}
                  variant="outline"
                  size="sm"
                  className="mt-3 w-full"
                >
                  {item.action} <ArrowRightIcon />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <section className="mt-5 grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          {personalMetrics.map((metric) => {
            const Icon = metric.icon
            const tone = {
              indigo:
                "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
              sky: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
              violet:
                "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
              amber:
                "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
            }[metric.tone]

            return (
              <Card
                key={metric.label}
                className="gap-0 py-0 ring-black/6 dark:ring-white/10"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        {metric.label}
                      </p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight">
                        {metric.value}
                      </p>
                    </div>
                    <div
                      className={`flex size-9 items-center justify-center rounded-lg ${tone}`}
                    >
                      <Icon className="size-[18px]" weight="duotone" />
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-muted-foreground">
                    {metric.note}
                  </p>
                  <p className="mt-3 border-t pt-3 text-[10px] leading-4 text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      Why it matters:
                    </span>{" "}
                    {metric.reason}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </section>

        <section className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
          <Card className="ring-black/6 dark:ring-white/10">
            <CardHeader>
              <CardTitle>Today’s tasks</CardTitle>
              <CardDescription>
                {tasks.length - completedTasks.length} tasks remaining
              </CardDescription>
              <CardAction>
                <Button
                  render={<Link href="/dashboard/tasks" />}
                  nativeButton={false}
                  variant="ghost"
                  size="sm"
                >
                  View all <ArrowRightIcon />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="gap-2">
              {tasks.map((task) => {
                const completed = completedTasks.includes(task.id)

                return (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 rounded-xl border bg-background p-3.5"
                  >
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className={
                        completed ? "text-emerald-600" : "text-muted-foreground"
                      }
                      onClick={() => toggleTask(task.id)}
                      aria-label={
                        completed
                          ? `Mark ${task.title} incomplete`
                          : `Complete ${task.title}`
                      }
                    >
                      <CheckCircleIcon
                        className="size-5"
                        weight={completed ? "fill" : "regular"}
                      />
                    </Button>
                    <div className="min-w-0 flex-1">
                      <p
                        className={
                          completed
                            ? "truncate text-xs font-semibold text-muted-foreground line-through"
                            : "truncate text-xs font-semibold"
                        }
                      >
                        {task.title}
                      </p>
                      <p className="mt-1 truncate text-[10px] text-muted-foreground">
                        {task.detail}
                      </p>
                    </div>
                    <Badge variant="secondary" className="gap-1 font-normal">
                      <ClockIcon /> {task.time}
                    </Badge>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card className="ring-black/6 dark:ring-white/10">
            <CardHeader>
              <CardTitle>My sales pipeline</CardTitle>
              <CardDescription>$248,400 potential revenue</CardDescription>
            </CardHeader>
            <CardContent className="gap-5">
              {[
                ["New inquiry", 8, 82],
                ["Quotation sent", 12, 68],
                ["Negotiating", 5, 44],
                ["Buyer confirmed", 3, 28],
              ].map(([label, count, progress]) => (
                <div key={label} className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{label}</span>
                    <span className="text-muted-foreground">
                      {count} opportunities
                    </span>
                  </div>
                  <Progress
                    value={Number(progress)}
                    className="gap-0 [&_[data-slot=progress-indicator]]:bg-indigo-600"
                  />
                </div>
              ))}
              <Button
                render={<Link href="/dashboard/quotations" />}
                nativeButton={false}
                variant="outline"
                className="mt-1 w-full"
              >
                Open quotation pipeline <ArrowRightIcon />
              </Button>
            </CardContent>
          </Card>
        </section>

        <section className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)]">
          <Card className="ring-black/6 dark:ring-white/10">
            <CardHeader>
              <CardTitle>Assigned orders</CardTitle>
              <CardDescription>
                Orders that need your buyer communication
              </CardDescription>
              <CardAction>
                <Button
                  render={<Link href="/dashboard/orders" />}
                  nativeButton={false}
                  variant="ghost"
                  size="sm"
                >
                  All orders <ArrowRightIcon />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="gap-2">
              {assignedOrders.map((order) => (
                <Link
                  key={order.id}
                  href={`/dashboard/orders?search=${order.id}`}
                  className="flex items-center gap-3 rounded-xl border p-3.5 transition-colors hover:bg-muted/50"
                >
                  <Avatar>
                    <AvatarFallback className="bg-indigo-50 text-[10px] font-semibold text-indigo-700">
                      {order.buyer
                        .split(" ")
                        .map((word) => word[0])
                        .slice(0, 2)
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">
                      {order.buyer}
                    </p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {order.id} · Due {order.due}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold">{order.value}</p>
                    <p className="mt-1 text-[10px] text-indigo-600">
                      {order.stage}
                    </p>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 bg-indigo-950 text-white ring-0">
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-indigo-400 text-indigo-950">
                <CalendarCheckIcon className="size-5" weight="fill" />
              </div>
              <CardTitle>Plan your day</CardTitle>
              <CardDescription className="leading-5 text-indigo-200/70">
                Three high-value buyers have not received an update in the last
                48 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                render={<Link href="/dashboard/buyers" />}
                nativeButton={false}
                className="w-full bg-white text-indigo-950 hover:bg-indigo-50"
              >
                View follow-up list <ArrowRightIcon />
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    </StaffDashboardShell>
  )
}
