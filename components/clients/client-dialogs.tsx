"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { UsersThreeIcon } from "@phosphor-icons/react"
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
import type { Buyer, Incoterm } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const createClientSchema = z.object({
  companyName: z.string().min(2, "Company name required"),
  contactName: z.string().min(2, "Contact person required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(5, "Phone number required"),
  country: z.string().min(2, "Country required"),
  countryCode: z.string().min(2, "Country code required"),
  taxId: z.string().min(3, "Tax / VAT / EIN ID required"),
  destinationPort: z.string().min(3, "Destination port required"),
  preferredIncoterm: z.enum(["FOB", "CIF", "EXW", "DDP", "CFR"]),
  creditTerms: z.string().min(3, "Credit terms required"),
  assignedSalesperson: z.string().min(2, "Salesperson required"),
})

type CreateClientFormValues = z.infer<typeof createClientSchema>

interface CreateClientDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateClientDialog({ open, onOpenChange }: CreateClientDialogProps) {
  const { addBuyer } = useWholesaleStore()

  const form = useForm<CreateClientFormValues>({
    resolver: zodResolver(createClientSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      country: "United States",
      countryCode: "US",
      taxId: "",
      destinationPort: "Port of Long Beach, USA",
      preferredIncoterm: "FOB",
      creditTerms: "30% Deposit, 70% before shipment",
      assignedSalesperson: "Mia Wang",
    },
  })

  const onSubmit = (values: CreateClientFormValues) => {
    addBuyer({
      companyName: values.companyName,
      contactName: values.contactName,
      email: values.email,
      phone: values.phone,
      country: values.country,
      countryCode: values.countryCode.toUpperCase(),
      taxId: values.taxId,
      destinationPort: values.destinationPort,
      preferredIncoterm: values.preferredIncoterm,
      creditTerms: values.creditTerms,
      status: "Active",
      assignedSalesperson: values.assignedSalesperson,
    })

    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UsersThreeIcon className="size-5 text-emerald-600" />
            Register Overseas Buyer Account
          </DialogTitle>
          <DialogDescription>
            Onboard an international wholesale importer, distributor, or brand partner.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Legal Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. Bavaria Tech GmbH" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contactName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Contact Person</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. Hans Schmidt" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Work Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>WhatsApp / Phone</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="+49 89 2018 291" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Country</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="countryCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ISO Code (2-letter)</FormLabel>
                    <FormControl>
                      <Input {...field} maxLength={2} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="taxId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tax / VAT / EORI ID</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="DE31902819" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="destinationPort"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Destination Port</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="preferredIncoterm"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred Incoterm</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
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
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="creditTerms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Agreed Credit Terms</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="assignedSalesperson"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Assigned Sales Manager</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter className="mt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white">
                Add Buyer
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

interface ClientDetailsDialogProps {
  buyer: Buyer | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ClientDetailsDialog({ buyer, open, onOpenChange }: ClientDetailsDialogProps) {
  if (!buyer) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="font-mono text-emerald-700 dark:text-emerald-300">
              {buyer.id} · {buyer.countryCode}
            </Badge>
            <span className="text-xs text-muted-foreground">{buyer.status}</span>
          </div>
          <DialogTitle className="text-xl font-bold">{buyer.companyName}</DialogTitle>
          <DialogDescription>
            Contact: {buyer.contactName} · {buyer.email}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border p-3">
            <p className="text-[10px] text-muted-foreground uppercase font-semibold">Destination Port</p>
            <p className="font-bold text-sm mt-1">{buyer.destinationPort}</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-[10px] text-muted-foreground uppercase font-semibold">Preferred Trade Term</p>
            <p className="font-bold text-sm mt-1">{buyer.preferredIncoterm}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border p-3">
            <p className="text-[10px] text-muted-foreground uppercase font-semibold">Credit Terms</p>
            <p className="font-bold text-sm mt-1">{buyer.creditTerms}</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-[10px] text-muted-foreground uppercase font-semibold">Tax ID / Registration</p>
            <p className="font-bold text-sm mt-1 font-mono">{buyer.taxId}</p>
          </div>
        </div>

        <div className="rounded-xl border bg-muted/20 p-4 grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-xs text-muted-foreground">Lifetime Revenue</p>
            <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              ${buyer.lifetimeRevenue.toLocaleString()} USD
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Export Orders</p>
            <p className="text-xl font-bold text-foreground mt-1">{buyer.totalOrders} Contracts</p>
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
