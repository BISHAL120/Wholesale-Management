"use client"

import { type FormEvent, useEffect, useMemo, useState } from "react"
import {
  ArrowRightIcon,
  CheckCircleIcon,
  DownloadSimpleIcon,
  DotsThreeIcon,
  FunnelSimpleIcon,
  MagnifyingGlassIcon,
  PencilSimpleIcon,
  PlusIcon,
} from "@phosphor-icons/react"

import type { ModuleConfig, ModuleRecord } from "@/components/management/types"
import { ManagementShell } from "@/components/layout/management-shell"
import { adminPageGuides } from "@/components/ux/page-guides"
import { WorkflowGuide } from "@/components/ux/workflow-guide"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { cn } from "@/lib/utils"

type ManagementModulePageProps = {
  config: ModuleConfig
}

const emptyForm = { name: "", detail: "", owner: "", value: "" }
const emptyEditForm = { ...emptyForm, status: "" }

function statusClass(status: string) {
  const normalized = status.toLowerCase()

  if (
    normalized.includes("active") ||
    normalized.includes("paid") ||
    normalized.includes("healthy") ||
    normalized.includes("complete") ||
    normalized.includes("approved") ||
    normalized.includes("ready") ||
    normalized.includes("schedule")
  ) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
  }

  if (
    normalized.includes("overdue") ||
    normalized.includes("delay") ||
    normalized.includes("hold") ||
    normalized.includes("due")
  ) {
    return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
  }

  if (
    normalized.includes("pending") ||
    normalized.includes("partial") ||
    normalized.includes("low") ||
    normalized.includes("approval") ||
    normalized.includes("awaiting")
  ) {
    return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300"
  }

  return "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300"
}

export function ManagementModulePage({ config }: ManagementModulePageProps) {
  const guide = adminPageGuides[config.slug]
  const [records, setRecords] = useState(config.records)
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<ModuleRecord | null>(
    null
  )
  const [editingRecord, setEditingRecord] = useState<ModuleRecord | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [editForm, setEditForm] = useState(emptyEditForm)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const initialSearch = params.get("search")
    const shouldCreate = params.get("create") === "1"
    const frame = window.requestAnimationFrame(() => {
      if (initialSearch) setQuery(initialSearch)
      if (shouldCreate) setCreateOpen(true)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [config.slug])

  const statuses = useMemo(
    () => Array.from(new Set(records.map((record) => record.status))),
    [records]
  )

  const visibleRecords = useMemo(() => {
    const search = query.trim().toLowerCase()

    return records.filter((record) => {
      const matchesSearch =
        !search ||
        Object.values(record).some((value) =>
          value.toLowerCase().includes(search)
        )
      const matchesStatus = status === "all" || record.status === status

      return matchesSearch && matchesStatus
    })
  }, [query, records, status])

  function updateForm(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function createRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextRecord: ModuleRecord = {
      id: `${config.slug.slice(0, 3).toUpperCase()}-${String(records.length + 1).padStart(4, "0")}`,
      name: form.name || `New ${config.entityName}`,
      detail: form.detail || "Details not added",
      owner: form.owner || "Liang Chen",
      value: form.value || "Not set",
      status: "New",
      updated: "Just now",
    }

    setRecords((current) => [nextRecord, ...current])
    setForm(emptyForm)
    setCreateOpen(false)
    setMessage(`${config.entityName} created successfully.`)
  }

  function openEdit(record: ModuleRecord) {
    setSelectedRecord(null)
    setEditingRecord(record)
    setEditForm({
      name: record.name,
      detail: record.detail,
      owner: record.owner,
      value: record.value,
      status: record.status,
    })
  }

  function updateEditForm(key: keyof typeof editForm, value: string) {
    setEditForm((current) => ({ ...current, [key]: value }))
  }

  function saveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editingRecord) return

    setRecords((current) =>
      current.map((record) =>
        record.id === editingRecord.id
          ? { ...record, ...editForm, updated: "Just now" }
          : record
      )
    )
    setEditingRecord(null)
    setMessage(`${editingRecord.id} updated. ${guide.afterSave}`)
  }

  function completePrimaryAction(record: ModuleRecord) {
    setRecords((current) =>
      current.map((item) =>
        item.id === record.id
          ? {
              ...item,
              status: guide.statusAction.status,
              updated: "Just now",
            }
          : item
      )
    )
    setSelectedRecord(null)
    setMessage(`${record.id}: ${guide.statusAction.label} completed.`)
  }

  function startWork() {
    setQuery("")
    setStatus("all")
    window.requestAnimationFrame(() => {
      document
        .getElementById(`${config.slug}-records`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }

  function duplicateRecord(record: ModuleRecord) {
    const copy = {
      ...record,
      id: `${record.id}-COPY`,
      name: `${record.name} (copy)`,
      status: "New",
      updated: "Just now",
    }
    setRecords((current) => [copy, ...current])
    setMessage(`${config.entityName} duplicated.`)
  }

  function archiveRecord(record: ModuleRecord) {
    setRecords((current) =>
      current.map((item) =>
        item.id === record.id
          ? { ...item, status: "Archived", updated: "Just now" }
          : item
      )
    )
    setSelectedRecord(null)
    setMessage(`${record.id} archived.`)
  }

  function exportRecords() {
    const headers = [
      "ID",
      "Name",
      "Detail",
      "Owner",
      "Value",
      "Status",
      "Updated",
    ]
    const lines = records.map((record) =>
      [
        record.id,
        record.name,
        record.detail,
        record.owner,
        record.value,
        record.status,
        record.updated,
      ]
        .map((value) => `"${value.replaceAll('"', '""')}"`)
        .join(",")
    )
    const blob = new Blob([[headers.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8",
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${config.slug}-export.csv`
    link.click()
    URL.revokeObjectURL(url)
    setMessage("CSV export downloaded.")
  }

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
              {config.eyebrow}
            </p>
            <h1 className="text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              {config.title}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              {config.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              className="bg-background"
              onClick={exportRecords}
            >
              <DownloadSimpleIcon />
              Export
            </Button>
            <Button onClick={() => setCreateOpen(true)}>
              <PlusIcon />
              {config.primaryAction}
            </Button>
          </div>
        </section>

        <WorkflowGuide guide={guide} theme="admin" onStart={startWork} />

        {message ? (
          <Alert className="mt-5 border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-100">
            <CheckCircleIcon />
            <AlertTitle>Action completed</AlertTitle>
            <AlertDescription>{message}</AlertDescription>
            <Button
              variant="ghost"
              size="xs"
              className="ml-auto"
              onClick={() => setMessage("")}
            >
              Dismiss
            </Button>
          </Alert>
        ) : null}

        <section className="mt-5 grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          {config.metrics.map((metric, index) => (
            <Card
              key={metric.label}
              className="gap-0 py-0 ring-black/6 dark:ring-white/10"
            >
              <CardContent className="p-5">
                <p className="text-xs font-medium text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  {metric.value}
                </p>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  {metric.note}
                </p>
                <p className="mt-3 border-t pt-3 text-[10px] leading-4 text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    Why it matters:
                  </span>{" "}
                  {guide.metricReasons[index]}
                </p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="mt-5 grid items-start gap-5 2xl:grid-cols-[minmax(0,1fr)_320px]">
          <Card
            id={`${config.slug}-records`}
            className="min-w-0 scroll-mt-24 ring-black/6 dark:ring-white/10"
          >
            <CardHeader className="border-b">
              <CardTitle>{config.title} records</CardTitle>
              <CardDescription>
                {visibleRecords.length} of {records.length} records shown
              </CardDescription>
              <p className="mt-2 max-w-3xl text-[11px] leading-5 text-muted-foreground">
                {guide.recordExplanation} Click a record name to see its details
                and next action.
              </p>
            </CardHeader>
            <CardContent className="gap-0 px-0">
              <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-center">
                <div className="relative min-w-0 flex-1">
                  <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="pl-9"
                    placeholder={config.searchPlaceholder}
                  />
                </div>
                <Select
                  value={status}
                  onValueChange={(value) => setStatus(value ?? "all")}
                >
                  <SelectTrigger className="w-full bg-background sm:w-44">
                    <FunnelSimpleIcon className="text-muted-foreground" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent align="end">
                    <SelectItem value="all">All statuses</SelectItem>
                    {statuses.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {(query || status !== "all") && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setQuery("")
                      setStatus("all")
                    }}
                  >
                    Clear
                  </Button>
                )}
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">
                      {config.headers.name}
                    </TableHead>
                    <TableHead>{config.headers.detail}</TableHead>
                    <TableHead>{config.headers.owner}</TableHead>
                    <TableHead>{config.headers.value}</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Updated</TableHead>
                    <TableHead className="w-12 pr-5" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleRecords.map((record) => (
                    <TableRow key={record.id} className="h-[68px]">
                      <TableCell className="pl-6">
                        <button
                          type="button"
                          className="text-left"
                          onClick={() => setSelectedRecord(record)}
                        >
                          <span className="block text-xs font-semibold">
                            {record.name}
                          </span>
                          <span className="mt-1 block text-[10px] text-muted-foreground">
                            {record.id}
                          </span>
                        </button>
                      </TableCell>
                      <TableCell className="max-w-64 truncate text-xs text-muted-foreground">
                        {record.detail}
                      </TableCell>
                      <TableCell className="text-xs">{record.owner}</TableCell>
                      <TableCell className="text-xs font-semibold tabular-nums">
                        {record.value}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn("h-6", statusClass(record.status))}
                        >
                          {record.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-[11px] text-muted-foreground">
                        {record.updated}
                      </TableCell>
                      <TableCell className="pr-5">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${record.id}`}
                              />
                            }
                          >
                            <DotsThreeIcon className="size-5" weight="bold" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuGroup>
                              <DropdownMenuItem
                                onClick={() => setSelectedRecord(record)}
                              >
                                View details
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => openEdit(record)}
                              >
                                Edit record
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => duplicateRecord(record)}
                              >
                                Duplicate
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => archiveRecord(record)}
                              >
                                Archive
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {visibleRecords.length === 0 ? (
                <div className="flex flex-col items-center px-6 py-14 text-center">
                  <MagnifyingGlassIcon className="size-8 text-muted-foreground/45" />
                  <p className="mt-3 text-sm font-semibold">
                    No matching records
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Try a different search or clear the status filter.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => {
                      setQuery("")
                      setStatus("all")
                    }}
                  >
                    Clear filters
                  </Button>
                </div>
              ) : null}

              <div className="flex items-center justify-between border-t px-5 py-4">
                <p className="text-[11px] text-muted-foreground">Page 1 of 1</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            <Card className="ring-black/6 dark:ring-white/10">
              <CardHeader>
                <CardTitle>How to use a record</CardTitle>
                <CardDescription className="leading-5">
                  {guide.editExplanation}
                </CardDescription>
              </CardHeader>
              <CardContent className="gap-3">
                <div className="rounded-lg border bg-muted/35 p-3">
                  <p className="text-[10px] font-semibold uppercase">
                    1 · View
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Click the record name and understand its context.
                  </p>
                </div>
                <div className="rounded-lg border bg-muted/35 p-3">
                  <p className="text-[10px] font-semibold uppercase">
                    2 · Edit
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Change incorrect information and save the latest truth.
                  </p>
                </div>
                <div className="rounded-lg border bg-muted/35 p-3">
                  <p className="text-[10px] font-semibold uppercase">
                    3 · Continue
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Use “{guide.statusAction.label}” when its work is done.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-0 bg-[#1d2b26] text-white ring-0">
              <CardHeader>
                <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-emerald-300 text-[#17201d]">
                  <CheckCircleIcon className="size-[18px]" weight="fill" />
                </div>
                <CardTitle>{config.insight.title}</CardTitle>
                <CardDescription className="leading-5 text-white/55">
                  {config.insight.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full bg-emerald-300 text-[#17201d] hover:bg-emerald-200"
                  onClick={startWork}
                >
                  {config.insight.action}
                  <ArrowRightIcon />
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{config.primaryAction}</DialogTitle>
            <DialogDescription>
              Add a mock {config.entityName}. {guide.afterSave}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={createRecord} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {config.formFields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label htmlFor={`${config.slug}-${field.key}`}>
                    {field.label}
                  </Label>
                  <Input
                    id={`${config.slug}-${field.key}`}
                    value={form[field.key]}
                    onChange={(event) =>
                      updateForm(field.key, event.target.value)
                    }
                    placeholder={field.placeholder}
                    required={field.key === "name"}
                  />
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${config.slug}-notes`}>Internal note</Label>
              <Textarea
                id={`${config.slug}-notes`}
                placeholder="Add context for your team..."
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Save {config.entityName}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(editingRecord)}
        onOpenChange={(open) => {
          if (!open) setEditingRecord(null)
        }}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit {config.entityName}</DialogTitle>
            <DialogDescription>
              {editingRecord?.id} · {guide.editExplanation}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={saveEdit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {config.formFields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label htmlFor={`${config.slug}-edit-${field.key}`}>
                    {field.label}
                  </Label>
                  <Input
                    id={`${config.slug}-edit-${field.key}`}
                    value={editForm[field.key]}
                    onChange={(event) =>
                      updateEditForm(field.key, event.target.value)
                    }
                    required={field.key === "name"}
                  />
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${config.slug}-edit-status`}>Status</Label>
              <Select
                value={editForm.status}
                onValueChange={(value) => updateEditForm("status", value ?? "")}
              >
                <SelectTrigger
                  id={`${config.slug}-edit-status`}
                  className="w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {guide.statusOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="rounded-lg border bg-muted/35 p-3 text-[11px] leading-5 text-muted-foreground">
              <span className="font-semibold text-foreground">
                After saving:
              </span>{" "}
              {guide.afterSave}
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingRecord(null)}
              >
                Cancel
              </Button>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(selectedRecord)}
        onOpenChange={(open) => {
          if (!open) setSelectedRecord(null)
        }}
      >
        <DialogContent className="sm:max-w-xl">
          {selectedRecord ? (
            <>
              <DialogHeader>
                <DialogTitle>{selectedRecord.name}</DialogTitle>
                <DialogDescription>
                  {selectedRecord.id} · Updated {selectedRecord.updated}
                </DialogDescription>
              </DialogHeader>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-[11px] leading-5 text-emerald-950 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-100">
                <span className="font-semibold">What to do next:</span>{" "}
                {guide.editExplanation}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  [config.headers.detail, selectedRecord.detail],
                  [config.headers.owner, selectedRecord.owner],
                  [config.headers.value, selectedRecord.value],
                  ["Status", selectedRecord.status],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg border bg-muted/35 p-4"
                  >
                    <p className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
                      {label}
                    </p>
                    <p className="mt-2 text-sm font-medium">{value}</p>
                  </div>
                ))}
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => openEdit(selectedRecord)}
                >
                  <PencilSimpleIcon /> Edit record
                </Button>
                <Button onClick={() => completePrimaryAction(selectedRecord)}>
                  <CheckCircleIcon /> {guide.statusAction.label}
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </ManagementShell>
  )
}
