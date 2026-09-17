"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowRightIcon,
  BuildingsIcon,
  ChartLineUpIcon,
  ChecksIcon,
  ClipboardTextIcon,
  ClockCounterClockwiseIcon,
  CoinsIcon,
  CompassIcon,
  CpuIcon,
  FactoryIcon,
  FileTextIcon,
  GearSixIcon,
  GlobeHemisphereWestIcon,
  PackageIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  ShippingContainerIcon,
  ShoppingCartSimpleIcon,
  SparkleIcon,
  StorefrontIcon,
  UserGearIcon,
  UsersThreeIcon,
  WarehouseIcon,
} from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const navigationGroups = [
  {
    label: "Command Suite",
    items: [
      {
        label: "Overview Hub",
        href: "/admin",
        icon: ChartLineUpIcon,
      },
      {
        label: "Approvals & Control",
        href: "/admin/approvals",
        icon: ChecksIcon,
        badge: "7",
      },
      {
        label: "Security Audit Log",
        href: "/admin/activity-log",
        icon: ClockCounterClockwiseIcon,
      },
    ],
  },
  {
    label: "Trade & Revenue",
    items: [
      {
        label: "Wholesale Orders",
        href: "/admin/orders",
        icon: ShoppingCartSimpleIcon,
        dynamicBadge: "ordersCount",
      },
      {
        label: "Quotations & PIs",
        href: "/admin/quotations",
        icon: FileTextIcon,
      },
      {
        label: "Buyer Accounts CRM",
        href: "/admin/clients",
        icon: UsersThreeIcon,
      },
    ],
  },
  {
    label: "Factory & Supply Chain",
    items: [
      {
        label: "Product Catalog",
        href: "/admin/products",
        icon: PackageIcon,
      },
      {
        label: "Production & AQL QC",
        href: "/admin/production",
        icon: FactoryIcon,
        tag: "LIVE",
      },
      {
        label: "Ocean Freight Radar",
        href: "/admin/shipments",
        icon: ShippingContainerIcon,
        dynamicBadge: "shipmentsCount",
      },
      {
        label: "Warehouse Inventory",
        href: "/admin/inventory",
        icon: WarehouseIcon,
      },
    ],
  },
  {
    label: "Treasury & Settings",
    items: [
      {
        label: "Payments & FX",
        href: "/admin/payments",
        icon: CoinsIcon,
      },
      {
        label: "Executive Reports",
        href: "/admin/reports",
        icon: ClipboardTextIcon,
      },
      {
        label: "System Settings",
        href: "/admin/settings",
        icon: GearSixIcon,
      },
    ],
  },
]

type DashboardSidebarContentProps = {
  mobile?: boolean
}

export function DashboardSidebarContent({
  mobile = false,
}: DashboardSidebarContentProps) {
  const pathname = usePathname()
  const { orders, shipments } = useWholesaleStore()

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#0b110e] text-white border-r border-white/8">
      {/* Brand Header */}
      <div className="flex h-16 items-center gap-3 px-5 border-b border-white/6">
        <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-[#09110d] shadow-md shadow-emerald-950/40">
          <FactoryIcon className="size-5" weight="bold" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-heading text-[15px] font-bold tracking-tight">
              NEXUS
            </span>
            <span className="rounded bg-emerald-400/20 px-1 py-0.2 text-[9px] font-mono font-bold text-emerald-300">
              OS
            </span>
          </div>
          <p className="text-[10px] text-white/40 tracking-wide font-mono">
            Apex Manufacturing Group
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="dashboard-scrollbar min-h-0 flex-1 overflow-y-auto px-3 py-4">
        <nav className="space-y-5" aria-label="Main navigation">
          {navigationGroups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.14em] text-white/30 uppercase font-mono">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`)

                  const badgeVal =
                    "dynamicBadge" in item && item.dynamicBadge === "ordersCount"
                      ? String(orders.length)
                      : "dynamicBadge" in item && item.dynamicBadge === "shipmentsCount"
                        ? String(shipments.length)
                        : "badge" in item
                          ? item.badge
                          : null

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        "group flex h-9 items-center gap-2.5 rounded-lg px-3 text-xs font-medium text-white/60 transition-all hover:bg-white/6 hover:text-white",
                        isActive &&
                          "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25 font-semibold"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <Icon
                        className={cn(
                          "size-4 text-white/40 transition-colors group-hover:text-emerald-300",
                          isActive && "text-emerald-400"
                        )}
                        weight={isActive ? "fill" : "regular"}
                      />
                      <span className="flex-1 truncate">{item.label}</span>

                      {/* Tag pill */}
                      {"tag" in item && item.tag ? (
                        <span className="rounded bg-emerald-500/20 px-1 py-0.5 text-[9px] font-mono font-bold text-emerald-400">
                          {item.tag}
                        </span>
                      ) : null}

                      {/* Badge count */}
                      {badgeVal ? (
                        <span
                          className={cn(
                            "flex h-4 min-w-4 items-center justify-center rounded-full px-1.5 text-[10px] font-bold font-mono",
                            isActive
                              ? "bg-emerald-400 text-black"
                              : "bg-white/10 text-white/70 group-hover:bg-white/15"
                          )}
                        >
                          {badgeVal}
                        </span>
                      ) : null}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Live Factory Telemetry Dock */}
      <div className="p-3 border-t border-white/6 space-y-2 bg-[#090e0c]">
        <div className="rounded-xl border border-white/8 bg-white/3 p-3 text-[11px] font-mono">
          <div className="flex items-center justify-between text-white/70 mb-2">
            <span className="flex items-center gap-1.5 font-sans font-semibold text-xs text-white">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-ping" />
              Factory Line Floor
            </span>
            <span className="text-[10px] text-emerald-400">96.4% OEE</span>
          </div>
          <div className="space-y-1 text-[10px] text-white/45">
            <div className="flex justify-between">
              <span>Line A (SMT):</span>
              <span className="text-emerald-300">Running · 320u/h</span>
            </div>
            <div className="flex justify-between">
              <span>Line B (Molding):</span>
              <span className="text-emerald-300">Running · 180u/h</span>
            </div>
            <div className="flex justify-between">
              <span>Line C (Packing):</span>
              <span className="text-emerald-300">FRI Ready</span>
            </div>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="flex h-8 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/2 text-[11px] font-medium text-white/60 transition-colors hover:bg-white/6 hover:text-white"
        >
          <span>Open Staff Portal</span>
          <ArrowRightIcon className="size-3 text-white/40" />
        </Link>
      </div>
    </div>
  )
}

export function DashboardSidebar() {
  return (
    <aside className="sticky top-0 hidden h-svh w-[252px] shrink-0 overflow-hidden lg:block">
      <DashboardSidebarContent />
    </aside>
  )
}
