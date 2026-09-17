"use client"

import { type FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import {
  BellIcon,
  CaretDownIcon,
  ListIcon,
  MagnifyingGlassIcon,
  PlusIcon,
} from "@phosphor-icons/react"

import { StaffSidebarContent } from "@/components/dashboard/user/staff-sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function StaffHeader() {
  const router = useRouter()
  const [search, setSearch] = useState("")

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = search.trim()
    router.push(
      query
        ? `/dashboard/buyers?search=${encodeURIComponent(query)}`
        : "/dashboard/buyers"
    )
  }

  return (
    <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur-xl dark:bg-background/90">
      <div className="flex h-18 items-center gap-3 px-4 sm:px-6 xl:px-8">
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Open staff navigation"
              />
            }
          >
            <ListIcon className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-[280px] gap-0 p-0">
            <SheetHeader className="sr-only">
              <SheetTitle>Staff workspace navigation</SheetTitle>
              <SheetDescription>
                Open your assigned sales and order tools.
              </SheetDescription>
            </SheetHeader>
            <StaffSidebarContent />
          </SheetContent>
        </Sheet>

        <form
          className="relative hidden w-full max-w-md md:block"
          onSubmit={submitSearch}
        >
          <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-10 border-slate-200 bg-slate-50 pr-12 pl-9 shadow-none dark:bg-slate-900"
            placeholder="Search my buyers, quotes, and orders..."
            aria-label="Search assigned records"
          />
          <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[10px] text-muted-foreground">
            Enter
          </span>
        </form>

        <div className="ml-auto flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="relative"
                  aria-label="My notifications"
                />
              }
            >
              <BellIcon className="size-[18px]" />
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-indigo-600 ring-2 ring-background" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard/tasks")}
                >
                  3 follow-ups are due today
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard/quotations")}
                >
                  2 quotations expire this week
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard/shipments")}
                >
                  1 assigned shipment was delayed
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button onClick={() => router.push("/dashboard/quotations?create=1")}>
            <PlusIcon />
            <span className="hidden sm:inline">New quotation</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className="hidden h-10 gap-2 px-1.5 xl:flex"
                />
              }
            >
              <Avatar className="size-8">
                <AvatarFallback className="bg-indigo-100 text-xs font-semibold text-indigo-700">
                  MW
                </AvatarFallback>
              </Avatar>
              <span className="text-left leading-tight">
                <span className="block text-xs font-semibold">Mia Wang</span>
                <span className="block text-[10px] text-muted-foreground">
                  Sales Manager
                </span>
              </span>
              <CaretDownIcon className="size-3.5 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard/profile")}
                >
                  My profile
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard/tasks")}
                >
                  My tasks
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
