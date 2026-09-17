"use client"

import { useMemo, useState } from "react"
import {
  DotsThreeIcon,
  KeyIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  ShieldCheckIcon,
  UserCheckIcon,
  UserGearIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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

interface TeamUser {
  id: string
  name: string
  initials: string
  email: string
  role: "Factory Director" | "Treasury Lead" | "Sales VP" | "Senior QC Inspector" | "Logistics Lead" | "Account Rep"
  wireAuthLimit: string
  mfaEnabled: boolean
  lastActive: string
  status: "Active" | "Inactive"
}

const INITIAL_USERS: TeamUser[] = [
  {
    id: "USR-001",
    name: "Liang Chen",
    initials: "LC",
    email: "liang.chen@apex-mfg.com",
    role: "Factory Director",
    wireAuthLimit: "Unlimited",
    mfaEnabled: true,
    lastActive: "Just now",
    status: "Active",
  },
  {
    id: "USR-002",
    name: "Elena Rostova",
    initials: "ER",
    email: "elena.r@apex-mfg.com",
    role: "Treasury Lead",
    wireAuthLimit: "$500,000 USD",
    mfaEnabled: true,
    lastActive: "15 mins ago",
    status: "Active",
  },
  {
    id: "USR-003",
    name: "Marcus Vance",
    initials: "MV",
    email: "m.vance@apex-mfg.com",
    role: "Sales VP",
    wireAuthLimit: "$100,000 USD",
    mfaEnabled: true,
    lastActive: "1 hour ago",
    status: "Active",
  },
  {
    id: "USR-004",
    name: "Zhang Wei",
    initials: "ZW",
    email: "zhang.wei@apex-mfg.com",
    role: "Senior QC Inspector",
    wireAuthLimit: "None (Audit Only)",
    mfaEnabled: true,
    lastActive: "2 hours ago",
    status: "Active",
  },
  {
    id: "USR-005",
    name: "Sophia Weber",
    initials: "SW",
    email: "s.weber@apex-mfg.com",
    role: "Logistics Lead",
    wireAuthLimit: "B/L Release Only",
    mfaEnabled: true,
    lastActive: "Yesterday",
    status: "Active",
  },
  {
    id: "USR-006",
    name: "Ahmed El-Sayed",
    initials: "AE",
    email: "ahmed.s@apex-mfg.com",
    role: "Account Rep",
    wireAuthLimit: "$25,000 USD",
    mfaEnabled: false,
    lastActive: "3 days ago",
    status: "Active",
  },
]

export function UsersPage() {
  const [users, setUsers] = useState<TeamUser[]>(INITIAL_USERS)
  const [search, setSearch] = useState("")
  const [inviteOpen, setInviteOpen] = useState(false)

  // New invite form state
  const [inviteName, setInviteName] = useState("")
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState("Account Rep")
  const [inviteLimit, setInviteLimit] = useState("$25,000 USD")

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase()
    return users.filter(
      (u) =>
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    )
  }, [users, search])

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inviteName || !inviteEmail) return

    const initials = inviteName
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase()

    const newUser: TeamUser = {
      id: `USR-00${users.length + 1}`,
      name: inviteName,
      initials,
      email: inviteEmail,
      role: inviteRole as TeamUser["role"],
      wireAuthLimit: inviteLimit,
      mfaEnabled: true,
      lastActive: "Invited",
      status: "Active",
    }

    setUsers([newUser, ...users])
    setInviteName("")
    setInviteEmail("")
    setInviteOpen(false)
  }

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8 space-y-6">
        {/* Header */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              <span className="live-dot" />
              Corporate Identity & Governance
            </div>
            <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
              Team Access & Financial Roles
            </h1>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-muted-foreground">
              Manage enterprise access permissions, delegate SWIFT wire sign-off thresholds, and enforce hardware security for all global sales and factory directors.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => setInviteOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
            >
              <PlusIcon className="size-4 mr-1.5" />
              Invite Team Member
            </Button>
          </div>
        </section>

        {/* 4 Summary Stat Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="fintech-card">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Active Team Members</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <UsersThreeIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {users.length} <span className="text-sm font-normal text-muted-foreground">Officers</span>
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Across Shenzhen, HK & EU</p>
            </CardContent>
          </Card>

          <Card className="fintech-card">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Treasury Sign-Off Officers</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <ShieldCheckIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                3 <span className="text-sm font-normal text-muted-foreground">Delegates</span>
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Dual-key authorization enforced</p>
            </CardContent>
          </Card>

          <Card className="fintech-card">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Hardware 2FA Compliance</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <KeyIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                {Math.round((users.filter((u) => u.mfaEnabled).length / users.length) * 100)}%
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">FIDO2 / YubiKey mandatory for wires</p>
            </CardContent>
          </Card>

          <Card className="fintech-card">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">Audit Log Integrity</p>
                <span className="flex size-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <UserCheckIcon className="size-4" weight="bold" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground fintech-stat">
                100% <span className="text-sm font-normal text-muted-foreground">Enforced</span>
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">All actions signed and logged</p>
            </CardContent>
          </Card>
        </section>

        {/* Users Table */}
        <Card className="fintech-card">
          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">Team Roster & Delegated Authorities</CardTitle>
                <CardDescription>{filteredUsers.length} authorized officers in organization</CardDescription>
              </div>

              <div className="relative min-w-0 w-64">
                <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 bg-background/50 h-9 text-xs"
                  placeholder="Search user, email, or role..."
                />
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="pl-6 text-[11px] uppercase">Officer & Email</TableHead>
                  <TableHead className="text-[11px] uppercase">Corporate Role</TableHead>
                  <TableHead className="text-[11px] uppercase">Financial Wire Sign-Off Limit</TableHead>
                  <TableHead className="text-[11px] uppercase">2FA Security</TableHead>
                  <TableHead className="text-[11px] uppercase">Activity</TableHead>
                  <TableHead className="text-[11px] uppercase">Status</TableHead>
                  <TableHead className="w-12 pr-6" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id} className="h-16 border-border/50 hover:bg-muted/40 transition-colors">
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8 border border-border/60" size="sm">
                          <AvatarFallback className="bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                            {user.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-xs font-bold text-foreground">{user.name}</p>
                          <p className="text-[11px] font-mono text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge variant="outline" className="font-mono text-[10px]">
                        {user.role}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <span className="font-mono text-xs font-bold text-foreground bg-muted/40 px-2 py-0.5 rounded border border-border/50">
                        {user.wireAuthLimit}
                      </span>
                    </TableCell>

                    <TableCell>
                      {user.mfaEnabled ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                          <ShieldCheckIcon className="size-4" weight="fill" />
                          Hardware 2FA Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                          Password Only
                        </span>
                      )}
                    </TableCell>

                    <TableCell>
                      <span className="text-xs text-muted-foreground">{user.lastActive}</span>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant="outline"
                        className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 text-[10px]"
                      >
                        {user.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Options for ${user.name}`}
                            />
                          }
                        >
                          <DotsThreeIcon className="size-4" weight="bold" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="text-xs">
                          <DropdownMenuItem>Edit Permissions</DropdownMenuItem>
                          <DropdownMenuItem>Adjust Wire Limit</DropdownMenuItem>
                          <DropdownMenuItem className="text-rose-600">Revoke Access</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Invite Dialog */}
        <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-base font-bold">Invite New Officer</DialogTitle>
              <DialogDescription>
                Assign role-based permissions and financial sign-off thresholds.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleInvite} className="space-y-4 py-2 text-xs">
              <div className="space-y-1.5">
                <Label className="text-xs">Full Name</Label>
                <Input
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. David Lin"
                  className="bg-background/50 text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">Corporate Email</Label>
                <Input
                  required
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="e.g. david.l@apex-mfg.com"
                  className="bg-background/50 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs">Corporate Role</Label>
                  <Select value={inviteRole} onValueChange={(val) => setInviteRole(val ?? "Account Rep")}>
                    <SelectTrigger className="bg-background/50 text-xs">
                      <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Treasury Lead">Treasury Lead</SelectItem>
                      <SelectItem value="Sales VP">Sales VP</SelectItem>
                      <SelectItem value="Senior QC Inspector">Senior QC Inspector</SelectItem>
                      <SelectItem value="Logistics Lead">Logistics Lead</SelectItem>
                      <SelectItem value="Account Rep">Account Rep</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs">Wire Authorization</Label>
                  <Select value={inviteLimit} onValueChange={(val) => setInviteLimit(val ?? "$25,000 USD")}>
                    <SelectTrigger className="bg-background/50 text-xs">
                      <SelectValue placeholder="Limit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="$500,000 USD">$500,000 USD</SelectItem>
                      <SelectItem value="$100,000 USD">$100,000 USD</SelectItem>
                      <SelectItem value="$50,000 USD">$50,000 USD</SelectItem>
                      <SelectItem value="$25,000 USD">$25,000 USD</SelectItem>
                      <SelectItem value="None (Audit Only)">None (Audit Only)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <DialogFooter className="pt-3">
                <Button type="button" variant="outline" onClick={() => setInviteOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Send Invitation
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </main>
    </ManagementShell>
  )
}
