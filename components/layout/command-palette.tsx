"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  CoinsIcon,
  FactoryIcon,
  FileTextIcon,
  PackageIcon,
  PlusIcon,
  ShippingContainerIcon,
  ShoppingCartSimpleIcon,
  UsersThreeIcon,
  WarehouseIcon,
} from "@phosphor-icons/react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { useWholesaleStore } from "@/lib/wholesale/wholesale-store"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter()
  const { orders, buyers, products } = useWholesaleStore()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, onOpenChange])

  const navigateTo = (path: string) => {
    onOpenChange(false)
    router.push(path)
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command, search order, buyer, or SKU..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigation Suites">
          <CommandItem onSelect={() => navigateTo("/admin")}>
            <span className="mr-2">📊</span> Command Center Dashboard
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/admin/orders")}>
            <ShoppingCartSimpleIcon className="mr-2 size-4 text-emerald-500" /> Wholesale Orders Pipeline
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/admin/quotations")}>
            <FileTextIcon className="mr-2 size-4 text-emerald-500" /> Proforma Invoices & RFQs
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/admin/products")}>
            <PackageIcon className="mr-2 size-4 text-emerald-500" /> Factory Product Catalog
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/admin/shipments")}>
            <ShippingContainerIcon className="mr-2 size-4 text-emerald-500" /> Ocean Container Radar
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/admin/production")}>
            <FactoryIcon className="mr-2 size-4 text-emerald-500" /> Factory Floor & AQL 2.5 QC
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/admin/payments")}>
            <CoinsIcon className="mr-2 size-4 text-emerald-500" /> Multi-Currency Treasury
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/admin/clients")}>
            <UsersThreeIcon className="mr-2 size-4 text-emerald-500" /> Overseas Buyer CRM
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("/admin/inventory")}>
            <WarehouseIcon className="mr-2 size-4 text-emerald-500" /> Warehouse Inventory
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Active Wholesale Orders">
          {orders.slice(0, 5).map((order) => (
            <CommandItem key={order.id} onSelect={() => navigateTo(`/admin/orders?search=${order.id}`)}>
              <span className="font-mono text-xs font-bold text-emerald-600 mr-2">{order.id}</span>
              <span className="text-xs">{order.buyerName} ({order.buyerCountry})</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">${order.totalAmount.toLocaleString()}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Overseas Buyer Accounts">
          {buyers.slice(0, 4).map((buyer) => (
            <CommandItem key={buyer.id} onSelect={() => navigateTo(`/admin/clients?search=${encodeURIComponent(buyer.companyName)}`)}>
              <span className="font-semibold text-xs mr-2">{buyer.companyName}</span>
              <span className="text-[11px] text-muted-foreground">{buyer.destinationPort}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Factory SKUs">
          {products.slice(0, 4).map((product) => (
            <CommandItem key={product.id} onSelect={() => navigateTo(`/admin/products?search=${product.sku}`)}>
              <span className="font-mono text-xs font-bold text-emerald-600 mr-2">{product.sku}</span>
              <span className="text-xs truncate">{product.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
