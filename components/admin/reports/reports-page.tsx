"use client"

import { useMemo, useState } from "react"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CalendarBlankIcon,
  ChartBarIcon,
  ChartLineUpIcon,
  CoinsIcon,
  CurrencyCircleDollarIcon,
  DownloadSimpleIcon,
  FilePdfIcon,
  FunnelSimpleIcon,
  GlobeHemisphereWestIcon,
  PackageIcon,
  PrinterIcon,
  TrendDownIcon,
  TrendUpIcon,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useCurrency } from "@/lib/wholesale/currency-context"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

export function ReportsPage() {
  const { orders, payments, products } = useWholesaleStore()
  const { currency, formatAmount, rates } = useCurrency()
  const [timeframe, setTimeframe] = useState("ytd")

  // Live financial metrics
  const metrics = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0)
    const totalCollected = payments
      .filter((p) => p.status === "Confirmed")
      .reduce((sum, p) => sum + p.amount, 0)
    const pendingBalance = orders
      .filter((o) => o.paymentStatus === "Deposit Paid (30%)")
      .reduce((sum, o) => sum + o.balanceDue, 0)

    // Profit margin estimated at 28.5%
    const grossProfit = totalRevenue * 0.285

    return {
      totalRevenue,
      totalCollected,
      pendingBalance,
      grossProfit,
      marginPercent: 28.5,
      dso: 21.8,
    }
  }, [orders, payments])

  const regionalBreakdown = [
    { region: "North America (US & Canada)", share: 44, volume: metrics.totalRevenue * 0.44, growth: "+16.2%" },
    { region: "European Union (Germany & Netherlands)", share: 31, volume: metrics.totalRevenue * 0.31, growth: "+11.5%" },
    { region: "Middle East & GCC (UAE & Saudi Arabia)", share: 17, volume: metrics.totalRevenue * 0.17, growth: "+24.8%" },
    { region: "Asia-Pacific (Australia & Japan)", share: 8, volume: metrics.totalRevenue * 0.08, growth: "+7.4%" },
  ]

  const monthlyCashflow = [
    { month: "Jan 2026", inflow: 142000, outflow: 98000, net: 44000 },
    { month: "Feb 2026", inflow: 168000, outflow: 112000, net: 56000 },
    { month: "Mar 2026", inflow: 215000, outflow: 148000, net: 67000 },
    { month: "Apr 2026", inflow: 194000, outflow: 135000, net: 59000 },
    { month: "May 2026", inflow: 248000, outflow: 162000, net: 86000 },
    { month: "Jun 2026", inflow: 312000, outflow: 198000, net: 114000 },
  ]

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8 space-y-6">
        {/* Header Section */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              <span className="live-dot" />
              Treasury & Financial Intelligence
            </div>
            <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
              Cross-Border Trade Analytics
            </h1>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-muted-foreground">
              Comprehensive financial telemetry, foreign currency exposure, export margin analysis, and SWIFT wire liquidity tracking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Select value={timeframe} onValueChange={(val) => setTimeframe(val ?? "ytd")}>
              <SelectTrigger className="w-36 bg-background/60 font-mono text-xs">
                <CalendarBlankIcon className="mr-1.5 text-muted-foreground" />
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="q2">Q2 2026</SelectItem>
                <SelectItem value="q3">Q3 2026</SelectItem>
                <SelectItem value="ytd">Year-to-Date</SelectItem>
                <SelectItem value="trailing12">Trailing 12M</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm" className="bg-background/60 text-xs">
              <FilePdfIcon className="size-3.5 mr-1" />
              Export PDF
            </Button>
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs shadow-xs">
              <DownloadSimpleIcon className="size-3.5 mr-1" />
              Download Audit CSV
            </Button>
          </div>
        </section>

        {/* 4 Primary Fintech Metric Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="fintech-card relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Total Export Revenue</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <CurrencyCircleDollarIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {formatAmount(metrics.totalRevenue)}
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="pill-trend-up">
                  <ArrowUpIcon className="size-3" /> +18.4%
                </span>
                <span className="text-muted-foreground">vs Previous Period</span>
              </div>
            </CardContent>
          </Card>

          <Card className="fintech-card relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Verified SWIFT Inflow</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <CoinsIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {formatAmount(metrics.totalCollected)}
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">
                  {Math.round((metrics.totalCollected / metrics.totalRevenue) * 100)}% Settled
                </span>
                <span className="text-muted-foreground">Wire T/T & L/C</span>
              </div>
            </CardContent>
          </Card>

          <Card className="fintech-card relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Gross Export Margin</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <TrendUpIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {metrics.marginPercent}% <span className="text-sm font-normal text-muted-foreground">({formatAmount(metrics.grossProfit)})</span>
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="pill-trend-up">
                  <ArrowUpIcon className="size-3" /> +2.1%
                </span>
                <span className="text-muted-foreground">After Freight & Tariffs</span>
              </div>
            </CardContent>
          </Card>

          <Card className="fintech-card relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Days Sales Outstanding</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <ChartLineUpIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {metrics.dso} <span className="text-sm font-normal text-muted-foreground">Days</span>
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-amber-600 dark:text-amber-400 font-mono font-semibold">
                  {formatAmount(metrics.pendingBalance)} Pending
                </span>
                <span className="text-muted-foreground">70% Pre-BL</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Tabbed Analytics Suites */}
        <Tabs defaultValue="revenue" className="space-y-5">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <TabsList className="bg-muted/50 p-1">
              <TabsTrigger value="revenue" className="text-xs font-medium">Revenue & Profit Margins</TabsTrigger>
              <TabsTrigger value="cashflow" className="text-xs font-medium">Monthly Cashflow</TabsTrigger>
              <TabsTrigger value="currency" className="text-xs font-medium">FX Exposure & Hedging</TabsTrigger>
              <TabsTrigger value="products" className="text-xs font-medium">SKU Profitability</TabsTrigger>
            </TabsList>

            <Badge variant="outline" className="font-mono text-xs">
              Live Currency: {currency}
            </Badge>
          </div>

          {/* TAB 1: REVENUE & REGIONS */}
          <TabsContent value="revenue" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Regional Performance */}
              <Card className="fintech-card lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <GlobeHemisphereWestIcon className="size-5 text-emerald-500" />
                    Export Revenue by Geographic Market
                  </CardTitle>
                  <CardDescription>Major wholesale buyer regions and annual trade volume expansion</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {regionalBreakdown.map((item) => (
                    <div key={item.region} className="rounded-xl border border-border/50 bg-background/50 p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-foreground">{item.region}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-foreground">
                            {formatAmount(item.volume)}
                          </span>
                          <span className="pill-trend-up">{item.growth}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>Share of Total Trade</span>
                        <span className="font-mono">{item.share}%</span>
                      </div>
                      <Progress value={item.share} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-emerald-500" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Incoterms Breakdown */}
              <Card className="fintech-card">
                <CardHeader>
                  <CardTitle className="text-base">Incoterms Trade Ratio</CardTitle>
                  <CardDescription>Shipping risk and liability distribution</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-2">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">FOB (Free On Board)</span>
                      <span className="font-mono font-bold">58%</span>
                    </div>
                    <Progress value={58} className="h-2 [&_[data-slot=progress-indicator]]:bg-emerald-500" />
                    <p className="text-[10px] text-muted-foreground">Buyer assumes freight risk from Yantian / Ningbo</p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">CIF (Cost, Insurance & Freight)</span>
                      <span className="font-mono font-bold">26%</span>
                    </div>
                    <Progress value={26} className="h-2 [&_[data-slot=progress-indicator]]:bg-sky-500" />
                    <p className="text-[10px] text-muted-foreground">Factory covers ocean passage & marine cargo policy</p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">DDP (Delivered Duty Paid)</span>
                      <span className="font-mono font-bold">16%</span>
                    </div>
                    <Progress value={16} className="h-2 [&_[data-slot=progress-indicator]]:bg-amber-500" />
                    <p className="text-[10px] text-muted-foreground">Includes door-to-door transit & local customs clearance</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 2: CASHFLOW */}
          <TabsContent value="cashflow">
            <Card className="fintech-card">
              <CardHeader className="border-b border-border/60 pb-4">
                <CardTitle className="text-base">Monthly Operating Cashflow & Treasury Inflow</CardTitle>
                <CardDescription>Comparison of verified SWIFT deposits and final balances vs raw material procurement</CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/60 hover:bg-transparent">
                      <TableHead className="pl-6 text-[11px] uppercase">Accounting Month</TableHead>
                      <TableHead className="text-[11px] uppercase">Cash Inflow (Wires)</TableHead>
                      <TableHead className="text-[11px] uppercase">Factory Outflow (BOM/WIP)</TableHead>
                      <TableHead className="text-[11px] uppercase">Net Operating Cash</TableHead>
                      <TableHead className="text-[11px] uppercase">Liquidity Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {monthlyCashflow.map((row) => (
                      <TableRow key={row.month} className="h-14 border-border/50 hover:bg-muted/40">
                        <TableCell className="pl-6 font-semibold text-xs">{row.month}</TableCell>
                        <TableCell className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-xs">
                          +{formatAmount(row.inflow)}
                        </TableCell>
                        <TableCell className="font-mono text-muted-foreground text-xs">
                          -{formatAmount(row.outflow)}
                        </TableCell>
                        <TableCell className="font-mono font-bold text-foreground text-xs">
                          +{formatAmount(row.net)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 text-[10px]">
                            High Reserve
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: FX EXPOSURE */}
          <TabsContent value="currency">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="fintech-card">
                <CardHeader>
                  <CardTitle className="text-base">Foreign Exchange Exposure Matrix</CardTitle>
                  <CardDescription>Active exposure across international billing currencies</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl border border-border/50 bg-background/50 p-4 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold">USD (United States Dollar)</span>
                      <span className="font-mono font-bold text-foreground">72% Exposure</span>
                    </div>
                    <Progress value={72} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-emerald-500" />
                    <p className="text-[11px] text-muted-foreground">Primary trade invoicing currency. Base rate 1.000.</p>
                  </div>

                  <div className="rounded-xl border border-border/50 bg-background/50 p-4 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold">EUR (Euro)</span>
                      <span className="font-mono font-bold text-foreground">18% Exposure</span>
                    </div>
                    <Progress value={18} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-sky-500" />
                    <p className="text-[11px] text-muted-foreground">Settlement via Deutsche Bank Frankfurt. Rate: {rates.EUR.toFixed(3)}</p>
                  </div>

                  <div className="rounded-xl border border-border/50 bg-background/50 p-4 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold">CNY (Chinese Yuan Renminbi)</span>
                      <span className="font-mono font-bold text-foreground">100% Operational (Domestic)</span>
                    </div>
                    <Progress value={100} className="h-1.5 [&_[data-slot=progress-indicator]]:bg-indigo-500" />
                    <p className="text-[11px] text-muted-foreground">Factory payroll, Shenzhen industrial park rent, local raw materials. Rate: {rates.CNY.toFixed(3)}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="fintech-card">
                <CardHeader>
                  <CardTitle className="text-base">Forward Exchange Hedging Contracts</CardTitle>
                  <CardDescription>Protection against USD/CNY currency fluctuations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <Badge className="bg-emerald-600 text-white text-[10px]">Active Hedge Locked</Badge>
                      <span className="font-mono text-xs text-muted-foreground">Matures 30-Nov-2026</span>
                    </div>
                    <p className="text-xs font-bold text-foreground">Contract #FXH-2026-089 (Bank of China)</p>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Notional Amount: $500,000 USD</span>
                      <span className="font-mono font-bold text-foreground">Strike Rate: 7.245 CNY</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border/50 bg-background/50 p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="text-[10px]">Open Spot Position</Badge>
                      <span className="font-mono text-xs text-muted-foreground">Floating</span>
                    </div>
                    <p className="text-xs font-bold text-foreground">EUR/USD Spot Liquidity</p>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Holding: €185,000 EUR</span>
                      <span className="font-mono font-bold text-foreground">Rate: 1.085 USD</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 4: SKU PROFITABILITY */}
          <TabsContent value="products">
            <Card className="fintech-card">
              <CardHeader className="border-b border-border/60 pb-4">
                <CardTitle className="text-base">SKU Margin & Container Density Ranking</CardTitle>
                <CardDescription>Product profitability vs ocean container space utilization</CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/60 hover:bg-transparent">
                      <TableHead className="pl-6 text-[11px] uppercase">Product / SKU</TableHead>
                      <TableHead className="text-[11px] uppercase">Factory BOM Cost</TableHead>
                      <TableHead className="text-[11px] uppercase">Tier 1 Wholesale Price</TableHead>
                      <TableHead className="text-[11px] uppercase">Gross Margin %</TableHead>
                      <TableHead className="text-[11px] uppercase">CBM per Carton</TableHead>
                      <TableHead className="text-[11px] uppercase">Profit / 40HQ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((p) => {
                      const tierPrice = p.priceTiers[0]?.unitPrice || p.factoryCost * 1.3
                      const margin = Math.round(((tierPrice - p.factoryCost) / tierPrice) * 100)
                      const cartonsIn40hq = Math.floor(68 / (p.cartonSpec.cbmPerCarton || 0.05))
                      const totalPcs = cartonsIn40hq * p.cartonSpec.pcsPerCarton
                      const profitPerContainer = totalPcs * (tierPrice - p.factoryCost)

                      return (
                        <TableRow key={p.id} className="h-14 border-border/50 hover:bg-muted/40">
                          <TableCell className="pl-6">
                            <p className="font-bold text-xs text-foreground">{p.name}</p>
                            <p className="font-mono text-[10px] text-muted-foreground">{p.sku}</p>
                          </TableCell>
                          <TableCell className="font-mono text-xs">{formatAmount(p.factoryCost)}</TableCell>
                          <TableCell className="font-mono text-xs font-bold text-foreground">{formatAmount(tierPrice)}</TableCell>
                          <TableCell>
                            <span className="pill-trend-up">{margin}%</span>
                          </TableCell>
                          <TableCell className="font-mono text-xs">{p.cartonSpec.cbmPerCarton} m³</TableCell>
                          <TableCell className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            {formatAmount(profitPerContainer)}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </ManagementShell>
  )
}
