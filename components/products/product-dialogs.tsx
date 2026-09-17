"use client"

import { useMemo } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  CheckCircleIcon,
  FactoryIcon,
  PackageIcon,
  ShippingContainerIcon,
  TagIcon,
} from "@phosphor-icons/react"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Product } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const createProductSchema = z.object({
  sku: z.string().min(3, "SKU must be at least 3 characters"),
  name: z.string().min(3, "Product name is required"),
  category: z.string().min(2, "Category is required"),
  moq: z.number().int().min(50, "MOQ must be at least 50 units"),
  factoryCost: z.number().positive("Factory cost must be greater than 0"),
  tier1Min: z.number().int().min(50),
  tier1Price: z.number().positive(),
  tier2Min: z.number().int().min(100),
  tier2Price: z.number().positive(),
  tier3Min: z.number().int().min(500),
  tier3Price: z.number().positive(),
  pcsPerCarton: z.number().int().min(1, "Pieces per carton required"),
  lengthCm: z.number().positive(),
  widthCm: z.number().positive(),
  heightCm: z.number().positive(),
  grossWeightKg: z.number().positive(),
  netWeightKg: z.number().positive(),
  leadTimeDays: z.number().int().min(5, "Lead time required"),
  rawMaterials: z.string().min(2, "Raw materials description required"),
  stockReady: z.number().int().nonnegative(),
})

type CreateProductFormValues = z.infer<typeof createProductSchema>

interface CreateProductDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateProductDialog({ open, onOpenChange }: CreateProductDialogProps) {
  const { addProduct } = useWholesaleStore()

  const form = useForm<CreateProductFormValues>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      sku: "",
      name: "",
      category: "Smart Electronics",
      moq: 500,
      factoryCost: 12.0,
      tier1Min: 500,
      tier1Price: 24.0,
      tier2Min: 2000,
      tier2Price: 20.5,
      tier3Min: 5000,
      tier3Price: 17.8,
      pcsPerCarton: 20,
      lengthCm: 50,
      widthCm: 35,
      heightCm: 30,
      grossWeightKg: 14.0,
      netWeightKg: 12.5,
      leadTimeDays: 25,
      rawMaterials: "Aluminum alloy shell, PCB components",
      stockReady: 500,
    },
  })

  const length = form.watch("lengthCm") || 50
  const width = form.watch("widthCm") || 35
  const height = form.watch("heightCm") || 30
  const cbm = Number(((length * width * height) / 1000000).toFixed(4))

  const onSubmit = (values: CreateProductFormValues) => {
    addProduct({
      sku: values.sku.toUpperCase(),
      name: values.name,
      category: values.category,
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60",
      moq: values.moq,
      factoryCost: values.factoryCost,
      priceTiers: [
        { minQty: values.tier1Min, maxQty: values.tier2Min - 1, unitPrice: values.tier1Price },
        { minQty: values.tier2Min, maxQty: values.tier3Min - 1, unitPrice: values.tier2Price },
        { minQty: values.tier3Min, unitPrice: values.tier3Price },
      ],
      cartonSpec: {
        pcsPerCarton: values.pcsPerCarton,
        lengthCm: values.lengthCm,
        widthCm: values.widthCm,
        heightCm: values.heightCm,
        grossWeightKg: values.grossWeightKg,
        netWeightKg: values.netWeightKg,
        cbmPerCarton: cbm,
      },
      leadTimeDays: values.leadTimeDays,
      oemAvailable: true,
      customPackaging: true,
      stockReady: values.stockReady,
      rawMaterials: values.rawMaterials,
    })

    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PackageIcon className="size-5 text-emerald-600" />
            Add Wholesale Catalog SKU
          </DialogTitle>
          <DialogDescription>
            Register a factory product with volume price tiers, master carton logistics, and OEM production specs.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="sku"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Factory SKU</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. GW-9000PRO" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Product Model / Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. NextGen Industrial Mesh Hub" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Smart Electronics">Smart Electronics</SelectItem>
                        <SelectItem value="Computer Peripherals">Computer Peripherals</SelectItem>
                        <SelectItem value="Commercial Lighting">Commercial Lighting</SelectItem>
                        <SelectItem value="Mobile Accessories">Mobile Accessories</SelectItem>
                        <SelectItem value="Industrial Hardware">Industrial Hardware</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="moq"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Minimum Order Qty (MOQ)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="factoryCost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>BOM / Factory Cost ($)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Wholesale Price Tiers */}
            <div className="rounded-xl border bg-muted/20 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Volume Tiered Wholesale Pricing Matrix (USD)
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border bg-background p-3">
                  <p className="text-xs font-semibold">Tier 1 (Base MOQ)</p>
                  <div className="mt-2 space-y-2">
                    <FormField
                      control={form.control}
                      name="tier1Min"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[11px]">Min Units</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tier1Price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[11px]">Unit Price ($)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <div className="rounded-lg border bg-background p-3">
                  <p className="text-xs font-semibold">Tier 2 (Mid Volume)</p>
                  <div className="mt-2 space-y-2">
                    <FormField
                      control={form.control}
                      name="tier2Min"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[11px]">Min Units</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tier2Price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[11px]">Unit Price ($)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <div className="rounded-lg border bg-background p-3">
                  <p className="text-xs font-semibold">Tier 3 (Full Container)</p>
                  <div className="mt-2 space-y-2">
                    <FormField
                      control={form.control}
                      name="tier3Min"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[11px]">Min Units</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tier3Price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[11px]">Unit Price ($)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.1"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Master Carton Packaging */}
            <div className="rounded-xl border bg-muted/20 p-4">
              <div className="flex justify-between items-center mb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Export Master Carton Packaging Dimensions
                </p>
                <Badge variant="outline" className="text-xs">
                  Carton CBM: {cbm} m³
                </Badge>
              </div>

              <div className="grid gap-3 sm:grid-cols-4">
                <FormField
                  control={form.control}
                  name="pcsPerCarton"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>PCS / CTN</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lengthCm"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Length (cm)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="widthCm"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Width (cm)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="heightCm"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height (cm)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3 mt-3">
                <FormField
                  control={form.control}
                  name="grossWeightKg"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gross Weight (kg/ctn)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.1"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="leadTimeDays"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lead Time (Days)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stockReady"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ready Stock (Warehouse)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <FormField
              control={form.control}
              name="rawMaterials"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Raw Materials / Critical Components</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="e.g. Navitas GaN IC, Polycarbonate flame retardant" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white">
                Add SKU to Catalog
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

interface ProductDetailsDialogProps {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProductDetailsDialog({ product, open, onOpenChange }: ProductDetailsDialogProps) {
  if (!product) return null

  // Calculate container loadability
  const cartonsIn20GP = Math.floor(28 / product.cartonSpec.cbmPerCarton)
  const cartonsIn40HQ = Math.floor(68 / product.cartonSpec.cbmPerCarton)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="font-mono text-emerald-700 dark:text-emerald-300">
              {product.sku}
            </Badge>
            <span className="text-xs text-muted-foreground">{product.category}</span>
          </div>
          <DialogTitle className="text-xl font-bold">{product.name}</DialogTitle>
          <DialogDescription>
            Factory Lead Time: {product.leadTimeDays} days · MOQ: {product.moq} units
          </DialogDescription>
        </DialogHeader>

        {/* Tier matrix */}
        <div className="rounded-xl border bg-muted/20 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Wholesale Tier Pricing (FOB)
          </p>
          <div className="grid grid-cols-3 gap-3">
            {product.priceTiers.map((tier, idx) => (
              <div key={idx} className="rounded-lg border bg-background p-3 text-center">
                <p className="text-xs text-muted-foreground">
                  {tier.minQty}{tier.maxQty ? ` - ${tier.maxQty}` : "+"} pcs
                </p>
                <p className="mt-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  ${tier.unitPrice.toFixed(2)}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  Margin: ~{Math.round(((tier.unitPrice - product.factoryCost) / tier.unitPrice) * 100)}%
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Master Carton Logistics */}
        <div className="rounded-xl border bg-background p-4 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Master Carton & Container Load Calculation
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
            <div>
              <p className="text-muted-foreground">Packing</p>
              <p className="font-bold text-sm">{product.cartonSpec.pcsPerCarton} PCS / CTN</p>
            </div>
            <div>
              <p className="text-muted-foreground">Dimensions</p>
              <p className="font-bold text-sm">
                {product.cartonSpec.lengthCm}x{product.cartonSpec.widthCm}x{product.cartonSpec.heightCm} cm
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Gross Weight</p>
              <p className="font-bold text-sm">{product.cartonSpec.grossWeightKg} kg/ctn</p>
            </div>
            <div>
              <p className="text-muted-foreground">CBM / CTN</p>
              <p className="font-bold text-sm">{product.cartonSpec.cbmPerCarton} m³</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t text-xs">
            <div className="rounded bg-muted/40 p-2.5">
              <p className="font-semibold text-foreground">20ft Container (20GP):</p>
              <p className="text-muted-foreground mt-0.5">
                Fits <span className="font-bold text-foreground">~{cartonsIn20GP} cartons</span> (
                {(cartonsIn20GP * product.cartonSpec.pcsPerCarton).toLocaleString()} pcs)
              </p>
            </div>
            <div className="rounded bg-muted/40 p-2.5">
              <p className="font-semibold text-foreground">40ft High Cube (40HQ):</p>
              <p className="text-muted-foreground mt-0.5">
                Fits <span className="font-bold text-foreground">~{cartonsIn40HQ} cartons</span> (
                {(cartonsIn40HQ * product.cartonSpec.pcsPerCarton).toLocaleString()} pcs)
              </p>
            </div>
          </div>
        </div>

        {/* Stock Breakdown */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg border p-3">
            <p className="text-[11px] text-muted-foreground">Ready in Warehouse</p>
            <p className="text-base font-bold text-emerald-600">{product.stockReady.toLocaleString()} pcs</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-[11px] text-muted-foreground">Reserved for Orders</p>
            <p className="text-base font-bold text-amber-600">{product.stockReserved.toLocaleString()} pcs</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-[11px] text-muted-foreground">Work-in-Progress (WIP)</p>
            <p className="text-base font-bold text-sky-600">{product.stockWip.toLocaleString()} pcs</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
