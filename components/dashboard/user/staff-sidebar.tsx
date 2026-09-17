"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AddressBookIcon,
  ChartDonutIcon,
  ClipboardTextIcon,
  PackageIcon,
  QuotesIcon,
  ShippingContainerIcon,
  ShoppingBagOpenIcon,
  UserCircleIcon,
} from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const staffNavigation = [
  { label: "My overview", href: "/dashboard", icon: ChartDonutIcon },
  {
    label: "My tasks",
    href: "/dashboard/tasks",
    icon: ClipboardTextIcon,
    badge: "6",
  },
  { label: "Buyers", href: "/dashboard/buyers", icon: AddressBookIcon },
  { label: "Quotations", href: "/dashboard/quotations", icon: QuotesIcon },
  { label: "Orders", href: "/dashboard/orders", icon: ShoppingBagOpenIcon },
  { label: "Products", href: "/dashboard/products", icon: PackageIcon },
  {
    label: "Shipments",
    href: "/dashboard/shipments",
    icon: ShippingContainerIcon,
  },
  { label: "My profile", href: "/dashboard/profile", icon: UserCircleIcon },
]

export function StaffSidebarContent() {
  const pathname = usePathname()

  return (
    <div className="flex h-full min-h-0 flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="flex h-18 items-center gap-3 px-5">
        <div className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-sm shadow-indigo-600/20">
          AW
        </div>
        <div>
          <p className="text-[15px] leading-tight font-semibold">
            Apex Workspace
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Sales team portal
          </p>
        </div>
      </div>

      <Separator />

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
        <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          My workspace
        </p>
        <nav className="space-y-1" aria-label="Staff workspace navigation">
          {staffNavigation.map((item) => {
            const Icon = item.icon
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname === item.href || pathname.startsWith(`${item.href}/`)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-400 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300",
                  isActive &&
                    "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-500/15"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon
                  className="size-[18px]"
                  weight={isActive ? "fill" : "regular"}
                />
                <span className="flex-1">{item.label}</span>
                {item.badge ? (
                  <Badge className="h-5 border-0 bg-indigo-600 px-1.5 text-[10px] text-white">
                    {item.badge}
                  </Badge>
                ) : null}
              </Link>
            )
          })}
        </nav>

        <div className="mt-8 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white">
          <p className="text-[10px] font-semibold tracking-wide text-indigo-100 uppercase">
            August target
          </p>
          <p className="mt-2 text-lg font-semibold">78% complete</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
            <div className="h-full w-[78%] rounded-full bg-white" />
          </div>
          <p className="mt-2 text-[10px] text-indigo-100">$38,400 remaining</p>
        </div>
      </div>

      <div className="border-t p-3">
        <div className="flex items-center gap-3 rounded-xl p-2">
          <Avatar size="lg">
            <AvatarFallback className="bg-indigo-100 text-xs font-semibold text-indigo-700">
              MW
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold">Mia Wang</p>
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
              Sales Manager
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function StaffSidebar() {
  return (
    <aside className="sticky top-0 hidden h-svh w-[238px] shrink-0 border-r lg:block">
      <StaffSidebarContent />
    </aside>
  )
}
