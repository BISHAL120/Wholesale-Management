"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import {
  CheckCircleIcon,
  FactoryIcon,
  ShieldCheckIcon,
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
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { ProductionJob } from "@/lib/wholesale/types"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

const qcAuditSchema = z.object({
  sampleSize: z.number().int().min(10, "Minimum sample size is 10 units"),
  criticalDefects: z.number().int().nonnegative(),
  majorDefects: z.number().int().nonnegative(),
  minorDefects: z.number().int().nonnegative(),
  inspectorName: z.string().min(2, "Inspector name required"),
  notes: z.string().min(5, "Inspection audit notes required"),
})

type QcAuditFormValues = z.infer<typeof qcAuditSchema>

interface QualityInspectionDialogProps {
  job: ProductionJob | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function QualityInspectionDialog({
  job,
  open,
  onOpenChange,
}: QualityInspectionDialogProps) {
  const { passOrderQC } = useWholesaleStore()

  const form = useForm<QcAuditFormValues>({
    resolver: zodResolver(qcAuditSchema),
    defaultValues: {
      sampleSize: 125,
      criticalDefects: 0,
      majorDefects: 1,
      minorDefects: 2,
      inspectorName: "David Zhang (Senior Quality Inspector)",
      notes: "AQL 2.5 Normal Inspection Level II. All electronic functional tests, drop test, and carton drop passed.",
    },
  })

  if (!job) return null

  const onSubmit = (values: QcAuditFormValues) => {
    if (values.criticalDefects > 0) {
      form.setError("criticalDefects", {
        message: "Critical defects must be 0 for export release under AQL 2.5",
      })
      return
    }

    passOrderQC(
      job.orderId,
      `${values.notes} (Sample size: ${values.sampleSize}, Major: ${values.majorDefects}, Minor: ${values.minorDefects}) - Audited by ${values.inspectorName}`
    )
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheckIcon className="size-5 text-emerald-600" />
            AQL 2.5 Export Quality Audit Report
          </DialogTitle>
          <DialogDescription>
            {job.workOrderNumber} · {job.productName} · Buyer: {job.buyerName}
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-lg border bg-muted/20 p-3 text-xs">
          <p className="font-semibold text-foreground">Standard AQL 2.5 Acceptance Criteria (ISO 2859-1):</p>
          <p className="text-muted-foreground mt-0.5">
            Batch Size: {job.batchSize.toLocaleString()} units · Inspection Level II Normal · Max Critical: 0 · Max Major: 2
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="sampleSize"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Random Sample Tested (pcs)</FormLabel>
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
                name="inspectorName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Auditor / QA Officer</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="criticalDefects"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Critical Defects (0 allowed)</FormLabel>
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
                name="majorDefects"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Major Defects</FormLabel>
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
                name="minorDefects"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Minor Defects</FormLabel>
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
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Inspection Audit Certificate Notes</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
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
                <CheckCircleIcon /> Approve & Certify QC Passed
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
