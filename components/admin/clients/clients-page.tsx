"use client"

import { useMemo, useState } from "react"
import {
  DotsThreeIcon,
  DownloadSimpleIcon,
  GlobeHemisphereWestIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react"

import {
  ClientDetailsDialog,
  CreateClientDialog,
} from "@/components/clients/client-dialogs"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Buyer } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

export function ClientsPage() {
  const { buyers } = useWholesaleStore()
  const [search, setSearch] = useState("")
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedBuyer, setSelectedBuyer] = useState<Buyer | null>(null)

  const metrics = useMemo(() => {
    const totalBuyers = buyers.length
    const totalRev = buyers.reduce((sum, b) => sum + b.lifetimeRevenue, 0)
    const activeCountries = new Set(buyers.map((b) => b.country)).size

    return { totalBuyers, totalRev, activeCountries }
  }, [buyers])

  const filteredBuyers = useMemo(() => {
    const q = search.trim().toLowerCase()
    return buyers.filter((b) => {
      return (
        !q ||
        b.companyName.toLowerCase().includes(q) ||
        b.contactName.toLowerCase().includes(q) ||
        b.country.toLowerCase().includes(q) ||
        b.destinationPort.toLowerCase().includes(q)
      )
    })
  }, [buyers, search])

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
              International Buyer CRM
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">
              Overseas Importers & Wholesale Accounts
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              Manage international distributor profiles, credit limits, destination discharge ports, and preferred Incoterms.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => setCreateOpen(true)} className="bg-emerald-700 hover:bg-emerald-800 text-white">
              <PlusIcon />
              Add Overseas Buyer
            </Button>
          </div>
        </section>

        {/* Metrics */}
        <section className="mt-5 grid gap-4 sm:grid-cols-3">
          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Registered B2B Importers</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">{metrics.totalBuyers} Accounts</p>
              <p className="mt-2 text-[11px] text-muted-foreground">Across wholesale distribution channels</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Export Destination Markets</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-sky-600 dark:text-sky-400">
                {metrics.activeCountries} Countries
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">North America, EU, Middle East, APAC</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Cumulative Export Revenue</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-emerald-600 dark:text-emerald-400">
                ${metrics.totalRev.toLocaleString()} USD
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Lifetime transaction value</p>
            </CardContent>
          </Card>
        </section>

        {/* Table */}
        <section className="mt-5">
          <Card className="ring-black/5 dark:ring-white/10">
            <CardHeader className="border-b">
              <CardTitle>Global Buyer Accounts Directory</CardTitle>
              <CardDescription>{filteredBuyers.length} buyer companies listed</CardDescription>
            </CardHeader>

            <CardContent className="px-0">
              <div className="flex border-b px-5 py-4">
                <div className="relative min-w-0 flex-1">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                    placeholder="Search by Company, Contact, Country, or Port..."
                  />
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Company & Country</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Destination Discharge Port</TableHead>
                    <TableHead>Preferred Term</TableHead>
                    <TableHead>Lifetime Revenue</TableHead>
                    <TableHead>Credit Terms</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12 pr-5" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBuyers.map((b) => (
                    <TableRow key={b.id} className="h-[68px]">
                      <TableCell className="pl-6">
                        <button
                          type="button"
                          className="text-left group"
                          onClick={() => setSelectedBuyer(b)}
                        >
                          <span className="block text-xs font-bold text-foreground group-hover:text-emerald-600 transition-colors">
                            {b.companyName}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground">
                            {b.country} · {b.id}
                          </span>
                        </button>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-medium">{b.contactName}</p>
                        <p className="text-[10px] text-muted-foreground">{b.email}</p>
                      </TableCell>

                      <TableCell className="text-xs">{b.destinationPort}</TableCell>

                      <TableCell>
                        <Badge variant="outline" className="font-mono text-xs">
                          {b.preferredIncoterm}
                        </Badge>
                      </TableCell>

                      <TableCell className="font-bold text-xs tabular-nums">
                        ${b.lifetimeRevenue.toLocaleString()} USD
                      </TableCell>

                      <TableCell className="text-xs text-muted-foreground">{b.creditTerms}</TableCell>

                      <TableCell>
                        <Badge variant="outline" className="border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                          {b.status}
                        </Badge>
                      </TableCell>

                      <TableCell className="pr-5">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${b.id}`}
                              />
                            }
                          >
                            <DotsThreeIcon className="size-5" weight="bold" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuGroup>
                              <DropdownMenuItem onClick={() => setSelectedBuyer(b)}>
                                View Full Profile
                              </DropdownMenuItem>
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

      <CreateClientDialog open={createOpen} onOpenChange={setCreateOpen} />
      <ClientDetailsDialog
        buyer={selectedBuyer}
        open={Boolean(selectedBuyer)}
        onOpenChange={(open) => !open && setSelectedBuyer(null)}
      />
    </ManagementShell>
  )
}
