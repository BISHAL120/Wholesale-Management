"use client"

import { useMemo, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CoinsIcon,
  FileTextIcon,
  PackageIcon,
  PrinterIcon,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import type { Incoterm, Quotation } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const createQuotationSchema = z.object({
  buyerId: z.string().min(1, "Please select an overseas buyer"),
  productId: z.string().min(1, "Please select a product"),
  quantity: z
    .number()
    .int("Must be whole units")
    .min(100, "Minimum volume is 100 units"),
  incoterm: z.enum(["FOB", "CIF", "EXW", "DDP", "CFR"]),
  portOfLoading: z.string().min(2, "Port of loading is required"),
  destinationPort: z.string().min(2, "Destination port is required"),
  freightEstimate: z.number().nonnegative(),
  insuranceFee: z.number().nonnegative(),
  validDays: z.number().int().min(7, "Must be valid for at least 7 days"),
  paymentTerms: z.string().min(5, "Payment terms required"),
  notes: z.string().optional(),
})

type CreateQuotationFormValues = z.infer<typeof createQuotationSchema>

interface CreateQuotationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateQuotationDialog({ open, onOpenChange }: CreateQuotationDialogProps) {
  const { buyers, products, addQuotation } = useWholesaleStore()

  const form = useForm<CreateQuotationFormValues>({
    resolver: zodResolver(createQuotationSchema),
    defaultValues: {
      buyerId: "",
      productId: "",
      quantity: 1000,
      incoterm: "FOB",
      portOfLoading: "Shenzhen Yantian, China",
      destinationPort: "",
      freightEstimate: 0,
      insuranceFee: 0,
      validDays: 30,
      paymentTerms: "30% T/T Deposit upon PI confirmation, 70% before container dispatch",
      notes: "Standard export packaging with CE/FCC certification documents included.",
    },
  })

  const selectedBuyerId = form.watch("buyerId")
  const selectedProductId = form.watch("productId")
  const enteredQty = form.watch("quantity") || 0
  const freight = form.watch("freightEstimate") || 0
  const insurance = form.watch("insuranceFee") || 0

  const selectedBuyer = buyers.find((b) => b.id === selectedBuyerId)
  const selectedProduct = products.find((p) => p.id === selectedProductId)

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
    if (!selectedProduct) return { subtotal: 0, total: 0, cartons: 0, totalCbm: 0, totalWeightKg: 0 }
    const subtotal = Math.round(enteredQty * calculatedUnitPrice)
    const total = subtotal + freight + insurance
    const pcsPerCtn = selectedProduct.cartonSpec.pcsPerCarton || 20
    const cartons = Math.ceil(enteredQty / pcsPerCtn)
    const totalCbm = Number((cartons * selectedProduct.cartonSpec.cbmPerCarton).toFixed(2))
    const totalWeightKg = Math.round(cartons * selectedProduct.cartonSpec.grossWeightKg)

    return { subtotal, total, cartons, totalCbm, totalWeightKg }
  }, [selectedProduct, enteredQty, calculatedUnitPrice, freight, insurance])

  const onSubmit = (values: CreateQuotationFormValues) => {
    if (!selectedProduct || !selectedBuyer) return

    if (values.quantity < selectedProduct.moq) {
      form.setError("quantity", {
        message: `Quantity (${values.quantity}) is below product MOQ of ${selectedProduct.moq} pcs`,
      })
      return
    }

    const validUntil = new Date(Date.now() + values.validDays * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0]

    addQuotation({
      piNumber: `PI-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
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
          totalPrice: calculatedTotals.subtotal,
          cartons: calculatedTotals.cartons,
          totalCbm: calculatedTotals.totalCbm,
          totalWeightKg: calculatedTotals.totalWeightKg,
        },
      ],
      subtotal: calculatedTotals.subtotal,
      freightEstimate: values.freightEstimate,
      insuranceFee: values.insuranceFee,
      totalAmount: calculatedTotals.total,
      totalCbm: calculatedTotals.totalCbm,
      totalCartons: calculatedTotals.cartons,
      totalWeightKg: calculatedTotals.totalWeightKg,
      paymentTerms: values.paymentTerms,
      validUntil,
      status: "Sent to Buyer",
      notes: values.notes || "",
    })

    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileTextIcon className="size-5 text-emerald-600" />
            Issue Proforma Invoice / Quotation (PI)
          </DialogTitle>
          <DialogDescription>
            Generate a formal international trade quotation with tiered wholesale pricing, Incoterms, and bank wire terms.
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
                    <FormLabel>Overseas Buyer</FormLabel>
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
                    <FormLabel>Product Model</FormLabel>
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

            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Volume (Units)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormDescription>
                      Unit rate: ${calculatedUnitPrice.toFixed(2)}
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
                name="validDays"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Validity Period (Days)</FormLabel>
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
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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

              <FormField
                control={form.control}
                name="destinationPort"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Port of Discharge (POD)</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. Port of Hamburg, Germany" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="freightEstimate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estimated Freight (USD)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormDescription>If CIF or DDP agreed</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="insuranceFee"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Marine Cargo Insurance (USD)</FormLabel>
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
            </div>

            <FormField
              control={form.control}
              name="paymentTerms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Payment Terms</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Total summary */}
            <div className="rounded-xl border bg-muted/30 p-4 flex justify-between items-center">
              <div>
                <p className="text-xs text-muted-foreground">Master Logistics Breakdown:</p>
                <p className="text-sm font-semibold mt-0.5">
                  {calculatedTotals.cartons} Cartons · {calculatedTotals.totalCbm} m³ · {calculatedTotals.totalWeightKg} kg
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Total Quotation Value:</p>
                <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  ${calculatedTotals.total.toLocaleString()} USD
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white">
                Issue Proforma Invoice
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

interface ProformaInvoiceModalProps {
  quotation: Quotation | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onConvertToOrder?: (quotationId: string) => void
}

export function ProformaInvoiceModal({
  quotation,
  open,
  onOpenChange,
  onConvertToOrder,
}: ProformaInvoiceModalProps) {
  if (!quotation) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[95vh] overflow-y-auto sm:max-w-4xl font-sans">
        <div className="border border-border p-6 bg-background rounded-lg shadow-sm">
          {/* Header */}
          <div className="flex justify-between items-start border-b pb-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-emerald-950 dark:text-emerald-200">
                APEX MANUFACTURING GROUP (SHENZHEN) LTD.
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Baoan District, Shenzhen, Guangdong, China · Tax ID: 91440300MA5EX8901
              </p>
              <p className="text-xs text-muted-foreground">
                Email: quote@apex-mfg.cn · Tel: +86 755 8920 1888
              </p>
            </div>
            <div className="text-right">
              <Badge variant="outline" className="text-sm font-bold border-emerald-500 text-emerald-700">
                PROFORMA INVOICE
              </Badge>
              <p className="text-xs font-semibold mt-1">PI Number: {quotation.piNumber}</p>
              <p className="text-xs text-muted-foreground">Date: {quotation.createdAt}</p>
              <p className="text-xs text-amber-600 font-medium">Valid Until: {quotation.validUntil}</p>
            </div>
          </div>

          {/* Consignee */}
          <div className="grid grid-cols-2 gap-4 my-4 text-xs border-b pb-4">
            <div>
              <p className="font-bold uppercase tracking-wider text-muted-foreground mb-1">To Buyer:</p>
              <p className="font-semibold text-sm">{quotation.buyerName}</p>
              <p className="text-muted-foreground">Country: {quotation.buyerCountry}</p>
            </div>
            <div className="border-l pl-4">
              <p className="font-bold uppercase tracking-wider text-muted-foreground mb-1">Trade & Shipping Terms:</p>
              <p><span className="font-semibold">Trade Terms:</span> {quotation.incoterm} ({quotation.portOfLoading})</p>
              <p><span className="font-semibold">Port of Discharge:</span> {quotation.destinationPort}</p>
              <p><span className="font-semibold">Payment Terms:</span> {quotation.paymentTerms}</p>
            </div>
          </div>

          {/* Table */}
          <Table className="text-xs">
            <TableHeader>
              <TableRow>
                <TableHead>SKU & Description</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Unit Price (USD)</TableHead>
                <TableHead className="text-right">Cartons</TableHead>
                <TableHead className="text-right">CBM</TableHead>
                <TableHead className="text-right">Total (USD)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {quotation.items.map((item) => (
                <TableRow key={item.sku}>
                  <TableCell>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-[10px] text-muted-foreground">{item.sku}</p>
                  </TableCell>
                  <TableCell className="text-right">{item.qty.toLocaleString()} pcs</TableCell>
                  <TableCell className="text-right">${item.unitPrice.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{item.cartons} ctn</TableCell>
                  <TableCell className="text-right">{item.totalCbm} m³</TableCell>
                  <TableCell className="text-right font-bold">${item.totalPrice.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Summary */}
          <div className="grid grid-cols-2 gap-4 mt-4 border-t pt-4 text-xs">
            <div className="rounded bg-muted/40 p-3">
              <p className="font-bold mb-1 uppercase tracking-wider">Logistics Specs:</p>
              <p>Total Packages: {quotation.totalCartons} CTNS</p>
              <p>Total Volume: {quotation.totalCbm} CBM</p>
              <p>Total Gross Weight: {quotation.totalWeightKg.toLocaleString()} KGS</p>
            </div>
            <div className="text-right space-y-1">
              <div className="flex justify-between border-b pb-1">
                <span>Subtotal Products:</span>
                <span className="font-semibold">${quotation.subtotal.toLocaleString()} USD</span>
              </div>
              {quotation.freightEstimate > 0 && (
                <div className="flex justify-between border-b pb-1">
                  <span>Ocean Freight:</span>
                  <span className="font-semibold">${quotation.freightEstimate.toLocaleString()} USD</span>
                </div>
              )}
              {quotation.insuranceFee > 0 && (
                <div className="flex justify-between border-b pb-1">
                  <span>Cargo Insurance:</span>
                  <span className="font-semibold">${quotation.insuranceFee.toLocaleString()} USD</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold pt-1">
                <span>Total PI Amount:</span>
                <span className="text-emerald-700 dark:text-emerald-300">
                  ${quotation.totalAmount.toLocaleString()} USD
                </span>
              </div>
            </div>
          </div>

          {/* Wire details */}
          <div className="mt-4 rounded-lg border bg-muted/20 p-3 text-[11px] text-muted-foreground">
            <p className="font-bold text-foreground mb-1">Beneficiary Wire Instructions:</p>
            <p>Bank: Bank of China, Shenzhen Branch · SWIFT: BKCHCNBJ400</p>
            <p>Beneficiary: APEX MANUFACTURING GROUP LTD · Account: 7549 1029 4810 0291 (USD)</p>
          </div>
        </div>

        <DialogFooter className="mt-2 flex justify-between items-center">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => window.print()}>
              <PrinterIcon /> Print PI
            </Button>
            {quotation.status !== "Converted to Order" && onConvertToOrder && (
              <Button
                className="bg-emerald-700 hover:bg-emerald-800 text-white"
                onClick={() => {
                  onConvertToOrder(quotation.id)
                  onOpenChange(false)
                }}
              >
                <CheckCircleIcon /> Convert to Confirmed Order
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
