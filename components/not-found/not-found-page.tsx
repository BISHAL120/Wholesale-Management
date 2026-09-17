import Link from "next/link"
import {
  ArrowLeftIcon,
  CompassIcon,
  UserIcon,
} from "@phosphor-icons/react/dist/ssr"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function NotFoundPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-[#f5f7f6] p-6 dark:bg-background">
      <Card className="w-full max-w-md text-center ring-black/6 dark:ring-white/10">
        <CardContent className="items-center p-8">
          <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
            <CompassIcon className="size-6" weight="duotone" />
          </div>
          <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
            404 · Page not found
          </p>
          <h1 className="mt-2 text-2xl font-semibold">
            This business page does not exist.
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Choose the owner console or your staff workspace.
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <Button render={<Link href="/admin" />} nativeButton={false}>
              <ArrowLeftIcon /> Owner console
            </Button>
            <Button
              render={<Link href="/dashboard" />}
              nativeButton={false}
              variant="outline"
            >
              <UserIcon /> Staff workspace
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
