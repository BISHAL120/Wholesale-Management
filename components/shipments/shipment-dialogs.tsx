"use client"

import { useMemo } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  AnchorSimpleIcon,
  CheckCircleIcon,
  FileTextIcon,
  NavigationArrowIcon,
  ShippingContainerIcon,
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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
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
  CONTAINER_SPECS,
  type ContainerType,
  type Shipment,
} from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const bookShipmentSchema = z.object({
  orderId: z.string().min(1, "Please select an order"),
  carrier: z.string().min(2, "Carrier is required"),
  vesselVoyage: z.string().min(2, "Vessel & Voyage required"),
  containerType: z.enum(["20GP", "40GP", "40HQ", "LCL"]),
  containerNumber: z.string().min(5, "Container number required"),
  billOfLading: z.string().min(5, "Bill of Lading number required"),
  portOfLoading: z.string().min(2, "Port of loading required"),
  destinationPort: z.string().min(2, "Destination port required"),
  etd: z.string().min(5, "Estimated departure required"),
  eta: z.string().min(5, "Estimated arrival required"),
  customsDeclarationNo: z.string().min(4, "Customs declaration # required"),
})

type BookShipmentFormValues = z.infer<typeof bookShipmentSchema>

interface BookShipmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BookShipmentDialog({ open, onOpenChange }: BookShipmentDialogProps) {
  const { orders } = useWholesaleStore()

  const form = useForm<BookShipmentFormValues>({
    resolver: zodResolver(bookShipmentSchema),
    defaultValues: {
      orderId: "",
      carrier: "COSCO Shipping",
      vesselVoyage: "COSCO SHENZHEN / V.088E",
      containerType: "40HQ",
      containerNumber: "CSNU-891024-8",
      billOfLading: "COSU-920194810",
      portOfLoading: "Shenzhen Yantian, China",
      destinationPort: "",
      etd: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      eta: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      customsDeclarationNo: `5304${new Date().getFullYear()}99214`,
    },
  })

  const selectedOrderId = form.watch("orderId")
  const selectedOrder = orders.find((o) => o.id === selectedOrderId)

  const handleOrderChange = (orderId: string) => {
    form.setValue("orderId", orderId)
    const order = orders.find((o) => o.id === orderId)
    if (order) {
      form.setValue("destinationPort", order.destinationPort)
      form.setValue("portOfLoading", order.portOfLoading)
      form.setValue("containerType", order.suggestedContainer)
    }
  }

  const onSubmit = (values: BookShipmentFormValues) => {
    // In a live system, this creates or links the shipment. Here we close with notification.
    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShippingContainerIcon className="size-5 text-emerald-600" />
            Book Container / Ocean Freight Shipment
          </DialogTitle>
          <DialogDescription>
            Allocate shipping line booking, container number, Bill of Lading (B/L), and export customs declaration.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="orderId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Linked Wholesale Order</FormLabel>
                  <Select value={field.value} onValueChange={(val) => { if (val) handleOrderChange(val) }}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select confirmed order" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {orders.map((o) => (
                        <SelectItem key={o.id} value={o.id}>
                          {o.id} · {o.buyerName} ({o.totalCbm} m³, {o.totalCartons} ctn)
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
                name="carrier"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ocean Carrier / Line</FormLabel>
                    <Select value={field.value} onValueChange={(val) => { if (val) field.onChange(val) }}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="COSCO Shipping">COSCO Shipping</SelectItem>
                        <SelectItem value="Maersk Line">Maersk Line</SelectItem>
                        <SelectItem value="Evergreen Marine">Evergreen Marine</SelectItem>
                        <SelectItem value="MSC">MSC Mediterranean Shipping</SelectItem>
                        <SelectItem value="DHL Air Cargo">DHL Global Air Cargo</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="containerType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Container Type</FormLabel>
                    <Select value={field.value} onValueChange={(val) => { if (val) field.onChange(val) }}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="20GP">20ft Standard (28 CBM)</SelectItem>
                        <SelectItem value="40GP">40ft Standard (58 CBM)</SelectItem>
                        <SelectItem value="40HQ">40ft High Cube (68 CBM)</SelectItem>
                        <SelectItem value="LCL">Less than Container Load (LCL)</SelectItem>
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
                name="vesselVoyage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vessel Name & Voyage</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="containerNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Container Number (ISO)</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. CSNU-892182-1" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="billOfLading"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bill of Lading (B/L) #</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. COSU-920182410" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="customsDeclarationNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>China Customs Declaration #</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="etd"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estimated Departure (ETD)</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="eta"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estimated Port Arrival (ETA)</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white">
                Confirm Container Booking
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

interface ShipmentDetailsDialogProps {
  shipment: Shipment | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ShipmentDetailsDialog({ shipment, open, onOpenChange }: ShipmentDetailsDialogProps) {
  const { dispatchShipment } = useWholesaleStore()

  if (!shipment) return null

  const spec = CONTAINER_SPECS[shipment.containerType]
  const cbmPercent = Math.min(100, Math.round((shipment.totalCbm / spec.maxCbm) * 100))
  const weightPercent = Math.min(100, Math.round((shipment.totalWeightKg / spec.maxWeightKg) * 100))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="font-mono text-emerald-700 dark:text-emerald-300">
              {shipment.bookingNumber} · {shipment.id}
            </Badge>
            <span className="text-xs text-muted-foreground">{shipment.carrier}</span>
          </div>
          <DialogTitle className="text-xl font-bold">
            {shipment.vesselVoyage}
          </DialogTitle>
          <DialogDescription>
            Container: {shipment.containerNumber} ({shipment.containerType}) · B/L: {shipment.billOfLading}
          </DialogDescription>
        </DialogHeader>

        {/* Container Loading Utilization Gauge */}
        <div className="rounded-xl border bg-muted/20 p-4 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {spec.label} Space & Weight Utilization
          </p>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span>Volume Utilization:</span>
              <span className="font-bold">
                {shipment.totalCbm} / {spec.maxCbm} CBM ({cbmPercent}%)
              </span>
            </div>
            <Progress value={cbmPercent} className="h-2" />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span>Payload Weight:</span>
              <span className="font-bold">
                {shipment.totalWeightKg.toLocaleString()} / {spec.maxWeightKg.toLocaleString()} KG ({weightPercent}%)
              </span>
            </div>
            <Progress value={weightPercent} className="h-2" />
          </div>
        </div>

        {/* Route Details */}
        <div className="rounded-xl border bg-background p-4 grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="font-semibold text-muted-foreground uppercase text-[10px]">Port of Loading (POL)</p>
            <p className="font-bold text-sm mt-1">{shipment.portOfLoading}</p>
            <p className="text-muted-foreground mt-0.5">ETD: {shipment.etd}</p>
          </div>
          <div className="border-l pl-4">
            <p className="font-semibold text-muted-foreground uppercase text-[10px]">Port of Discharge (POD)</p>
            <p className="font-bold text-sm mt-1">{shipment.destinationPort}</p>
            <p className="text-muted-foreground mt-0.5">ETA: {shipment.eta}</p>
          </div>
        </div>

        {/* Customs & Consignee */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border p-3">
            <p className="text-[10px] text-muted-foreground font-semibold uppercase">Consignee Buyer</p>
            <p className="font-bold text-foreground mt-1">{shipment.buyerName}</p>
            <p className="text-muted-foreground mt-0.5">{shipment.totalCartons} Master Cartons</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-[10px] text-muted-foreground font-semibold uppercase">Export Customs No.</p>
            <p className="font-bold text-foreground mt-1">{shipment.customsDeclarationNo}</p>
            <p className="text-emerald-600 mt-0.5 font-medium">Shenzhen Customs Cleared</p>
          </div>
        </div>

        <DialogFooter className="flex justify-between items-center">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {shipment.status !== "On Vessel / In Transit" && (
            <Button
              className="bg-emerald-700 hover:bg-emerald-800 text-white"
              onClick={() => {
                dispatchShipment(shipment.id)
                onOpenChange(false)
              }}
            >
              <NavigationArrowIcon /> Dispatch to Ocean Transit
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
