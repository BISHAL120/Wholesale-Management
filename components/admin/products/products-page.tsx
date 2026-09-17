"use client"

import { useMemo, useState } from "react"
import {
  DotsThreeIcon,
  DownloadSimpleIcon,
  FactoryIcon,
  FunnelSimpleIcon,
  MagnifyingGlassIcon,
  PackageIcon,
  PlusIcon,
  WarehouseIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
import {
  CreateProductDialog,
  ProductDetailsDialog,
} from "@/components/products/product-dialogs"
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
import type { Product } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

export function ProductsPage() {
  const { products } = useWholesaleStore()
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const metrics = useMemo(() => {
    const totalSKUs = products.length
    const totalReadyStock = products.reduce((sum, p) => sum + p.stockReady, 0)
    const stockValue = products.reduce((sum, p) => sum + p.stockReady * p.priceTiers[0].unitPrice, 0)
    const wipUnits = products.reduce((sum, p) => sum + p.stockWip, 0)

    return { totalSKUs, totalReadyStock, stockValue, wipUnits }
  }, [products])

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      const matchSearch =
        !q ||
        p.sku.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      const matchCat = categoryFilter === "all" || p.category === categoryFilter
      return matchSearch && matchCat
    })
  }, [products, search, categoryFilter])

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
              Factory Catalog & Engineering Specs
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">
              Wholesale Products & Price Tiers
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              Maintain SKUs, volume tiered wholesale pricing, master carton dimensions, and factory production lead times.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => setCreateOpen(true)} className="bg-emerald-700 hover:bg-emerald-800 text-white">
              <PlusIcon />
              Add Product SKU
            </Button>
          </div>
        </section>

        {/* Metrics */}
        <section className="mt-5 grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Active Factory SKUs</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">{metrics.totalSKUs} Models</p>
              <p className="mt-2 text-[11px] text-muted-foreground">Full OEM/ODM engineering support</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Ready-to-Ship Inventory</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-emerald-600 dark:text-emerald-400">
                {metrics.totalReadyStock.toLocaleString()} Units
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Finished goods in central warehouse</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Ready Stock Asset Value</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">
                ${metrics.stockValue.toLocaleString()} USD
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Valued at base wholesale tier rate</p>
            </CardContent>
          </Card>

          <Card className="ring-black/5 dark:ring-white/10">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">Work-in-Progress (WIP)</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-sky-600 dark:text-sky-400">
                {metrics.wipUnits.toLocaleString()} Units
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Currently on assembly and SMT lines</p>
            </CardContent>
          </Card>
        </section>

        {/* Table */}
        <section className="mt-5">
          <Card className="ring-black/5 dark:ring-white/10">
            <CardHeader className="border-b">
              <CardTitle>Wholesale Product Catalog</CardTitle>
              <CardDescription>{filteredProducts.length} items listed</CardDescription>
            </CardHeader>

            <CardContent className="px-0">
              <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-center">
                <div className="relative min-w-0 flex-1">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                    placeholder="Search by SKU, model name, or category..."
                  />
                </div>

                <Select value={categoryFilter} onValueChange={(val) => setCategoryFilter(val ?? "all")}>
                  <SelectTrigger className="w-full bg-background sm:w-56">
                    <FunnelSimpleIcon className="text-muted-foreground mr-1" />
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent align="end">
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Smart Electronics">Smart Electronics</SelectItem>
                    <SelectItem value="Computer Peripherals">Computer Peripherals</SelectItem>
                    <SelectItem value="Commercial Lighting">Commercial Lighting</SelectItem>
                    <SelectItem value="Mobile Accessories">Mobile Accessories</SelectItem>
                    <SelectItem value="Industrial Hardware">Industrial Hardware</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">SKU & Model</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>MOQ</TableHead>
                    <TableHead>Tier Pricing (USD)</TableHead>
                    <TableHead>Master Carton Specs</TableHead>
                    <TableHead>Lead Time</TableHead>
                    <TableHead>Stock Status</TableHead>
                    <TableHead className="w-12 pr-5" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((p) => (
                    <TableRow key={p.id} className="h-[72px]">
                      <TableCell className="pl-6">
                        <button
                          type="button"
                          className="text-left group"
                          onClick={() => setSelectedProduct(p)}
                        >
                          <span className="block text-xs font-bold text-foreground group-hover:text-emerald-600 transition-colors">
                            {p.sku}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground line-clamp-1 max-w-xs">
                            {p.name}
                          </span>
                        </button>
                      </TableCell>

                      <TableCell className="text-xs">{p.category}</TableCell>

                      <TableCell className="text-xs font-semibold">{p.moq} pcs</TableCell>

                      <TableCell>
                        <div className="flex flex-col gap-0.5 text-[11px]">
                          {p.priceTiers.map((t, idx) => (
                            <span key={idx} className="text-muted-foreground">
                              <span className="font-semibold text-foreground">${t.unitPrice.toFixed(2)}</span> ({t.minQty}{t.maxQty ? `-${t.maxQty}` : "+"} pcs)
                            </span>
                          ))}
                        </div>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs">
                          {p.cartonSpec.cbmPerCarton} m³ / ctn
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {p.cartonSpec.pcsPerCarton} pcs/ctn · {p.cartonSpec.grossWeightKg} kg
                        </p>
                      </TableCell>

                      <TableCell className="text-xs">{p.leadTimeDays} days</TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            p.stockReady > 1000
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                              : "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                          }
                        >
                          {p.stockReady.toLocaleString()} in stock
                        </Badge>
                      </TableCell>

                      <TableCell className="pr-5">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${p.id}`}
                              />
                            }
                          >
                            <DotsThreeIcon className="size-5" weight="bold" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuGroup>
                              <DropdownMenuItem onClick={() => setSelectedProduct(p)}>
                                View Logistics & Specs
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

      <CreateProductDialog open={createOpen} onOpenChange={setCreateOpen} />
      <ProductDetailsDialog
        product={selectedProduct}
        open={Boolean(selectedProduct)}
        onOpenChange={(open) => !open && setSelectedProduct(null)}
      />
    </ManagementShell>
  )
}
