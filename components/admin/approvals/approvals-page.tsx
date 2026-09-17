"use client"

import { useMemo, useState } from "react"
import {
  CheckCircleIcon,
  ClockIcon,
  CoinsIcon,
  DotsThreeIcon,
  FileTextIcon,
  FunnelSimpleIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  ShieldWarningIcon,
  UserCheckIcon,
  XCircleIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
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

interface ApprovalItem {
  id: string
  title: string
  category: "Credit Limit" | "B/L Release Waiver" | "FX Forward Lock" | "Volume Price Exception"
  buyerName: string
  requestedBy: string
  amount: number
  riskLevel: "Low" | "Medium" | "High"
  submittedAt: string
  status: "Pending" | "Approved" | "Rejected"
  justification: string
}

const INITIAL_APPROVALS: ApprovalItem[] = [
  {
    id: "APR-2026-081",
    title: "Credit Line Increase to $150,000 (Net 60 Terms)",
    category: "Credit Limit",
    buyerName: "Pacific Coast Imports LLC (US)",
    requestedBy: "Marcus Vance (Sales Director)",
    amount: 150000,
    riskLevel: "Medium",
    submittedAt: "Today, 09:30 BJT",
    status: "Pending",
    justification: "Buyer placed 4 consecutive 40HQ container orders with zero payment defaults in 2025. Annual order volume projected > $800K.",
  },
  {
    id: "APR-2026-082",
    title: "Bill of Lading Release with 10% Balance Retention",
    category: "B/L Release Waiver",
    buyerName: "Nordic Tech Distribution GmbH (DE)",
    requestedBy: "Sophia Weber (Logistics Lead)",
    amount: 72450,
    riskLevel: "Low",
    submittedAt: "Today, 08:15 BJT",
    status: "Pending",
    justification: "Buyer wired 60% of balance ($43,470 received today). Remaining $28,980 to be settled upon arrival at Port of Hamburg under Bank Guarantee.",
  },
  {
    id: "APR-2026-083",
    title: "USD/CNY 90-Day Forward Rate Lock at 7.245",
    category: "FX Forward Lock",
    buyerName: "Treasury Internal Hedge (Bank of China)",
    requestedBy: "Liang Chen (Treasury)",
    amount: 500000,
    riskLevel: "Low",
    submittedAt: "Yesterday, 17:40 BJT",
    status: "Pending",
    justification: "Lock exchange rate for Q4 payroll and domestic component supply contracts to eliminate CNY appreciation volatility.",
  },
  {
    id: "APR-2026-084",
    title: "Tier 3 Volume Price Discount on 10,000 Units",
    category: "Volume Price Exception",
    buyerName: "Al-Mansoor Trading FZE (UAE)",
    requestedBy: "Ahmed El-Sayed (Regional Rep)",
    amount: 220000,
    riskLevel: "High",
    submittedAt: "Yesterday, 14:10 BJT",
    status: "Pending",
    justification: "Buyer requesting $22.00/unit (standard tier 3 is $23.50). Production confirms tooling efficiency saves $1.80/unit at this batch size.",
  },
  {
    id: "APR-2026-079",
    title: "Irrevocable Letter of Credit (L/C) Acceptance",
    category: "Credit Limit",
    buyerName: "Tokyo Electronics Corp (JP)",
    requestedBy: "Kenji Sato (Key Account)",
    amount: 320000,
    riskLevel: "Low",
    submittedAt: "2 days ago",
    status: "Approved",
    justification: "L/C confirmed by Sumitomo Mitsui Banking Corporation, sight draft payable 30 days post ocean bill of lading.",
  },
]

export function ApprovalsPage() {
  const { formatAmount } = useCurrency()
  const [approvals, setApprovals] = useState<ApprovalItem[]>(INITIAL_APPROVALS)
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [activeItem, setActiveItem] = useState<ApprovalItem | null>(null)
  const [successMsg, setSuccessMsg] = useState("")

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    return approvals.filter((item) => {
      const matchSearch =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.buyerName.toLowerCase().includes(q)
      const matchCategory = categoryFilter === "all" || item.category === categoryFilter
      return matchSearch && matchCategory
    })
  }, [approvals, search, categoryFilter])

  const pendingCount = approvals.filter((a) => a.status === "Pending").length
  const totalPendingValue = approvals
    .filter((a) => a.status === "Pending")
    .reduce((sum, a) => sum + a.amount, 0)

  const handleDecision = (id: string, newStatus: "Approved" | "Rejected") => {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    )
    const matched = approvals.find((a) => a.id === id)
    setSuccessMsg(
      `Approval ${id} has been marked as ${newStatus} (${matched?.title}). Audit record generated.`
    )
    if (activeItem?.id === id) {
      setActiveItem(null)
    }
    setTimeout(() => setSuccessMsg(""), 5000)
  }

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8 space-y-6">
        {/* Header */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              <span className="live-dot" />
              Corporate Risk & Governance
            </div>
            <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
              Financial & Credit Approvals
            </h1>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-muted-foreground">
              Underwrite overseas buyer credit limits, authorize Bill of Lading (B/L) releases, approve FX forward hedges, and review contract price exceptions.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-xs border-amber-500/30 text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1">
              {pendingCount} Approvals Blocking Trade
            </Badge>
          </div>
        </section>

        {successMsg && (
          <Alert className="border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
            <CheckCircleIcon className="size-5 text-emerald-600 dark:text-emerald-400" />
            <AlertTitle>Decision Recorded</AlertTitle>
            <AlertDescription>{successMsg}</AlertDescription>
          </Alert>
        )}

        {/* 4 Fintech Metric Summary Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="fintech-card relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Pending Financial Approvals</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <ClockIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-amber-600 dark:text-amber-400 fintech-stat">
                {pendingCount} Requests
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Value: {formatAmount(totalPendingValue)}</span>
                <span className="text-foreground font-semibold">Active Queue</span>
              </div>
            </CardContent>
          </Card>

          <Card className="fintech-card relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Active Trade Credit Extended</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <CoinsIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {formatAmount(380000)}
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Across 5 Verified Buyers</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">0.0% Default</span>
              </div>
            </CardContent>
          </Card>

          <Card className="fintech-card relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Avg. Decision Latency</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <FileTextIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                1.4 <span className="text-sm font-normal text-muted-foreground">Hours</span>
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>SLA Target: &lt; 4 Hours</span>
                <span className="pill-trend-up">99.2% Met</span>
              </div>
            </CardContent>
          </Card>

          <Card className="fintech-card relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Approved This Month</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <ShieldCheckIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {formatAmount(1420000)}
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>18 Contracts Authorized</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold font-mono">+24% vs MoM</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Filter & Table Card */}
        <Card className="fintech-card">
          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">Approval Queue & Audit Decisions</CardTitle>
                <CardDescription>{filteredItems.length} financial and operational items displayed</CardDescription>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative min-w-0 w-64">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 bg-background/50 h-9 text-xs"
                    placeholder="Search by ID, title, or buyer..."
                  />
                </div>

                <Select value={categoryFilter} onValueChange={(val) => setCategoryFilter(val ?? "all")}>
                  <SelectTrigger className="w-48 bg-background/50 h-9 text-xs">
                    <FunnelSimpleIcon className="mr-1.5 text-muted-foreground" />
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent align="end">
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Credit Limit">Credit Limit</SelectItem>
                    <SelectItem value="B/L Release Waiver">B/L Release Waiver</SelectItem>
                    <SelectItem value="FX Forward Lock">FX Forward Lock</SelectItem>
                    <SelectItem value="Volume Price Exception">Volume Price Exception</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="pl-6 text-[11px] uppercase">Approval ID & Title</TableHead>
                  <TableHead className="text-[11px] uppercase">Category</TableHead>
                  <TableHead className="text-[11px] uppercase">Overseas Buyer</TableHead>
                  <TableHead className="text-[11px] uppercase">Financial Value</TableHead>
                  <TableHead className="text-[11px] uppercase">Risk Level</TableHead>
                  <TableHead className="text-[11px] uppercase">Status</TableHead>
                  <TableHead className="pr-6 text-right text-[11px] uppercase">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => (
                  <TableRow key={item.id} className="h-16 border-border/50 hover:bg-muted/40 transition-colors">
                    <TableCell className="pl-6">
                      <button
                        type="button"
                        onClick={() => setActiveItem(item)}
                        className="text-left group block"
                      >
                        <p className="text-xs font-bold text-foreground group-hover:text-emerald-500 transition-colors">
                          {item.title}
                        </p>
                        <p className="text-[11px] font-mono text-muted-foreground">
                          {item.id} · Requested by {item.requestedBy}
                        </p>
                      </button>
                    </TableCell>

                    <TableCell>
                      <Badge variant="outline" className="font-mono text-[10px] border-border/70">
                        {item.category}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <p className="text-xs font-semibold">{item.buyerName}</p>
                      <p className="text-[10px] text-muted-foreground">{item.submittedAt}</p>
                    </TableCell>

                    <TableCell>
                      <span className="text-xs font-bold font-mono text-foreground">
                        {formatAmount(item.amount)}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          item.riskLevel === "Low"
                            ? "border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 text-[10px]"
                            : item.riskLevel === "Medium"
                              ? "border-amber-500/30 text-amber-600 dark:text-amber-400 bg-amber-500/5 text-[10px]"
                              : "border-rose-500/30 text-rose-600 dark:text-rose-400 bg-rose-500/5 text-[10px]"
                        }
                      >
                        {item.riskLevel} Risk
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          item.status === "Approved"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : item.status === "Rejected"
                              ? "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                              : "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        }
                      >
                        {item.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="pr-6 text-right">
                      {item.status === "Pending" ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            size="xs"
                            onClick={() => handleDecision(item.id, "Approved")}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-[11px]"
                          >
                            Approve
                          </Button>
                          <Button
                            size="xs"
                            variant="outline"
                            onClick={() => handleDecision(item.id, "Rejected")}
                            className="border-rose-500/30 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-[11px]"
                          >
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => setActiveItem(item)}
                          className="text-xs text-muted-foreground"
                        >
                          View Record
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Item Details Dialog */}
        <Dialog open={Boolean(activeItem)} onOpenChange={(open) => !open && setActiveItem(null)}>
          {activeItem && (
            <DialogContent className="max-w-xl">
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono text-xs">
                    {activeItem.id}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      activeItem.riskLevel === "Low"
                        ? "border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 text-[10px]"
                        : "border-amber-500/30 text-amber-600 dark:text-amber-400 bg-amber-500/5 text-[10px]"
                    }
                  >
                    {activeItem.riskLevel} Risk
                  </Badge>
                </div>
                <DialogTitle className="mt-2 text-base font-bold">{activeItem.title}</DialogTitle>
                <DialogDescription>
                  Submitted by {activeItem.requestedBy} · {activeItem.submittedAt}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-2 text-xs">
                <div className="rounded-xl border border-border/60 bg-muted/30 p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Overseas Buyer:</span>
                    <span className="font-semibold text-foreground">{activeItem.buyerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Transaction Value:</span>
                    <span className="font-mono font-bold text-foreground text-sm">
                      {formatAmount(activeItem.amount)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span className="font-medium text-foreground">{activeItem.category}</span>
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-foreground mb-1">Business Justification & Credit History:</p>
                  <p className="rounded-lg border border-border/50 bg-background/50 p-3 leading-relaxed text-muted-foreground">
                    {activeItem.justification}
                  </p>
                </div>
              </div>

              <DialogFooter className="gap-2 sm:gap-0">
                {activeItem.status === "Pending" ? (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => handleDecision(activeItem.id, "Rejected")}
                      className="border-rose-500/30 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                    >
                      Reject Request
                    </Button>
                    <Button
                      onClick={() => handleDecision(activeItem.id, "Approved")}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      Authorize & Sign Off
                    </Button>
                  </>
                ) : (
                  <Button variant="outline" onClick={() => setActiveItem(null)}>
                    Close
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          )}
        </Dialog>
      </main>
    </ManagementShell>
  )
}
