"use client"

import { useMemo, useState } from "react"
import {
  BankIcon,
  CheckCircleIcon,
  ClockIcon,
  CoinsIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  FunnelSimpleIcon,
  MagnifyingGlassIcon,
  PackageIcon,
  ShieldCheckIcon,
  ShippingContainerIcon,
  UserCircleIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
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
import { useCurrency } from "@/lib/wholesale/currency-context"

interface AuditEvent {
  id: string
  timestamp: string
  actor: string
  actorRole: string
  eventType: "SWIFT Wire" | "Customs & B/L" | "AQL 2.5 QC" | "Credit Approval" | "Proforma Invoice" | "Order Created"
  description: string
  referenceId: string
  amount?: number
  ipAddress: string
  status: "Verified" | "Logged" | "Flagged"
}

const AUDIT_EVENTS: AuditEvent[] = [
  {
    id: "LOG-904-101",
    timestamp: "Today, 11:42:15 BJT",
    actor: "Liang Chen",
    actorRole: "Treasury Lead",
    eventType: "SWIFT Wire",
    description: "Verified inward wire transfer of $72,450 USD from Nordic Tech Distribution GmbH via Deutsche Bank Frankfurt.",
    referenceId: "SWIFT: DB-EUR-901842",
    amount: 72450,
    ipAddress: "113.108.21.14 (Shenzhen HQ)",
    status: "Verified",
  },
  {
    id: "LOG-904-102",
    timestamp: "Today, 10:15:30 BJT",
    actor: "Zhang Wei",
    actorRole: "Senior QC Inspector",
    eventType: "AQL 2.5 QC",
    description: "Certified AQL 2.5 export pass for 5,000 units on Assembly Line A (Batch PO-2026-901). Zero critical defects detected.",
    referenceId: "QC: AQL-2026-081",
    ipAddress: "192.168.4.12 (Factory Floor SMT)",
    status: "Verified",
  },
  {
    id: "LOG-904-103",
    timestamp: "Today, 09:20:00 BJT",
    actor: "Marcus Vance",
    actorRole: "Export Logistics Lead",
    eventType: "Customs & B/L",
    description: "Ocean container MSCU8932145 dispatched from Yantian International Container Terminals aboard MSC Bellissima (Voyage 049W).",
    referenceId: "B/L: MEDU09238411",
    ipAddress: "113.108.21.14 (Shenzhen HQ)",
    status: "Verified",
  },
  {
    id: "LOG-904-104",
    timestamp: "Yesterday, 16:30:10 BJT",
    actor: "Elena Rostova",
    actorRole: "VP Sales",
    eventType: "Credit Approval",
    description: "Authorized Net 60 payment terms and $150,000 trade credit facility for Pacific Coast Imports LLC.",
    referenceId: "APR: APR-2026-081",
    amount: 150000,
    ipAddress: "73.22.140.8 (San Francisco Office)",
    status: "Verified",
  },
  {
    id: "LOG-904-105",
    timestamp: "Yesterday, 14:10:45 BJT",
    actor: "Ahmed El-Sayed",
    actorRole: "Middle East Sales",
    eventType: "Proforma Invoice",
    description: "Generated official Proforma Invoice PI-2026-004 for Al-Mansoor Trading FZE ($220,000 USD, 10,000 units CIF Jebel Ali).",
    referenceId: "PI: PI-2026-004",
    amount: 220000,
    ipAddress: "185.12.94.10 (Dubai Regional)",
    status: "Logged",
  },
  {
    id: "LOG-904-106",
    timestamp: "Yesterday, 11:05:12 BJT",
    actor: "System Gateway",
    actorRole: "Automated Orchestrator",
    eventType: "Order Created",
    description: "Automated conversion: Accepted PI-2026-001 converted into Sales Order WO-2026-0811 with 30% deposit demand.",
    referenceId: "ORD: WO-2026-0811",
    amount: 242000,
    ipAddress: "10.0.0.1 (Internal Worker)",
    status: "Verified",
  },
]

export function ActivityLogPage() {
  const { formatAmount } = useCurrency()
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase()
    return AUDIT_EVENTS.filter((e) => {
      const matchSearch =
        !q ||
        e.id.toLowerCase().includes(q) ||
        e.actor.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.referenceId.toLowerCase().includes(q)
      const matchType = typeFilter === "all" || e.eventType === typeFilter
      return matchSearch && matchType
    })
  }, [search, typeFilter])

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8 space-y-6">
        {/* Header */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              <span className="live-dot" />
              Immutable Event Stream
            </div>
            <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
              Audit Trail & Trade Ledger
            </h1>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-muted-foreground">
              Comprehensive cryptographic log of all cross-border financial settlements, container customs filings, quality audit certifications, and user authorizations.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="bg-background/60 text-xs">
              <DownloadSimpleIcon className="size-3.5 mr-1" />
              Export Cryptographic Ledger
            </Button>
          </div>
        </section>

        {/* Audit Log Card */}
        <Card className="fintech-card">
          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">System Events & Transaction History</CardTitle>
                <CardDescription>{filteredEvents.length} verifiable audit entries logged</CardDescription>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative min-w-0 w-64">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 bg-background/50 h-9 text-xs"
                    placeholder="Search actor, reference, or description..."
                  />
                </div>

                <Select value={typeFilter} onValueChange={(val) => setTypeFilter(val ?? "all")}>
                  <SelectTrigger className="w-48 bg-background/50 h-9 text-xs">
                    <FunnelSimpleIcon className="mr-1.5 text-muted-foreground" />
                    <SelectValue placeholder="Event Type" />
                  </SelectTrigger>
                  <SelectContent align="end">
                    <SelectItem value="all">All Event Types</SelectItem>
                    <SelectItem value="SWIFT Wire">SWIFT Wire</SelectItem>
                    <SelectItem value="Customs & B/L">Customs & B/L</SelectItem>
                    <SelectItem value="AQL 2.5 QC">AQL 2.5 QC</SelectItem>
                    <SelectItem value="Credit Approval">Credit Approval</SelectItem>
                    <SelectItem value="Proforma Invoice">Proforma Invoice</SelectItem>
                    <SelectItem value="Order Created">Order Created</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="pl-6 text-[11px] uppercase">Timestamp & Event ID</TableHead>
                  <TableHead className="text-[11px] uppercase">Actor & Role</TableHead>
                  <TableHead className="text-[11px] uppercase">Event Type</TableHead>
                  <TableHead className="text-[11px] uppercase">Action Summary</TableHead>
                  <TableHead className="text-[11px] uppercase">Reference Key</TableHead>
                  <TableHead className="text-[11px] uppercase">Value</TableHead>
                  <TableHead className="pr-6 text-right text-[11px] uppercase">Audit State</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.map((evt) => (
                  <TableRow key={evt.id} className="h-16 border-border/50 hover:bg-muted/40 transition-colors">
                    <TableCell className="pl-6">
                      <p className="font-mono text-xs font-bold text-foreground">{evt.timestamp.split(", ")[1] || evt.timestamp}</p>
                      <p className="font-mono text-[10px] text-muted-foreground">{evt.id}</p>
                    </TableCell>

                    <TableCell>
                      <p className="text-xs font-semibold text-foreground">{evt.actor}</p>
                      <p className="text-[10px] text-muted-foreground">{evt.actorRole}</p>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          evt.eventType === "SWIFT Wire"
                            ? "border-sky-500/30 text-sky-600 dark:text-sky-400 bg-sky-500/5 text-[10px]"
                            : evt.eventType === "AQL 2.5 QC"
                              ? "border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 text-[10px]"
                              : evt.eventType === "Customs & B/L"
                                ? "border-indigo-500/30 text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 text-[10px]"
                                : "border-border/60 text-muted-foreground text-[10px]"
                        }
                      >
                        {evt.eventType}
                      </Badge>
                    </TableCell>

                    <TableCell className="max-w-md">
                      <p className="text-xs text-foreground leading-snug line-clamp-2">{evt.description}</p>
                      <p className="text-[10px] font-mono text-muted-foreground mt-0.5">{evt.ipAddress}</p>
                    </TableCell>

                    <TableCell>
                      <span className="font-mono text-xs text-muted-foreground bg-muted/50 px-2 py-0.5 rounded border border-border/40">
                        {evt.referenceId}
                      </span>
                    </TableCell>

                    <TableCell>
                      {evt.amount ? (
                        <span className="font-mono text-xs font-bold text-foreground">
                          {formatAmount(evt.amount)}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>

                    <TableCell className="pr-6 text-right">
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                        <CheckCircleIcon className="size-4" weight="fill" />
                        {evt.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </ManagementShell>
  )
}
