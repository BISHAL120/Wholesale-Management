"use client"

import { useMemo, useState } from "react"
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CoinsIcon,
  ColumnsIcon,
  DotsThreeIcon,
  DownloadSimpleIcon,
  FactoryIcon,
  FunnelSimpleIcon,
  KanbanIcon,
  ListDashesIcon,
  MagnifyingGlassIcon,
  PackageIcon,
  PlusIcon,
  PrinterIcon,
  ShippingContainerIcon,
  TableIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
import {
  CommercialInvoiceModal,
  CreateOrderDialog,
  OrderDetailsDialog,
} from "@/components/orders/order-dialogs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useCurrency } from "@/lib/wholesale/currency-context"
import type { Order, OrderStage } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const STAGES: { stage: OrderStage; label: string; color: string }[] = [
  { stage: "deposit_pending", label: "30% Deposit Pending", color: "amber" },
  { stage: "in_production", label: "In Production", color: "sky" },
  { stage: "qc_inspection", label: "QC Audit Ready", color: "purple" },
  { stage: "balance_pending", label: "70% Balance Due", color: "rose" },
  { stage: "customs_cleared", label: "Customs Cleared", color: "teal" },
  { stage: "in_transit", label: "On Ocean Vessel", color: "blue" },
  { stage: "delivered", label: "Delivered", color: "emerald" },
]

export function OrdersPage() {
  const { orders, confirmOrderDeposit, passOrderQC, recordOrderBalancePaid } = useWholesaleStore()
  const { formatAmount } = useCurrency()

  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban")
  const [search, setSearch] = useState("")
  const [selectedStage, setSelectedStage] = useState<string>("all")
  const [selectedRegion, setSelectedRegion] = useState<string>("all")
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null)

  // Metrics
  const metrics = useMemo(() => {
    const totalVolume = orders.reduce((sum, o) => sum + o.totalAmount, 0)
    const inProduction = orders.filter((o) => o.stage === "in_production").length
    const pendingBalance = orders.reduce((sum, o) => sum + o.balanceDue, 0)
    const inTransitContainers = orders.filter((o) => o.stage === "in_transit").length

    return { totalVolume, inProduction, pendingBalance, inTransitContainers }
  }, [orders])

  // Filtered orders
  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase()
    return orders.filter((o) => {
      const matchSearch =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.poNumber.toLowerCase().includes(q) ||
        o.buyerName.toLowerCase().includes(q) ||
        o.buyerCountry.toLowerCase().includes(q)

      const matchStage = selectedStage === "all" || o.stage === selectedStage

      let matchRegion = true
      if (selectedRegion === "NA") matchRegion = o.buyerCountry === "United States" || o.buyerCountry === "Canada"
      else if (selectedRegion === "EU") matchRegion = o.buyerCountry === "Germany" || o.buyerCountry === "France" || o.buyerCountry === "UK"
      else if (selectedRegion === "ME") matchRegion = o.buyerCountry === "United Arab Emirates" || o.buyerCountry === "Saudi Arabia"
      else if (selectedRegion === "APAC") matchRegion = o.buyerCountry === "Australia" || o.buyerCountry === "Japan"

      return matchSearch && matchStage && matchRegion
    })
  }, [orders, search, selectedStage, selectedRegion])

  const exportCSV = () => {
    const headers = ["Order ID", "PO Number", "Buyer", "Country", "Incoterm", "Total (USD)", "Deposit Paid", "Balance Due", "Stage"]
    const rows = filteredOrders.map((o) => [
      o.id,
      o.poNumber,
      `"${o.buyerName}"`,
      o.buyerCountry,
      o.incoterm,
      o.totalAmount,
      o.depositPaid,
      o.balanceDue,
      o.stage,
    ])
    const csvContent = [headers.join(","), ...rows.map((e) => e.join(","))].join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "wholesale-orders-export.csv"
    link.click()
  }

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1700px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        {/* Header with View Mode Switcher */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              Contract Pipeline Telemetry
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-[28px] mt-1">
              Wholesale Orders Command Center
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Automated multi-stage international fulfillment: 30% wire deposit, factory production, AQL 2.5 QC, container loading, and ocean transit.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Kanban / Table Toggle */}
            <div className="flex items-center rounded-lg border border-border/70 bg-muted/40 p-1">
              <button
                type="button"
                onClick={() => setViewMode("kanban")}
                className={`flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-all ${
                  viewMode === "kanban"
                    ? "bg-background text-foreground shadow-xs font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <KanbanIcon className="size-3.5" />
                <span>Kanban Board</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-all ${
                  viewMode === "table"
                    ? "bg-background text-foreground shadow-xs font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <TableIcon className="size-3.5" />
                <span>Matrix Table</span>
              </button>
            </div>

            <Button variant="outline" size="sm" className="bg-background h-8 text-xs" onClick={exportCSV}>
              <DownloadSimpleIcon />
              Export
            </Button>

            <Button
              onClick={() => setCreateOpen(true)}
              size="sm"
              className="bg-emerald-700 hover:bg-emerald-800 text-white h-8 text-xs shadow-xs"
            >
              <PlusIcon weight="bold" />
              New Wholesale Order
            </Button>
          </div>
        </section>

        {/* Top Telemetry KPI Cards */}
        <section className="mt-5 grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
          <Card className="glass-panel border-border/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-medium text-muted-foreground uppercase font-mono">Active Contract Value</p>
                <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {orders.length} Contracts
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground font-mono">
                {formatAmount(metrics.totalVolume)}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">Export volume across 5 global markets</p>
            </CardContent>
          </Card>

          <Card className="glass-panel border-border/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-medium text-muted-foreground uppercase font-mono">In Factory Production</p>
                <FactoryIcon className="size-4 text-sky-500" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-sky-600 dark:text-sky-400 font-mono">
                {metrics.inProduction} Orders
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">Deposit confirmed & lines running</p>
            </CardContent>
          </Card>

          <Card className="glass-panel border-border/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-medium text-muted-foreground uppercase font-mono">Pre-Shipment Balances</p>
                <CoinsIcon className="size-4 text-rose-500" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-rose-600 dark:text-rose-400 font-mono">
                {formatAmount(metrics.pendingBalance)}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">70% wire required prior to B/L surrender</p>
            </CardContent>
          </Card>

          <Card className="glass-panel border-border/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-medium text-muted-foreground uppercase font-mono">Ocean Freight at Sea</p>
                <ShippingContainerIcon className="size-4 text-emerald-500" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400 font-mono">
                {metrics.inTransitContainers} FCL Units
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">Live carrier AIS positioning tracked</p>
            </CardContent>
          </Card>
        </section>

        {/* Filter Toolbar */}
        <section className="mt-5 flex flex-col gap-3 rounded-xl border border-border/60 bg-muted/20 p-3 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-8.5 text-xs bg-background"
              placeholder="Search contract PO, Buyer, Country, SKU..."
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Region filter */}
            <Select value={selectedRegion} onValueChange={(val) => setSelectedRegion(val ?? "all")}>
              <SelectTrigger className="h-8.5 w-36 text-xs bg-background">
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent align="end" className="text-xs">
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="NA">North America (US/CA)</SelectItem>
                <SelectItem value="EU">Europe (DE/FR/UK)</SelectItem>
                <SelectItem value="ME">Middle East (UAE/SA)</SelectItem>
                <SelectItem value="APAC">Asia-Pacific (AU/JP)</SelectItem>
              </SelectContent>
            </Select>

            {/* Stage filter */}
            <Select value={selectedStage} onValueChange={(val) => setSelectedStage(val ?? "all")}>
              <SelectTrigger className="h-8.5 w-44 text-xs bg-background">
                <SelectValue placeholder="All Stages" />
              </SelectTrigger>
              <SelectContent align="end" className="text-xs">
                <SelectItem value="all">All Stages</SelectItem>
                {STAGES.map((s) => (
                  <SelectItem key={s.stage} value={s.stage}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {(search || selectedStage !== "all" || selectedRegion !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                className="h-8.5 text-xs"
                onClick={() => {
                  setSearch("")
                  setSelectedStage("all")
                  setSelectedRegion("all")
                }}
              >
                Reset
              </Button>
            )}
          </div>
        </section>

        {/* VIEW 1: KANBAN PIPELINE BOARD */}
        {viewMode === "kanban" && (
          <section className="mt-5 overflow-x-auto pb-6">
            <div className="flex gap-4 min-w-[1450px]">
              {STAGES.map((stageItem) => {
                const stageOrders = filteredOrders.filter((o) => o.stage === stageItem.stage)
                const columnTotal = stageOrders.reduce((sum, o) => sum + o.totalAmount, 0)

                return (
                  <div
                    key={stageItem.stage}
                    className="flex-1 min-w-[205px] rounded-xl border border-border/60 bg-muted/20 p-2.5 flex flex-col"
                  >
                    {/* Column Header */}
                    <div className="flex items-center justify-between pb-2.5 border-b border-border/40">
                      <div className="flex items-center gap-1.5">
                        <span className={`size-2 rounded-full bg-${stageItem.color}-500`} />
                        <span className="text-xs font-semibold tracking-tight">{stageItem.label}</span>
                      </div>
                      <span className="rounded-full bg-background/80 px-1.5 py-0.5 text-[10px] font-mono font-bold text-muted-foreground border">
                        {stageOrders.length}
                      </span>
                    </div>

                    <p className="mt-1.5 text-[10px] font-mono text-muted-foreground">
                      Total: {formatAmount(columnTotal)}
                    </p>

                    {/* Column Cards */}
                    <div className="mt-2.5 space-y-2.5 flex-1">
                      {stageOrders.map((order) => {
                        const paidPercent = Math.min(
                          100,
                          Math.round((order.depositPaid / order.totalAmount) * 100)
                        )

                        return (
                          <div
                            key={order.id}
                            onClick={() => setSelectedOrder(order)}
                            className="group cursor-pointer rounded-lg border border-border/70 bg-card p-3 shadow-xs transition-all hover:border-emerald-500/40 hover:shadow-sm"
                          >
                            <div className="flex justify-between items-start">
                              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:underline">
                                {order.id}
                              </span>
                              <Badge variant="outline" className="text-[10px] font-mono py-0 h-4">
                                {order.incoterm}
                              </Badge>
                            </div>

                            <p className="text-xs font-semibold mt-1 text-foreground line-clamp-1">
                              {order.buyerName}
                            </p>
                            <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                              📍 {order.destinationPort.split(",")[0]}
                            </p>

                            <div className="mt-2.5 flex justify-between items-baseline text-xs border-t border-border/40 pt-2 font-mono">
                              <span className="text-[10px] text-muted-foreground">{order.totalCbm} m³ · {order.totalCartons} ctn</span>
                              <span className="font-bold text-foreground">{formatAmount(order.totalAmount)}</span>
                            </div>

                            {/* Payment Progress */}
                            <div className="mt-2 space-y-1">
                              <div className="flex justify-between text-[9px] text-muted-foreground font-mono">
                                <span>Paid: {paidPercent}%</span>
                                <span>Due: {formatAmount(order.balanceDue)}</span>
                              </div>
                              <Progress value={paidPercent} className="h-1" />
                            </div>

                            {/* Quick 1-Click Action Button on Card */}
                            <div className="mt-2.5 pt-2 border-t border-border/30">
                              {order.stage === "deposit_pending" && (
                                <Button
                                  size="xs"
                                  className="w-full h-6 text-[10px] bg-amber-600 hover:bg-amber-700 text-white font-medium"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    confirmOrderDeposit(order.id)
                                  }}
                                >
                                  <CoinsIcon className="mr-1" /> Confirm 30% Deposit
                                </Button>
                              )}
                              {order.stage === "in_production" && (
                                <Button
                                  size="xs"
                                  variant="outline"
                                  className="w-full h-6 text-[10px] text-sky-600 dark:text-sky-400 font-medium"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setSelectedOrder(order)
                                  }}
                                >
                                  <FactoryIcon className="mr-1" /> Assembly Telemetry
                                </Button>
                              )}
                              {order.stage === "qc_inspection" && (
                                <Button
                                  size="xs"
                                  className="w-full h-6 text-[10px] bg-purple-600 hover:bg-purple-700 text-white font-medium"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    passOrderQC(order.id)
                                  }}
                                >
                                  <CheckCircleIcon className="mr-1" /> Pass AQL 2.5 QC
                                </Button>
                              )}
                              {order.stage === "balance_pending" && (
                                <Button
                                  size="xs"
                                  className="w-full h-6 text-[10px] bg-rose-600 hover:bg-rose-700 text-white font-medium"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    recordOrderBalancePaid(order.id, "TT-WIRE-DIRECT")
                                  }}
                                >
                                  <CoinsIcon className="mr-1" /> Confirm 70% Balance
                                </Button>
                              )}
                              {(order.stage === "customs_cleared" || order.stage === "in_transit") && (
                                <Button
                                  size="xs"
                                  variant="outline"
                                  className="w-full h-6 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setInvoiceOrder(order)
                                  }}
                                >
                                  <PrinterIcon className="mr-1" /> Commercial Invoice
                                </Button>
                              )}
                            </div>
                          </div>
                        )
                      })}

                      {stageOrders.length === 0 && (
                        <div className="rounded-lg border border-dashed border-border/60 p-4 text-center text-[11px] text-muted-foreground">
                          No orders in stage
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* VIEW 2: HIGH-DENSITY ENTERPRISE TABLE */}
        {viewMode === "table" && (
          <section className="mt-5">
            <Card className="min-w-0 border-border/60">
              <CardContent className="px-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="pl-6">Order ID / PO</TableHead>
                      <TableHead>Buyer & Country</TableHead>
                      <TableHead>Terms / Ports</TableHead>
                      <TableHead>Volume & Cartons</TableHead>
                      <TableHead>Contract Value</TableHead>
                      <TableHead>Deposit Progress</TableHead>
                      <TableHead>Stage Status</TableHead>
                      <TableHead className="w-12 pr-5" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => {
                      const stageConfig = STAGES.find((s) => s.stage === order.stage)

                      return (
                        <TableRow key={order.id} className="h-[68px]">
                          <TableCell className="pl-6">
                            <button
                              type="button"
                              className="text-left group"
                              onClick={() => setSelectedOrder(order)}
                            >
                              <span className="block text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:underline">
                                {order.id}
                              </span>
                              <span className="mt-0.5 block text-[10px] font-mono text-muted-foreground">
                                {order.poNumber}
                              </span>
                            </button>
                          </TableCell>

                          <TableCell>
                            <p className="text-xs font-semibold">{order.buyerName}</p>
                            <p className="text-[10px] text-muted-foreground">{order.buyerCountry}</p>
                          </TableCell>

                          <TableCell>
                            <Badge variant="outline" className="font-mono text-[10px]">
                              {order.incoterm}
                            </Badge>
                            <p className="text-[10px] text-muted-foreground mt-0.5">
                              {order.destinationPort.split(",")[0]}
                            </p>
                          </TableCell>

                          <TableCell className="font-mono text-xs">
                            <p className="font-semibold">{order.totalCbm} m³</p>
                            <p className="text-[10px] text-muted-foreground">{order.totalCartons} ctn · {order.suggestedContainer}</p>
                          </TableCell>

                          <TableCell className="font-mono text-xs font-bold">
                            {formatAmount(order.totalAmount)}
                          </TableCell>

                          <TableCell className="w-40 font-mono text-xs">
                            <div className="space-y-1">
                              <div className="flex justify-between text-[10px] text-muted-foreground">
                                <span>Paid: {formatAmount(order.depositPaid)}</span>
                              </div>
                              <Progress
                                value={Math.min(100, Math.round((order.depositPaid / order.totalAmount) * 100))}
                                className="h-1"
                              />
                            </div>
                          </TableCell>

                          <TableCell>
                            <Badge variant="outline" className={`text-[10px] font-medium border-${stageConfig?.color}-300 text-${stageConfig?.color}-700 bg-${stageConfig?.color}-50 dark:bg-${stageConfig?.color}-950/40 dark:text-${stageConfig?.color}-300`}>
                              {stageConfig?.label}
                            </Badge>
                          </TableCell>

                          <TableCell className="pr-5">
                            <DropdownMenu>
                              <DropdownMenuTrigger
                                render={
                                  <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${order.id}`} />
                                }
                              >
                                <DotsThreeIcon className="size-5" weight="bold" />
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-48 text-xs">
                                <DropdownMenuGroup>
                                  <DropdownMenuItem onClick={() => setSelectedOrder(order)}>
                                    View Pipeline Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => setInvoiceOrder(order)}>
                                    <PrinterIcon className="mr-1.5" /> Commercial Invoice (CI/PL)
                                  </DropdownMenuItem>
                                </DropdownMenuGroup>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </section>
        )}
      </main>

      {/* Modals */}
      <CreateOrderDialog open={createOpen} onOpenChange={setCreateOpen} />
      <OrderDetailsDialog
        order={selectedOrder}
        open={Boolean(selectedOrder)}
        onOpenChange={(open) => !open && setSelectedOrder(null)}
        onOpenInvoice={(order) => {
          setSelectedOrder(null)
          setInvoiceOrder(order)
        }}
      />
      <CommercialInvoiceModal
        order={invoiceOrder}
        open={Boolean(invoiceOrder)}
        onOpenChange={(open) => !open && setInvoiceOrder(null)}
      />
    </ManagementShell>
  )
}
