"use client"

import { useMemo, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CoinsIcon,
  DownloadSimpleIcon,
  FactoryIcon,
  FileTextIcon,
  PackageIcon,
  PrinterIcon,
  ShippingContainerIcon,
  WarningCircleIcon,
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
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import {
  CONTAINER_SPECS,
  type ContainerType,
  type Incoterm,
  type Order,
  type OrderStage,
} from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const createOrderSchema = z.object({
  buyerId: z.string().min(1, "Please select an overseas buyer"),
  productId: z.string().min(1, "Please select a product"),
  quantity: z
    .number()
    .int("Must be whole units")
    .min(100, "Minimum order volume is 100 units"),
  incoterm: z.enum(["FOB", "CIF", "EXW", "DDP", "CFR"]),
  portOfLoading: z.string().min(2, "Port of loading is required"),
  destinationPort: z.string().min(2, "Destination port is required"),
  notes: z.string().optional(),
})

type CreateOrderFormValues = z.infer<typeof createOrderSchema>

interface CreateOrderDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateOrderDialog({ open, onOpenChange }: CreateOrderDialogProps) {
  const { buyers, products, createOrder } = useWholesaleStore()

  const form = useForm<CreateOrderFormValues>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: {
      buyerId: "",
      productId: "",
      quantity: 1000,
      incoterm: "FOB",
      portOfLoading: "Shenzhen Yantian, China",
      destinationPort: "",
      notes: "",
    },
  })

  const selectedBuyerId = form.watch("buyerId")
  const selectedProductId = form.watch("productId")
  const enteredQty = form.watch("quantity") || 0

  const selectedBuyer = buyers.find((b) => b.id === selectedBuyerId)
  const selectedProduct = products.find((p) => p.id === selectedProductId)

  // Auto-fill destination port and incoterm when buyer is selected
  const handleBuyerChange = (buyerId: string) => {
    form.setValue("buyerId", buyerId)
    const buyer = buyers.find((b) => b.id === buyerId)
    if (buyer) {
      form.setValue("destinationPort", buyer.destinationPort)
      form.setValue("incoterm", buyer.preferredIncoterm)
    }
  }

  // Calculate live price based on tiered pricing
  const calculatedUnitPrice = useMemo(() => {
    if (!selectedProduct) return 0
    const tiers = selectedProduct.priceTiers
    for (const tier of tiers) {
      if (enteredQty >= tier.minQty && (!tier.maxQty || enteredQty <= tier.maxQty)) {
        return tier.unitPrice
      }
    }
    return tiers[tiers.length - 1]?.unitPrice || 0
  }, [selectedProduct, enteredQty])

  const calculatedTotals = useMemo(() => {
    if (!selectedProduct) {
      return { totalPrice: 0, cartons: 0, totalCbm: 0, totalWeightKg: 0, container: "20GP" as ContainerType }
    }
    const totalPrice = Math.round(enteredQty * calculatedUnitPrice)
    const pcsPerCtn = selectedProduct.cartonSpec.pcsPerCarton || 20
    const cartons = Math.ceil(enteredQty / pcsPerCtn)
    const totalCbm = Number((cartons * selectedProduct.cartonSpec.cbmPerCarton).toFixed(2))
    const totalWeightKg = Math.round(cartons * selectedProduct.cartonSpec.grossWeightKg)

    let container: ContainerType = "20GP"
    if (totalCbm > 58) container = "40HQ"
    else if (totalCbm > 28) container = "40GP"
    else if (totalCbm < 10) container = "LCL"

    return { totalPrice, cartons, totalCbm, totalWeightKg, container }
  }, [selectedProduct, enteredQty, calculatedUnitPrice])

  const onSubmit = (values: CreateOrderFormValues) => {
    if (!selectedProduct || !selectedBuyer) return

    // MOQ check
    if (values.quantity < selectedProduct.moq) {
      form.setError("quantity", {
        message: `Quantity (${values.quantity}) is below product MOQ of ${selectedProduct.moq} pcs`,
      })
      return
    }

    const depositReq = Math.round(calculatedTotals.totalPrice * 0.3)
    const targetDate = new Date(Date.now() + selectedProduct.leadTimeDays * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0]

    createOrder({
      poNumber: `PO-${selectedBuyer.countryCode}-${Math.floor(10000 + Math.random() * 90000)}`,
      buyerId: selectedBuyer.id,
      buyerName: selectedBuyer.companyName,
      buyerCountry: selectedBuyer.country,
      incoterm: values.incoterm,
      portOfLoading: values.portOfLoading,
      destinationPort: values.destinationPort,
      currency: "USD",
      items: [
        {
          productId: selectedProduct.id,
          sku: selectedProduct.sku,
          name: selectedProduct.name,
          qty: values.quantity,
          unitPrice: calculatedUnitPrice,
          totalPrice: calculatedTotals.totalPrice,
          cartons: calculatedTotals.cartons,
          totalCbm: calculatedTotals.totalCbm,
          totalWeightKg: calculatedTotals.totalWeightKg,
        },
      ],
      totalAmount: calculatedTotals.totalPrice,
      depositRequired: depositReq,
      depositPaid: 0,
      balanceDue: calculatedTotals.totalPrice,
      paymentStatus: "Unpaid",
      stage: "deposit_pending",
      totalCbm: calculatedTotals.totalCbm,
      totalCartons: calculatedTotals.cartons,
      totalWeightKg: calculatedTotals.totalWeightKg,
      suggestedContainer: calculatedTotals.container,
      targetShipDate: targetDate,
      notes: values.notes,
    })

    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PackageIcon className="size-5 text-emerald-600" />
            Create Wholesale Export Order
          </DialogTitle>
          <DialogDescription>
            Issue a confirmed B2B sales order, calculate master carton CBM and container capacity, and set payment milestones.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="buyerId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Overseas Buyer Company</FormLabel>
                    <Select value={field.value} onValueChange={(val) => { if (val) handleBuyerChange(val) }}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select buyer" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {buyers.map((buyer) => (
                          <SelectItem key={buyer.id} value={buyer.id}>
                            {buyer.companyName} ({buyer.country})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="productId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Specification</FormLabel>
                    <Select value={field.value} onValueChange={(val) => { if (val) field.onChange(val) }}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select SKU" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {products.map((p) => (
                          <SelectItem key={p.id} value={p.id}>
                            {p.sku} · {p.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {selectedProduct && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 text-xs dark:border-emerald-500/20 dark:bg-emerald-500/10">
                <p className="font-semibold text-emerald-900 dark:text-emerald-200">
                  Volume Tiered Pricing for {selectedProduct.sku}:
                </p>
                <div className="mt-1 flex flex-wrap gap-2 text-emerald-800 dark:text-emerald-300">
                  {selectedProduct.priceTiers.map((t, idx) => (
                    <span key={idx} className="rounded bg-emerald-100 px-2 py-0.5 dark:bg-emerald-900/40">
                      {t.minQty}{t.maxQty ? `-${t.maxQty}` : "+"} pcs: ${t.unitPrice.toFixed(2)}
                    </span>
                  ))}
                  <span className="font-medium text-muted-foreground ml-auto">
                    MOQ: {selectedProduct.moq} pcs
                  </span>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Order Quantity (Units)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormDescription>
                      Unit price: ${calculatedUnitPrice.toFixed(2)}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="incoterm"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Trade Incoterm</FormLabel>
                    <Select value={field.value} onValueChange={(val) => { if (val) field.onChange(val) }}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {(["FOB", "CIF", "EXW", "DDP", "CFR"] as Incoterm[]).map((term) => (
                          <SelectItem key={term} value={term}>
                            {term}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="portOfLoading"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Port of Loading (POL)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="destinationPort"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Port of Discharge / Destination (POD)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="e.g. Port of Long Beach, USA" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Container Load & Logistics Estimation Bar */}
            <div className="rounded-xl border bg-muted/30 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Automated Container & Logistics Breakdown
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <p className="text-[11px] text-muted-foreground">Order Value</p>
                  <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                    ${calculatedTotals.totalPrice.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">30% Deposit Due</p>
                  <p className="text-base font-bold">
                    ${Math.round(calculatedTotals.totalPrice * 0.3).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Volume & Cartons</p>
                  <p className="text-base font-semibold">
                    {calculatedTotals.totalCbm} m³ · {calculatedTotals.cartons} ctn
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Recommended Container</p>
                  <Badge variant="outline" className="mt-0.5 bg-background font-semibold">
                    {CONTAINER_SPECS[calculatedTotals.container].label}
                  </Badge>
                </div>
              </div>
            </div>

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Customization / Production Requirements</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="e.g. Silk-screen logo on top cover, custom barcode FNSKU labels on master carton..."
                    />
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
                Create Confirmed Order
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

interface OrderDetailsDialogProps {
  order: Order | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onOpenInvoice: (order: Order) => void
}

const STAGES: { stage: OrderStage; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { stage: "deposit_pending", label: "30% Deposit", icon: CoinsIcon },
  { stage: "in_production", label: "In Production", icon: FactoryIcon },
  { stage: "qc_inspection", label: "QC Audit", icon: CheckCircleIcon },
  { stage: "balance_pending", label: "70% Balance", icon: CoinsIcon },
  { stage: "customs_cleared", label: "Customs & Loading", icon: ShippingContainerIcon },
  { stage: "in_transit", label: "On Vessel", icon: ShippingContainerIcon },
  { stage: "delivered", label: "Delivered", icon: CheckCircleIcon },
]

export function OrderDetailsDialog({
  order,
  open,
  onOpenChange,
  onOpenInvoice,
}: OrderDetailsDialogProps) {
  const { confirmOrderDeposit, passOrderQC, recordOrderBalancePaid } = useWholesaleStore()
  const [actionSuccess, setActionSuccess] = useState("")

  if (!order) return null

  const currentStageIndex = STAGES.findIndex((s) => s.stage === order.stage)

  const handleConfirmDeposit = () => {
    confirmOrderDeposit(order.id, `TT-WIRE-${Math.floor(100000 + Math.random() * 900000)}`)
    setActionSuccess("30% Deposit confirmed! Order moved to Production floor with new Work Order.")
    setTimeout(() => setActionSuccess(""), 4000)
  }

  const handlePassQC = () => {
    passOrderQC(order.id, "AQL 2.5 final inspection passed with 0 critical defects. Approved by Chief QA.")
    setActionSuccess("Quality Control passed! 70% Balance payment demand & Container booking initiated.")
    setTimeout(() => setActionSuccess(""), 4000)
  }

  const handleConfirmBalance = () => {
    recordOrderBalancePaid(order.id, `TT-WIRE-BAL-${Math.floor(100000 + Math.random() * 900000)}`)
    setActionSuccess("70% Balance verified! Container customs clearance approved and ready for ocean vessel dispatch.")
    setTimeout(() => setActionSuccess(""), 4000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="border-emerald-300 text-emerald-700 dark:text-emerald-300">
              {order.id} · {order.poNumber}
            </Badge>
            <span className="text-xs text-muted-foreground">Order Date: {order.orderDate}</span>
          </div>
          <DialogTitle className="text-xl font-bold">
            {order.buyerName} ({order.buyerCountry})
          </DialogTitle>
          <DialogDescription>
            Trade Term: {order.incoterm} · Loading: {order.portOfLoading} → Discharge: {order.destinationPort}
          </DialogDescription>
        </DialogHeader>

        {actionSuccess && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-200">
            <CheckCircleIcon className="size-5 shrink-0 text-emerald-600" />
            {actionSuccess}
          </div>
        )}

        {/* Milestone Lifecycle Stepper */}
        <div className="rounded-xl border bg-muted/20 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Wholesale Order Execution Pipeline
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {STAGES.map((s, idx) => {
              const isPast = idx < currentStageIndex
              const isCurrent = idx === currentStageIndex
              return (
                <div
                  key={s.stage}
                  className={`flex flex-col items-center rounded-lg border p-2 text-center text-[11px] ${
                    isCurrent
                      ? "border-emerald-500 bg-emerald-50 font-bold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                      : isPast
                        ? "border-emerald-200 bg-emerald-50/40 text-emerald-700 dark:border-emerald-900/40 dark:text-emerald-400"
                        : "border-muted bg-background text-muted-foreground opacity-60"
                  }`}
                >
                  <span className="mb-1 flex size-5 items-center justify-center rounded-full bg-background text-[10px]">
                    {isPast ? "✓" : idx + 1}
                  </span>
                  <span>{s.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Financial & Container Overview */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border bg-background p-3.5">
            <p className="text-[10px] font-semibold uppercase text-muted-foreground">Order Value</p>
            <p className="mt-1 text-xl font-bold text-foreground">
              ${order.totalAmount.toLocaleString()} {order.currency}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Paid: ${order.depositPaid.toLocaleString()} · Due: ${order.balanceDue.toLocaleString()}
            </p>
          </div>
          <div className="rounded-lg border bg-background p-3.5">
            <p className="text-[10px] font-semibold uppercase text-muted-foreground">Logistics Specs</p>
            <p className="mt-1 text-xl font-bold text-foreground">
              {order.totalCbm} m³
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {order.totalCartons} Cartons · {order.totalWeightKg.toLocaleString()} kg
            </p>
          </div>
          <div className="rounded-lg border bg-background p-3.5">
            <p className="text-[10px] font-semibold uppercase text-muted-foreground">Container Allocation</p>
            <p className="mt-1 text-xl font-bold text-emerald-600 dark:text-emerald-400">
              {order.suggestedContainer}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Target Ship: {order.targetShipDate}
            </p>
          </div>
        </div>

        {/* Line items */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Order Items & Packaging Details
          </p>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU & Product</TableHead>
                  <TableHead className="text-right">Quantity</TableHead>
                  <TableHead className="text-right">Unit Price</TableHead>
                  <TableHead className="text-right">Cartons</TableHead>
                  <TableHead className="text-right">Volume (m³)</TableHead>
                  <TableHead className="text-right">Line Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {order.items.map((item) => (
                  <TableRow key={item.sku}>
                    <TableCell>
                      <p className="font-semibold text-xs">{item.name}</p>
                      <p className="text-[10px] text-muted-foreground">{item.sku}</p>
                    </TableCell>
                    <TableCell className="text-right font-medium text-xs">
                      {item.qty.toLocaleString()} pcs
                    </TableCell>
                    <TableCell className="text-right text-xs">
                      ${item.unitPrice.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right text-xs">{item.cartons} ctn</TableCell>
                    <TableCell className="text-right text-xs">{item.totalCbm} m³</TableCell>
                    <TableCell className="text-right font-semibold text-xs">
                      ${item.totalPrice.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Operational Next Steps */}
        <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3 text-xs dark:border-sky-500/20 dark:bg-sky-500/10">
          <p className="font-semibold text-sky-950 dark:text-sky-200">
            Next Automation Trigger:
          </p>
          <p className="mt-1 text-sky-800 dark:text-sky-300">
            {order.stage === "deposit_pending" &&
              "Awaiting buyer 30% T/T wire transfer. Confirming payment will automatically allocate factory floor resources and generate Work Order."}
            {order.stage === "in_production" &&
              "Factory lines are assembling order batch. Once assembly finishes, run the AQL 2.5 QC Audit."}
            {order.stage === "qc_inspection" &&
              "Production completed! Perform and approve AQL 2.5 quality inspection to unlock container booking and balance collection."}
            {order.stage === "balance_pending" &&
              "Awaiting buyer 70% balance wire payment before releasing Bill of Lading and port customs dispatch."}
            {order.stage === "customs_cleared" &&
              "Balance verified! Container is loaded and customs cleared at port. Ready for ocean vessel departure."}
            {order.stage === "in_transit" &&
              "Container is on board ocean vessel. Tracking updates live from shipping carrier."}
            {order.stage === "delivered" &&
              "Shipment has reached destination port and cleared customs."}
          </p>
        </div>

        <DialogFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
          <Button variant="outline" size="sm" onClick={() => onOpenInvoice(order)}>
            <PrinterIcon /> Commercial Invoice & Packing List
          </Button>

          <div className="flex gap-2">
            {order.stage === "deposit_pending" && (
              <Button
                size="sm"
                className="bg-emerald-700 hover:bg-emerald-800 text-white"
                onClick={handleConfirmDeposit}
              >
                <CoinsIcon /> Confirm 30% Wire Deposit
              </Button>
            )}

            {order.stage === "qc_inspection" && (
              <Button
                size="sm"
                className="bg-emerald-700 hover:bg-emerald-800 text-white"
                onClick={handlePassQC}
              >
                <CheckCircleIcon /> Pass AQL 2.5 Quality Audit
              </Button>
            )}

            {order.stage === "balance_pending" && (
              <Button
                size="sm"
                className="bg-emerald-700 hover:bg-emerald-800 text-white"
                onClick={handleConfirmBalance}
              >
                <CoinsIcon /> Confirm 70% Balance Paid
              </Button>
            )}

            <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface CommercialInvoiceModalProps {
  order: Order | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommercialInvoiceModal({
  order,
  open,
  onOpenChange,
}: CommercialInvoiceModalProps) {
  if (!order) return null

  const invoiceNo = `CI-${order.id.replace("ORD-", "")}-2026`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[95vh] overflow-y-auto sm:max-w-4xl font-sans print:p-0">
        <div className="border border-border p-6 bg-background rounded-lg shadow-sm">
          {/* Header */}
          <div className="flex justify-between items-start border-b pb-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-emerald-950 dark:text-emerald-200">
                APEX MANUFACTURING GROUP (SHENZHEN) LTD.
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Building 4, High-Tech Industrial Park, Baoan District, Shenzhen, Guangdong, China
              </p>
              <p className="text-xs text-muted-foreground">
                Tel: +86 755 8920 1888 · Email: export@apex-mfg.cn · Tax ID: 91440300MA5EX8901
              </p>
            </div>
            <div className="text-right">
              <Badge variant="outline" className="text-sm font-bold border-emerald-500 text-emerald-700">
                COMMERCIAL INVOICE
              </Badge>
              <p className="text-xs font-semibold mt-1">Invoice No: {invoiceNo}</p>
              <p className="text-xs text-muted-foreground">Date: {new Date().toISOString().split("T")[0]}</p>
            </div>
          </div>

          {/* Consignee & Shipping Info */}
          <div className="grid grid-cols-2 gap-4 my-4 text-xs border-b pb-4">
            <div>
              <p className="font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Buyer / Consignee:
              </p>
              <p className="font-semibold text-sm">{order.buyerName}</p>
              <p className="text-muted-foreground">Country: {order.buyerCountry}</p>
              <p className="text-muted-foreground">Buyer PO: {order.poNumber}</p>
            </div>
            <div className="border-l pl-4">
              <p className="font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Shipment & Trade Terms:
              </p>
              <p><span className="font-semibold">Trade Terms:</span> {order.incoterm} ({order.portOfLoading})</p>
              <p><span className="font-semibold">Port of Loading:</span> {order.portOfLoading}</p>
              <p><span className="font-semibold">Port of Discharge:</span> {order.destinationPort}</p>
              <p><span className="font-semibold">Suggested Container:</span> {order.suggestedContainer}</p>
            </div>
          </div>

          {/* Table */}
          <Table className="text-xs">
            <TableHeader>
              <TableRow className="border-b">
                <TableHead className="w-12">No.</TableHead>
                <TableHead>Item Description</TableHead>
                <TableHead>HS Code</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Unit Price (USD)</TableHead>
                <TableHead className="text-right">Total Amount (USD)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.items.map((item, idx) => (
                <TableRow key={item.sku}>
                  <TableCell>{idx + 1}</TableCell>
                  <TableCell>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-[10px] text-muted-foreground">SKU: {item.sku}</p>
                  </TableCell>
                  <TableCell className="font-mono text-[11px]">8471.60.70</TableCell>
                  <TableCell className="text-right">{item.qty.toLocaleString()} pcs</TableCell>
                  <TableCell className="text-right">${item.unitPrice.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-bold">${item.totalPrice.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Totals & Packing List Summary */}
          <div className="grid grid-cols-2 gap-4 mt-4 border-t pt-4 text-xs">
            <div className="rounded bg-muted/40 p-3">
              <p className="font-bold mb-1 uppercase tracking-wider">Master Packing Summary:</p>
              <p>Total Cartons: <span className="font-semibold">{order.totalCartons} CTNS</span></p>
              <p>Total Gross Weight: <span className="font-semibold">{order.totalWeightKg.toLocaleString()} KGS</span></p>
              <p>Total Volume: <span className="font-semibold">{order.totalCbm} CBM</span></p>
            </div>
            <div className="text-right space-y-1">
              <div className="flex justify-between border-b pb-1">
                <span>Subtotal (FOB):</span>
                <span className="font-semibold">${order.totalAmount.toLocaleString()} USD</span>
              </div>
              <div className="flex justify-between border-b pb-1">
                <span>Deposit Received:</span>
                <span className="font-semibold text-emerald-600">-${order.depositPaid.toLocaleString()} USD</span>
              </div>
              <div className="flex justify-between text-sm font-bold pt-1">
                <span>Balance Payable:</span>
                <span className="text-emerald-700 dark:text-emerald-300">
                  ${order.balanceDue.toLocaleString()} USD
                </span>
              </div>
            </div>
          </div>

          {/* Bank Wire Details */}
          <div className="mt-4 rounded-lg border bg-muted/20 p-3 text-[11px] text-muted-foreground">
            <p className="font-bold text-foreground mb-1">Beneficiary Bank Wire Instructions:</p>
            <p>Bank: Bank of China, Shenzhen Branch · SWIFT: BKCHCNBJ400</p>
            <p>Beneficiary: APEX MANUFACTURING GROUP LTD · Account: 7549 1029 4810 0291 (USD)</p>
          </div>
        </div>

        <DialogFooter className="mt-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={() => window.print()} className="bg-emerald-700 hover:bg-emerald-800 text-white">
            <PrinterIcon /> Print Document
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
