"use client"

import { useMemo, useState, useEffect } from "react"
import Link from "next/link"
import {
  AnchorSimpleIcon,
  ArrowRightIcon,
  BoatIcon,
  CheckCircleIcon,
  ClockIcon,
  CoinsIcon,
  CubeIcon,
  CurrencyCircleDollarIcon,
  FactoryIcon,
  FileTextIcon,
  GlobeHemisphereWestIcon,
  PackageIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TrendUpIcon,
  UsersThreeIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useCurrency } from "@/lib/wholesale/currency-context"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"
import type { OrderStage, Shipment } from "@/lib/wholesale/types"

const stageLabels: Record<OrderStage, string> = {
  deposit_pending: "30% Deposit Due",
  in_production: "In Factory Production",
  qc_inspection: "AQL 2.5 QC Audit",
  balance_pending: "70% Balance Due",
  customs_cleared: "Customs Cleared",
  in_transit: "Ocean Transit",
  delivered: "Delivered",
}

export function DashboardPage() {
  const { orders, quotations, shipments, productionJobs, payments } = useWholesaleStore()
  const { currency, formatAmount, rates } = useCurrency()

  // Real-time world clocks
  const [time, setTime] = useState({
    shenzhen: "20:18:00",
    rotterdam: "14:18:00",
    losAngeles: "05:18:00",
  })

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date()
      const formatTime = (timeZone: string) =>
        new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone,
        }).format(now)

      setTime({
        shenzhen: formatTime("Asia/Shanghai"),
        rotterdam: formatTime("Europe/Amsterdam"),
        losAngeles: formatTime("America/Los_Angeles"),
      })
    }
    updateClocks()
    const timer = setInterval(updateClocks, 1000)
    return () => clearInterval(timer)
  }, [])

  // Live calculated wholesale metrics
  const stats = useMemo(() => {
    const totalOrderPipeline = orders.reduce((acc, o) => acc + o.totalAmount, 0)
    const totalQuotationValue = quotations.reduce((acc, q) => acc + q.totalAmount, 0)

    // Treasury
    const totalCollected = payments
      .filter((p) => p.status === "Confirmed")
      .reduce((acc, p) => acc + p.amount, 0)

    const pendingBalanceTotal = orders
      .filter((o) => o.paymentStatus === "Deposit Paid (30%)")
      .reduce((acc, o) => acc + o.balanceDue, 0)

    const pendingDepositTotal = orders
      .filter((o) => o.paymentStatus === "Unpaid")
      .reduce((acc, o) => acc + o.depositRequired, 0)

    // Shipments & TEUs
    const activeShipments = shipments.filter((s) => s.status !== "Delivered")
    const totalTeus = activeShipments.reduce((sum, s) => {
      if (s.containerType === "40HQ" || s.containerType === "40GP") return sum + 2
      if (s.containerType === "20GP") return sum + 1
      return sum + 0.5
    }, 0)

    const totalCartonsInTransit = activeShipments.reduce((sum, s) => sum + s.totalCartons, 0)

    // Factory Production
    const totalUnitsInAssembly = productionJobs.reduce(
      (acc, j) => acc + (j.batchSize - j.completedUnits),
      0
    )
    const activeLineCount = new Set(productionJobs.map((j) => j.line)).size

    return {
      totalOrderPipeline,
      totalQuotationValue,
      totalCollected,
      pendingBalanceTotal,
      pendingDepositTotal,
      activeShipmentsCount: activeShipments.length,
      totalTeus,
      totalCartonsInTransit,
      totalUnitsInAssembly,
      activeLineCount,
    }
  }, [orders, quotations, payments, shipments, productionJobs])

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8 space-y-6">
        {/* Executive Header & World Clocks */}
        <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              <span className="flex size-2 rounded-full bg-emerald-500 animate-ping" />
              Global Wholesale Command Center · Apex International Manufacturing
            </div>
            <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
              Factory Director & Export Operations
            </h1>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-muted-foreground">
              Real-time synchronization across Shenzhen factory shop floor, Ningbo ocean freight container dispatch, and overseas buyer wire collections.
            </p>
          </div>

          {/* World Clock Hub */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card/60 px-3.5 py-2 backdrop-blur-md dark:border-white/[0.08] shadow-sm">
              <div className="size-2 rounded-full bg-emerald-500" />
              <div className="text-left">
                <p className="text-[9px] font-medium text-muted-foreground uppercase tracking-wider">Shenzhen Factory (UTC+8)</p>
                <p className="text-xs font-mono font-bold text-foreground tabular-nums">{time.shenzhen}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card/60 px-3.5 py-2 backdrop-blur-md dark:border-white/[0.08] shadow-sm">
              <div className="size-2 rounded-full bg-sky-500" />
              <div className="text-left">
                <p className="text-[9px] font-medium text-muted-foreground uppercase tracking-wider">Rotterdam Port (UTC+2)</p>
                <p className="text-xs font-mono font-bold text-foreground tabular-nums">{time.rotterdam}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card/60 px-3.5 py-2 backdrop-blur-md dark:border-white/[0.08] shadow-sm">
              <div className="size-2 rounded-full bg-amber-500" />
              <div className="text-left">
                <p className="text-[9px] font-medium text-muted-foreground uppercase tracking-wider">Los Angeles Port (UTC-7)</p>
                <p className="text-xs font-mono font-bold text-foreground tabular-nums">{time.losAngeles}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Action Center Banner */}
        <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent p-4 sm:p-5 backdrop-blur-md">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start sm:items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20">
                <SparkleIcon className="size-5" weight="fill" />
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground flex items-center gap-2">
                  <span>Automated Trade Workflow Active</span>
                  <Badge variant="outline" className="text-[10px] border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10">
                    Live FX: {currency} (USD/CNY {rates.CNY.toFixed(2)} · USD/EUR {rates.EUR.toFixed(2)})
                  </Badge>
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Critical approvals ready: 70% pre-shipment wire verification, shop floor AQL 2.5 inspection pass, and COSCO container B/L release.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                render={<Link href="/admin/quotations" />}
                nativeButton={false}
                variant="outline"
                size="sm"
                className="bg-background/80 hover:bg-background border-border/70"
              >
                <FileTextIcon />
                Issue Quotation / PI
              </Button>
              <Button
                render={<Link href="/admin/orders" />}
                nativeButton={false}
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/25"
              >
                Manage Orders (Kanban)
                <ArrowRightIcon />
              </Button>
            </div>
          </div>
        </div>

        {/* 4 Primary Operational Metric Radar Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Active Order Pipeline */}
          <Card className="fintech-card relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-16 w-16 bg-emerald-500/10 rounded-bl-full pointer-events-none" />
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Active Order Pipeline</p>
                <span className="flex size-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <CoinsIcon className="size-4.5" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {formatAmount(stats.totalOrderPipeline)}
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="pill-trend-up">
                  <TrendUpIcon className="size-3" /> +14.2% MoM
                </span>
                <span className="text-muted-foreground">{orders.length} Wholesale Orders</span>
              </div>
            </CardContent>
          </Card>

          {/* Card 2: Treasury Wire Collections */}
          <Card className="fintech-card relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-16 w-16 bg-sky-500/10 rounded-bl-full pointer-events-none" />
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Treasury Wire Inflow</p>
                <span className="flex size-8 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <CurrencyCircleDollarIcon className="size-4.5" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {formatAmount(stats.totalCollected)}
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-amber-600 dark:text-amber-400 font-medium font-mono">
                  {formatAmount(stats.pendingBalanceTotal)} Pending 70%
                </span>
                <span className="text-muted-foreground">SWIFT Wire T/T</span>
              </div>
            </CardContent>
          </Card>

          {/* Card 3: Ocean Freight in Transit */}
          <Card className="fintech-card relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-16 w-16 bg-indigo-500/10 rounded-bl-full pointer-events-none" />
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Ocean Freight En Route</p>
                <span className="flex size-8 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <BoatIcon className="size-4.5" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {stats.totalTeus} TEU <span className="text-sm font-normal text-muted-foreground">({stats.activeShipmentsCount} Containers)</span>
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-indigo-600 dark:text-indigo-400 font-medium font-mono">
                  {stats.totalCartonsInTransit.toLocaleString()} Cartons
                </span>
                <span className="text-muted-foreground">On Water (FOB/CIF)</span>
              </div>
            </CardContent>
          </Card>

          {/* Card 4: Factory Assembly Velocity */}
          <Card className="fintech-card relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-16 w-16 bg-amber-500/10 rounded-bl-full pointer-events-none" />
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Shop Floor Assembly</p>
                <span className="flex size-8 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <FactoryIcon className="size-4.5" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {stats.totalUnitsInAssembly.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">Units</span>
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="pill-trend-up">
                  99.1% AQL 2.5 Pass Rate
                </span>
                <span className="text-muted-foreground">3 Lines Active</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Dual Radar: Ocean Logistics Corridors & Factory Telemetry */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Maritime Freight Radar */}
          <Card className="fintech-card">
            <CardHeader className="border-b border-border/60 dark:border-white/[0.08] pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <BoatIcon className="size-5 text-indigo-500" />
                    Ocean Container Freight Radar
                  </CardTitle>
                  <CardDescription>Live maritime trade corridors, vessel tracking, and ETA</CardDescription>
                </div>
                <Button
                  render={<Link href="/admin/shipments" />}
                  nativeButton={false}
                  variant="ghost"
                  size="sm"
                  className="text-xs"
                >
                  Radar Map <ArrowRightIcon />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              {shipments.map((shipment) => {
                const progressVal =
                  shipment.status === "Delivered"
                    ? 100
                    : shipment.status === "Port Arrival"
                      ? 85
                      : shipment.status === "On Vessel / In Transit"
                        ? 55
                        : 25
                return (
                  <div key={shipment.id} className="rounded-xl border border-border/50 bg-background/50 p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="font-mono text-[10px] border-indigo-500/30 text-indigo-600 dark:text-indigo-400 bg-indigo-500/10">
                          {shipment.containerType}
                        </Badge>
                        <span className="text-xs font-bold text-foreground">{shipment.carrier}</span>
                        <span className="text-[11px] font-mono text-muted-foreground">{shipment.vesselVoyage}</span>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          shipment.status === "On Vessel / In Transit"
                            ? "border-sky-300 bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300"
                            : shipment.status === "Port Arrival"
                              ? "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                              : "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                        }
                      >
                        {shipment.status}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{shipment.portOfLoading.split(",")[0]}</span>
                      <span className="text-[10px] font-medium text-indigo-500 flex items-center gap-1">
                        <AnchorSimpleIcon className="size-3" /> ETA: {shipment.eta}
                      </span>
                      <span className="font-medium text-foreground">{shipment.destinationPort.split(",")[0]}</span>
                    </div>

                    <Progress value={progressVal} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-indigo-500" />

                    <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-0.5">
                      <span>B/L: <strong className="font-mono text-foreground">{shipment.billOfLading}</strong></span>
                      <span>{shipment.totalCartons} cartons · {shipment.totalCbm} m³</span>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          {/* Shop Floor Production Telemetry */}
          <Card className="fintech-card">
            <CardHeader className="border-b border-border/60 dark:border-white/[0.08] pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <FactoryIcon className="size-5 text-emerald-500" />
                    Factory Shop Floor Telemetry
                  </CardTitle>
                  <CardDescription>Line velocity, batch runs, and AQL 2.5 quality control</CardDescription>
                </div>
                <Button
                  render={<Link href="/admin/production" />}
                  nativeButton={false}
                  variant="ghost"
                  size="sm"
                  className="text-xs"
                >
                  Shop Floor <ArrowRightIcon />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              {productionJobs.map((job) => {
                const completionPct = Math.round((job.completedUnits / job.batchSize) * 100)
                return (
                  <div key={job.id} className="rounded-xl border border-border/50 bg-background/50 p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex size-6 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold">
                          {job.line.split(" ")[1] || "A"}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-foreground">{job.productName}</p>
                          <p className="text-[10px] font-mono text-muted-foreground">{job.id} · {job.workOrderNumber}</p>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          job.status === "Inspection Ready"
                            ? "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                            : job.status === "In Progress"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                              : "border-sky-300 bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300"
                        }
                      >
                        {job.status}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Line: {job.line}</span>
                      <span className="font-mono font-bold text-foreground">
                        {job.completedUnits.toLocaleString()} / {job.batchSize.toLocaleString()} pcs ({completionPct}%)
                      </span>
                    </div>

                    <Progress value={completionPct} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-emerald-500" />

                    <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-0.5">
                      <span className="flex items-center gap-1">
                        <ShieldCheckIcon className="size-3.5 text-emerald-500" />
                        QC: {job.qcStatus}
                      </span>
                      <span>Target Date: {job.targetCompletionDate}</span>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </section>

        {/* Live Wholesale Sales Orders Table */}
        <section>
          <Card className="fintech-card">
            <CardHeader className="border-b border-border/60 dark:border-white/[0.08] pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <PackageIcon className="size-5 text-emerald-600 dark:text-emerald-400" />
                    Active Export Sales Orders (Live Store)
                  </CardTitle>
                  <CardDescription>
                    End-to-end automation from 30% wire deposit to container dispatch and B/L release
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    render={<Link href="/admin/orders" />}
                    nativeButton={false}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                  >
                    Open Kanban Board
                    <ArrowRightIcon />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-border/60 dark:border-white/[0.08]">
                    <TableHead className="pl-6 text-[11px] uppercase">Order & PO#</TableHead>
                    <TableHead className="text-[11px] uppercase">Buyer & Country</TableHead>
                    <TableHead className="text-[11px] uppercase">Terms / Logistics</TableHead>
                    <TableHead className="text-[11px] uppercase">Total Value</TableHead>
                    <TableHead className="text-[11px] uppercase">Payment Schedule</TableHead>
                    <TableHead className="text-[11px] uppercase">Fulfillment Stage</TableHead>
                    <TableHead className="w-12 pr-6" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.slice(0, 5).map((order) => (
                    <TableRow key={order.id} className="h-16 border-border/50 dark:border-white/[0.05] hover:bg-muted/40 transition-colors">
                      <TableCell className="pl-6">
                        <Link href="/admin/orders" className="block group">
                          <p className="text-xs font-bold text-foreground group-hover:text-emerald-500 transition-colors">
                            {order.id}
                          </p>
                          <p className="text-[11px] font-mono text-muted-foreground">{order.poNumber}</p>
                        </Link>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-semibold">{order.buyerName}</p>
                        <p className="text-[11px] text-muted-foreground">{order.buyerCountry}</p>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <Badge variant="outline" className="font-mono text-[10px] border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5">
                            {order.incoterm}
                          </Badge>
                          <span className="text-[11px] font-medium text-foreground">{order.suggestedContainer}</span>
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{order.destinationPort.split(",")[0]}</p>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-bold tabular-nums text-foreground">
                          {formatAmount(order.totalAmount)}
                        </p>
                        <p className="text-[10px] text-muted-foreground">{order.items.reduce((s, i) => s + i.qty, 0).toLocaleString()} units</p>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            order.paymentStatus === "Fully Paid (100%)"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-500/30"
                              : order.paymentStatus === "Deposit Paid (30%)"
                                ? "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-500/30"
                                : "border-rose-300 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-500/30"
                          }
                        >
                          {order.paymentStatus}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            order.stage === "delivered"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                              : order.stage === "in_transit"
                                ? "border-indigo-300 bg-indigo-50 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300"
                                : order.stage === "in_production" || order.stage === "qc_inspection"
                                  ? "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                                  : "border-sky-300 bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300"
                          }
                        >
                          {stageLabels[order.stage]}
                        </Badge>
                      </TableCell>

                      <TableCell className="pr-6">
                        <Button
                          render={<Link href="/admin/orders" />}
                          nativeButton={false}
                          variant="ghost"
                          size="icon-xs"
                          aria-label="View order"
                        >
                          <ArrowRightIcon className="size-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* Global Trade Intelligence & Regional Distribution */}
        <section className="grid gap-6 md:grid-cols-3">
          <Card className="fintech-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                <GlobeHemisphereWestIcon className="size-4 text-emerald-500" />
                Export Market Distribution
              </p>
              <Badge variant="outline" className="text-[10px]">Worldwide</Badge>
            </div>
            <div className="space-y-2 pt-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">North America (US/CA)</span>
                <span className="font-semibold text-foreground">42%</span>
              </div>
              <Progress value={42} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-emerald-500" />

              <div className="flex items-center justify-between pt-1">
                <span className="text-muted-foreground">European Union (DE/NL/UK)</span>
                <span className="font-semibold text-foreground">34%</span>
              </div>
              <Progress value={34} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-sky-500" />

              <div className="flex items-center justify-between pt-1">
                <span className="text-muted-foreground">Middle East & GCC (UAE/SA)</span>
                <span className="font-semibold text-foreground">16%</span>
              </div>
              <Progress value={16} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-amber-500" />

              <div className="flex items-center justify-between pt-1">
                <span className="text-muted-foreground">Asia-Pacific (JP/AU/SG)</span>
                <span className="font-semibold text-foreground">8%</span>
              </div>
              <Progress value={8} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-indigo-500" />
            </div>
          </Card>

          <Card className="fintech-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                <CoinsIcon className="size-4 text-sky-500" />
                Inward Payment Settlement
              </p>
              <Badge variant="outline" className="text-[10px]">SWIFT T/T</Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Direct settlement via Bank of China (Shenzhen Branch) & Standard Chartered Bank.
            </p>
            <div className="space-y-2 pt-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">30% Deposit Wire Status</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">100% Cleared</span>
              </div>
              <Progress value={100} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-emerald-500" />

              <div className="flex items-center justify-between pt-1">
                <span className="text-muted-foreground">70% Pre-Shipment Balance</span>
                <span className="font-semibold text-amber-600 dark:text-amber-400">82% Verified</span>
              </div>
              <Progress value={82} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-amber-500" />
            </div>
          </Card>

          <Card className="fintech-card p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <ShieldCheckIcon className="size-4 text-emerald-500" />
                  International Compliance
                </p>
                <Badge variant="outline" className="text-[10px] border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                  ISO 9001:2015
                </Badge>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                All export lots compliant with CE, FCC, RoHS, and UL international standards. Commercial Invoices, Packing Lists, and Certificates of Origin (Form E/Form A) automatically compiled for customs brokers.
              </p>
            </div>
            <Button
              render={<Link href="/admin/reports" />}
              nativeButton={false}
              variant="outline"
              size="sm"
              className="mt-4 w-full justify-between"
            >
              Export Compliance Audit
              <ArrowRightIcon />
            </Button>
          </Card>
        </section>
      </main>
    </ManagementShell>
  )
}
