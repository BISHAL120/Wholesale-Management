"use client"

import { useMemo, useState } from "react"
import {
  AnchorSimpleIcon,
  CompassIcon,
  DotsThreeIcon,
  DownloadSimpleIcon,
  FunnelSimpleIcon,
  MagnifyingGlassIcon,
  NavigationArrowIcon,
  PlusIcon,
  ShippingContainerIcon,
  WavesIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
import {
  BookShipmentDialog,
  ShipmentDetailsDialog,
} from "@/components/shipments/shipment-dialogs"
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
import type { Shipment } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const MARITIME_CORRIDORS = [
  {
    name: "Trans-Pacific North America Corridor",
    ports: "Shenzhen Yantian → Port of Long Beach / LA",
    transitDays: "14.5 Days",
    status: "Optimal Flow",
    weather: "Clear / Calm Seas",
    congestion: "0.8d avg wait",
    activeTEU: "580 TEU",
  },
  {
    name: "Asia-Europe Maritime Gateway",
    ports: "Ningbo-Zhoushan → Port of Hamburg / Rotterdam",
    transitDays: "28.0 Days",
    status: "High Volume",
    weather: "Suez Transit Open",
    congestion: "1.2d avg wait",
    activeTEU: "420 TEU",
  },
  {
    name: "Middle East Gulf Direct",
    ports: "Shanghai Yangshan → Jebel Ali Port, Dubai",
    transitDays: "12.0 Days",
    status: "Express Transit",
    weather: "Optimal Speed",
    congestion: "0.5d avg wait",
    activeTEU: "310 TEU",
  },
]

export function ShipmentsPage() {
  const { shipments, dispatchShipment } = useWholesaleStore()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [bookOpen, setBookOpen] = useState(false)
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null)

  const metrics = useMemo(() => {
    const totalCbm = shipments.reduce((sum, s) => sum + s.totalCbm, 0)
    const activeContainers = shipments.length
    const onVessel = shipments.filter((s) => s.status === "On Vessel / In Transit").length
    const totalCartons = shipments.reduce((sum, s) => sum + s.totalCartons, 0)

    return { totalCbm, activeContainers, onVessel, totalCartons }
  }, [shipments])

  const filteredShipments = useMemo(() => {
    const q = search.trim().toLowerCase()
    return shipments.filter((s) => {
      const matchSearch =
        !q ||
        s.bookingNumber.toLowerCase().includes(q) ||
        s.carrier.toLowerCase().includes(q) ||
        s.containerNumber.toLowerCase().includes(q) ||
        s.vesselVoyage.toLowerCase().includes(q) ||
        s.buyerName.toLowerCase().includes(q)
      const matchStatus = statusFilter === "all" || s.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [shipments, search, statusFilter])

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1700px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono font-semibold tracking-wider text-sky-600 dark:text-sky-400 uppercase">
              <span className="size-2 rounded-full bg-sky-500 animate-ping" />
              AIS Ocean Freight Radar
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-[28px] mt-1">
              Container Shipments & Vessel Radar
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Monitor ocean freight allocations across COSCO, Maersk, and Evergreen. Track container load space, Bill of Lading releases, and customs clearances.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() => setBookOpen(true)}
              size="sm"
              className="bg-emerald-700 hover:bg-emerald-800 text-white h-8 text-xs shadow-xs"
            >
              <PlusIcon weight="bold" />
              Book Ocean Container
            </Button>
          </div>
        </section>

        {/* Telemetry Metrics */}
        <section className="mt-5 grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
          <Card className="glass-panel border-border/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-medium text-muted-foreground uppercase font-mono">Total Freight CBM</p>
                <ShippingContainerIcon className="size-4 text-sky-500" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight font-mono">
                {metrics.totalCbm.toFixed(1)} m³
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">{metrics.totalCartons.toLocaleString()} master cartons</p>
            </CardContent>
          </Card>

          <Card className="glass-panel border-border/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-medium text-muted-foreground uppercase font-mono">Active FCL Containers</p>
                <span className="rounded bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400">
                  FCL & LCL
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-sky-600 dark:text-sky-400 font-mono">
                {metrics.activeContainers} Containers
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">20GP, 40GP & 40HQ allocations</p>
            </CardContent>
          </Card>

          <Card className="glass-panel border-border/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-medium text-muted-foreground uppercase font-mono">Sailing on Ocean</p>
                <NavigationArrowIcon className="size-4 text-emerald-500" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400 font-mono">
                {metrics.onVessel} En Route
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">Trans-Pacific & Asia-Europe vessels</p>
            </CardContent>
          </Card>

          <Card className="glass-panel border-border/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-medium text-muted-foreground uppercase font-mono">Customs Clearances</p>
                <span className="size-2 rounded-full bg-emerald-500" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight font-mono">
                100% Passed
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">China export declarations approved</p>
            </CardContent>
          </Card>
        </section>

        {/* Global Maritime Shipping Corridors Interactive Cards */}
        <section className="mt-5 grid gap-3 lg:grid-cols-3">
          {MARITIME_CORRIDORS.map((corridor, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-border/60 bg-gradient-to-b from-card to-muted/30 p-4 transition-all hover:border-sky-500/30 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-sky-500" />
                  <span className="text-xs font-bold text-foreground font-sans">{corridor.name}</span>
                </div>
                <Badge variant="outline" className="text-[10px] font-mono border-sky-400 text-sky-600 dark:text-sky-300">
                  {corridor.status}
                </Badge>
              </div>

              <p className="mt-2 text-xs font-semibold text-muted-foreground flex items-center gap-1">
                🚢 {corridor.ports}
              </p>

              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border/40 pt-2.5 text-[10px] font-mono">
                <div>
                  <span className="text-muted-foreground block">Transit:</span>
                  <span className="font-bold text-foreground">{corridor.transitDays}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block">Berth Wait:</span>
                  <span className="font-bold text-foreground">{corridor.congestion}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block">Volume:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{corridor.activeTEU}</span>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Active Ocean Shipments Ledger */}
        <section className="mt-5">
          <Card className="min-w-0 border-border/60">
            <CardHeader className="border-b">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-base font-bold">Vessel Manifest & Container Dispatch</CardTitle>
                  <CardDescription className="text-xs">
                    Live ocean booking records, carrier vessels, and Bill of Lading (B/L) manifests
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="px-0">
              <div className="flex flex-col gap-3 border-b px-5 py-3 sm:flex-row sm:items-center">
                <div className="relative min-w-0 flex-1">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 h-8.5 text-xs bg-background"
                    placeholder="Search by Booking#, Carrier, Container#, or Vessel..."
                  />
                </div>

                <Select value={statusFilter} onValueChange={(val) => setStatusFilter(val ?? "all")}>
                  <SelectTrigger className="h-8.5 w-48 text-xs bg-background">
                    <FunnelSimpleIcon className="text-muted-foreground mr-1" />
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent align="end" className="text-xs">
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Booking Confirmed">Booking Confirmed</SelectItem>
                    <SelectItem value="Container Loading">Container Loading</SelectItem>
                    <SelectItem value="Customs Cleared">Customs Cleared</SelectItem>
                    <SelectItem value="On Vessel / In Transit">On Vessel / In Transit</SelectItem>
                    <SelectItem value="Delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Booking / Carrier</TableHead>
                    <TableHead>Vessel Name & Voyage</TableHead>
                    <TableHead>Container Spec & #</TableHead>
                    <TableHead>Port of Loading → Discharge</TableHead>
                    <TableHead>Volume / Cartons</TableHead>
                    <TableHead>ETD / ETA</TableHead>
                    <TableHead>Dispatch Status</TableHead>
                    <TableHead className="w-12 pr-5" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredShipments.map((s) => (
                    <TableRow key={s.id} className="h-[68px]">
                      <TableCell className="pl-6">
                        <button
                          type="button"
                          className="text-left group"
                          onClick={() => setSelectedShipment(s)}
                        >
                          <span className="block text-xs font-bold text-sky-600 dark:text-sky-400 group-hover:underline font-mono">
                            {s.bookingNumber}
                          </span>
                          <span className="mt-0.5 block text-[11px] font-semibold text-foreground">
                            {s.carrier}
                          </span>
                        </button>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-medium">{s.vesselVoyage}</p>
                        <p className="text-[10px] font-mono text-muted-foreground mt-0.5">
                          B/L: {s.billOfLading}
                        </p>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline" className="font-mono text-[10px]">
                          {s.containerType}
                        </Badge>
                        <p className="text-[10px] font-mono text-muted-foreground mt-0.5">
                          {s.containerNumber}
                        </p>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-semibold">{s.portOfLoading.split(",")[0]}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          → {s.destinationPort.split(",")[0]}
                        </p>
                      </TableCell>

                      <TableCell className="font-mono text-xs">
                        <p className="font-bold">{s.totalCbm} m³</p>
                        <p className="text-[10px] text-muted-foreground">
                          {s.totalCartons} ctn · {s.totalWeightKg.toLocaleString()} kg
                        </p>
                      </TableCell>

                      <TableCell className="text-xs font-mono">
                        <p className="text-muted-foreground">ETD: {s.etd}</p>
                        <p className="font-semibold text-foreground">ETA: {s.eta}</p>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            s.status === "On Vessel / In Transit"
                              ? "border-blue-300 bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300 text-[10px]"
                              : s.status === "Customs Cleared"
                                ? "border-teal-300 bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300 text-[10px]"
                                : s.status === "Container Loading"
                                  ? "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 text-[10px]"
                                  : "border-muted bg-muted/40 text-muted-foreground text-[10px]"
                          }
                        >
                          {s.status}
                        </Badge>
                      </TableCell>

                      <TableCell className="pr-5">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${s.id}`}
                              />
                            }
                          >
                            <DotsThreeIcon className="size-5" weight="bold" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48 text-xs">
                            <DropdownMenuGroup>
                              <DropdownMenuItem onClick={() => setSelectedShipment(s)}>
                                View Load Utilization
                              </DropdownMenuItem>
                              {s.status !== "On Vessel / In Transit" && (
                                <DropdownMenuItem onClick={() => dispatchShipment(s.id)}>
                                  Dispatch to Ocean Transit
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

      <BookShipmentDialog open={bookOpen} onOpenChange={setBookOpen} />
      <ShipmentDetailsDialog
        shipment={selectedShipment}
        open={Boolean(selectedShipment)}
        onOpenChange={(open) => !open && setSelectedShipment(null)}
      />
    </ManagementShell>
  )
}
