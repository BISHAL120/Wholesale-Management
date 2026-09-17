"use client"

import { type FormEvent, useEffect, useMemo, useState } from "react"
import {
  ArrowRightIcon,
  CalendarBlankIcon,
  CheckCircleIcon,
  FunnelSimpleIcon,
  LightbulbIcon,
  MagnifyingGlassIcon,
  PencilSimpleIcon,
  PlusIcon,
} from "@phosphor-icons/react"

import type {
  StaffModuleConfig,
  StaffRecord,
} from "@/components/dashboard/user/types"
import { StaffDashboardShell } from "@/components/dashboard/user/staff-dashboard-shell"
import { staffPageGuides } from "@/components/ux/page-guides"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const emptyForm = { title: "", subtitle: "", value: "", due: "" }
type StaffEditForm = Pick<
  StaffRecord,
  "title" | "subtitle" | "value" | "due" | "status" | "priority"
>
const emptyEditForm: StaffEditForm = {
  ...emptyForm,
  status: "",
  priority: "Normal",
}

function statusClass(status: string) {
  const normalized = status.toLowerCase()

  if (
    normalized.includes("active") ||
    normalized.includes("available") ||
    normalized.includes("accepted") ||
    normalized.includes("delivered") ||
    normalized.includes("schedule") ||
    normalized.includes("complete")
  ) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
  }

  if (
    normalized.includes("delay") ||
    normalized.includes("hold") ||
    normalized.includes("buyer action") ||
    normalized.includes("follow-up")
  ) {
    return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
  }

  if (
    normalized.includes("approval") ||
    normalized.includes("low") ||
    normalized.includes("due")
  ) {
    return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300"
  }

  return "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300"
}

export function StaffModulePage({ config }: { config: StaffModuleConfig }) {
  const guide = staffPageGuides[config.slug]
  const [records, setRecords] = useState(config.records)
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<StaffRecord | null>(null)
  const [editingRecord, setEditingRecord] = useState<StaffRecord | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [editForm, setEditForm] = useState<StaffEditForm>(emptyEditForm)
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
    const nextRecord: StaffRecord = {
      id: `${config.slug.slice(0, 3).toUpperCase()}-${String(records.length + 1).padStart(4, "0")}`,
      title: form.title || `New ${config.entityName}`,
      subtitle: form.subtitle || "Details not added",
      value: form.value || "Not set",
      status: "New",
      due: form.due || "Not set",
      priority: "Normal",
    }

    setRecords((current) => [nextRecord, ...current])
    setForm(emptyForm)
    setCreateOpen(false)
    setMessage(`${config.entityName} saved in your workspace.`)
  }

  function openEdit(record: StaffRecord) {
    setSelectedRecord(null)
    setEditingRecord(record)
    setEditForm({
      title: record.title,
      subtitle: record.subtitle,
      value: record.value,
      due: record.due,
      status: record.status,
      priority: record.priority,
    })
  }

  function updateEditForm(key: keyof StaffEditForm, value: string) {
    setEditForm((current) => ({ ...current, [key]: value }))
  }

  function saveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editingRecord) return

    setRecords((current) =>
      current.map((record) =>
        record.id === editingRecord.id ? { ...record, ...editForm } : record
      )
    )
    setEditingRecord(null)
    setMessage(`${editingRecord.id} updated. ${guide.afterSave}`)
  }

  function completePrimaryAction(record: StaffRecord) {
    setRecords((current) =>
      current.map((item) =>
        item.id === record.id
          ? { ...item, status: guide.statusAction.status, priority: "Low" }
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

  return (
    <StaffDashboardShell>
      <main className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-indigo-600 uppercase dark:text-indigo-300">
              {config.eyebrow}
            </p>
            <h1 className="text-2xl font-semibold tracking-[-0.025em] sm:text-[28px]">
              {config.title}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              {config.description}
            </p>
          </div>
          <Button onClick={() => setCreateOpen(true)}>
            <PlusIcon />
            {config.primaryAction}
          </Button>
        </section>

        <WorkflowGuide guide={guide} theme="staff" onStart={startWork} />

        {message ? (
          <Alert className="mt-5 border-indigo-200 bg-indigo-50/80 text-indigo-950 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-100">
            <CheckCircleIcon />
            <AlertTitle>Workspace updated</AlertTitle>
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

        <section className="mt-5 grid gap-4 md:grid-cols-3">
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

        <section className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
          <Card
            id={`${config.slug}-records`}
            className="min-w-0 scroll-mt-24 ring-black/6 dark:ring-white/10"
          >
            <CardHeader className="border-b">
              <CardTitle>{config.title} list</CardTitle>
              <CardDescription>
                {visibleRecords.length} of {records.length} assigned records
              </CardDescription>
              <p className="mt-2 max-w-3xl text-[11px] leading-5 text-muted-foreground">
                {guide.recordExplanation} Click any card to view its context and
                next action.
              </p>
            </CardHeader>
            <CardContent className="gap-0 px-0">
              <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row">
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
              </div>

              <div className="grid gap-3 p-5 md:grid-cols-2">
                {visibleRecords.map((record) => (
                  <button
                    type="button"
                    key={record.id}
                    onClick={() => setSelectedRecord(record)}
                    className="rounded-xl border bg-background p-4 text-left transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-sm dark:hover:border-indigo-500/30"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">
                          {record.title}
                        </p>
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          {record.id}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn("shrink-0", statusClass(record.status))}
                      >
                        {record.status}
                      </Badge>
                    </div>
                    <p className="mt-3 line-clamp-2 text-[11px] leading-5 text-muted-foreground">
                      {record.subtitle}
                    </p>
                    <div className="mt-4 flex items-end justify-between gap-3 border-t pt-3">
                      <div>
                        <p className="text-[10px] text-muted-foreground">
                          Value / type
                        </p>
                        <p className="mt-1 text-xs font-semibold">
                          {record.value}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <CalendarBlankIcon /> {record.due}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {visibleRecords.length === 0 ? (
                <div className="px-6 py-14 text-center">
                  <MagnifyingGlassIcon className="mx-auto size-8 text-muted-foreground/40" />
                  <p className="mt-3 text-sm font-semibold">
                    No matching records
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
                {[
                  [
                    "1 · Open",
                    "Click a card and read why it needs your attention.",
                  ],
                  [
                    "2 · Edit",
                    "Change the note, value, due date, priority, or status.",
                  ],
                  [
                    "3 · Finish",
                    `Use “${guide.statusAction.label}” after doing the real work.`,
                  ],
                ].map(([label, description]) => (
                  <div
                    key={label}
                    className="rounded-lg border bg-muted/35 p-3"
                  >
                    <p className="text-[10px] font-semibold uppercase">
                      {label}
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                      {description}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-indigo-950 to-violet-950 text-white ring-0">
              <CardHeader>
                <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-indigo-400 text-indigo-950">
                  <LightbulbIcon className="size-5" weight="fill" />
                </div>
                <CardTitle>Smart focus</CardTitle>
                <CardDescription className="leading-5 text-indigo-100/65">
                  {config.insight}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full bg-white text-indigo-950 hover:bg-indigo-50"
                  onClick={startWork}
                >
                  Review priorities <ArrowRightIcon />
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
          <form className="space-y-4" onSubmit={createRecord}>
            <div className="space-y-2">
              <Label htmlFor={`${config.slug}-title`}>Title</Label>
              <Input
                id={`${config.slug}-title`}
                value={form.title}
                onChange={(event) => updateForm("title", event.target.value)}
                placeholder={`Enter ${config.entityName} title`}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${config.slug}-details`}>Details</Label>
              <Textarea
                id={`${config.slug}-details`}
                value={form.subtitle}
                onChange={(event) => updateForm("subtitle", event.target.value)}
                placeholder="Add buyer, product, or follow-up details..."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor={`${config.slug}-value`}>Value or type</Label>
                <Input
                  id={`${config.slug}-value`}
                  value={form.value}
                  onChange={(event) => updateForm("value", event.target.value)}
                  placeholder="$24,000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`${config.slug}-due`}>Due date</Label>
                <Input
                  id={`${config.slug}-due`}
                  value={form.due}
                  onChange={(event) => updateForm("due", event.target.value)}
                  placeholder="18 Aug"
                />
              </div>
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
          <form className="space-y-4" onSubmit={saveEdit}>
            <div className="space-y-2">
              <Label htmlFor={`${config.slug}-edit-title`}>Title</Label>
              <Input
                id={`${config.slug}-edit-title`}
                value={editForm.title}
                onChange={(event) =>
                  updateEditForm("title", event.target.value)
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${config.slug}-edit-details`}>
                Business context
              </Label>
              <Textarea
                id={`${config.slug}-edit-details`}
                value={editForm.subtitle}
                onChange={(event) =>
                  updateEditForm("subtitle", event.target.value)
                }
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor={`${config.slug}-edit-value`}>
                  Value or type
                </Label>
                <Input
                  id={`${config.slug}-edit-value`}
                  value={editForm.value}
                  onChange={(event) =>
                    updateEditForm("value", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`${config.slug}-edit-due`}>Due date</Label>
                <Input
                  id={`${config.slug}-edit-due`}
                  value={editForm.due}
                  onChange={(event) =>
                    updateEditForm("due", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`${config.slug}-edit-status`}>Status</Label>
                <Select
                  value={editForm.status}
                  onValueChange={(value) =>
                    updateEditForm("status", value ?? "")
                  }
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
              <div className="space-y-2">
                <Label htmlFor={`${config.slug}-edit-priority`}>Priority</Label>
                <Select
                  value={editForm.priority}
                  onValueChange={(value) =>
                    updateEditForm("priority", value ?? "Normal")
                  }
                >
                  <SelectTrigger
                    id={`${config.slug}-edit-priority`}
                    className="w-full"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
                <DialogTitle>{selectedRecord.title}</DialogTitle>
                <DialogDescription>
                  {selectedRecord.id} · {selectedRecord.subtitle}
                </DialogDescription>
              </DialogHeader>
              <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 p-3 text-[11px] leading-5 text-indigo-950 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-100">
                <span className="font-semibold">What to do next:</span>{" "}
                {guide.editExplanation}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Status", selectedRecord.status],
                  ["Value / type", selectedRecord.value],
                  ["Due", selectedRecord.due],
                  ["Priority", selectedRecord.priority],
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
    </StaffDashboardShell>
  )
}
