"use client"

import { useMemo, useState } from "react"
import {
  CheckCircleIcon,
  CoinsIcon,
  DownloadSimpleIcon,
  FunnelSimpleIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
import { RecordPaymentDialog } from "@/components/payments/payment-dialogs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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
import type { Payment } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

export function PaymentsPage() {
  const { payments } = useWholesaleStore()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [createOpen, setCreateOpen] = useState(false)

  const metrics = useMemo(() => {
    const totalCollected = payments
      .filter((p) => p.status === "Confirmed")
      .reduce((sum, p) => sum + p.amount, 0)
    const overdueAmount = payments
      .filter((p) => p.status === "Overdue")
      .reduce((sum, p) => sum + p.amount, 0)
    const confirmedCount = payments.filter((p) => p.status === "Confirmed").length

    return { totalCollected, overdueAmount, confirmedCount }
  }, [payments])

  const filteredPayments = useMemo(() => {
    const q = search.trim().toLowerCase()
    return payments.filter((p) => {
      const matchSearch =
        !q ||
        p.id.toLowerCase().includes(q) ||
        p.orderId.toLowerCase().includes(q) ||
        p.buyerName.toLowerCase().includes(q) ||
        p.swiftReference.toLowerCase().includes(q)
      const matchStatus = statusFilter === "all" || p.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [payments, search, statusFilter])

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
              International Treasury & Collections
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">
              Multi-Currency Payments & Wire Transfers
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              Verify 30% production deposits, 70% pre-shipment balance wire transfers, and track bank SWIFT confirmations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => setCreateOpen(true)} className="bg-emerald-700 hover:bg-emerald-800 text-white">
              <PlusIcon />
              Record Wire Payment
            </Button>
          </div>
        </section>

        {/* Metrics */}
        <section className="mt-5 grid gap-4 sm:grid-cols-3">
          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Total Cash Collected</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-emerald-600 dark:text-emerald-400">
                ${metrics.totalCollected.toLocaleString()} USD
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">{metrics.confirmedCount} confirmed wire transfers</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Overdue Wire Balances</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-rose-600 dark:text-rose-400">
                ${metrics.overdueAmount.toLocaleString()} USD
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Action required before production dispatch</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Supported Currencies</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">USD · EUR · CNY · GBP</p>
              <p className="mt-2 text-[11px] text-muted-foreground">Cross-border foreign exchange compliance</p>
            </CardContent>
          </Card>
        </section>

        {/* Table */}
        <section className="mt-5">
          <Card className="ring-black/5 dark:ring-white/10">
            <CardHeader className="border-b">
              <CardTitle>International Remittance Ledger</CardTitle>
              <CardDescription>{filteredPayments.length} transactions recorded</CardDescription>
            </CardHeader>

            <CardContent className="px-0">
              <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-center">
                <div className="relative min-w-0 flex-1">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                    placeholder="Search by Payment#, Order#, Buyer, or SWIFT reference..."
                  />
                </div>

                <Select value={statusFilter} onValueChange={(val) => setStatusFilter(val ?? "all")}>
                  <SelectTrigger className="w-full bg-background sm:w-52">
                    <FunnelSimpleIcon className="text-muted-foreground mr-1" />
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent align="end">
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Confirmed">Confirmed</SelectItem>
                    <SelectItem value="Pending Verification">Pending Verification</SelectItem>
                    <SelectItem value="Overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Payment ID</TableHead>
                    <TableHead>Order & Buyer</TableHead>
                    <TableHead>Milestone</TableHead>
                    <TableHead>Remittance Method</TableHead>
                    <TableHead>SWIFT / Wire Ref</TableHead>
                    <TableHead>Amount (USD)</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPayments.map((p) => (
                    <TableRow key={p.id} className="h-[68px]">
                      <TableCell className="pl-6 font-mono font-bold text-xs">
                        {p.id}
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-semibold">{p.buyerName}</p>
                        <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                          Order {p.orderId}
                        </p>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline" className="text-xs font-medium">
                          {p.type}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-xs">{p.paymentMethod}</TableCell>

                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {p.swiftReference}
                      </TableCell>

                      <TableCell className="font-bold text-xs tabular-nums text-foreground">
                        ${p.amount.toLocaleString()} {p.currency}
                      </TableCell>

                      <TableCell className="text-xs text-muted-foreground">{p.date}</TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            p.status === "Confirmed"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                              : p.status === "Overdue"
                                ? "border-rose-300 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
                                : "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                          }
                        >
                          {p.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
      </main>

      <RecordPaymentDialog open={createOpen} onOpenChange={setCreateOpen} />
    </ManagementShell>
  )
}
