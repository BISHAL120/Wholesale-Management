import { ArrowDownIcon, CheckCircleIcon, InfoIcon } from "@phosphor-icons/react"

import type { PageGuide } from "@/components/ux/page-guides"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function WorkflowGuide({
  guide,
  theme,
  onStart,
}: {
  guide: PageGuide
  theme: "admin" | "staff"
  onStart: () => void
}) {
  const admin = theme === "admin"

  return (
    <Card
      className={cn(
        "mt-5 overflow-hidden py-0 ring-0",
        admin
          ? "border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/20 dark:bg-emerald-500/8"
          : "border-indigo-200 bg-indigo-50/70 dark:border-indigo-500/20 dark:bg-indigo-500/8"
      )}
    >
      <CardContent className="gap-0 p-0">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <InfoIcon
                className={cn(
                  "size-[18px]",
                  admin ? "text-emerald-700" : "text-indigo-700"
                )}
                weight="fill"
              />
              What this page helps you do
            </div>
            <p className="mt-2 text-sm leading-6 font-semibold">{guide.job}</p>
            <p className="mt-1.5 max-w-3xl text-xs leading-5 text-muted-foreground">
              <span className="font-semibold text-foreground">
                Why you need it:
              </span>{" "}
              {guide.why}
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {guide.workflow.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-xl border bg-background/80 p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white",
                        admin ? "bg-emerald-700" : "bg-indigo-600"
                      )}
                    >
                      {index + 1}
                    </span>
                    <p className="text-xs font-semibold">{step.title}</p>
                  </div>
                  <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            className={cn(
              "flex flex-col justify-center border-t p-5 sm:p-6 lg:border-t-0 lg:border-l",
              admin ? "bg-emerald-950 text-white" : "bg-indigo-950 text-white"
            )}
          >
            <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] uppercase opacity-65">
              <CheckCircleIcon weight="fill" /> Start here
            </div>
            <p className="mt-2 text-sm font-semibold">{guide.firstAction}</p>
            <p className="mt-1.5 text-[11px] leading-5 text-white/60">
              {guide.firstActionDescription}
            </p>
            <Button
              className={cn(
                "mt-4 w-fit",
                admin
                  ? "bg-emerald-300 text-emerald-950 hover:bg-emerald-200"
                  : "bg-white text-indigo-950 hover:bg-indigo-50"
              )}
              onClick={onStart}
            >
              Show me where to start <ArrowDownIcon />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
