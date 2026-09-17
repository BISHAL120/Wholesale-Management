"use client"

import { type FormEvent, useState } from "react"
import { CheckCircleIcon, UserCircleIcon } from "@phosphor-icons/react"

import { StaffDashboardShell } from "@/components/dashboard/user/staff-dashboard-shell"
import { staffPageGuides } from "@/components/ux/page-guides"
import { WorkflowGuide } from "@/components/ux/workflow-guide"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ProfilePage() {
  const [saved, setSaved] = useState(false)
  const guide = staffPageGuides.profile

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(true)
  }

  function startProfile() {
    document
      .getElementById("profile-details")
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <StaffDashboardShell>
      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:py-7 xl:px-8">
        <p className="text-[10px] font-semibold tracking-[0.14em] text-indigo-600 uppercase dark:text-indigo-300">
          Personal settings
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-[28px]">
          My profile
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Manage your staff details and buyer-facing contact information.
        </p>

        <WorkflowGuide guide={guide} theme="staff" onStart={startProfile} />

        {saved ? (
          <Alert className="mt-5 border-indigo-200 bg-indigo-50/80 text-indigo-950">
            <CheckCircleIcon />
            <AlertTitle>Profile saved</AlertTitle>
            <AlertDescription>
              Your mock profile data was updated successfully.
            </AlertDescription>
            <Button
              variant="ghost"
              size="xs"
              className="ml-auto"
              onClick={() => setSaved(false)}
            >
              Dismiss
            </Button>
          </Alert>
        ) : null}

        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <Card
            id="profile-details"
            className="scroll-mt-24 ring-black/6 dark:ring-white/10"
          >
            <CardContent className="items-center p-6 text-center">
              <Avatar className="size-20">
                <AvatarFallback className="bg-indigo-100 text-xl font-semibold text-indigo-700">
                  MW
                </AvatarFallback>
              </Avatar>
              <p className="mt-4 text-sm font-semibold">Mia Wang</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Sales Manager
              </p>
              <div className="mt-5 w-full rounded-xl bg-indigo-50 p-4 text-left dark:bg-indigo-500/10">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  <UserCircleIcon className="size-4" /> Workspace access
                </div>
                <p className="mt-2 text-[10px] leading-5 text-muted-foreground">
                  42 buyers · Quotations · Orders · Shipments
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="ring-black/6 dark:ring-white/10">
            <CardHeader>
              <CardTitle>Profile details</CardTitle>
              <CardDescription>
                This frontend form uses mock data for now.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={saveProfile} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="profile-name">Full name</Label>
                    <Input id="profile-name" defaultValue="Mia Wang" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profile-title">Job title</Label>
                    <Input id="profile-title" defaultValue="Sales Manager" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profile-email">Work email</Label>
                    <Input
                      id="profile-email"
                      type="email"
                      defaultValue="mia.wang@apexwholesale.cn"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profile-phone">Phone</Label>
                    <Input id="profile-phone" defaultValue="+86 21 5550 2840" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profile-language">Preferred language</Label>
                    <Input
                      id="profile-language"
                      defaultValue="English, Mandarin"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profile-region">Sales region</Label>
                    <Input
                      id="profile-region"
                      defaultValue="Europe and Japan"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-bio">Buyer introduction</Label>
                  <Textarea
                    id="profile-bio"
                    defaultValue="I support wholesale buyers with quotations, product selection, order updates, and shipment coordination."
                  />
                </div>
                <div className="flex justify-end">
                  <Button type="submit">Save changes</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </StaffDashboardShell>
  )
}
