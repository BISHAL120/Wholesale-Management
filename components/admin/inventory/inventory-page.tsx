"use client"

import { useMemo, useState } from "react"
import {
  ArchiveIcon,
  CheckCircleIcon,
  DotsThreeIcon,
  MagnifyingGlassIcon,
  PackageIcon,
  WarehouseIcon,
  WarningCircleIcon,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Product } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

export function InventoryPage() {
  const { products } = useWholesaleStore()
  const [search, setSearch] = useState("")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const metrics = useMemo(() => {
    const readyStock = products.reduce((sum, p) => sum + p.stockReady, 0)
    const reserved = products.reduce((sum, p) => sum + p.stockReserved, 0)
    const wip = products.reduce((sum, p) => sum + p.stockWip, 0)
    const totalCbm = products.reduce(
      (sum, p) => sum + (p.stockReady / p.cartonSpec.pcsPerCarton) * p.cartonSpec.cbmPerCarton,
      0
    )

    return { readyStock, reserved, wip, totalCbm }
  }, [products])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter(
      (p) =>
        !q ||
        p.sku.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.rawMaterials.toLowerCase().includes(q)
    )
  }, [products, search])

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
              Warehouse & Raw Materials
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">
              Inventory & Warehouse Logistics
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              Track finished goods ready for container loading, inventory reserved for confirmed B2B orders, and raw material availability.
            </p>
          </div>
        </section>

        {/* Metrics */}
        <section className="mt-5 grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Ready-to-Ship Finished Goods</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-emerald-600 dark:text-emerald-400">
                {metrics.readyStock.toLocaleString()} Pcs
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Available for immediate quotation fulfillment</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Reserved for Confirmed Orders</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-amber-600 dark:text-amber-400">
                {metrics.reserved.toLocaleString()} Pcs
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Allocated to active buyer PO contracts</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Work-in-Progress (WIP)</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-sky-600 dark:text-sky-400">
                {metrics.wip.toLocaleString()} Pcs
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">On factory assembly & packaging floor</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Warehouse Volume Occupied</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">
                {metrics.totalCbm.toFixed(1)} CBM (m³)
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Stored across central Shenzhen hub</p>
            </CardContent>
          </Card>
        </section>

        {/* Table */}
        <section className="mt-5">
          <Card className="ring-black/5 dark:ring-white/10">
            <CardHeader className="border-b">
              <CardTitle>Factory Finished Goods & Materials Ledger</CardTitle>
              <CardDescription>{filtered.length} SKUs inventoried</CardDescription>
            </CardHeader>

            <CardContent className="px-0">
              <div className="flex border-b px-5 py-4">
                <div className="relative min-w-0 flex-1">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                    placeholder="Search by SKU, Product Name, or Raw Materials..."
                  />
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">SKU & Model</TableHead>
                    <TableHead>Ready Stock</TableHead>
                    <TableHead>Reserved (Orders)</TableHead>
                    <TableHead>Factory WIP</TableHead>
                    <TableHead>Carton CBM</TableHead>
                    <TableHead>Critical Raw Materials</TableHead>
                    <TableHead className="w-12 pr-5" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((p) => (
                    <TableRow key={p.id} className="h-[68px]">
                      <TableCell className="pl-6">
                        <button
                          type="button"
                          className="text-left group"
                          onClick={() => setSelectedProduct(p)}
                        >
                          <span className="block text-xs font-bold text-foreground group-hover:text-emerald-600 transition-colors">
                            {p.sku}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground line-clamp-1">
                            {p.name}
                          </span>
                        </button>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className="border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 font-bold"
                        >
                          {p.stockReady.toLocaleString()} pcs
                        </Badge>
                      </TableCell>

                      <TableCell className="text-xs font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                        {p.stockReserved.toLocaleString()} pcs
                      </TableCell>

                      <TableCell className="text-xs font-semibold tabular-nums text-sky-600 dark:text-sky-400">
                        {p.stockWip.toLocaleString()} pcs
                      </TableCell>

                      <TableCell className="text-xs">
                        {p.cartonSpec.cbmPerCarton} m³ ({p.cartonSpec.pcsPerCarton} pcs/ctn)
                      </TableCell>

                      <TableCell className="text-xs text-muted-foreground max-w-xs truncate">
                        {p.rawMaterials}
                      </TableCell>

                      <TableCell className="pr-5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedProduct(p)}
                        >
                          View Details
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

      {/* Product stock detail */}
      <Dialog open={Boolean(selectedProduct)} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        <DialogContent className="sm:max-w-md">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedProduct.sku} · Warehouse Ledger</DialogTitle>
                <DialogDescription>{selectedProduct.name}</DialogDescription>
              </DialogHeader>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Ready-to-Ship Inventory:</span>
                  <span className="font-bold text-emerald-600">{selectedProduct.stockReady.toLocaleString()} pcs</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Reserved for Confirmed Contracts:</span>
                  <span className="font-bold text-amber-600">{selectedProduct.stockReserved.toLocaleString()} pcs</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Work-in-Progress (Fabrication Floor):</span>
                  <span className="font-bold text-sky-600">{selectedProduct.stockWip.toLocaleString()} pcs</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Master Carton Volume:</span>
                  <span className="font-semibold">{selectedProduct.cartonSpec.cbmPerCarton} m³ ({selectedProduct.cartonSpec.pcsPerCarton} pcs/ctn)</span>
                </div>
                <div className="pt-1">
                  <p className="font-semibold text-muted-foreground mb-1">Key Component Suppliers:</p>
                  <p className="bg-muted/40 p-2.5 rounded font-mono text-[11px]">{selectedProduct.rawMaterials}</p>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedProduct(null)}>
                  Close
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </ManagementShell>
  )
}
