"use client"

import { useMemo, useState } from "react"
import {
  CheckCircleIcon,
  CpuIcon,
  DotsThreeIcon,
  FactoryIcon,
  GaugeIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
import { QualityInspectionDialog } from "@/components/production/production-dialogs"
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { ProductionJob } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const FACTORY_LINES = [
  {
    lineId: "Line A",
    title: "High-Speed SMT & Electronic Assembly",
    speed: "304 Units/Hr",
    targetSpeed: "320 Units/Hr",
    oee: "96.2%",
    shift: "Day Shift (Shenzhen Bay)",
    status: "Active Fabrication",
    passRate: "99.8%",
  },
  {
    lineId: "Line B",
    title: "Precision CNC & Aluminum Extrusion",
    speed: "178 Units/Hr",
    targetSpeed: "180 Units/Hr",
    oee: "98.5%",
    shift: "Day Shift (Shenzhen Bay)",
    status: "Active Fabrication",
    passRate: "99.9%",
  },
  {
    lineId: "Line C",
    title: "Ultrasonic Assembly & Master Packaging",
    speed: "232 Units/Hr",
    targetSpeed: "250 Units/Hr",
    oee: "92.8%",
    shift: "Day Shift (Shenzhen Bay)",
    status: "FRI Pre-Inspection",
    passRate: "99.4%",
  },
]

export function ProductionPage() {
  const { productionJobs } = useWholesaleStore()
  const [search, setSearch] = useState("")
  const [selectedJob, setSelectedJob] = useState<ProductionJob | null>(null)

  const metrics = useMemo(() => {
    const totalJobs = productionJobs.length
    const activeUnits = productionJobs.reduce((sum, j) => sum + j.batchSize, 0)
    const passedQC = productionJobs.filter((j) => j.qcStatus === "Passed AQL 2.5").length

    return { totalJobs, activeUnits, passedQC }
  }, [productionJobs])

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase()
    return productionJobs.filter((j) => {
      return (
        !q ||
        j.workOrderNumber.toLowerCase().includes(q) ||
        j.productName.toLowerCase().includes(q) ||
        j.buyerName.toLowerCase().includes(q) ||
        j.line.toLowerCase().includes(q)
      )
    })
  }, [productionJobs, search])

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1700px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              Real-Time Shop Floor Telemetry
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-[28px] mt-1">
              Factory Floor & AQL 2.5 Quality Assurance
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Monitor SMT surface-mount lines, CNC molding, and automated packaging. Certify export batches under ISO 2859-1 AQL 2.5 Normal Inspection Level II.
            </p>
          </div>
        </section>

        {/* Live Factory Line Floor Telemetry Cards */}
        <section className="mt-5 grid gap-3 lg:grid-cols-3">
          {FACTORY_LINES.map((line) => (
            <div
              key={line.lineId}
              className="rounded-xl border border-border/60 bg-gradient-to-b from-card to-muted/20 p-4 transition-all hover:border-emerald-500/30 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-mono">
                  <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-bold text-foreground">{line.lineId}</span>
                </div>
                <Badge variant="outline" className="text-[10px] font-mono border-emerald-400 text-emerald-600 dark:text-emerald-300">
                  {line.status}
                </Badge>
              </div>

              <p className="mt-2 text-xs font-bold text-foreground">{line.title}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{line.shift}</p>

              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border/40 pt-2.5 text-[10px] font-mono">
                <div>
                  <span className="text-muted-foreground block">Velocity:</span>
                  <span className="font-bold text-foreground">{line.speed}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block">OEE Efficiency:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{line.oee}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block">Yield Rate:</span>
                  <span className="font-bold text-foreground">{line.passRate}</span>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Work Orders Table */}
        <section className="mt-5">
          <Card className="min-w-0 border-border/60">
            <CardHeader className="border-b">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-base font-bold">Active Work Orders & Batch Fabrication</CardTitle>
                  <CardDescription className="text-xs">
                    Allocated manufacturing batches with live milestone progression and AQL quality inspection logs
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="px-0">
              <div className="flex border-b px-5 py-3">
                <div className="relative min-w-0 flex-1">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 h-8.5 text-xs bg-background"
                    placeholder="Search by Work Order#, SKU, Buyer, or Factory Line..."
                  />
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Work Order #</TableHead>
                    <TableHead>Factory Line</TableHead>
                    <TableHead>Product Batch & Quantity</TableHead>
                    <TableHead>Buyer / Contract</TableHead>
                    <TableHead>Assembly Progress</TableHead>
                    <TableHead>Target Date</TableHead>
                    <TableHead>Quality Compliance (AQL)</TableHead>
                    <TableHead className="w-12 pr-5" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredJobs.map((job) => (
                    <TableRow key={job.id} className="h-[68px]">
                      <TableCell className="pl-6">
                        <button
                          type="button"
                          className="text-left group"
                          onClick={() => setSelectedJob(job)}
                        >
                          <span className="block text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:underline font-mono">
                            {job.workOrderNumber}
                          </span>
                          <span className="mt-0.5 block text-[10px] text-muted-foreground font-mono">
                            Order {job.orderId}
                          </span>
                        </button>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline" className="font-mono text-[10px]">
                          {job.line}
                        </Badge>
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-0.5 font-medium">
                          ✓ {job.materialReadiness}
                        </p>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-semibold">{job.productName}</p>
                        <p className="text-[10px] font-mono text-muted-foreground">
                          {job.completedUnits.toLocaleString()} / {job.batchSize.toLocaleString()} units
                        </p>
                      </TableCell>

                      <TableCell className="text-xs font-medium">{job.buyerName}</TableCell>

                      <TableCell className="w-48 font-mono text-xs">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px]">
                            <span>{job.progressPercent}% completed</span>
                          </div>
                          <Progress value={job.progressPercent} className="h-1" />
                        </div>
                      </TableCell>

                      <TableCell className="text-xs font-mono text-muted-foreground">
                        {job.targetCompletionDate}
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            job.qcStatus === "Passed AQL 2.5"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 text-[10px]"
                              : "border-purple-300 bg-purple-50 text-purple-800 dark:bg-purple-950/40 dark:text-purple-300 text-[10px]"
                          }
                        >
                          {job.qcStatus}
                        </Badge>
                      </TableCell>

                      <TableCell className="pr-5">
                        <Button
                          size="xs"
                          variant="outline"
                          className="h-7 text-xs"
                          onClick={() => setSelectedJob(job)}
                        >
                          <ShieldCheckIcon className="mr-1" /> AQL 2.5 Audit
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
      </main>

      <QualityInspectionDialog
        job={selectedJob}
        open={Boolean(selectedJob)}
        onOpenChange={(open) => !open && setSelectedJob(null)}
      />
    </ManagementShell>
  )
}
