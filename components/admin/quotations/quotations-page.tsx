"use client"

import { useMemo, useState } from "react"
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CoinsIcon,
  DotsThreeIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  FunnelSimpleIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  PrinterIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
import {
  CreateQuotationDialog,
  ProformaInvoiceModal,
} from "@/components/quotations/quotation-dialogs"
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import type { Quotation } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"
import { useCurrency } from "@/lib/wholesale/currency-context"

export function QuotationsPage() {
  const { quotations, convertQuotationToOrder } = useWholesaleStore()
  const { formatAmount } = useCurrency()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(null)
  const [conversionMessage, setConversionMessage] = useState("")

  const metrics = useMemo(() => {
    const totalPipeline = quotations.reduce((sum, q) => sum + q.totalAmount, 0)
    const activeOffers = quotations.filter((q) => q.status === "Sent to Buyer").length
    const converted = quotations.filter((q) => q.status === "Converted to Order").length

    return { totalPipeline, activeOffers, converted }
  }, [quotations])

  const filteredQuotes = useMemo(() => {
    const q = search.trim().toLowerCase()
    return quotations.filter((item) => {
      const matchSearch =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.piNumber.toLowerCase().includes(q) ||
        item.buyerName.toLowerCase().includes(q) ||
        item.buyerCountry.toLowerCase().includes(q)
      const matchStatus = statusFilter === "all" || item.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [quotations, search, statusFilter])

  const handleConvert = (quotationId: string) => {
    const newOrder = convertQuotationToOrder(quotationId)
    if (newOrder) {
      setConversionMessage(
        `Quotation successfully converted to Order ${newOrder.id} (${newOrder.poNumber})! A 30% Deposit payment notice of $${newOrder.depositRequired.toLocaleString()} has been generated.`
      )
      setTimeout(() => setConversionMessage(""), 6000)
    }
  }

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
              International Quotations & RFQs
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">
              Proforma Invoices & Price Quotes
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              Prepare export price quotations, manage volume tiered pricing, generate official Proforma Invoices (PI), and convert accepted quotes into sales orders.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => setCreateOpen(true)} className="bg-emerald-700 hover:bg-emerald-800 text-white">
              <PlusIcon />
              Issue New Quotation
            </Button>
          </div>
        </section>

        {conversionMessage && (
          <Alert className="mt-5 border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-200">
            <CheckCircleIcon className="size-5 text-emerald-600" />
            <AlertTitle>Order Automated & Created</AlertTitle>
            <AlertDescription>{conversionMessage}</AlertDescription>
            <Button variant="ghost" size="xs" className="ml-auto" onClick={() => setConversionMessage("")}>
              Dismiss
            </Button>
          </Alert>
        )}

        {/* Metrics */}
        <section className="mt-5 grid gap-4 sm:grid-cols-3">
          <Card className="glass-panel border-border/60 dark:border-white/[0.08] shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Active Quotation Value</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <CoinsIcon className="size-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                {formatAmount(metrics.totalPipeline)}
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
                Live conversion in active currency
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel border-border/60 dark:border-white/[0.08] shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Pending Buyer Decision</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <FileTextIcon className="size-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-amber-600 dark:text-amber-400">
                {metrics.activeOffers} Offers Sent
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Proforma Invoices awaiting acceptance</p>
            </CardContent>
          </Card>

          <Card className="glass-panel border-border/60 dark:border-white/[0.08] shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Converted to Confirmed Orders</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <CheckCircleIcon className="size-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
                {metrics.converted} Orders
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Directly transitioned into factory production</p>
            </CardContent>
          </Card>
        </section>

        {/* Table */}
        <section className="mt-5">
          <Card className="glass-panel border-border/60 dark:border-white/[0.08] shadow-sm">
            <CardHeader className="border-b border-border/60 dark:border-white/[0.08]">
              <CardTitle>All Proforma Invoices & Quotations</CardTitle>
              <CardDescription>{filteredQuotes.length} quotes displayed in global pipeline</CardDescription>
            </CardHeader>

            <CardContent className="px-0">
              <div className="flex flex-col gap-3 border-b border-border/60 dark:border-white/[0.08] px-5 py-4 sm:flex-row sm:items-center">
                <div className="relative min-w-0 flex-1">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 bg-background/50"
                    placeholder="Search by PI#, Buyer, or Country..."
                  />
                </div>

                <Select value={statusFilter} onValueChange={(val) => setStatusFilter(val ?? "all")}>
                  <SelectTrigger className="w-full bg-background/60 sm:w-52">
                    <FunnelSimpleIcon className="text-muted-foreground mr-1" />
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent align="end">
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Sent to Buyer">Sent to Buyer</SelectItem>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Converted to Order">Converted to Order</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-border/60 dark:border-white/[0.08]">
                    <TableHead className="pl-6">Quote & PI#</TableHead>
                    <TableHead>Buyer & Country</TableHead>
                    <TableHead>Terms / Destination</TableHead>
                    <TableHead>Packaging Volume</TableHead>
                    <TableHead>Total Value</TableHead>
                    <TableHead>Validity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12 pr-5" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredQuotes.map((quote) => (
                    <TableRow key={quote.id} className="h-[72px] border-border/50 dark:border-white/[0.05] hover:bg-muted/40 transition-colors">
                      <TableCell className="pl-6">
                        <button
                          type="button"
                          className="text-left group"
                          onClick={() => setSelectedQuotation(quote)}
                        >
                          <span className="block text-xs font-bold text-foreground group-hover:text-emerald-500 transition-colors">
                            {quote.piNumber}
                          </span>
                          <span className="mt-0.5 block text-[11px] font-mono text-muted-foreground">
                            {quote.id}
                          </span>
                        </button>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-semibold">{quote.buyerName}</p>
                        <p className="text-[11px] text-muted-foreground">{quote.buyerCountry}</p>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline" className="text-xs font-mono border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5">
                          {quote.incoterm}
                        </Badge>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          {quote.destinationPort.split(",")[0]}
                        </p>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-medium">{quote.totalCbm} m³</p>
                        <p className="text-[10px] text-muted-foreground">{quote.totalCartons} cartons</p>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-bold tabular-nums text-foreground">
                          {formatAmount(quote.totalAmount)}
                        </p>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs text-muted-foreground">Until {quote.validUntil}</p>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            quote.status === "Converted to Order"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-500/30"
                              : quote.status === "Sent to Buyer"
                                ? "border-sky-300 bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-500/30"
                                : "border-muted bg-muted/40 text-muted-foreground"
                          }
                        >
                          {quote.status}
                        </Badge>
                      </TableCell>

                      <TableCell className="pr-5">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${quote.id}`}
                              />
                            }
                          >
                            <DotsThreeIcon className="size-5" weight="bold" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuGroup>
                              <DropdownMenuItem onClick={() => setSelectedQuotation(quote)}>
                                View Proforma Invoice
                              </DropdownMenuItem>
                              {quote.status !== "Converted to Order" && (
                                <DropdownMenuItem onClick={() => handleConvert(quote.id)}>
                                  Convert to Confirmed Order
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
      </main>

      <CreateQuotationDialog open={createOpen} onOpenChange={setCreateOpen} />
      <ProformaInvoiceModal
        quotation={selectedQuotation}
        open={Boolean(selectedQuotation)}
        onOpenChange={(open) => !open && setSelectedQuotation(null)}
        onConvertToOrder={handleConvert}
      />
    </ManagementShell>
  )
}
