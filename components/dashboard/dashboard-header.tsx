"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import {
  ArrowSquareOutIcon,
  BellIcon,
  CaretDownIcon,
  CoinsIcon,
  CommandIcon,
  FactoryIcon,
  FileTextIcon,
  GlobeIcon,
  ListIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  PackageIcon,
  PlusIcon,
  ShippingContainerIcon,
  ShoppingCartSimpleIcon,
  SunIcon,
  TrendUpIcon,
} from "@phosphor-icons/react"

import { DashboardSidebarContent } from "@/components/dashboard/dashboard-sidebar"
import { CommandPalette } from "@/components/layout/command-palette"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useCurrency } from "@/lib/wholesale/currency-context"
import type { Currency } from "@/lib/wholesale/types"

export function DashboardHeader() {
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const { currency, setCurrency } = useCurrency()
  const [paletteOpen, setPaletteOpen] = useState(false)

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <>
      {/* Topmost Live Telemetry Ticker Bar */}
      <div className="hidden border-b border-border/40 bg-muted/25 px-4 py-1.5 text-[11px] lg:flex items-center justify-between font-mono">
        <div className="flex items-center gap-4 text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-foreground">SHENZHEN HQ</span>
            <span>· 3 Lines Active (96.4% OEE)</span>
          </div>
          <span className="text-border">|</span>
          <div className="flex items-center gap-2">
            <span>FX:</span>
            <span className="text-foreground">USD/CNY 7.234</span>
            <span className="text-emerald-600 dark:text-emerald-400">▲ 0.08%</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-foreground">USD/EUR 0.921</span>
            <span className="text-amber-600 dark:text-amber-400">▼ 0.04%</span>
          </div>
          <span className="text-border">|</span>
          <div className="flex items-center gap-1">
            <ShippingContainerIcon className="size-3.5 text-sky-500" />
            <span>Port of Yantian Congestion: Normal (0.8d avg berth)</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-background/80 px-2 py-0.5 rounded border border-border/50 text-[10px]">
            <span className="text-muted-foreground">Active Currency:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{currency}</span>
          </div>
          <span className="text-muted-foreground">System v4.2 Enterprise</span>
        </div>
      </div>

      {/* Main Navigation Glass Header */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 xl:px-8">
          {/* Mobile Sheet Trigger & Logo */}
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="shrink-0 lg:hidden"
                    aria-label="Open navigation"
                  />
                }
              >
                <ListIcon className="size-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] gap-0 border-0 p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation</SheetTitle>
                  <SheetDescription>Wholesale Command Center</SheetDescription>
                </SheetHeader>
                <DashboardSidebarContent mobile />
              </SheetContent>
            </Sheet>

            {/* Quick search button triggering Command Palette */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex h-9 w-64 md:w-80 items-center justify-between rounded-lg border border-border/70 bg-muted/40 px-3 text-xs text-muted-foreground transition-all hover:bg-muted hover:border-border"
            >
              <span className="flex items-center gap-2">
                <MagnifyingGlassIcon className="size-3.5 text-muted-foreground" />
                <span>Search order, buyer, SKU...</span>
              </span>
              <kbd className="pointer-events-none rounded bg-background px-1.5 py-0.5 text-[10px] font-mono font-medium shadow-xs border border-border/60">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2">
            {/* Global Currency Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 gap-1.5 px-2.5 text-xs font-mono font-semibold"
                  />
                }
              >
                <GlobeIcon className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{currency}</span>
                <CaretDownIcon className="size-3 text-muted-foreground" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40 font-mono text-xs">
                <DropdownMenuLabel className="text-[10px] text-muted-foreground font-sans uppercase">
                  Select Currency
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {(["USD", "EUR", "CNY", "GBP"] as Currency[]).map((c) => (
                  <DropdownMenuItem
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={currency === c ? "font-bold text-emerald-600 dark:text-emerald-400" : ""}
                  >
                    <span>{c}</span>
                    <span className="ml-auto text-muted-foreground">
                      {c === "USD" ? "$ 1.00" : c === "EUR" ? "€ 0.92" : c === "CNY" ? "¥ 7.23" : "£ 0.79"}
                    </span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Quick Action + New Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button size="sm" className="h-8 gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs" />
                }
              >
                <PlusIcon className="size-3.5" weight="bold" />
                <span className="hidden sm:inline">New Action</span>
                <CaretDownIcon className="size-3 text-white/70" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 text-xs">
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => router.push("/admin/orders?create=1")}>
                    <ShoppingCartSimpleIcon className="mr-2 size-4 text-emerald-600" />
                    New Wholesale Order
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/admin/quotations?create=1")}>
                    <FileTextIcon className="mr-2 size-4 text-emerald-600" />
                    Issue Proforma Invoice (PI)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/admin/products?create=1")}>
                    <PackageIcon className="mr-2 size-4 text-emerald-600" />
                    Add Factory SKU
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/admin/shipments?create=1")}>
                    <ShippingContainerIcon className="mr-2 size-4 text-emerald-600" />
                    Book Ocean Container
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/admin/payments?create=1")}>
                    <CoinsIcon className="mr-2 size-4 text-emerald-600" />
                    Record Wire Transfer
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={toggleTheme}
              aria-label="Toggle light or dark theme"
              className="text-muted-foreground hover:text-foreground"
            >
              {theme === "dark" ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
            </Button>

            {/* User Profile */}
            <div className="ml-1 flex items-center gap-2 border-l border-border/50 pl-2 sm:pl-3">
              <Avatar className="size-8 border border-emerald-500/20" size="sm">
                <AvatarFallback className="bg-emerald-600 text-[11px] font-bold text-white">
                  LC
                </AvatarFallback>
              </Avatar>
              <div className="hidden xl:block text-left">
                <p className="text-xs font-semibold leading-none">Liang Chen</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Chief Exporter</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Global Command Palette Dialog */}
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  )
}
