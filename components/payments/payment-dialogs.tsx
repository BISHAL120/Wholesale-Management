"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { CoinsIcon } from "@phosphor-icons/react"
import { useForm } from "react-hook-form"
import * as z from "zod"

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
import type { Currency } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const recordPaymentSchema = z.object({
  orderId: z.string().min(1, "Please select an order"),
  type: z.enum([
    "30% Production Deposit",
    "70% Balance Payment",
    "Sample Order",
    "Tooling Fee",
  ]),
  amount: z.number().positive("Amount must be greater than 0"),
  currency: z.enum(["USD", "EUR", "CNY", "GBP"]),
  paymentMethod: z.string().min(2, "Payment method required"),
  swiftReference: z.string().min(4, "SWIFT or wire reference required"),
})

type RecordPaymentFormValues = z.infer<typeof recordPaymentSchema>

interface RecordPaymentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RecordPaymentDialog({ open, onOpenChange }: RecordPaymentDialogProps) {
  const { orders, addPayment, confirmOrderDeposit, recordOrderBalancePaid } = useWholesaleStore()

  const form = useForm<RecordPaymentFormValues>({
    resolver: zodResolver(recordPaymentSchema),
    defaultValues: {
      orderId: "",
      type: "30% Production Deposit",
      amount: 25000,
      currency: "USD",
      paymentMethod: "T/T International Wire",
      swiftReference: "CHASUS33-TT-",
    },
  })

  const selectedOrderId = form.watch("orderId")
  const selectedType = form.watch("type")

  const handleOrderChange = (orderId: string) => {
    form.setValue("orderId", orderId)
    const order = orders.find((o) => o.id === orderId)
    if (order) {
      form.setValue("currency", order.currency)
      if (selectedType === "30% Production Deposit") {
        form.setValue("amount", order.depositRequired)
      } else if (selectedType === "70% Balance Payment") {
        form.setValue("amount", order.balanceDue)
      }
    }
  }

  const onSubmit = (values: RecordPaymentFormValues) => {
    const order = orders.find((o) => o.id === values.orderId)
    if (!order) return

    addPayment({
      orderId: values.orderId,
      buyerName: order.buyerName,
      type: values.type,
      amount: values.amount,
      currency: values.currency,
      paymentMethod: values.paymentMethod,
      swiftReference: values.swiftReference,
      status: "Confirmed",
    })

    if (values.type === "30% Production Deposit") {
      confirmOrderDeposit(values.orderId, values.swiftReference)
    } else if (values.type === "70% Balance Payment") {
      recordOrderBalancePaid(values.orderId, values.swiftReference)
    }

    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CoinsIcon className="size-5 text-emerald-600" />
            Record International Wire / Payment
          </DialogTitle>
          <DialogDescription>
            Register telegraphic transfer (T/T), Letter of Credit (L/C), or deposit receipt with bank SWIFT verification.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="orderId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select Wholesale Order</FormLabel>
                  <Select value={field.value} onValueChange={(val) => { if (val) handleOrderChange(val) }}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose order" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {orders.map((o) => (
                        <SelectItem key={o.id} value={o.id}>
                          {o.id} · {o.buyerName} (Due: ${o.balanceDue.toLocaleString()})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Payment Milestone</FormLabel>
                    <Select value={field.value} onValueChange={(val) => { if (val) field.onChange(val) }}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="30% Production Deposit">30% Production Deposit</SelectItem>
                        <SelectItem value="70% Balance Payment">70% Balance Payment</SelectItem>
                        <SelectItem value="Sample Order">Sample Order</SelectItem>
                        <SelectItem value="Tooling Fee">Tooling / Molding Fee</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Remittance Method</FormLabel>
                    <Select value={field.value} onValueChange={(val) => { if (val) field.onChange(val) }}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="T/T International Wire">T/T International Wire</SelectItem>
                        <SelectItem value="Irrevocable L/C at Sight">Irrevocable L/C at Sight</SelectItem>
                        <SelectItem value="PayPal / Corporate Card">PayPal / Corporate Card</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount Received</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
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
                name="currency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Currency</FormLabel>
                    <Select value={field.value} onValueChange={(val) => { if (val) field.onChange(val) }}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="CNY">CNY / RMB (¥)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="swiftReference"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bank SWIFT / Wire Reference Number</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="e.g. CHASUS33-TT-99182" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="mt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white">
                Record Payment
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
